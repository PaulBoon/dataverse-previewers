import assert from 'node:assert/strict';
import test from 'node:test';
import { readFileSync } from 'node:fs';
import { once } from 'node:events';
import { Worker } from 'node:worker_threads';
import { DataFactory } from 'n3';

import {
  loadRdfStream, MAX_QUADS, MAX_VISIBLE_QUADS,
} from './load.js';
import { messagesFrom, setTranslations } from './i18n.js';

const english = messagesFrom(JSON.parse(readFileSync(new URL('../public/rdf-i18n-en.json', import.meta.url), 'utf8')));
setTranslations('en', english);

const encoder = new TextEncoder();
const PREVIEW_BYTES = 25 * 1024 * 1024;

function textStream(...chunks) {
  return new ReadableStream({
    start(controller) {
      for (const chunk of chunks) controller.enqueue(encoder.encode(chunk));
      controller.close();
    },
  });
}

function sourceMiB() {
  return encoder.encode(`#${'\u00e9'.repeat(511)}\n`.repeat(1024));
}

test('enforces configured download and Store limits independently', async () => {
  const result = await loadRdfStream(textStream(
    '<urn:a> <urn:p> <urn:o> .\n<urn:b> <urn:p> <urn:o> .\n',
    '# trailing source\n'.repeat(60_000),
  ), { limits: { maxDownloadMiB: 1, maxQuads: 1 } });

  assert.equal(result.bytes, 1024 * 1024);
  assert.equal(result.totalQuads, 1);
  assert.equal(result.truncated, true);
  assert.equal(result.downloadTruncated, true);
});

test('keeps RDF and Source available without preparing the Graph preview', async () => {
  const source = '<urn:a> <urn:p> <urn:o> .';
  const result = await loadRdfStream(textStream(source), { includeGraphPreview: false });

  assert.equal(result.store.size, 1);
  assert.equal(result.totalQuads, 1);
  assert.deepEqual(result.sourceLines, [source]);
  assert.deepEqual(result.quads, []);
});

function oversizedStream(prefix, tail, bytesOverLimit = 1) {
  const bytes = new Uint8Array(PREVIEW_BYTES + bytesOverLimit).fill(0x20);
  const ending = encoder.encode(tail);
  bytes.set(encoder.encode(prefix));
  bytes.set(ending, bytes.length - ending.byteLength);
  let sent = false;
  let cancelled = false;
  const stream = new ReadableStream({
    pull(controller) {
      assert.equal(sent, false, 'the loader should not read past the oversized chunk');
      sent = true;
      controller.enqueue(bytes);
    },
    cancel() {
      cancelled = true;
    },
  }, { highWaterMark: 0 });
  return { stream, get cancelled() { return cancelled; } };
}

test('streams RDF/XML with base-relative IRIs and format metadata', async () => {
  const source = `<?xml version="1.0"?>
<rdf:RDF xmlns:rdf="http://www.w3.org/1999/02/22-rdf-syntax-ns#"
         xmlns:ex="https://example.org/vocab#">
  <rdf:Description rdf:about="resource">
    <ex:name xml:lang="en">Ada</ex:name>
  </rdf:Description>
</rdf:RDF>`;
  const result = await loadRdfStream(textStream(source), {
    contentType: 'application/rdf+xml',
    baseIRI: 'https://example.org/data/file.rdf',
  });

  assert.deepEqual(result.errors, []);
  assert.equal(result.format, 'RDF/XML');
  assert.equal(result.totalQuads, 1);
  assert.equal(result.quads[0].subject.value, 'https://example.org/data/resource');
  assert.equal(result.quads[0].object.value, 'Ada');
  assert.equal(result.quads[0].object.language, 'en');
});

test('streams JSON-LD and sniffs the format when the MIME type is generic', async () => {
  const source = `{
    "@context": {
      "ex": "https://example.org/vocab#"
    },
    "@id": "resource",
    "ex:name": "Ada",
    "ex:score": {
      "@value": 7,
      "@type": "http://www.w3.org/2001/XMLSchema#integer"
    }
  }`;
  const result = await loadRdfStream(textStream(' \n', source.slice(0, 17), source.slice(17)), {
    contentType: 'application/octet-stream',
    baseIRI: 'https://example.org/data/file.jsonld',
  });

  assert.deepEqual(result.errors, []);
  assert.equal(result.format, 'JSON-LD');
  assert.equal(result.totalQuads, 2);
  assert.equal(result.quads[0].subject.value, 'https://example.org/data/resource');
  assert.ok(result.quads.some(({ object }) => object.value === '7'));
});

test('keeps RDF text in Turtle IRIs and literals under a generic MIME type', async () => {
  for (const source of [
    '<https://example.org/RDF-data> <https://example.org/p> "v" .',
    '<urn:a> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <urn:C> .',
    '<urn:a> <urn:p> "RDF" .',
  ]) {
    const result = await loadRdfStream(textStream(source), { contentType: 'application/octet-stream' });
    assert.deepEqual(result.errors, [], source);
    assert.equal(result.format, 'Turtle', source);
    assert.equal(result.totalQuads, 1, source);
  }
});

test('resolves comment-like Turtle IRIs rather than treating them as XML', async () => {
  for (const [source, iri] of [
    ['<!--notes> <urn:p> <urn:o> .', '!--notes'],
    ['<!--notes--> <urn:p> <urn:o> .', '!--notes--'],
    ['<!--notes> <urn:p> "--><rdf:RDF xmlns" .', '!--notes'],
  ]) {
    const result = await loadRdfStream(textStream('<!--', source.slice(4)), {
      contentType: 'application/octet-stream',
      baseIRI: 'https://example.org/data/file.ttl',
    });
    assert.equal(result.format, 'Turtle');
    assert.deepEqual(result.errors, []);
    assert.equal(result.totalQuads, 1);
    assert.equal(result.quads[0].subject.value, `https://example.org/data/${iri}`);
  }
});

test('waits for a complete RDF/XML opening across stream and parser chunk boundaries', async () => {
  const rdf = 'xmlns:rdf="http://www.w3.org/1999/02/22-rdf-syntax-ns#" xmlns:ex="https://example.org/"';
  const description = '<rdf:Description rdf:about="urn:a"><ex:p>v</ex:p></rdf:Description>';
  const root = `<rdf:RDF ${rdf}>${description}</rdf:RDF>`;
  for (const chunks of [
    ['<rdf:RDF', root.slice(8)],
    ['<?xml', ' version="1.0"?>\n', root],
    ['\uFEFF\n', '<', 'rdf:', 'RDF\n', `  ${rdf}>${description}</rdf:RDF>`],
    ['<!--exported-->\n', '<!-- dataset -->\n', root],
    [`<!--${'x'.repeat(10_000)}-->\n${root}`],
    ['<!--a>b "test"-->\n', root],
    ['<?data?>\n', root],
    ['<!DOCTYPE rdf:RDF>\n', root],
  ]) {
    const result = await loadRdfStream(textStream(...chunks), { contentType: 'application/octet-stream' });
    assert.deepEqual(result.errors, []);
    assert.equal(result.format, 'RDF/XML');
    assert.equal(result.totalQuads, 1);
    assert.equal(result.quads[0].object.value, 'v');
    assert.equal(result.sourceLines.join('\n'), chunks.join('').replace(/^\uFEFF/, ''));
  }

  const typed = await loadRdfStream(textStream('<ex:Thing', ` ${rdf} rdf:about="urn:a"><ex:p>v</ex:p></ex:Thing>`));
  assert.deepEqual(typed.errors, []);
  assert.equal(typed.format, 'RDF/XML');
  assert.equal(typed.totalQuads, 2);
});

test('parses an undecided prefix at EOF rather than dropping it', async () => {
  const result = await loadRdfStream(textStream('\n', '<urn:unfinished'));
  assert.equal(result.format, 'Turtle');
  assert.equal(result.errors.length, 1);
  assert.equal(result.errors[0].line, 2);
  assert.deepEqual(result.sourceLines, ['', '<urn:unfinished']);
});

test('bounds format sniffing without limiting explicitly typed input', async () => {
  const padding = ' '.repeat(65_535);
  const json = '{"@id":"urn:s","urn:p":"value"}';
  const within = await loadRdfStream(textStream(padding, json));
  assert.equal(within.format, 'JSON-LD');
  assert.equal(within.totalQuads, 1);

  const beyond = await loadRdfStream(textStream(padding, ' ' + json));
  assert.equal(beyond.format, 'Turtle');
  assert.equal(beyond.errors.length, 1);
  assert.deepEqual(beyond.sourceLines, [padding + ' ' + json]);

  const explicit = await loadRdfStream(textStream(padding, ' ' + json), { contentType: 'application/ld+json' });
  assert.equal(explicit.format, 'JSON-LD');
  assert.equal(explicit.totalQuads, 1);
  assert.deepEqual(explicit.errors, []);
});

test('reports the exact source line for RDF/XML property and XML syntax errors', async () => {
  const start = `<?xml version="1.0"?>
<rdf:RDF xmlns:rdf="http://www.w3.org/1999/02/22-rdf-syntax-ns#">
  <rdf:Description rdf:about="urn:a">
`;
  for (const ending of [
    '    <rdf:about>invalid</rdf:about>\n  </rdf:Description>\n</rdf:RDF>',
    '</rdf:RDF>',
  ]) {
    const xml = await loadRdfStream(textStream(start, ending), { contentType: 'application/rdf+xml' });
    assert.equal(xml.errors.length, 1);
    assert.equal(xml.errors[0].line, 4, xml.errors[0].message);
  }
});

test('reports malformed JSON-LD as a parse diagnostic', async () => {
  const json = await loadRdfStream(textStream('{"@context": {'), {
    contentType: 'application/ld+json',
  });
  assert.equal(json.errors.length, 1);
  assert.ok(json.errors[0].line >= 1);
});

test('does not fetch remote JSON-LD contexts', async () => {
  const result = await loadRdfStream(textStream(JSON.stringify({
    '@context': 'https://attacker.example/context.jsonld',
    '@id': 'https://example.org/resource',
    name: 'Ada',
  })), { contentType: 'application/ld+json' });

  assert.equal(result.totalQuads, 0);
  assert.equal(result.errors.length, 1);
  assert.match(result.errors[0].message, /Remote JSON-LD contexts are disabled/);
});

test('streams split UTF-8, prefixes, literals, blank nodes and named graphs without losing term types', async () => {
  const text = '@prefix ex: <https://example.org/> .\n'
    + 'ex:graph { ex:a ex:p "café"@fr; ex:q _:b . _:b ex:p "7"^^ex:number . }';
  const bytes = encoder.encode(text);
  const split = bytes.indexOf(0xc3) + 1;
  const stream = new ReadableStream({
    start(controller) {
      controller.enqueue(bytes.slice(0, split));
      controller.enqueue(bytes.slice(split));
      controller.close();
    },
  });
  const result = await loadRdfStream(stream, { contentType: 'application/trig' });
  const quads = structuredClone(result.quads).map((quad) => DataFactory.fromQuad(quad));
  assert.deepEqual(result.errors, []);
  assert.equal(result.totalQuads, 3);
  assert.equal(result.sourceLines.join('\n'), text);
  assert.equal(result.prefixes.ex, 'https://example.org/');
  assert.equal(quads[0].object.value, 'café');
  assert.equal(quads[0].object.language, 'fr');
  assert.equal(quads[0].graph.value, 'https://example.org/graph');
  assert.equal(quads[1].object.termType, 'BlankNode');
  assert.equal(quads[2].object.datatype.value, 'https://example.org/number');
});

test('stops parsing at the Store limit but keeps reading the full source', async () => {
  let next = 0;
  let cancelled = false;
  const progress = [];
  const stream = new ReadableStream({
    pull(controller) {
      if (next >= MAX_QUADS + 500) {
        controller.close();
        return;
      }
      const start = next;
      let chunk = '';
      for (; next < start + 500; next++) {
        chunk += `<urn:s${next}> <urn:p> "${next}" .\n`;
      }
      controller.enqueue(encoder.encode(chunk));
    },
    cancel() {
      cancelled = true;
    },
  }, { highWaterMark: 0 });
  const result = await loadRdfStream(stream, {
    contentType: 'application/n-triples',
    onProgress: (value) => progress.push(value),
  });
  assert.equal(cancelled, false);
  assert.equal(next, MAX_QUADS + 500);
  assert.equal(result.totalQuads, MAX_QUADS);
  assert.equal(result.store.size, MAX_QUADS);
  assert.equal(result.quads.length, MAX_VISIBLE_QUADS);
  assert.equal(result.quads[0].subject.value, 'urn:s0');
  assert.equal(result.quads.at(-1).subject.value, 'urn:s9999');
  assert.equal(result.truncated, true);
  assert.equal(result.sourceLines.length, MAX_QUADS + 501);
  assert.match(result.sourceLines.at(-2), /200499/);
  assert.deepEqual(result.errors, []);
  assert.equal(progress[0].quads, 0);
  assert.equal(progress.at(-1).quads, MAX_QUADS);
});

test('loading worker defaults to 10,000 graph quads and honors larger limits without refetching', { timeout: 10_000 }, async (t) => {
  const source = Array.from({ length: MAX_VISIBLE_QUADS + 1 }, (_, index) => (
    `<https://example.org/s${index}> <https://example.org/p> <https://example.org/o> .`
  )).join('\n');
  const worker = new Worker(`
    const { parentPort, workerData } = require('node:worker_threads');
    let fetchCount = 0;
    globalThis.fetch = async () => {
      fetchCount++;
      return new Response(workerData.source, { headers: { 'Content-Type': 'text/turtle' } });
    };
    globalThis.self = {
      postMessage: (data) => parentPort.postMessage({ ...data, fetchCount }),
      importScripts: () => {},
    };
    import(workerData.module).then(() => {
      parentPort.on('message', (data) => self.onmessage({ data }));
      self.onmessage({ data: { search: '?siteUrl=https://example.org&fileid=1', i18n: workerData.i18n } });
    });
  `, {
    eval: true,
    workerData: {
      module: new URL('./rdf.worker.js', import.meta.url).href,
      source,
      i18n: { locale: 'en', messages: english },
    },
  });
  t.after(() => worker.terminate());
  const loaded = await new Promise((resolve, reject) => {
    worker.on('error', reject);
    worker.on('message', (data) => {
      if (data.type === 'done') resolve(data);
      if (data.type === 'error') reject(new Error(data.message));
    });
  });
  assert.equal(loaded.quads.length, MAX_VISIBLE_QUADS);
  assert.equal(loaded.totalQuads, MAX_VISIBLE_QUADS + 1);
  assert.equal('store' in loaded, false);
  assert.equal('sourceLines' in loaded, false);
  assert.equal(loaded.sourceLineCount, MAX_VISIBLE_QUADS + 1);
  assert.equal(loaded.quads.some((quad) => quad.subject.value.endsWith('/s10000')), false);

  const overviewResponse = once(worker, 'message');
  worker.postMessage({ type: 'overview', classId: null, propertyPath: [], requestId: 'overview' });
  const [overview] = await overviewResponse;
  assert.equal(overview.type, 'overview');
  assert.equal(overview.requestId, 'overview');
  assert.equal(overview.summary.subjects, MAX_VISIBLE_QUADS + 1);
  assert.equal(overview.facets.properties[0].count, MAX_VISIBLE_QUADS + 1);
  assert.equal(overview.fetchCount, 1);

  for (const [target, start, count] of [[10_000, 0, 10_000], [10_001, 10_000, 1]]) {
    const response = once(worker, 'message');
    worker.postMessage({ type: 'source-page', page: 1, target, requestId: 'source' });
    const [sourcePage] = await response;
    assert.equal(sourcePage.type, 'source-page');
    assert.equal(sourcePage.requestId, 'source');
    assert.equal(sourcePage.result.start, start);
    assert.equal(sourcePage.result.lines.length, count);
    assert.match(sourcePage.result.lines.at(-1), new RegExp(`/s${target - 1}>`));
    assert.equal(sourcePage.fetchCount, 1);
  }

  for (const [index, page, line] of [[0, 1, 1_001], [1, 2, 10_001], [0, 1, 1_001]]) {
    const response = once(worker, 'message');
    worker.postMessage({ type: 'source-find', query: '/S1000', index, requestId: 'find' });
    const [found] = await response;
    assert.equal(found.type, 'source-find');
    assert.equal(found.requestId, 'find');
    assert.equal(found.result.count, 2);
    assert.equal(found.result.index, index);
    assert.deepEqual(found.result.match, { page, line, start: 20, length: 6 });
    assert.equal(found.fetchCount, 1);
  }

  const response = once(worker, 'message');
  worker.postMessage({
    type: 'resource-page', page: 1, filter: '', target: 'https://example.org/s10000', requestId: 'resource',
  });
  const [lastResource] = await response;
  assert.equal(lastResource.type, 'resource-page');
  assert.equal(lastResource.requestId, 'resource');
  assert.equal(lastResource.result.start, MAX_VISIBLE_QUADS);
  assert.equal(lastResource.result.groups[0].term.value, 'https://example.org/s10000');
  assert.equal(lastResource.result.total, MAX_VISIBLE_QUADS + 1);
  assert.equal(lastResource.fetchCount, 1);

  for (const [requestId, quadLimit] of [undefined, MAX_VISIBLE_QUADS + 1, MAX_QUADS, MAX_VISIBLE_QUADS].entries()) {
    const response = once(worker, 'message');
    worker.postMessage({ type: 'full-graph', quadLimit, requestId });
    const [result] = await response;
    const expectedQuads = Math.min(quadLimit ?? MAX_VISIBLE_QUADS, loaded.totalQuads);
    assert.equal(result.type, 'full-graph');
    assert.equal(result.requestId, requestId);
    assert.equal(result.quadLimit, quadLimit ?? MAX_VISIBLE_QUADS);
    assert.equal(result.fetchCount, 1);
    assert.equal(result.model.edges.length, expectedQuads);
    assert.equal(result.model.nodes.some((node) => (
      node.term.value === 'https://example.org/s10000'
    )), expectedQuads > MAX_VISIBLE_QUADS);
    assert.equal(result.model.edges.at(-1).predicate.value, 'https://example.org/p');
  }
  for (const quadLimit of [MAX_VISIBLE_QUADS - 1, MAX_QUADS + 1, 25_000.5]) {
    const response = once(worker, 'message');
    worker.postMessage({ type: 'full-graph', quadLimit, requestId: 'invalid' });
    const [result] = await response;
    assert.equal(result.type, 'graph-error');
    assert.equal(result.requestId, 'invalid');
    assert.match(result.message, /graph quad limit must be an integer between/);
  }
});

test('stops within a chunk at the limit without parsing a malformed remainder', async () => {
  let text = '<urn:s> <urn:p> ';
  text += Array.from({ length: MAX_QUADS + 1 }, (_, index) => `"${index}"`).join(', ');
  text += '; invalid RDF';
  const result = await loadRdfStream(textStream(text));
  assert.equal(result.totalQuads, MAX_QUADS);
  assert.equal(result.quads.length, MAX_VISIBLE_QUADS);
  assert.equal(result.truncated, true);
  assert.deepEqual(result.errors, []);
  assert.equal(result.sourceLines[0], text);
});

test('deduplicates stored and displayed quads while preserving first occurrence order', async () => {
  const first = '<urn:a> <urn:p> <urn:b> .\n';
  const second = '<urn:c> <urn:p> <urn:d> .\n';
  const result = await loadRdfStream(textStream(first, second, first));
  assert.equal(result.totalQuads, 2);
  assert.equal(result.quads.length, 2);
  assert.equal(result.quads[1].subject.value, 'urn:c');
  assert.equal(result.truncated, false);
});

test('reports original line numbers for syntax errors deep in the source', async () => {
  const result = await loadRdfStream(textStream(
    '# comment\n'.repeat(10_002),
    '<urn:s> <urn:p> "unterminated',
  ));
  assert.equal(result.errors.length, 1);
  assert.ok(result.errors[0].line > 10_000);
  assert.equal(result.truncated, false);
  assert.match(result.sourceLines.at(-1), /unterminated/);
});

test('keeps downloading source after a syntax error without parsing the remainder', async () => {
  const result = await loadRdfStream(textStream('invalid RDF .\n', '<urn:s> <urn:p> <urn:o> .'));
  assert.equal(result.errors.length, 1);
  assert.deepEqual(result.sourceLines, ['invalid RDF .', '<urn:s> <urn:p> <urn:o> .']);
  assert.equal(result.totalQuads, 0);
  assert.equal(result.truncated, false);
});

test('retains the complete text of source lines over 1 MB', async () => {
  const text = `<urn:s> <urn:p> "${'x'.repeat(1_000_100)}" .`;
  const result = await loadRdfStream(textStream(text));
  assert.equal(result.sourceLines[0], text);
  assert.equal(result.totalQuads, 1);
  assert.deepEqual(result.errors, []);
});

test('accepts a source stream of exactly 25 MiB', async () => {
  const chunk = sourceMiB();
  let remaining = 25;
  const stream = new ReadableStream({
    pull(controller) {
      if (remaining-- === 0) controller.close();
      else controller.enqueue(chunk);
    },
  });
  const result = await loadRdfStream(stream, { contentType: 'text/turtle' });
  assert.equal(result.bytes, PREVIEW_BYTES);
  assert.equal(result.downloadTruncated, false);
  assert.equal(result.sourceLines.length, 25 * 1024 + 1);
  assert.deepEqual(result.errors, []);
});

test('keeps Turtle quads and source within the cap without flushing a cut UTF-8 literal', async () => {
  const ending = '\u00e9" .\n<urn:later> <urn:p> "omitted" .';
  const input = oversizedStream(
    '# Turtle\n',
    `\n<urn:s> <urn:p> "kept" .\n<urn:cut> <urn:p> "caf${ending}`,
    encoder.encode(ending).byteLength - 1,
  );
  const result = await loadRdfStream(input.stream, { contentType: 'text/turtle' });

  assert.equal(input.cancelled, true);
  assert.equal(input.stream.locked, false);
  assert.equal(result.bytes, PREVIEW_BYTES);
  assert.equal(result.downloadTruncated, true);
  assert.equal(result.truncated, false);
  assert.deepEqual(result.errors, []);
  assert.deepEqual(result.quads.map(({ object }) => object.value), ['kept']);
  assert.equal(result.sourceLines.at(-1), '<urn:cut> <urn:p> "caf');
});

test('keeps completed RDF/XML quads when the cutoff leaves XML elements open', async () => {
  const input = oversizedStream(
    '<rdf:RDF xmlns:rdf="http://www.w3.org/1999/02/22-rdf-syntax-ns#" xmlns:ex="urn:ex:">\n',
    '\n<rdf:Description rdf:about="urn:s"><ex:p>kept</ex:p><ex:p>cut',
  );
  const result = await loadRdfStream(input.stream, { contentType: 'application/rdf+xml' });

  assert.equal(result.downloadTruncated, true);
  assert.deepEqual(result.errors, []);
  assert.deepEqual(result.quads.map(({ object }) => object.value), ['kept']);
});

test('cancels one byte over 25 MiB even after a syntax error stopped parsing', async () => {
  const input = oversizedStream('invalid RDF .\n', '\n!');
  const result = await loadRdfStream(input.stream);

  assert.equal(input.cancelled, true);
  assert.equal(result.downloadTruncated, true);
  assert.equal(result.errors.length, 1);
  assert.equal(result.errors[0].line, 1);
});

test('rejects oversized JSON-LD detected under a generic content type', async () => {
  const input = oversizedStream('{"@id":"urn:s",', '"@context":{}}');
  await assert.rejects(
    loadRdfStream(input.stream, { contentType: 'application/octet-stream' }),
    /JSON-LD file exceeds the 25 MiB preview download limit.*Download the original file/,
  );
  assert.equal(input.cancelled, true);
});

test('accepts empty input and reports final syntax errors instead of truncation', async () => {
  const empty = await loadRdfStream(textStream());
  assert.equal(empty.totalQuads, 0);
  assert.deepEqual(empty.errors, []);
  const invalid = await loadRdfStream(textStream('<urn:s> <urn:p> "unfinished'));
  assert.equal(invalid.errors.length, 1);
  assert.equal(invalid.truncated, false);
});

test('surfaces interrupted downloads and releases the reader', async () => {
  const stream = new ReadableStream({
    pull(controller) {
      controller.error(new Error('Connection interrupted'));
    },
  });
  await assert.rejects(loadRdfStream(stream), /Connection interrupted/);
  assert.equal(stream.locked, false);
});
