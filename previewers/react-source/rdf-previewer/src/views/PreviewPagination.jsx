import { useEffect, useId, useRef, useState } from 'react';

import { t } from '../core/i18n';

let nextRequestId = 0;

export function afterPreviewPaint(callback) {
  // Leave a frame for the skeleton to paint before starting the expensive render.
  let frame = requestAnimationFrame(() => {
    frame = requestAnimationFrame(callback);
  });
  return () => cancelAnimationFrame(frame);
}

export function usePreviewPage(worker, type, request) {
  const [response, setResponse] = useState(null);
  useEffect(() => {
    if (!request) return;
    const requestId = ++nextRequestId;
    function receive({ data }) {
      if (data.type === type && data.requestId === requestId) setResponse({ ...data, request });
    }
    worker.addEventListener('message', receive);
    try {
      worker.postMessage({ ...request, type, requestId });
    } catch (reason) {
      setResponse({ request, error: reason instanceof Error ? reason.message : t('error.pageRequest') });
    }
    return () => worker.removeEventListener('message', receive);
  }, [worker, type, request]);

  const loading = Boolean(request && response?.request !== request);
  return { result: request ? response?.result : null, error: request && !loading ? response?.error : null, loading };
}

export function focusPreviewTarget(id) {
  const target = document.getElementById(id);
  target?.focus({ preventScroll: true });
  target?.scrollIntoView({ block: 'nearest' });
}

export default function PreviewPagination({ label, result, onPage }) {
  const { page, pageCount } = result;
  const pageInput = useRef(null);
  const pageCountId = useId();
  useEffect(() => {
    if (pageInput.current) pageInput.current.value = String(page);
  }, [page]);

  if (pageCount <= 1) return null;

  function navigate(event, next) {
    const sticky = event.currentTarget.closest('.preview-controls') ?? event.currentTarget.closest('nav');
    if (sticky.getBoundingClientRect().top <= 0) sticky.parentElement.scrollIntoView({ block: 'start' });
    onPage(next);
  }

  function submit(event) {
    event.preventDefault();
    const input = event.currentTarget.elements.namedItem('page');
    navigate(event, input.valueAsNumber);
  }

  return (
    <nav className="preview-pagination" aria-label={t('pagination.label', label)}>
      <button type="button" aria-label={t('pagination.firstPage')} disabled={page === 1} onClick={(event) => navigate(event, 1)}>
        <span aria-hidden="true">&laquo;</span> {t('pagination.first')}
      </button>
      <button type="button" aria-label={t('pagination.previousPage')} disabled={page === 1} onClick={(event) => navigate(event, page - 1)}>
        <span aria-hidden="true">&lsaquo;</span> {t('pagination.previous')}
      </button>
      <form onSubmit={submit}>
        <label>
          {t('pagination.page')}{' '}
          <input type="number" name="page" min={1} max={pageCount} required ref={pageInput} defaultValue={page}
            aria-describedby={pageCountId} />
        </label>
        <span id={pageCountId}>{t('pagination.of', pageCount)}</span>
        <button type="submit" aria-label={t('pagination.goToPage')}>{t('pagination.go')} <span className="mirror-rtl" aria-hidden="true">&rarr;</span></button>
      </form>
      <button type="button" aria-label={t('pagination.nextPage')} disabled={page === pageCount} onClick={(event) => navigate(event, page + 1)}>
        {t('pagination.next')} <span aria-hidden="true">&rsaquo;</span>
      </button>
      <button type="button" aria-label={t('pagination.lastPage')} disabled={page === pageCount} onClick={(event) => navigate(event, pageCount)}>
        {t('pagination.last')} <span aria-hidden="true">&raquo;</span>
      </button>
    </nav>
  );
}
