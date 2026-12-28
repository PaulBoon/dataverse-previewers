import assert from 'node:assert/strict';
import test from 'node:test';
import { DataFactory, Store } from 'n3';

import { executeSparql } from './sparql.js';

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
