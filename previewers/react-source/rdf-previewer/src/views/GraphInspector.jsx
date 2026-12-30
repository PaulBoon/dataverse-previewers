import { useState } from 'react';

import { getNodeRelationships, hiddenNeighborCount, MAX_EXPANSION_NODES } from '../core/graph';
import { termLabel } from '../core/model';
import { t } from '../core/i18n';
import Message from './Message';

const RELATIONSHIPS_PER_PAGE = 25;

export default function GraphInspector({
  graph, index, node, edge, layingOut, headingRef, onJumpTo, onInspectEdge, onExpand, onCenter, onClear,
}) {
  return (
    <aside className="graph-inspector" aria-labelledby="graph-inspector-heading">
      <header>
        <h3 id="graph-inspector-heading" ref={headingRef} tabIndex={-1}>{t('graph.inspector')}</h3>
        {(node || edge) && (
          <button type="button" className="graph-button" onClick={onClear}>{t('graph.clearSelection')}</button>
        )}
      </header>
      <div className="graph-inspector-content" key={node?.id ?? edge}>
        {node ? (
          <NodeDetails
            graph={graph}
            index={index}
            node={node}
            layingOut={layingOut}
            onJumpTo={onJumpTo}
            onInspectEdge={onInspectEdge}
            onExpand={onExpand}
            onCenter={onCenter}
          />
        ) : edge ? (
          <EdgeDetails graph={graph} index={index} edge={edge} onJumpTo={onJumpTo} />
        ) : <p>{t('graph.selectHint')}</p>}
      </div>
    </aside>
  );
}

function NodeDetails({ graph, index, node, layingOut, onJumpTo, onInspectEdge, onExpand, onCenter }) {
  const [offset, setOffset] = useState(0);
  const { id, term, types } = node;
  const hidden = hiddenNeighborCount(graph, index, id);
  const shown = graph.neighbors(id).filter((neighbor) => neighbor !== id).length;
  const relationships = getNodeRelationships(graph, index, node, offset, RELATIONSHIPS_PER_PAGE);
  const end = offset + relationships.length;
  const expansion = Math.min(hidden, MAX_EXPANSION_NODES);

  return (
    <>
      <h4>{t('graph.node')}</h4>
      <dl>
        <dt>{t('graph.termKind')}</dt>
        <dd>{t(`term.${term.termType}`)}</dd>
        <dt>{term.termType === 'NamedNode' ? t('graph.fullIri') : t('graph.value')}</dt>
        <dd><code dir="auto">{termValue(node)}</code></dd>
        {term.language && <><dt>{t('graph.language')}</dt><dd>{term.language}</dd></>}
        {term.datatype && <><dt>{t('graph.datatype')}</dt><dd><code dir="ltr">{term.datatype.value}</code></dd></>}
        {types.length > 0 && (
          <>
            <dt>{t('graph.rdfTypes', types.length)}</dt>
            <dd>
              <ul>
                {types.slice(0, 5).map((typeId) => (
                  <li key={typeId}><code dir="ltr">{index.nodes.get(typeId).term.value}</code></li>
                ))}
              </ul>
              {types.length > 5 && <p>{t('graph.moreTypes')}</p>}
            </dd>
          </>
        )}
      </dl>
      <p>{t('graph.neighbors', shown, hidden)}</p>
      <div className="graph-inspector-actions">
        <button
          type="button"
          className="graph-button"
          disabled={!hidden || layingOut}
          onClick={() => onExpand(id)}
        >
          {hidden ? t('graph.expand', expansion) : t('graph.allNeighborsShown')}
        </button>
        <button type="button" className="graph-button" onClick={() => onCenter(id)}>{t('graph.center')}</button>
      </div>
      <h4>{t('graph.relationships', node.edges.length)}</h4>
      {node.edges.length > RELATIONSHIPS_PER_PAGE && (
        <div className="graph-inspector-actions">
          <span role="status">{t('graph.relationshipRange', offset + 1, end, node.edges.length)}</span>
          <button type="button" className="graph-button" disabled={!offset} onClick={() => setOffset(offset - RELATIONSHIPS_PER_PAGE)}>
            {t('pagination.previous')}
          </button>
          <button type="button" className="graph-button" disabled={end === node.edges.length} onClick={() => setOffset(end)}>
            {t('pagination.next')}
          </button>
        </div>
      )}
      <ul className="graph-relationships">
        {relationships.map(({ key, direction, other, predicate, graphName, shown: edgeShown }) => (
          <li key={key}>
            <small>{t(`graph.direction.${direction}`)}{!edgeShown && ` ${t('graph.hiddenEdge')}`}</small>
            {edgeShown ? (
              <button type="button" className="graph-term-button" onClick={() => onInspectEdge(key)} title={predicate.value}>
                <bdi dir="ltr">{termLabel(predicate, index.prefixes)}</bdi>
              </button>
            ) : <code dir="ltr" title={predicate.value}>{termLabel(predicate, index.prefixes)}</code>}
            {other.id !== id && (
              <button
                type="button"
                className="graph-term-button"
                disabled={layingOut && !edgeShown}
                onClick={() => onJumpTo(other.id)}
                title={termValue(other)}
              >
                <bdi>{other.label}</bdi>{other.term.language && ` @${other.term.language}`}
              </button>
            )}
            {graphName !== undefined && <small>{t('graph.inGraph', graphName)}</small>}
          </li>
        ))}
      </ul>
    </>
  );
}

function EdgeDetails({ graph, index, edge, onJumpTo }) {
  const [source, target] = graph.extremities(edge);
  const subject = index.nodes.get(source);
  const object = index.nodes.get(target);
  const attrs = graph.getEdgeAttributes(edge);

  return (
    <>
      <h4>{t('graph.edge')}</h4>
      <dl>
        <dt>{t('graph.subject')}</dt>
        <dd><Endpoint node={subject} onJumpTo={onJumpTo} /></dd>
        <dt>{t('graph.predicate')}</dt>
        <dd><code dir="ltr">{attrs.title}</code></dd>
        <dt>{t('graph.object')}</dt>
        <dd><Endpoint node={object} onJumpTo={onJumpTo} /></dd>
        <dt>{t('graph.graph')}</dt>
        <dd>{attrs.graphName === undefined ? t('graph.defaultGraph') : <code dir="ltr">{attrs.graphName}</code>}</dd>
      </dl>
    </>
  );
}

function Endpoint({ node, onJumpTo }) {
  return (
    <>
      <button type="button" className="graph-term-button" onClick={() => onJumpTo(node.id)}>
        <code dir="auto">{termValue(node)}</code>
      </button>
      {node.term.language && <small>{t('graph.languageValue', node.term.language)}</small>}
      {node.term.datatype && <small><Message id="graph.datatypeValue" params={[<code dir="ltr">{node.term.datatype.value}</code>]} /></small>}
    </>
  );
}

function termValue({ term, label }) {
  return term.termType === 'NamedNode' ? term.value
    : term.termType === 'Literal' ? `"${term.value}"` : label;
}
