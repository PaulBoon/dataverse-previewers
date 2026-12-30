import { memo, startTransition, useEffect, useMemo, useRef, useState } from 'react';
import Prism from 'prismjs';
import 'prismjs/components/prism-json';
import 'prismjs/components/prism-markup';
import 'prismjs/components/prism-turtle';

import PreviewPagination, { afterPreviewPaint, focusPreviewTarget, usePreviewPage } from './PreviewPagination';

import { formatNumber, t } from '../core/i18n';

export function SourceSkeleton() {
  return (
    <div className="source-view" aria-hidden="true">
      <div className="view-toolbar"><h2>{t('tab.source')}</h2></div>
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

function sourceMatchRange(code, { start, length }) {
  const walker = document.createTreeWalker(code, NodeFilter.SHOW_TEXT);
  const range = document.createRange();
  let offset = 0;
  let started = false;
  for (let node = walker.nextNode(); node; node = walker.nextNode()) {
    const end = offset + node.length;
    if (!started && start < end) {
      range.setStart(node, start - offset);
      started = true;
    }
    if (started && start + length <= end) {
      range.setEnd(node, start + length - offset);
      return range;
    }
    offset = end;
  }
}

/**
 * @description Syntax-highlighted Turtle/RDF with inline parse errors.
 */
export default function SourceView({ worker, lineCount, errors, format, maxSearchLength }) {
  const [request, setRequest] = useState({ page: 1 });
  const [readyResult, setReadyResult] = useState(null);
  const [query, setQuery] = useState('');
  const [findRequest, setFindRequest] = useState(null);
  const visitedMatch = useRef(null);
  const { result, error, loading } = usePreviewPage(worker, 'source-page', request);
  const { result: found, error: findError, loading: finding } = usePreviewPage(worker, 'source-find', findRequest);
  const match = finding ? null : found?.match;
  const busy = loading || Boolean(result && readyResult !== result);
  const visibleResult = busy ? null : result;
  useEffect(() => {
    if (loading || !result) return;
    return afterPreviewPaint(() => startTransition(() => setReadyResult(result)));
  }, [loading, result]);

  useEffect(() => {
    if (visibleResult && request.target !== undefined) focusPreviewTarget(`source-line-${request.target}`);
  }, [request, visibleResult]);

  useEffect(() => {
    if (!match) return;
    const jump = visitedMatch.current !== match;
    if (visibleResult?.page !== match.page) {
      if (jump && (request.page !== match.page || request.target !== undefined)) setRequest({ page: match.page });
      return;
    }

    const id = `source-line-${match.line}`;
    const line = document.getElementById(id);
    if (!line) return;
    const code = line.querySelector('code');
    const range = code && sourceMatchRange(code, match);
    line.classList.add('has-match');
    if (jump) {
      visitedMatch.current = match;
      line.focus({ preventScroll: true });
      line.scrollIntoView({ block: 'center', inline: 'nearest' });
      if (range) {
        const frame = line.closest('.code-frame');
        const matchRect = range.getBoundingClientRect();
        const frameRect = frame.getBoundingClientRect();
        if (matchRect.left < frameRect.left || matchRect.right > frameRect.right) {
          frame.scrollLeft += matchRect.left - frameRect.left;
        }
      }
    }
    if (range && globalThis.CSS?.highlights && globalThis.Highlight) {
      CSS.highlights.set('source-find-match', new Highlight(range));
    }
    return () => {
      line.classList.remove('has-match');
      globalThis.CSS?.highlights?.delete('source-find-match');
    };
  }, [match, request, visibleResult]);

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
        <h2>{t('tab.source')}</h2>
        <span>{t('source.lineCount', lineCount)}</span>
        {errors.length > 0 && (
          <span className="error-badge">{t('source.errorCount', errors.length)}</span>
        )}
      </div>

      {errors.length > 0 && (
        <div className="diagnostics" role="alert">
          <strong>{t('source.diagnosticsTitle')}</strong>
          <ul>
            {errors.map((error, index) => (
              <li key={`${error.line}-${index}`}>
                {error.line >= 1 && error.line <= lineCount
                  ? <a href={`#source-line-${error.line}`} onClick={(event) => {
                    event.preventDefault();
                    setRequest({ page: 1, target: error.line });
                  }}>{t('source.line', error.line)}</a>
                  : t('source.lineOutside', error.line)}: {error.message}
              </li>
            ))}
          </ul>
        </div>
      )}

      {error && <p className="diagnostics" role="alert">{error}</p>}
      <div className="preview-controls">
        <form className="source-find preview-pagination" role="search" aria-label={t('source.searchLabel')} onSubmit={(event) => {
          event.preventDefault();
          if (query) setFindRequest({ query, index: 0 });
        }}>
          <label className="filter-control">
            {t('source.find')}
            <input type="search" dir="auto" maxLength={maxSearchLength} value={query} onChange={(event) => {
              setQuery(event.target.value);
              setFindRequest(null);
            }} />
          </label>
          <button type="submit" disabled={!query || finding}>{t('source.findButton')}</button>
          {found?.count > 1 && (
            <>
              <button type="button" disabled={finding || found.index === 0}
                onClick={() => setFindRequest({ query, index: found.index - 1 })}>{t('source.previousMatch')}</button>
              <button type="button" disabled={finding || found.index + 1 === found.count}
                onClick={() => setFindRequest({ query, index: found.index + 1 })}>{t('source.nextMatch')}</button>
            </>
          )}
          <span role="status">
            {finding ? t('source.finding') : found && (
              found.count > 1 ? t('source.matchPosition', found.index + 1, found.count)
                : found.count === 1 ? t('source.matchFound') : t('source.noMatches')
            )}
            {match && <span className="visually-hidden"> {t('source.matchLocation', match.line, match.start + 1)}</span>}
          </span>
        </form>
        {findError && <p className="diagnostics" role="alert">{findError}</p>}
        {(busy || result) && (
          <p className="view-help" role="status">
            {busy ? t('source.loadingPage') : t('source.lineRange', result.start + 1, result.end, lineCount)}
          </p>
        )}
        {result && (
          <PreviewPagination label={t('tab.source')} result={result} onPage={(page) => setRequest({ page })} />
        )}
      </div>
      <div className="code-frame" dir="ltr" role="region" aria-label={t('source.codeLabel')} aria-busy={busy} tabIndex={0}>
        {busy && <SourceLineSkeleton />}
        {visibleResult && <SourcePageLines result={visibleResult} format={format} errorsByLine={errorsByLine} />}
      </div>
    </div>
  );
}

const SourcePageLines = memo(function SourcePageLines({ result, format, errorsByLine }) {
  return (
    <ol className="source-code" role="list" aria-label={t('source.linesLabel')} start={result.start + 1}>
      {result.lines.map((line, index) => {
        const lineNumber = result.start + index + 1;
        const lineErrors = errorsByLine.get(lineNumber) ?? [];
        return (
          <li
            id={`source-line-${lineNumber}`}
            key={lineNumber}
            tabIndex={-1}
            className={lineErrors.length ? 'source-line has-error' : 'source-line'}
            title={lineErrors.join('\n') || undefined}
          >
            <span className="line-marker" aria-hidden="true">
              {lineErrors.length ? '!' : ''}
            </span>
            <span className="line-number">
              <span className="visually-hidden">{t('source.lineLabel')} </span>{formatNumber(lineNumber)}<span className="visually-hidden">. </span>
            </span>
            {lineErrors.length > 0 && <span className="visually-hidden">{t('source.parseError', lineErrors.join('. '))} </span>}
            <code dangerouslySetInnerHTML={{ __html: highlight(line, format) }} />
          </li>
        );
      })}
    </ol>
  );
});
