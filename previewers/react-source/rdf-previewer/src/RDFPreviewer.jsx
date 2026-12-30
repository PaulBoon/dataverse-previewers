import { lazy, startTransition, Suspense, useEffect, useState } from 'react';

import { formatNumber, t } from './core/i18n';
import { MAX_VISIBLE_QUADS } from './core/load';
import OverviewView from './views/OverviewView';
import ResourceView, { ResourceSkeleton } from './views/ResourceView';
import SourceView, { SourceSkeleton } from './views/SourceView';
import Message from './views/Message';
import { afterPreviewPaint } from './views/PreviewPagination';
import useRdfPreviewWorker from './useRdfPreviewWorker';

const GraphView = lazy(() => import('./views/GraphView'));
const SparqlView = lazy(() => import('./views/SparqlView'));

const allTabs = ['overview', 'resources', 'source', 'graph', 'sparql'].map((id) => ({ id }));

/** 
 * @description RDF previewer component with tabs for Resources, Source, and Graph views.
 */
export default function RDFPreviewer({ limits, enableGraph, enableSparql }) {
  const tabs = allTabs.filter(({ id }) => (
    (id !== 'graph' || enableGraph) && (id !== 'sparql' || enableSparql)
  ));
  const {
    worker, parsed, progress, contentType, fileSize, error, loading,
    overview, overviewLoading, overviewError, fullGraph, graphQuadLimit,
    fullGraphLoading, fullGraphError, sparqlResult, sparqlLoading, sparqlError,
    requestOverview, requestFullGraph, runSparql,
  } = useRdfPreviewWorker({ limits, enableGraph, enableSparql });
  const [activeTab, setActiveTab] = useState('overview');
  const [focusedTab, setFocusedTab] = useState(null);

  function isTabDisabled(id) {
    return loading && (id === 'graph' || id === 'sparql');
  }

  function moveTabFocus(event, id) {
    const enabled = tabs.filter((tab) => !isTabDisabled(tab.id));
    const index = enabled.findIndex((tab) => tab.id === id);
    const step = getComputedStyle(event.currentTarget).direction === 'rtl' ? -1 : 1;
    let next;
    switch (event.key) {
      case 'ArrowLeft': next = (index - step + enabled.length) % enabled.length; break;
      case 'ArrowRight': next = (index + step + enabled.length) % enabled.length; break;
      case 'Home': next = 0; break;
      case 'End': next = enabled.length - 1; break;
      default: return;
    }
    event.preventDefault();
    document.getElementById(`rdf-tab-${enabled[next].id}`).focus();
  }

  const partialPreviewMessage = parsed?.downloadTruncated ? t('status.partialPreview', limits.maxDownloadMiB) : '';

  return (
    <main className="rdf-app">
      <header className="app-header">
        <div>
          <p className="eyebrow">{t('app.eyebrow')}</p>
          <h1>
            {t('app.heading')}{' '}
            {(contentType || fileSize !== null) && (
              <span className="file-details">
                {[contentType, formatFileSize(fileSize)].filter(Boolean).join(' · ')}
              </span>
            )}
          </h1>
        </div>
        {parsed && (
          <div className="summary" role="group" aria-label={t('summary.label')}>
            <span>
              <Message id="summary.quadsLoaded" params={[parsed.totalQuads, <strong>{formatNumber(parsed.totalQuads)}</strong>]} />
            </span>
            <span className={parsed.errors.length ? 'summary-error' : ''}>
              <Message id="summary.parseErrors" params={[parsed.errors.length, <strong>{formatNumber(parsed.errors.length)}</strong>]} />
            </span>
          </div>
        )}
      </header>

      {loading && (
        <div className="loading-status">
          <span className="spinner" aria-hidden="true" />
          <span>
            {t('status.loading', progress.quads, limits.maxQuads)}
            {progress.bytes > 0 && ` · ${t('status.received', formatFileSize(progress.bytes))}`}
          </span>
        </div>
      )}
      <p className="visually-hidden" role="status">
        {loading ? t('status.loadingAnnouncement') : parsed && sentences(
          t('status.quadsLoaded', parsed.totalQuads),
          partialPreviewMessage,
          parsed.truncated && t('status.storeLimitReached'),
          parsed.errors.length > 0 && t('status.parseErrorsInSource'),
        )}
      </p>
      {!loading && error && <Status title={t('error.loadTitle')} message={error} isError />}
      {!error && (loading || parsed) && (
        <>
          {parsed && <p className="preview-status">
            {sentences(
              parsed.truncated && t('status.storeLimitStopped', limits.maxQuads),
              t('status.quadsLoaded', parsed.totalQuads),
              partialPreviewMessage,
              enableGraph && parsed.totalQuads > parsed.quads.length && t('status.graphDefault', MAX_VISIBLE_QUADS),
            )}
            {parsed.errors.length > 0 && (
              <> {t('status.syntaxError')}{' '}
                <button type="button" className="overview-diagnostics-link" onClick={() => {
                  setActiveTab('source');
                  document.getElementById('rdf-tab-source').focus();
                }}>
                  {t('status.viewParseErrors')}
                </button>
              </>
            )}
          </p>}
          <div className="tabs" role="tablist" aria-label={t('tabs.label')} onBlur={(event) => {
            if (!event.currentTarget.contains(event.relatedTarget)) setFocusedTab(null);
          }}>
            {tabs.map((tab) => (
              <button
                type="button"
                key={tab.id}
                id={`rdf-tab-${tab.id}`}
                role="tab"
                className={activeTab === tab.id ? 'active' : ''}
                aria-selected={activeTab === tab.id}
                aria-controls={`rdf-panel-${tab.id}`}
                tabIndex={(focusedTab ?? activeTab) === tab.id ? 0 : -1}
                disabled={isTabDisabled(tab.id)}
                onFocus={() => setFocusedTab(tab.id)}
                onKeyDown={(event) => moveTabFocus(event, tab.id)}
                onClick={() => setActiveTab(tab.id)}
              >
                {t(`tab.${tab.id}`)}
              </button>
            ))}
          </div>
          {tabs.map(({ id }) => (
            <section role="tabpanel" key={id} id={`rdf-panel-${id}`} aria-labelledby={`rdf-tab-${id}`}
              hidden={activeTab !== id} tabIndex={0} className="view-panel">
              {activeTab === id && renderView(id)}
            </section>
          ))}
        </>
      )}
    </main>
  );

  function renderView(id) {
    if (id === 'resources') return (
      <PreviewPanel loading={loading} Skeleton={ResourceSkeleton}>
        {parsed && <ResourceView worker={worker} prefixes={parsed.prefixes} maxSearchLength={limits.maxSearchLength} />}
      </PreviewPanel>
    );
    if (id === 'source') return (
      <PreviewPanel loading={loading} Skeleton={SourceSkeleton}>
        {parsed && (
          <SourceView
            worker={worker}
            lineCount={parsed.sourceLineCount}
            errors={parsed.errors}
            format={parsed.format}
            maxSearchLength={limits.maxSearchLength}
          />
        )}
      </PreviewPanel>
    );
    if (!parsed) return null;
    return (
      <Suspense fallback={<ViewLoading label={id} />}>
        {id === 'overview' && (
          <OverviewView
            data={overview}
            prefixes={parsed.prefixes}
            loading={overviewLoading}
            error={overviewError}
            onRequest={requestOverview}
          />
        )}
        {id === 'graph' && (
          <GraphView
            quads={parsed.quads}
            prefixes={parsed.prefixes}
            fullModel={fullGraph?.quadLimit === graphQuadLimit ? fullGraph.model : null}
            quadLimit={graphQuadLimit}
            fullGraphLoading={fullGraphLoading}
            fullGraphError={fullGraphError}
            onRequestFullGraph={requestFullGraph}
            maxSearchLength={limits.maxSearchLength}
          />
        )}
        {id === 'sparql' && (
          <SparqlView
            prefixes={parsed.prefixes}
            result={sparqlResult}
            loading={sparqlLoading}
            error={sparqlError}
            onRun={runSparql}
            limits={limits}
          />
        )}
      </Suspense>
    );
  }
}

function PreviewPanel({ loading, Skeleton, children }) {
  const [ready, setReady] = useState(false);

  useEffect(() => {
    if (loading) return;
    return afterPreviewPaint(() => startTransition(() => setReady(true)));
  }, [loading]);

  const busy = loading || !ready;
  return (
    <>
      {busy && <span className="visually-hidden" role="status">{t('status.preparingPreview')}</span>}
      {busy ? <Skeleton /> : children}
    </>
  );
}

function ViewLoading({ label }) {
  return (
    <div className="loading-status view-loading" role="status">
      <span className="spinner" aria-hidden="true" />
      <span>{t('status.loadingView', t(`tab.${label}`))}</span>
    </div>
  );
}

function Status({ title, message, isError = false }) {
  return (
    <section className={`status ${isError ? 'status-error' : ''}`} role={isError ? 'alert' : 'status'}>
      {!isError && <span className="spinner" aria-hidden="true" />}
      <h2>{title}</h2>
      <p>{message}</p>
    </section>
  );
}

function sentences(...parts) {
  return parts.filter(Boolean).join(' ');
}

function formatFileSize(bytes) {
  if (!Number.isFinite(bytes)) return '';
  if (bytes < 1024) return `${formatNumber(bytes)} B`;

  const units = ['KB', 'MB', 'GB', 'TB'];
  let value = bytes / 1024;
  let unitIndex = 0;
  while (value >= 1024 && unitIndex < units.length - 1) {
    value /= 1024;
    unitIndex += 1;
  }
  const digits = value >= 10 ? 1 : 2;
  return `${new Intl.NumberFormat(document.documentElement.lang || undefined, {
    minimumFractionDigits: digits, maximumFractionDigits: digits,
  }).format(value)} ${units[unitIndex]}`;
}
