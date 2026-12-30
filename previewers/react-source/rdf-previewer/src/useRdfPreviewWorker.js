import { useCallback, useEffect, useRef, useState } from 'react';
import { DataFactory } from 'n3';

import RdfWorker from './core/rdf.worker.js?worker';
import { getTranslations, t } from './core/i18n';
import { MAX_VISIBLE_QUADS } from './core/load';

export default function useRdfPreviewWorker({ limits, enableGraph, enableSparql }) {
  const [parsed, setParsed] = useState(null);
  const [progress, setProgress] = useState({ quads: 0, bytes: 0 });
  const [contentType, setContentType] = useState('');
  const [fileSize, setFileSize] = useState(null);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(true);
  const [overview, setOverview] = useState(null);
  const [overviewLoading, setOverviewLoading] = useState(false);
  const [overviewError, setOverviewError] = useState('');
  const [fullGraph, setFullGraph] = useState(null);
  const [graphQuadLimit, setGraphQuadLimit] = useState(MAX_VISIBLE_QUADS);
  const [fullGraphLoading, setFullGraphLoading] = useState(false);
  const [fullGraphError, setFullGraphError] = useState('');
  const [sparqlResult, setSparqlResult] = useState(null);
  const [sparqlLoading, setSparqlLoading] = useState(false);
  const [sparqlError, setSparqlError] = useState('');
  const workerRef = useRef(null);
  const overviewRequestIdRef = useRef(0);
  const graphRequestIdRef = useRef(0);
  const sparqlRequestIdRef = useRef(0);

  useEffect(() => {
    let activeWorker;
    function fail(message) {
      setError(message);
      setLoading(false);
      activeWorker?.terminate();
      workerRef.current = null;
      setFullGraphLoading(false);
    }

    try {
      activeWorker = new RdfWorker();
      workerRef.current = activeWorker;
      activeWorker.onmessage = ({ data }) => {
        if (data.type === 'metadata') {
          setContentType(data.contentType);
          setFileSize(data.size);
        } else if (data.type === 'progress') {
          setProgress(data);
        } else if (data.type === 'done') {
          setParsed({ ...data, quads: data.quads.map((quad) => DataFactory.fromQuad(quad)) });
          setFileSize(data.size);
          setLoading(false);
        } else if (data.type === 'overview' || data.type === 'overview-error') {
          if (data.requestId !== overviewRequestIdRef.current) return;
          if (data.type === 'overview') setOverview(data);
          else setOverviewError(data.message);
          setOverviewLoading(false);
        } else if (data.type === 'full-graph') {
          if (data.requestId !== graphRequestIdRef.current) return;
          setFullGraph({ model: data.model, quadLimit: data.quadLimit });
          setFullGraphLoading(false);
        } else if (data.type === 'graph-error') {
          if (data.requestId !== graphRequestIdRef.current) return;
          setFullGraphError(data.message);
          setFullGraphLoading(false);
        } else if (data.type === 'sparql' || data.type === 'sparql-error') {
          if (data.requestId !== sparqlRequestIdRef.current) return;
          if (data.type === 'sparql') setSparqlResult(data.result);
          else setSparqlError(data.message);
          setSparqlLoading(false);
        } else if (data.type === 'error') {
          fail(data.message);
        }
      };
      activeWorker.onerror = () => fail(t('error.loaderFailed'));
      activeWorker.onmessageerror = () => fail(t('error.loaderUnreadable'));
      activeWorker.postMessage({
        search: window.location.search, limits, enableGraph, enableSparql, i18n: getTranslations(),
      });
    } catch (reason) {
      fail(reason instanceof Error ? reason.message : t('error.loaderStart'));
    }
    return () => {
      activeWorker?.terminate();
      workerRef.current = null;
    };
  }, [limits, enableGraph, enableSparql]);

  const requestOverview = useCallback((classId = null, propertyPath = [], allProperties = false, valueLimit) => {
    const requestId = ++overviewRequestIdRef.current;
    setOverviewError('');
    setOverviewLoading(true);
    try {
      if (!workerRef.current) throw new Error(t('error.loaderUnavailable'));
      workerRef.current.postMessage({ type: 'overview', requestId, classId, propertyPath, allProperties, valueLimit });
    } catch (reason) {
      setOverviewError(reason instanceof Error ? reason.message : t('error.overviewRequest'));
      setOverviewLoading(false);
    }
  }, []);

  useEffect(() => {
    if (parsed) requestOverview();
  }, [parsed, requestOverview]);

  function requestFullGraph(quadLimit = graphQuadLimit) {
    if (fullGraphLoading && quadLimit === graphQuadLimit) return;
    const requestId = ++graphRequestIdRef.current;
    setGraphQuadLimit(quadLimit);
    setFullGraphError('');
    setFullGraphLoading(false);
    if (quadLimit === MAX_VISIBLE_QUADS || fullGraph?.quadLimit === quadLimit) return;
    if (!workerRef.current) {
      setFullGraphError(t('error.loaderUnavailable'));
      return;
    }
    try {
      workerRef.current.postMessage({ type: 'full-graph', quadLimit, requestId });
      setFullGraphLoading(true);
    } catch (reason) {
      setFullGraphError(reason instanceof Error ? reason.message : t('error.graphRequest'));
    }
  }

  function runSparql(query) {
    const requestId = ++sparqlRequestIdRef.current;
    setSparqlResult(null);
    setSparqlError('');
    setSparqlLoading(true);
    try {
      if (!workerRef.current) throw new Error(t('error.loaderUnavailable'));
      workerRef.current.postMessage({ type: 'sparql', requestId, query });
    } catch (reason) {
      setSparqlError(reason instanceof Error ? reason.message : t('error.sparqlFailed'));
      setSparqlLoading(false);
    }
  }

  return {
    worker: workerRef.current, parsed, progress, contentType, fileSize, error, loading,
    overview, overviewLoading, overviewError, fullGraph, graphQuadLimit,
    fullGraphLoading, fullGraphError, sparqlResult, sparqlLoading, sparqlError,
    requestOverview, requestFullGraph, runSparql,
  };
}
