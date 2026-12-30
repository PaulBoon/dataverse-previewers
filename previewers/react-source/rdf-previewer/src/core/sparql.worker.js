import { DataFactory, Store } from 'n3';
import { executeSparql } from './sparql.js';

let store;

self.onmessage = async ({ data: { query, quads, maxSparqlQueryLength } }) => {
  try {
    if (quads) {
      store = new Store();
      for (const quad of quads) store.addQuad(DataFactory.fromQuad(quad));
    }
    if (!store) throw new Error('The RDF Store is not ready.');
    self.postMessage({ result: await executeSparql(store, query, undefined, maxSparqlQueryLength) });
  } catch (reason) {
    self.postMessage({ error: reason instanceof Error ? reason.message : 'Could not execute the SPARQL query.' });
  }
};
