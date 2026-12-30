import { useMemo, useRef, useState } from 'react';
import Prism from 'prismjs';
import 'prismjs/components/prism-turtle';
import 'prismjs/components/prism-sparql';

import { t } from '../core/i18n';
import Message from './Message';

// Same as MAX_SPARQL_RESULTS; importing core/sparql.js would add a Comunica chunk to the main build.
const MAX_SPARQL_RESULTS = 1_000;
const QUAD_COLUMNS = ['subject', 'predicate', 'object', 'graph'];
const DEFAULT_QUERY = `SELECT ?subject ?predicate ?object
WHERE {
  ?subject ?predicate ?object .
}
LIMIT 100`;

export default function SparqlView({ prefixes, result, loading, error, onRun, limits }) {
  const { maxSparqlQueryLength, sparqlTimeoutSeconds } = limits;
  const [query, setQuery] = useState(DEFAULT_QUERY.length <= maxSparqlQueryLength ? DEFAULT_QUERY : '');
  const highlightRef = useRef(null);
  const highlightedQuery = useMemo(() => (
    Prism.highlight(query.endsWith('\n') ? `${query}\n` : query, Prism.languages.sparql, 'sparql')
  ), [query]);
  const announcement = loading ? t('sparql.runningAnnouncement') : result && resultSummary(result);

  function submit(event) {
    event.preventDefault();
    onRun(query);
  }

  return (
    <div className="sparql-view">
      <div className="view-toolbar">
        <h2>{t('sparql.heading')}</h2>
        <span>
          <Message id="app.poweredBy" params={[
            <a href="https://comunica.dev/" target="_blank" rel="noopener noreferrer">Comunica</a>,
          ]} />
        </span>
        <span>{t('sparql.local')}</span>
      </div>
      <form className="sparql-form" onSubmit={submit}>
        <label>
          <span className="sparql-label">{t('sparql.queryLabel')}</span>
          <span className="sparql-editor" dir="ltr">
            <span
              ref={highlightRef}
              className="sparql-highlight"
              aria-hidden="true"
              dangerouslySetInnerHTML={{ __html: highlightedQuery }}
            />
            <textarea
              value={query}
              maxLength={maxSparqlQueryLength}
              onChange={(event) => setQuery(event.target.value)}
              onScroll={({ currentTarget }) => {
                highlightRef.current.scrollTop = currentTarget.scrollTop;
                highlightRef.current.scrollLeft = currentTarget.scrollLeft;
              }}
              spellCheck="false"
              rows={10}
              aria-describedby="sparql-help"
            />
          </span>
        </label>
        <div className="sparql-actions">
          <button type="submit" disabled={loading || !query.trim()}>
            {loading ? t('sparql.running') : t('sparql.run')}
          </button>
          <span id="sparql-help">
            {[
              t('sparql.supported'),
              t('sparql.limits', maxSparqlQueryLength, sparqlTimeoutSeconds),
              t('sparql.resultLimit', MAX_SPARQL_RESULTS),
            ].join(' ')}
          </span>
        </div>
      </form>
      <p className="visually-hidden" role="status">{announcement}</p>
      {error && <p className="diagnostics" role="alert">{error}</p>}
      {result && <SparqlResult result={result} prefixes={prefixes} />}
    </div>
  );
}

function resultSummary(result) {
  if (result.type === 'boolean') return t('sparql.booleanAnnouncement', String(result.value));
  if (result.type === 'void') return t('sparql.voidAnnouncement');
  return t(result.truncated ? 'sparql.rowsAnnouncementTruncated' : 'sparql.rowsAnnouncement', result.rows.length);
}

function SparqlResult({ result, prefixes }) {
  if (result.type === 'boolean') {
    return (
      <section className="sparql-result">
        <h3>{t('sparql.result')}</h3>
        <span className={`sparql-boolean sparql-boolean-${result.value}`}>{String(result.value)}</span>
      </section>
    );
  }
  if (result.type === 'void') {
    return (
      <section className="sparql-result">
        <h3>{t('sparql.completed')}</h3>
        <p>{t('sparql.noRows')}</p>
      </section>
    );
  }

  const headers = result.type === 'bindings'
    ? result.variables
    : QUAD_COLUMNS.map((column) => t(`sparql.${column}`));
  return (
    <section className="sparql-result">
      <div className="sparql-result-heading">
        <h3 id="sparql-results-heading">{t('sparql.results')}</h3>
        <span>
          {t('sparql.rowCount', result.rows.length)}
          {result.truncated && ` ${t('sparql.omitted')}`}
        </span>
      </div>
      <div className="sparql-table-frame">
        <table className="sparql-table" aria-labelledby="sparql-results-heading">
          <thead>
            <tr>{headers.map((header) => <th key={header} scope="col">{header}</th>)}</tr>
          </thead>
          <tbody>
            {result.rows.map((row, rowIndex) => (
              <tr key={rowIndex}>
                {headers.map((header, columnIndex) => {
                  const term = result.type === 'bindings'
                    ? row[columnIndex]
                    : row[QUAD_COLUMNS[columnIndex]];
                  return <td key={header}>{term ? <span dir="ltr">{formatTerm(term, prefixes)}</span> : '—'}</td>;
                })}
              </tr>
            ))}
            {!result.rows.length && (
              <tr><td className="sparql-no-results" colSpan={headers.length}>{t('sparql.noResults')}</td></tr>
            )}
          </tbody>
        </table>
      </div>
    </section>
  );
}

function formatTerm(term, prefixes) {
  if (term.termType === 'NamedNode') {
    const prefix = Object.entries(prefixes)
      .sort(([, first], [, second]) => second.length - first.length)
      .find(([, namespace]) => term.value.startsWith(namespace));
    return prefix ? `${prefix[0]}:${term.value.slice(prefix[1].length)}` : `<${term.value}>`;
  }
  if (term.termType === 'BlankNode') return `_:${term.value}`;
  if (term.termType === 'Literal') {
    const suffix = term.language ? `@${term.language}`
      : term.datatype && term.datatype.value !== 'http://www.w3.org/2001/XMLSchema#string'
        ? `^^${formatTerm(term.datatype, prefixes)}`
        : '';
    return `"${term.value}"${suffix}`;
  }
  if (term.termType === 'DefaultGraph') return t('sparql.defaultGraph');
  return term.value;
}
