import { safeExternalUrl, termLabel } from '../core/model';

/** Shows an IRI as a prefixed name, linking HTTP(S) IRIs in a new tab. */
export default function IriLink({ term, prefixes }) {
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

  if (!externalUrl) return <span dir="ltr" title={term.value}>{label}</span>;
  return (
    <a href={externalUrl} target="_blank" rel="noreferrer" dir="ltr" title={term.value}>
      {label}
    </a>
  );
}
