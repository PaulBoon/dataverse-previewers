import { useEffect, useMemo, useState } from 'react';
import { DataFactory } from 'n3';

import { safeExternalUrl, termLabel } from '../core/model';
import PreviewPagination, { focusPreviewTarget, usePreviewPage } from './PreviewPagination';
import { t } from '../core/i18n';

export function ResourceSkeleton() {
  return (
    <div className="resource-view" aria-hidden="true">
      <div className="view-toolbar"><h2>{t('tab.resources')}</h2></div>
      <div className="resource-list resource-skeleton">
        {[1, 2, 3].map((card) => (
          <div className="resource-card" key={card}>
            <div className="resource-skeleton-heading"><span className="skeleton-line" /></div>
            <div className="resource-skeleton-row">
              <span className="skeleton-line" />
              <span className="skeleton-line" />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

/**
 * @description Combines statements about a subject into a single card. 
 * Shows subject cards with links to local subjects and external resources.
 */
export default function ResourceView({ worker, prefixes, maxSearchLength }) {
  const [request, setRequest] = useState({ page: 1, filter: '' });
  const { result, error, loading } = usePreviewPage(worker, 'resource-page', request);
  const subjectIds = useMemo(() => new Set(result?.localIds), [result]);
  const groups = useMemo(() => result?.groups.map((group) => ({
    ...group,
    term: DataFactory.fromTerm(group.term),
    rows: group.rows.map(DataFactory.fromQuad),
  })), [result]);

  useEffect(() => {
    if (!loading && result && request.target !== undefined) focusPreviewTarget(anchorId(request.target));
  }, [loading, request, result]);

  const jump = (target) => setRequest({ page: 1, filter: '', target });
  const changePage = (page) => setRequest({ page, filter: request.filter });

  return (
    <div className="resource-view">
      <div className="view-toolbar">
        <h2>{t('tab.resources')}</h2>
        <label className="filter-control">
          <span>{t('resources.filter')}</span>
          <input
            type="search"
            maxLength={maxSearchLength}
            dir="auto"
            value={request.filter}
            onChange={(event) => setRequest({ page: 1, filter: event.target.value })}
            placeholder={t('resources.filterPlaceholder')}
          />
        </label>
      </div>
      {error && <p className="diagnostics" role="alert">{error}</p>}
      <p className="view-help" role="status">
        {loading ? t('resources.loading') : result && (
          <>
            {t('resources.count', result.matches, result.total)}
            {result.statementCount > 0 && (
              ` · ${t('resources.statementRange', result.start + 1, result.end, result.statementCount)}`
            )}
          </>
        )}
      </p>
      {result && (
        <>
          <PreviewPagination label={t('tab.resources')} result={result} onPage={changePage} />
          <div className="resource-list">
            {groups.map((group) => (
              <ResourceCard key={group.id} group={group} {...{ prefixes, subjectIds, jump }} />
            ))}
          </div>
          {!loading && !groups.length && <EmptyState />}
        </>
      )}
    </div>
  );
}

function ResourceCard({ group, prefixes, subjectIds, jump }) {
  const id = anchorId(group.id);
  return (
    <article className="resource-card" id={id} aria-labelledby={`${id}-heading`} tabIndex={-1}>
      <h3 id={`${id}-heading`} title={group.term.value}>
        <span dir="ltr">{termLabel(group.term, prefixes)}</span>
        {(group.start > 0 || group.end < group.total) && (
          <small className="resource-statement-range">
            {` · ${t('resources.cardRange', group.start + 1, group.end, group.total)}`}
          </small>
        )}
      </h3>
      <dl>
        {group.rows.map((quad, index) => (
          <div className="property-row" key={`${quad.predicate.id}-${index}`}>
            <dt title={quad.predicate.value}>
              <Term term={quad.predicate} {...{ prefixes, subjectIds, jump }} />
            </dt>
            <dd>
              <Term term={quad.object} {...{ prefixes, subjectIds, jump }} />
            </dd>
          </div>
        ))}
      </dl>
    </article>
  );
}

function Term({ term, prefixes, subjectIds, jump }) {
  if ((term.termType === 'NamedNode' || term.termType === 'BlankNode') && subjectIds.has(term.id)) {
    return (
      <a href={`#${anchorId(term.id)}`} dir="ltr" title={term.value} onClick={(event) => {
        event.preventDefault();
        jump(term.id);
      }}>
        {termLabel(term, prefixes)}
      </a>
    );
  }
  if (term.termType === 'NamedNode') {
    const externalUrl = safeExternalUrl(term.value);
    const label = (
      <>
        {termLabel(term, prefixes)}
        {externalUrl && (
          <svg
            className="external-link-icon"
            viewBox="0 0 16 16"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
            aria-hidden="true"
            focusable="false"
          >
            <path d="M9 2h5v5M14 2 7 9M6 3H3a1 1 0 0 0-1 1v9a1 1 0 0 0 1 1h9a1 1 0 0 0 1-1v-3" />
          </svg>
        )}
      </>
    );

    if (!externalUrl) {
      return <span dir="ltr" title={term.value}>{label}</span>;
    }

    return (
      <a
        href={externalUrl}
        target="_blank"
        rel="noreferrer"
        dir="ltr"
        title={term.value}
      >
        {label}
      </a>
    );
  }
  if (term.termType === 'Literal') {
    return (
      <span className="literal" dir="ltr" title={term.datatype?.value}>
        “<bdi>{term.value}</bdi>”
        {term.language && <span className="term-tag">@{term.language}</span>}
        {!term.language && term.datatype?.value && (
          <span className="term-tag">^^{termLabel(term.datatype, prefixes)}</span>
        )}
      </span>
    );
  }
  return <span className="blank-node" dir="ltr">_:{term.value}</span>;
}

function anchorId(id) {
  return `subject-${encodeURIComponent(id)}`;
}

function EmptyState() {
  return <p className="empty-state">{t('resources.empty')}</p>;
}
