import { DataFactory, Parser, Store } from 'n3';

import { DEFAULT_LIMITS } from './limits.js';
import { commonPrefixes, detectRdfFormat, diagnosticFromError } from './parse.js';

export const MAX_QUADS = DEFAULT_LIMITS.maxQuads;
export const MAX_VISIBLE_QUADS = 10_000;
const CHUNK_CHARS = 8_192;

export async function loadRdfStream(
  stream,
  { contentType = '', baseIRI = '', onProgress = () => {}, limits = DEFAULT_LIMITS, includeGraphPreview = true } = {},
) {
  const { maxDownloadMiB, maxQuads } = limits;
  const maxBytes = maxDownloadMiB * 1024 * 1024;
  const store = new Store();
  const quads = [];
  const subjectOrder = new Set();
  const prefixes = { ...commonPrefixes };
  const errors = [];
  const reader = stream.getReader();
  const decoder = new TextDecoder();
  let parser;
  let format;
  const sourceLines = [''];
  let truncated = false;
  let downloadTruncated = false;
  let totalQuads = 0;
  let bytes = 0;
  let lastProgress = 0;

  function onQuad(quad) {
    if (truncated) return;
    const normalized = DataFactory.fromQuad(quad);
    if (!store.addQuad(normalized)) return;
    subjectOrder.add(normalized.subject.id);
    totalQuads++;
    if (includeGraphPreview && quads.length < MAX_VISIBLE_QUADS) quads.push(normalized.toJSON());
    if (totalQuads === maxQuads) truncated = true;
  }

  function onPrefix(prefix, term) {
    prefixes[prefix] = term.value;
  }

  async function write(text) {
    const lines = text.split('\n');
    sourceLines[sourceLines.length - 1] += lines[0];
    for (let index = 1; index < lines.length; index++) sourceLines.push(lines[index]);
    for (let offset = 0; offset < text.length && !errors.length && !truncated; offset += CHUNK_CHARS) {
      const chunk = text.slice(offset, offset + CHUNK_CHARS);
      if (!parser) {
        parser = await createParser({
          contentType,
          sample: chunk,
          baseIRI,
          onQuad,
          onPrefix,
        });
        format = parser.format;
      }
      await parser.write(chunk);
    }
  }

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
        await write(done ? decoder.decode() : decoder.decode(chunk, { stream: true }));
        if (done && !errors.length && !truncated) await parser?.end();
      } catch (error) {
        errors.push(diagnosticFromError(error));
      }
      if (done || downloadTruncated) break;
      const now = Date.now();
      if (now - lastProgress >= 100) {
        onProgress({ quads: totalQuads, bytes });
        lastProgress = now;
      }
    }
  } finally {
    reader.releaseLock();
    parser?.destroy();
  }
  format ??= detectRdfFormat(contentType);
  if (downloadTruncated && format === 'JSON-LD') {
    throw new Error(`This JSON-LD file exceeds the ${maxDownloadMiB} MiB preview download limit and cannot be previewed partially. Download the original file from Dataverse to view it.`);
  }
  onProgress({ quads: totalQuads, bytes });

  return {
    store,
    subjectOrder,
    quads,
    totalQuads,
    prefixes,
    format,
    errors,
    truncated,
    downloadTruncated,
    sourceLines,
    bytes,
  };
}

async function createParser({ contentType, sample, baseIRI, onQuad, onPrefix }) {
  const format = detectRdfFormat(contentType, sample);

  if (format === 'RDF/XML') {
    const { RdfXmlParser } = await import('rdfxml-streaming-parser');
    return streamAdapter(
      new RdfXmlParser({ baseIRI, strict: true, trackPosition: true }),
      format,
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
            throw new Error(`Remote JSON-LD contexts are disabled: ${url}`);
          },
        },
      }),
      format,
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
    format,
    async write(text) {
      listeners.data(text);
    },
    async end() {
      listeners.end();
    },
    destroy() {},
  };
}

function streamAdapter(parser, format, onQuad) {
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
    format,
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
