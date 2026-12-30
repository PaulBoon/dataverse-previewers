import { fetchDataverseResponse } from './dataverse.js';
import { DEFAULT_LIMITS } from './limits.js';
import { loadRdfStream, MAX_QUADS, MAX_VISIBLE_QUADS } from './load.js';
import { buildGraph } from './model.js';
import { queryOverview, summarizeOverview } from './overview.js';
import { createResourcePager, createSourceFinder, sourcePage } from './preview-pages.js';
import { createSparqlRunner } from './sparql-runner.js';
import { setTranslations, t } from './i18n.js';

const runSparql = createSparqlRunner();

let store;
let overviewSummary;
let sourceLines;
let findSource;
let resourcePage;
let prefixes;
let subjectOrder;
let limits = DEFAULT_LIMITS;
let enableGraph = true;
let enableSparql = true;

self.onmessage = async ({ data }) => {
  if (data.type === 'source-find') {
    const { type, requestId, query, index } = data;
    try {
      if (!findSource) throw new Error(t('error.notReady'));
      self.postMessage({ type, requestId, result: findSource(query, index) });
    } catch (reason) {
      self.postMessage({
        type,
        requestId,
        error: reason instanceof Error ? reason.message : t('error.sourceSearchFailed'),
      });
    }
    return;
  }
  if (data.type === 'source-page' || data.type === 'resource-page') {
    const { type, requestId, page, filter, target } = data;
    try {
      if (!store) throw new Error(t('error.notReady'));
      if (!Number.isSafeInteger(page) || page < 1) throw new Error(t('error.invalidPage'));
      const result = type === 'source-page'
        ? sourcePage(sourceLines, page, target)
        : (resourcePage ??= createResourcePager(store, prefixes, subjectOrder, limits.maxSearchLength))(page, filter, target);
      self.postMessage({ type, requestId, result });
    } catch (reason) {
      self.postMessage({
        type,
        requestId,
        error: reason instanceof Error ? reason.message : t('error.pageFailed'),
      });
    }
    return;
  }
  if (data.type === 'sparql') {
    try {
      if (!enableSparql) throw new Error(t('error.sparqlDisabled'));
      if (!store) throw new Error(t('error.storeNotReady'));
      const { result, error } = await runSparql(store, data.query, limits);
      if (error !== undefined) throw new Error(error);
      self.postMessage({ type: 'sparql', requestId: data.requestId, result });
    } catch (reason) {
      self.postMessage({
        type: 'sparql-error',
        requestId: data.requestId,
        message: reason instanceof Error ? reason.message : t('error.sparqlFailed'),
      });
    }
    return;
  }
  if (data.type === 'overview') {
    const { requestId, classId, propertyPath, allProperties, valueLimit } = data;
    try {
      if (!store) throw new Error(t('error.storeNotReady'));
      overviewSummary ??= summarizeOverview(store);
      const facets = queryOverview(store, overviewSummary, classId, propertyPath, allProperties, valueLimit, subjectOrder);
      self.postMessage({ type: 'overview', requestId, summary: overviewSummary, facets });
    } catch (reason) {
      self.postMessage({
        type: 'overview-error',
        requestId,
        message: reason instanceof Error ? reason.message : t('error.overviewFailed'),
      });
    }
    return;
  }
  if (data.type === 'full-graph') {
    try {
      if (!enableGraph) throw new Error(t('error.graphDisabled'));
      const quadLimit = data.quadLimit ?? MAX_VISIBLE_QUADS;
      if (!Number.isInteger(quadLimit) || quadLimit < MAX_VISIBLE_QUADS || quadLimit > MAX_QUADS) {
        throw new Error(t('error.graphQuadLimit', MAX_VISIBLE_QUADS, MAX_QUADS));
      }
      if (!store) throw new Error(t('error.storeNotReady'));
      const model = buildGraph(store, quadLimit);
      for (const node of model.nodes) node.term = node.term.toJSON();
      for (const edge of model.edges) edge.predicate = edge.predicate.toJSON();
      self.postMessage({ type: 'full-graph', model, quadLimit, requestId: data.requestId });
    } catch (reason) {
      self.postMessage({
        type: 'graph-error',
        requestId: data.requestId,
        message: reason instanceof Error ? reason.message : t('error.graphFailed'),
      });
    }
    return;
  }
  if (data.i18n) setTranslations(data.i18n.locale, data.i18n.messages);
  try {
    limits = data.limits ?? DEFAULT_LIMITS;
    enableGraph = data.enableGraph !== false;
    enableSparql = data.enableSparql !== false;
    const { response, contentType, baseIRI, size } = await fetchDataverseResponse(data.search);
    self.postMessage({ type: 'metadata', contentType, size });
    const {
      store: loadedStore, sourceLines: loadedLines, subjectOrder: loadedOrder, ...result
    } = await loadRdfStream(response.body, {
      contentType,
      baseIRI,
      limits,
      includeGraphPreview: enableGraph,
      onProgress: (progress) => self.postMessage({ type: 'progress', ...progress }),
    });
    store = loadedStore;
    sourceLines = loadedLines;
    findSource = createSourceFinder(sourceLines, limits.maxSearchLength);
    prefixes = result.prefixes;
    subjectOrder = loadedOrder;
    resourcePage = undefined;
    overviewSummary = undefined;
    self.postMessage({
      type: 'done',
      ...result,
      sourceLineCount: sourceLines.length,
      size: size ?? (result.downloadTruncated ? null : result.bytes),
    });
  } catch (error) {
    self.postMessage({
      type: 'error',
      message: error instanceof Error ? error.message : t('error.loadFailed'),
    });
  }
};
