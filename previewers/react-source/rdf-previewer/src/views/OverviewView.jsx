import { shortenIri, termLabel } from '../core/model';
import { FACET_LIMIT } from '../core/overview';
import { formatNumber, t } from '../core/i18n';
import IriLink from './IriLink';
import Message from './Message';


export default function OverviewView({ data, prefixes, loading, error, onRequest }) {
  const { summary, facets } = data ?? {};
  const selectedClass = summary?.classes.find(({ id }) => id === facets.classId);
  const selectedProperty = facets?.properties.find(({ id }) => id === facets.propertyId);
  const valueProperty = selectedProperty ?? (facets?.valueCount ? facets.path.at(-1) : null);
  const pathIds = facets?.path.map(({ id }) => id);
  const selectionPath = selectedProperty ? [...pathIds, selectedProperty.id] : pathIds;
  const moreValues = facets ? Math.min(FACET_LIMIT, facets.valueCount - facets.values.length) : 0;

  return (
    <div>
      <div className="view-toolbar"><h2>{t('tab.overview')}</h2></div>
      {loading && <p className="view-help" role="status">{t('overview.calculating')}</p>}
      {error && <p className="diagnostics" role="alert">{error}</p>}
      {summary && (
        <div className="overview-content" aria-busy={loading}>
          <div className="summary" role="group" aria-label={t('overview.uniqueTerms')}>
            {['subjects', 'predicates', 'objects'].map((kind) => (
              <span key={kind}>
                <Message id={`overview.${kind}`} params={[summary[kind], <strong>{formatNumber(summary[kind])}</strong>]} />
              </span>
            ))}
          </div>
          <p>{t('overview.countsNote')}</p>
          <div className="overview-facets">
            <Facet
              title={t('overview.topClasses', FACET_LIMIT)}
              entries={summary.classes}
              empty={t('overview.noClasses')}
              selected={facets.classId}
              onSelect={(id) => onRequest(id === facets.classId ? null : id)}
              onAction={facets.classId === null ? undefined : () => onRequest()}
              actionLabel={t('overview.allClasses')}
              prefixes={prefixes}
              loading={loading}
            />
            <Facet
              title={facets.allProperties ? t('overview.allProperties') : t('overview.topProperties', FACET_LIMIT)}
              scope={(selectedClass || pathIds.length > 0) && (
                <PropertyPath
                  selectedClass={selectedClass}
                  path={facets.path}
                  prefixes={prefixes}
                  loading={loading}
                  onNavigate={(depth) => onRequest(facets.classId, pathIds.slice(0, depth))}
                />
              )}
              entries={facets.properties}
              empty={pathIds.length ? t('overview.noLinkedProperties') : t('overview.noProperties')}
              selected={facets.propertyId}
              onSelect={(id) => onRequest(
                facets.classId, id === facets.propertyId ? pathIds : [...pathIds, id], facets.allProperties,
              )}
              onAction={facets.propertyCount > facets.properties.length ? () => onRequest(
                facets.classId, selectionPath, true, facets.values.length || undefined,
              ) : undefined}
              actionLabel={t('overview.allProperties')}
              prefixes={prefixes}
              loading={loading}
            />
            <section className="overview-facet">
              <h3>{t('overview.values')}</h3>
              {valueProperty ? (
                <>
                  <p title={valueProperty.term.value}>
                    {t(
                      selectedProperty ? 'overview.valueCount' : 'overview.undescribedValueCount',
                      termLabel(valueProperty.term, prefixes), facets.values.length, facets.valueCount,
                    )}
                  </p>
                  {facets.values.length ? (
                    <ol>
                      {facets.values.map(({ id, term, count }) => (
                        <li key={id}>
                          <span><ValueLabel term={term} prefixes={prefixes} /></span>
                          <strong>{formatNumber(count)}</strong>
                        </li>
                      ))}
                    </ol>
                  ) : <p>{t('overview.noValues')}</p>}
                  {moreValues > 0 && (
                    <button
                      type="button"
                      className="overview-clear"
                      disabled={loading}
                      onClick={() => onRequest(
                        facets.classId, selectionPath, facets.allProperties, facets.values.length + FACET_LIMIT,
                      )}
                    >
                      {t('overview.showMore', moreValues)}
                    </button>
                  )}
                </>
              ) : <p>{t('overview.selectProperty')}</p>}
            </section>
          </div>
        </div>
      )}
    </div>
  );
}

function ValueLabel({ term, prefixes }) {
  if (term.termType === 'Literal') {
    return (
      <>
        <code dir="ltr">"<bdi>{term.value}</bdi>"</code>
        {term.language && <span dir="ltr">{` @${term.language}`}</span>}{' '}
        <small dir="ltr" title={term.datatype.value}>{termLabel(term.datatype, prefixes)}</small>
      </>
    );
  }
  if (term.termType === 'NamedNode') return <IriLink term={term} prefixes={prefixes} />;
  if (term.termType === 'BlankNode') return <em>{t('overview.blankNodes')}</em>;
  return <span dir="ltr">{termLabel(term, prefixes)}</span>;
}

function PropertyPath({ selectedClass, path, prefixes, loading, onNavigate }) {
  const terms = [selectedClass?.term, ...path.map(({ term }) => term)];
  return (
    <nav className="overview-path" aria-label={t('overview.propertyPath')}>
      <ol>
        {terms.map((term, depth) => {
          const label = term ? <span dir="ltr">{termLabel(term, prefixes)}</span> : t('overview.allProperties');
          return (
            <li key={depth}>
              {depth > 0 && <span aria-hidden="true"> / </span>}
              {depth === path.length ? (
                <span aria-current="location" title={term?.value}>{label}</span>
              ) : (
                <button type="button" disabled={loading} onClick={() => onNavigate(depth)} title={term?.value}>
                  {label}
                </button>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}

function Facet({ title, scope, entries, empty, selected, onSelect, onAction, actionLabel, prefixes, loading }) {
  return (
    <section className="overview-facet">
      <h3>{title}</h3>
      {scope}
      {entries.length ? (
        <ol>
          {entries.map(({ id, term, count, datatypes, resourceKinds }) => (
            <li key={id}>
              <button type="button" aria-pressed={id === selected} disabled={loading} onClick={() => onSelect(id)} title={term.value}>
                <span>
                  <span dir="ltr">{termLabel(term, prefixes)}</span>
                  {datatypes && (
                    <small className="overview-property-types" dir="ltr" title={datatypes.join(', ') || undefined}>
                      {[
                        ...datatypes.map((iri) => shortenIri(iri, prefixes)),
                        ...resourceKinds.map((kind) => t(`term.${kind}`)),
                      ].join(', ')}
                    </small>
                  )}
                </span>
                <strong>{formatNumber(count)}</strong>
              </button>
            </li>
          ))}
        </ol>
      ) : <p>{empty}</p>}
      {onAction && (
        <button type="button" className="overview-clear" disabled={loading} onClick={onAction}>
          {actionLabel}
        </button>
      )}
    </section>
  );
}
