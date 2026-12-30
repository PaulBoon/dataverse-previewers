import assert from 'node:assert/strict';
import test from 'node:test';
import { readFileSync } from 'node:fs';
import { DataFactory, Store } from 'n3';

import { executeSparql } from './sparql.js';
import { createSparqlRunner } from './sparql-runner.js';
import { messagesFrom, setTranslations } from './i18n.js';

const english = messagesFrom(JSON.parse(readFileSync(new URL('../public/rdf-i18n-en.json', import.meta.url), 'utf8')));
setTranslations('en', english);

const subject = DataFactory.namedNode('https://example.org/a');
const predicate = DataFactory.namedNode('https://example.org/p');
const store = new Store([
  DataFactory.quad(subject, predicate, DataFactory.literal('one')),
  DataFactory.quad(subject, predicate, DataFactory.literal('two')),
]);

test('executes SPARQL bindings and ASK queries against an RDF Store', async () => {
  const bindings = await executeSparql(store, 'SELECT ?value WHERE { ?s <https://example.org/p> ?value }');
  assert.equal(bindings.type, 'bindings');
  assert.deepEqual(bindings.variables, ['value']);
  assert.deepEqual(
    bindings.rows.map(([term]) => term.value).sort(),
    ['one', 'two'],
  );

  const asked = await executeSparql(store, 'ASK { ?s <https://example.org/p> "one" }');
  assert.deepEqual(asked, { type: 'boolean', value: true });
});

test('serializes constructed quads and bounds large results', async () => {
  const constructed = await executeSparql(
    store,
    'CONSTRUCT { ?s ?p ?o } WHERE { ?s ?p ?o }',
    1,
  );
  assert.equal(constructed.type, 'quads');
  assert.equal(constructed.rows.length, 1);
  assert.equal(constructed.truncated, true);
  assert.equal(constructed.rows[0].predicate.termType, 'NamedNode');
});

test('rejects empty and invalid SPARQL', async () => {
  await assert.rejects(executeSparql(store, '   '), /Enter a SPARQL query/);
  await assert.rejects(executeSparql(store, 'SELECT WHERE {'), /invalid|Unexpected|Parse/i);
});

test('accepts a SPARQL query at the length limit and rejects one character more', async () => {
  const query = 'ASK { ?s ?p ?o } #'.padEnd(32_768, ' ');
  assert.deepEqual(await executeSparql(store, query), { type: 'boolean', value: true });
  await assert.rejects(executeSparql(store, `${query} `), /SPARQL queries are limited to/);
});

test('terminates a timed-out SPARQL worker and allows another query on the same Store', async (t) => {
  const timer = t.mock.method(globalThis, 'setTimeout', () => {});
  const workers = [];
  const run = createSparqlRunner(() => {
    const worker = { postMessage: t.mock.fn(), terminate: t.mock.fn() };
    workers.push(worker);
    return worker;
  });
  const query = 'ASK { ?s ?p ?o }';

  const limits = { maxSparqlQueryLength: 25, sparqlTimeoutSeconds: 2 };
  await assert.rejects(run(store, query.padEnd(26), limits), /limited to 25 characters/);
  const pending = run(store, query, limits);
  const timedOut = assert.rejects(pending, /timed out after 2 seconds/);
  const [expire, delay] = timer.mock.calls[0].arguments;
  assert.equal(delay, 2_000);
  expire();
  await timedOut;
  assert.equal(workers[0].terminate.mock.callCount(), 1);

  const retry = run(store, query, limits);
  const [request] = workers[1].postMessage.mock.calls[0].arguments;
  assert.equal(request.maxSparqlQueryLength, 25);
  assert.deepEqual(request.quads.map(({ object }) => object.value), ['one', 'two']);
  const result = { type: 'boolean', value: true };
  workers[1].onmessage({ data: { result } });
  assert.deepEqual(await retry, { result });
});
