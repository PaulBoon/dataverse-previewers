import { DataFactory, Parser, Store } from 'n3';

import { commonPrefixes, detectRdfFormat, diagnosticFromError } from './parse.js';

export const MAX_QUADS = 200_000;
export const MAX_VISIBLE_QUADS = 10_000;
export const MAX_SOURCE_CHARS = 1_000_000;
export const MAX_SOURCE_LINES = 10_000;
const CHUNK_CHARS = 8_192;

export async function loadRdfStream(
  stream,
  { contentType = '', baseIRI = '', onProgress = () => {} } = {},
) {
  const store = new Store();
  const quads = [];
  const prefixes = { ...commonPrefixes };
  const errors = [];
  const reader = stream.getReader();
  const decoder = new TextDecoder();
  let parser;
  let format;
  let source = '';
  let sourceLines = 1;
  let sourceTruncated = false;
  let truncated = false;
  let totalQuads = 0;
  let bytes = 0;
  let finished = false;
  let lastProgress = 0;

  function onQuad(quad) {
    if (truncated) return;
    const normalized = DataFactory.fromQuad(quad);
    if (!store.addQuad(normalized)) return;
    totalQuads++;
    if (quads.length < MAX_VISIBLE_QUADS) quads.push(normalized.toJSON());
    if (totalQuads === MAX_QUADS) truncated = true;
  }

  function onPrefix(prefix, term) {
    prefixes[prefix] = term.value;
  }

  async function write(text) {
    for (let offset = 0; offset < text.length && !errors.length && !truncated; offset += CHUNK_CHARS) {
      const chunk = text.slice(offset, offset + CHUNK_CHARS);
      if (!sourceTruncated && totalQuads < MAX_VISIBLE_QUADS && source.length < MAX_SOURCE_CHARS
        && sourceLines <= MAX_SOURCE_LINES) {
        const remaining = chunk.slice(0, MAX_SOURCE_CHARS - source.length);
        const lines = remaining.split('\n');
        const kept = lines.slice(0, MAX_SOURCE_LINES - sourceLines + 1).join('\n');
        source += kept;
        sourceLines += kept.split('\n').length - 1;
        if (kept.length < chunk.length) sourceTruncated = true;
      } else {
        sourceTruncated = true;
      }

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
    while (!errors.length && !truncated) {
      const { value, done } = await reader.read();
      if (done) {
        finished = true;
        await write(decoder.decode());
        if (!parser) {
          parser = await createParser({
            contentType,
            sample: '',
            baseIRI,
            onQuad,
            onPrefix,
          });
          format = parser.format;
        }
        if (!truncated) await parser.end();
        break;
      }
      bytes += value.byteLength;
      await write(decoder.decode(value, { stream: true }));
      const now = Date.now();
      if (now - lastProgress >= 100) {
        onProgress({ quads: totalQuads, bytes });
        lastProgress = now;
      }
    }
  } catch (error) {
    errors.push(diagnosticFromError(error));
  } finally {
    try {
      if (!finished) {
        if (errors.length) sourceTruncated = true;
        await reader.cancel();
      }
    } finally {
      reader.releaseLock();
      parser?.destroy();
    }
  }
  onProgress({ quads: totalQuads, bytes });

  return {
    store,
    quads,
    totalQuads,
    prefixes,
    format: format ?? detectRdfFormat(contentType),
    errors,
    truncated,
    source,
    sourceTruncated,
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
