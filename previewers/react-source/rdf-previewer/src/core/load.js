import { DataFactory, Parser, Store } from 'n3';

import { DEFAULT_LIMITS } from './limits.js';
import { commonPrefixes, detectRdfFormat, diagnosticFromError } from './parse.js';
import { t } from './i18n.js';

export const MAX_QUADS = DEFAULT_LIMITS.maxQuads;
export const MAX_VISIBLE_QUADS = 10_000;
const CHUNK_CHARS = 8_192;
const MAX_SNIFF_CHARS = 65_536;

export async function loadRdfStream(
  stream,
  { contentType = '', baseIRI = '', onProgress = () => {}, limits = DEFAULT_LIMITS, includeGraphPreview = true } = {},
) {
  const { maxDownloadMiB, maxQuads } = limits;
  const maxBytes = maxDownloadMiB * 1024 * 1024;
  const session = createRdfStreamSession({ contentType, baseIRI, maxQuads, includeGraphPreview });
  const reader = stream.getReader();
  const decoder = new TextDecoder();
  let downloadTruncated = false;
  let bytes = 0;
  let lastProgress = 0;

  onProgress({ quads: 0, bytes: 0 });
  try {
    while (true) {
      const { value, done } = await reader.read();
      let chunk = value;
      const remaining = maxBytes - bytes;
      if (!done && value.byteLength > remaining) {
        await reader.cancel();
        downloadTruncated = true;
        chunk = value.subarray(0, remaining);
      }
      if (!done) bytes += chunk.byteLength;
      try {
        // Only flush at real EOF; the cutoff can fall inside a token or UTF-8 sequence.
        await session.write(done ? decoder.decode() : decoder.decode(chunk, { stream: true }), done || downloadTruncated);
        if (done && session.canEnd()) await session.end();
      } catch (error) {
        session.recordError(error);
      }
      if (done || downloadTruncated) break;
      const now = Date.now();
      if (now - lastProgress >= 100) {
        onProgress({ quads: session.result.totalQuads, bytes });
        lastProgress = now;
      }
    }
  } finally {
    reader.releaseLock();
    session.destroy();
  }
  const { result } = session;
  result.format ??= detectRdfFormat(contentType);
  if (downloadTruncated && result.format === 'JSON-LD') {
    throw new Error(t('error.jsonLdTooLarge', maxDownloadMiB));
  }
  onProgress({ quads: result.totalQuads, bytes });
  return { ...result, downloadTruncated, bytes };
}

function createRdfStreamSession({ contentType, baseIRI, maxQuads, includeGraphPreview }) {
  const result = {
    store: new Store(),
    subjectOrder: new Set(),
    quads: [],
    totalQuads: 0,
    prefixes: { ...commonPrefixes },
    format: undefined,
    errors: [],
    truncated: false,
    sourceLines: [''],
  };
  let parser;
  let pending = '';
  let nextSniff = 1;

  function onQuad(quad) {
    if (result.truncated) return;
    const normalized = DataFactory.fromQuad(quad);
    if (!result.store.addQuad(normalized)) return;
    result.subjectOrder.add(normalized.subject.id);
    result.totalQuads++;
    if (includeGraphPreview && result.quads.length < MAX_VISIBLE_QUADS) {
      result.quads.push(normalized.toJSON());
    }
    if (result.totalQuads === maxQuads) result.truncated = true;
  }

  function onPrefix(prefix, term) {
    result.prefixes[prefix] = term.value;
  }

  async function parseChunks(text) {
    for (let offset = 0; offset < text.length && !result.errors.length && !result.truncated; offset += CHUNK_CHARS) {
      await parser.write(text.slice(offset, offset + CHUNK_CHARS));
    }
  }

  async function write(text, final) {
    const lines = text.split('\n');
    result.sourceLines[result.sourceLines.length - 1] += lines[0];
    for (let index = 1; index < lines.length; index++) result.sourceLines.push(lines[index]);

    if (result.errors.length || result.truncated || (!text && !pending)) return;
    if (!parser) {
      const sample = pending + text.slice(0, MAX_SNIFF_CHARS - pending.length);
      const lastSample = final || sample.length === MAX_SNIFF_CHARS;
      // Avoid rescanning a long, ambiguous prefix for every tiny network chunk.
      if (lastSample || sample.length >= nextSniff) {
        result.format = detectRdfFormat(contentType, sample, lastSample);
        nextSniff = sample.length * 2;
      }
      if (!result.format) {
        pending = sample;
        return;
      }
      parser = await createParser({ format: result.format, baseIRI, onQuad, onPrefix });
      if (pending) await parseChunks(pending);
      pending = '';
    }
    await parseChunks(text);
  }

  return {
    result,
    write,
    end: () => parser?.end(),
    destroy: () => parser?.destroy(),
    recordError: (error) => result.errors.push(diagnosticFromError(error)),
    canEnd: () => !result.errors.length && !result.truncated,
  };
}

async function createParser({ format, baseIRI, onQuad, onPrefix }) {
  if (format === 'RDF/XML') {
    const { RdfXmlParser } = await import('rdfxml-streaming-parser');
    return streamAdapter(
      new RdfXmlParser({ baseIRI, strict: true, trackPosition: true }),
      onQuad,
    );
  }

  if (format === 'JSON-LD') {
    const { JsonLdParser } = await import('jsonld-streaming-parser');
    return streamAdapter(
      new JsonLdParser({
        baseIRI,
        streamingProfile: false,
        ignoreMissingContextLinkHeader: true,
        documentLoader: {
          async load(url) {
            throw new Error(t('error.remoteContext', url));
          },
        },
      }),
      onQuad,
    );
  }

  const listeners = {};
  const parser = new Parser({ format, baseIRI });
  parser.parse({
    on(event, listener) {
      listeners[event] = listener;
      return this;
    },
  }, (error, quad) => {
    if (error) throw error;
    if (quad) onQuad(quad);
  }, onPrefix);

  return {
    async write(text) {
      listeners.data(text);
    },
    async end() {
      listeners.end();
    },
    destroy() {},
  };
}

function streamAdapter(parser, onQuad) {
  let streamError;
  parser.on('data', onQuad);
  parser.on('error', (error) => {
    streamError = error;
  });

  function execute(operation) {
    streamError = undefined;
    return new Promise((resolve, reject) => {
      operation((error) => {
        const reason = error ?? streamError;
        if (reason) reject(reason);
        else resolve();
      });
    });
  }

  return {
    write(text) {
      return execute((callback) => parser.write(text, callback));
    },
    end() {
      return execute((callback) => parser.end(callback));
    },
    destroy() {
      parser.destroy();
    },
  };
}
