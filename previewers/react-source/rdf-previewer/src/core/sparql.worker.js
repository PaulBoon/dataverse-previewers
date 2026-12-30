import { DataFactory, Store } from 'n3';
import { executeSparql } from './sparql.js';
import { setTranslations, t } from './i18n.js';

let store;

self.onmessage = async ({ data: { query, quads, maxSparqlQueryLength, i18n } }) => {
  if (i18n) setTranslations(i18n.locale, i18n.messages);
  try {
    if (quads) {
      store = new Store();
      for (const quad of quads) store.addQuad(DataFactory.fromQuad(quad));
    }
    if (!store) throw new Error(t('error.storeNotReady'));
    self.postMessage({ result: await executeSparql(store, query, undefined, maxSparqlQueryLength) });
  } catch (reason) {
    self.postMessage({ error: reason instanceof Error ? reason.message : t('error.sparqlFailed') });
  }
};
