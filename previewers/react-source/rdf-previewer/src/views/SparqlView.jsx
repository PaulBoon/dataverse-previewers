import { useMemo, useRef, useState } from 'react';
import Prism from 'prismjs';
import 'prismjs/components/prism-turtle';
import 'prismjs/components/prism-sparql';

const DEFAULT_QUERY = `SELECT ?subject ?predicate ?object
WHERE {
  ?subject ?predicate ?object .
}
LIMIT 100`;

export default function SparqlView({ prefixes, result, loading, error, onRun }) {
  const [query, setQuery] = useState(DEFAULT_QUERY);
  const highlightRef = useRef(null);
  const highlightedQuery = useMemo(() => (
    Prism.highlight(query.endsWith('\n') ? `${query}\n` : query, Prism.languages.sparql, 'sparql')
  ), [query]);

  function submit(event) {
    event.preventDefault();
    onRun(query);
  }

  return (
    <div className="sparql-view">
      <div className="view-toolbar">
        <h2>SPARQL query</h2>
        <span>Powered by <a href="https://comunica.dev/" target="_blank" rel="noopener noreferrer">Comunica</a></span>
        <span>Runs locally against the loaded RDF Store</span>
      </div>
      <form className="sparql-form" onSubmit={submit}>
        <label>
          <span className="sparql-label">Query</span>
          <span className="sparql-editor">
            <span
              ref={highlightRef}
              className="sparql-highlight"
              aria-hidden="true"
              dangerouslySetInnerHTML={{ __html: highlightedQuery }}
            />
            <textarea
              value={query}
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
            {loading ? 'Running…' : 'Run query'}
          </button>
          <span id="sparql-help">
            SELECT, ASK, DESCRIBE, and CONSTRUCT are supported. Results are limited to 1,000 rows.
          </span>
        </div>
      </form>
      {error && <p className="diagnostics" role="alert">{error}</p>}
      {result && <SparqlResult result={result} prefixes={prefixes} />}
    </div>
  );
}

function SparqlResult({ result, prefixes }) {
  if (result.type === 'boolean') {
    return (
      <section className="sparql-result" aria-live="polite">
        <h3>Result</h3>
        <output className={`sparql-boolean sparql-boolean-${result.value}`}>{String(result.value)}</output>
      </section>
    );
  }
  if (result.type === 'void') {
    return (
      <section className="sparql-result" aria-live="polite">
        <h3>Query completed</h3>
        <p>The operation returned no rows.</p>
      </section>
    );
  }

  const headers = result.type === 'bindings'
    ? result.variables
    : ['Subject', 'Predicate', 'Object', 'Graph'];
  return (
    <section className="sparql-result" aria-live="polite">
      <div className="sparql-result-heading">
        <h3>Results</h3>
        <span>
          {result.rows.length.toLocaleString()} row{result.rows.length === 1 ? '' : 's'}
          {result.truncated && ' (additional rows omitted)'}
        </span>
      </div>
      <div className="sparql-table-frame">
        <table className="sparql-table">
          <thead>
            <tr>{headers.map((header) => <th key={header} scope="col">{header}</th>)}</tr>
          </thead>
          <tbody>
            {result.rows.map((row, rowIndex) => (
              <tr key={rowIndex}>
                {headers.map((header, columnIndex) => {
                  const term = result.type === 'bindings'
                    ? row[columnIndex]
                    : row[['subject', 'predicate', 'object', 'graph'][columnIndex]];
                  return <td key={header}>{term ? formatTerm(term, prefixes) : '—'}</td>;
                })}
              </tr>
            ))}
            {!result.rows.length && (
              <tr><td className="sparql-no-results" colSpan={headers.length}>No results.</td></tr>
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
  if (term.termType === 'DefaultGraph') return '(default graph)';
  return term.value;
}
