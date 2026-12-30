import { fetchDataverseResponse } from './dataverse.js';
import { DEFAULT_LIMITS } from './limits.js';
import { loadRdfStream, MAX_QUADS, MAX_VISIBLE_QUADS } from './load.js';
import { buildGraph } from './model.js';
import { queryOverview, summarizeOverview } from './overview.js';
import { createResourcePager, createSourceFinder, sourcePage } from './preview-pages.js';
import { createSparqlRunner } from './sparql-runner.js';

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
      if (!findSource) throw new Error('The RDF file is not ready.');
      self.postMessage({ type, requestId, result: findSource(query, index) });
    } catch (reason) {
      self.postMessage({
        type,
        requestId,
        error: reason instanceof Error ? reason.message : 'Could not search the source.',
      });
    }
    return;
  }
  if (data.type === 'source-page' || data.type === 'resource-page') {
    const { type, requestId, page, filter, target } = data;
    try {
      if (!store) throw new Error('The RDF file is not ready.');
      if (!Number.isSafeInteger(page) || page < 1) throw new Error('Invalid page number.');
      const result = type === 'source-page'
        ? sourcePage(sourceLines, page, target)
        : (resourcePage ??= createResourcePager(store, prefixes, subjectOrder, limits.maxSearchLength))(page, filter, target);
      self.postMessage({ type, requestId, result });
    } catch (reason) {
      self.postMessage({
        type,
        requestId,
        error: reason instanceof Error ? reason.message : 'Could not load the requested preview page.',
      });
    }
    return;
  }
  if (data.type === 'sparql') {
    try {
      if (!enableSparql) throw new Error('The SPARQL view is disabled.');
      if (!store) throw new Error('The RDF Store is not ready.');
      const { result, error } = await runSparql(store, data.query, limits);
      if (error !== undefined) throw new Error(error);
      self.postMessage({ type: 'sparql', requestId: data.requestId, result });
    } catch (reason) {
      self.postMessage({
        type: 'sparql-error',
        requestId: data.requestId,
        message: reason instanceof Error ? reason.message : 'Could not execute the SPARQL query.',
      });
    }
    return;
  }
  if (data.type === 'overview') {
    const { requestId, classId, propertyPath, allProperties, valueLimit } = data;
    try {
      if (!store) throw new Error('The RDF Store is not ready.');
      overviewSummary ??= summarizeOverview(store);
      const facets = queryOverview(store, overviewSummary, classId, propertyPath, allProperties, valueLimit);
      self.postMessage({ type: 'overview', requestId, summary: overviewSummary, facets });
    } catch (reason) {
      self.postMessage({
        type: 'overview-error',
        requestId,
        message: reason instanceof Error ? reason.message : 'Could not prepare the RDF overview.',
      });
    }
    return;
  }
  if (data.type === 'full-graph') {
    try {
      if (!enableGraph) throw new Error('The Graph view is disabled.');
      const quadLimit = data.quadLimit ?? MAX_VISIBLE_QUADS;
      if (!Number.isInteger(quadLimit) || quadLimit < MAX_VISIBLE_QUADS || quadLimit > MAX_QUADS) {
        throw new Error(`The graph quad limit must be an integer between ${MAX_VISIBLE_QUADS} and ${MAX_QUADS}.`);
      }
      if (!store) throw new Error('The RDF Store is not ready.');
      const model = buildGraph(store, quadLimit);
      for (const node of model.nodes) node.term = node.term.toJSON();
      for (const edge of model.edges) edge.predicate = edge.predicate.toJSON();
      self.postMessage({ type: 'full-graph', model, quadLimit, requestId: data.requestId });
    } catch (reason) {
      self.postMessage({
        type: 'graph-error',
        requestId: data.requestId,
        message: reason instanceof Error ? reason.message : 'Could not prepare the force-directed graph.',
      });
    }
    return;
  }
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
      message: error instanceof Error ? error.message : 'Unable to load the RDF file.',
    });
  }
};
