import { fetchDataverseResponse } from './dataverse.js';
import { DEFAULT_LIMITS } from './limits.js';
import { loadRdfStream, MAX_QUADS, MAX_VISIBLE_QUADS } from './load.js';
import { buildGraph } from './model.js';
import { queryOverview, summarizeOverview } from './overview.js';
import { createResourcePager, createSourceFinder, sourcePage } from './preview-pages.js';
import { createSparqlRunner } from './sparql-runner.js';
import { setTranslations, t } from './i18n.js';

const runSparql = createSparqlRunner();

const state = {
  store: null,
  overviewSummary: null,
  sourceLines: null,
  findSource: null,
  resourcePage: null,
  prefixes: null,
  subjectOrder: null,
  limits: DEFAULT_LIMITS,
  enableGraph: true,
  enableSparql: true,
};

self.onmessage = async ({ data }) => {
  switch (data.type) {
    case 'source-find':
      handleSourceFind(data);
      return;
    case 'source-page':
    case 'resource-page':
      handlePage(data);
      return;
    case 'sparql':
      await handleSparql(data);
      return;
    case 'overview':
      handleOverview(data);
      return;
    case 'full-graph':
      handleFullGraph(data);
      return;
    default:
      await initialize(data);
  }
};

function handleSourceFind({ type, requestId, query, index }) {
  try {
    if (!state.findSource) throw new Error(t('error.notReady'));
    self.postMessage({ type, requestId, result: state.findSource(query, index) });
  } catch (reason) {
    self.postMessage({
      type,
      requestId,
      error: errorMessage(reason, 'error.sourceSearchFailed'),
    });
  }
}

function handlePage({ type, requestId, page, filter, target }) {
  try {
    if (!state.store) throw new Error(t('error.notReady'));
    if (!Number.isSafeInteger(page) || page < 1) throw new Error(t('error.invalidPage'));
    const result = type === 'source-page'
      ? sourcePage(state.sourceLines, page, target)
      : (state.resourcePage ??= createResourcePager(
        state.store, state.prefixes, state.subjectOrder, state.limits.maxSearchLength,
      ))(page, filter, target);
    self.postMessage({ type, requestId, result });
  } catch (reason) {
    self.postMessage({
      type,
      requestId,
      error: errorMessage(reason, 'error.pageFailed'),
    });
  }
}

async function handleSparql({ requestId, query }) {
  try {
    if (!state.enableSparql) throw new Error(t('error.sparqlDisabled'));
    if (!state.store) throw new Error(t('error.storeNotReady'));
    const { result, error } = await runSparql(state.store, query, state.limits);
    if (error !== undefined) throw new Error(error);
    self.postMessage({ type: 'sparql', requestId, result });
  } catch (reason) {
    self.postMessage({
      type: 'sparql-error',
      requestId,
      message: errorMessage(reason, 'error.sparqlFailed'),
    });
  }
}

function handleOverview({ requestId, classId, propertyPath, allProperties, valueLimit }) {
  try {
    if (!state.store) throw new Error(t('error.storeNotReady'));
    state.overviewSummary ??= summarizeOverview(state.store);
    const facets = queryOverview(
      state.store, state.overviewSummary, classId, propertyPath, allProperties, valueLimit, state.subjectOrder,
    );
    self.postMessage({ type: 'overview', requestId, summary: state.overviewSummary, facets });
  } catch (reason) {
    self.postMessage({
      type: 'overview-error',
      requestId,
      message: errorMessage(reason, 'error.overviewFailed'),
    });
  }
}

function handleFullGraph({ requestId, quadLimit: requestedLimit }) {
  try {
    if (!state.enableGraph) throw new Error(t('error.graphDisabled'));
    const quadLimit = requestedLimit ?? MAX_VISIBLE_QUADS;
    if (!Number.isInteger(quadLimit) || quadLimit < MAX_VISIBLE_QUADS || quadLimit > MAX_QUADS) {
      throw new Error(t('error.graphQuadLimit', MAX_VISIBLE_QUADS, MAX_QUADS));
    }
    if (!state.store) throw new Error(t('error.storeNotReady'));
    const model = buildGraph(state.store, quadLimit);
    for (const node of model.nodes) node.term = node.term.toJSON();
    for (const edge of model.edges) edge.predicate = edge.predicate.toJSON();
    self.postMessage({ type: 'full-graph', model, quadLimit, requestId });
  } catch (reason) {
    self.postMessage({
      type: 'graph-error',
      requestId,
      message: errorMessage(reason, 'error.graphFailed'),
    });
  }
}

async function initialize(data) {
  if (data.i18n) setTranslations(data.i18n.locale, data.i18n.messages);
  try {
    state.limits = data.limits ?? DEFAULT_LIMITS;
    state.enableGraph = data.enableGraph !== false;
    state.enableSparql = data.enableSparql !== false;
    const { response, contentType, baseIRI, size } = await fetchDataverseResponse(data.search);
    self.postMessage({ type: 'metadata', contentType, size });
    const {
      store: loadedStore, sourceLines: loadedLines, subjectOrder: loadedOrder, ...result
    } = await loadRdfStream(response.body, {
      contentType,
      baseIRI,
      limits: state.limits,
      includeGraphPreview: state.enableGraph,
      onProgress: (progress) => self.postMessage({ type: 'progress', ...progress }),
    });
    state.store = loadedStore;
    state.sourceLines = loadedLines;
    state.findSource = createSourceFinder(state.sourceLines, state.limits.maxSearchLength);
    state.prefixes = result.prefixes;
    state.subjectOrder = loadedOrder;
    state.resourcePage = null;
    state.overviewSummary = null;
    self.postMessage({
      type: 'done',
      ...result,
      sourceLineCount: state.sourceLines.length,
      size: size ?? (result.downloadTruncated ? null : result.bytes),
    });
  } catch (error) {
    self.postMessage({
      type: 'error',
      message: errorMessage(error, 'error.loadFailed'),
    });
  }
}

function errorMessage(reason, fallbackKey) {
  return reason instanceof Error ? reason.message : t(fallbackKey);
}
