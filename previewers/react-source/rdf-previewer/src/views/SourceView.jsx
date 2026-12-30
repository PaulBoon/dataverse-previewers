import { startTransition, useEffect, useMemo, useState } from 'react';
import Prism from 'prismjs';
import 'prismjs/components/prism-json';
import 'prismjs/components/prism-markup';
import 'prismjs/components/prism-turtle';

import PreviewPagination, { afterPreviewPaint, focusPreviewTarget, usePreviewPage } from './PreviewPagination';

export function SourceSkeleton() {
  return (
    <div className="source-view" aria-hidden="true">
      <div className="view-toolbar"><h2>Source</h2></div>
      <SourceLineSkeleton />
    </div>
  );
}

function SourceLineSkeleton() {
  return (
    <div className="source-skeleton" aria-hidden="true">
      {[48, 65, 36, 76, 57, 42].map((width) => (
        <div className="source-skeleton-row" key={width}>
          <span className="skeleton-line" />
          <span className="skeleton-line" style={{ width: `${width}%` }} />
        </div>
      ))}
    </div>
  );
}

function highlight(line, format) {
  const language = format === 'JSON-LD' ? 'json'
    : format === 'RDF/XML' ? 'markup'
      : 'turtle';
  return Prism.highlight(line || ' ', Prism.languages[language], language);
}

/**
 * @description Syntax-highlighted Turtle/RDF with inline parse errors.
 */
export default function SourceView({ worker, lineCount, errors, format }) {
  const [request, setRequest] = useState({ page: 1 });
  const [readyResult, setReadyResult] = useState(null);
  const { result, error, loading } = usePreviewPage(worker, 'source-page', request);
  const busy = loading || Boolean(result && readyResult !== result);
  const visibleResult = busy ? null : result;
  const highlightedLines = useMemo(
    () => visibleResult?.lines.map((line) => highlight(line, format)),
    [visibleResult, format],
  );
  useEffect(() => {
    if (loading || !result) return;
    return afterPreviewPaint(() => startTransition(() => setReadyResult(result)));
  }, [loading, result]);

  useEffect(() => {
    if (visibleResult && request.target !== undefined) focusPreviewTarget(`source-line-${request.target}`);
  }, [request, visibleResult]);

  const errorsByLine = useMemo(() => {
    const result = new Map();
    errors.forEach((error) => {
      if (!result.has(error.line)) result.set(error.line, []);
      result.get(error.line).push(error.message);
    });
    return result;
  }, [errors]);

  return (
    <div className="source-view">
      <div className="view-toolbar">
        <h2>Source</h2>
        <span>{lineCount.toLocaleString()} lines</span>
        {errors.length > 0 && (
          <span className="error-badge">{errors.length} error{errors.length === 1 ? '' : 's'}</span>
        )}
      </div>

      {errors.length > 0 && (
        <div className="diagnostics" role="alert">
          <strong>RDF syntax needs attention</strong>
          <ul>
            {errors.map((error, index) => (
              <li key={`${error.line}-${index}`}>
                {error.line >= 1 && error.line <= lineCount
                  ? <a href={`#source-line-${error.line}`} onClick={(event) => {
                    event.preventDefault();
                    setRequest({ page: 1, target: error.line });
                  }}>Line {error.line}</a>
                  : <>Line {error.line} (outside source preview)</>}: {error.message}
              </li>
            ))}
          </ul>
        </div>
      )}

      {error && <p className="diagnostics" role="alert">{error}</p>}
      {(busy || result) && (
        <p className="view-help" role="status">
          {busy ? 'Loading source page…' : (
            `Lines ${(result.start + 1).toLocaleString()}–${result.end.toLocaleString()} of ${lineCount.toLocaleString()}`
          )}
        </p>
      )}
      {result && (
        <PreviewPagination label="Source" result={result} onPage={(page) => setRequest({ page })} />
      )}
      <div className="code-frame" aria-label="RDF source code" aria-busy={busy}>
        {busy && <SourceLineSkeleton />}
        {visibleResult && (
          <ol className="source-code" start={visibleResult.start + 1}>
            {highlightedLines.map((html, index) => {
              const lineNumber = visibleResult.start + index + 1;
              const lineErrors = errorsByLine.get(lineNumber) ?? [];
              return (
                <li
                  id={`source-line-${lineNumber}`}
                  key={lineNumber}
                  tabIndex={-1}
                  className={lineErrors.length ? 'source-line has-error' : 'source-line'}
                  title={lineErrors.join('\n') || undefined}
                >
                  <span className="line-marker" aria-label={lineErrors.length ? 'Parse error' : undefined}>
                    {lineErrors.length ? '!' : ''}
                  </span>
                  <span className="line-number" aria-hidden="true">{lineNumber}</span>
                  <code dangerouslySetInnerHTML={{ __html: html }} />
                </li>
              );
            })}
          </ol>
        )}
      </div>
    </div>
  );
}
