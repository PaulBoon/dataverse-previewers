import { DEFAULT_LIMITS, validateSparqlQuery } from './limits.js';
import { getTranslations, t } from './i18n.js';

export function createSparqlRunner(
  createWorker = () => new Worker(new URL('./sparql.worker.js', import.meta.url), { type: 'module' }),
) {
  let worker;
  let running = false;

  return async (store, query, limits = DEFAULT_LIMITS) => {
    const { maxSparqlQueryLength, sparqlTimeoutSeconds } = limits;
    validateSparqlQuery(query, maxSparqlQueryLength);
    if (running) throw new Error(t('error.sparqlBusy'));
    const needsStore = !worker;
    const activeWorker = worker ??= createWorker();
    running = true;
    let timer;
    try {
      return await new Promise((resolve, reject) => {
        const timeout = sparqlTimeoutSeconds * 1_000;
        const deadline = performance.now() + timeout;
        const expire = () => reject(new Error(t('error.sparqlTimeout', sparqlTimeoutSeconds)));

        activeWorker.onmessage = ({ data }) => {
          if (performance.now() >= deadline) expire();
          else resolve(data);
        };
        activeWorker.onerror = () => reject(new Error(t('error.sparqlWorkerFailed')));
        activeWorker.onmessageerror = () => reject(new Error(t('error.sparqlWorkerUnreadable')));
        timer = setTimeout(expire, timeout);
        const request = { query, maxSparqlQueryLength };
        if (needsStore) {
          request.quads = Array.from(store, (quad) => quad.toJSON());
          request.i18n = getTranslations();
        }
        activeWorker.postMessage(request);
      });
    } catch (reason) {
      // Stop execution even when the query worker is too busy to receive messages.
      activeWorker.terminate();
      worker = undefined;
      throw reason;
    } finally {
      clearTimeout(timer);
      activeWorker.onmessage = null;
      activeWorker.onerror = null;
      activeWorker.onmessageerror = null;
      running = false;
    }
  };
}
