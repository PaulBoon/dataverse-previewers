import { useCallback, useEffect, useMemo, useRef, useState } from 'react';

import {
  createGraphIndex, createGraphPreview, expandNode, hiddenNeighborCount, MAX_GRAPH_NODES,
  revealNode, searchNodes,
} from '../core/graph';
import { MAX_QUADS, MAX_VISIBLE_QUADS } from '../core/load';
import { buildGraph } from '../core/model';
import GraphInspector from './GraphInspector';
import useSigmaGraph from './useSigmaGraph';
import { formatNumber, t } from '../core/i18n';
import Message from './Message';

/**
 * @description Renders an interactive graph view of RDF triples.
 * Provides a filterable graph overview for exploring relationships without
 * overwhelming the view when an RDF file contains many nodes.
 */
export default function GraphView({
  quads, prefixes, fullModel, quadLimit, fullGraphLoading, fullGraphError, onRequestFullGraph,
  maxSearchLength,
}) {
  const [filter, setFilter] = useState('');
  const [layout, setLayout] = useState('circular');
  const [resetKey, setResetKey] = useState(0);
  const previewModel = useMemo(() => buildGraph(quads), [quads]);
  const model = layout === 'full' && quadLimit > MAX_VISIBLE_QUADS ? fullModel : previewModel;
  const index = useMemo(() => model && createGraphIndex(model, prefixes), [model, prefixes]);
  const { graph, truncated } = useMemo(
    () => index
      ? createGraphPreview(index.model, prefixes, filter, layout, index)
      : { graph: null, truncated: false },
    // resetKey rebuilds the graph to discard expansions and revealed search results.
    [index, prefixes, filter, layout, resetKey],
  );

  return (
    <div className="graph-view">
      <div className="view-toolbar">
        <h2>{t('tab.graph')}</h2>
        <span>
          <Message id="app.poweredBy" params={[
            <a href="https://www.sigmajs.org" target="_blank" rel="noopener noreferrer">Sigma.js</a>,
          ]} />
        </span>
        <label className="filter-control">
          <span>{t('graph.layout')}</span>
          <select
            value={layout}
            onChange={(event) => {
              const nextLayout = event.target.value;
              setLayout(nextLayout);
              if (nextLayout === 'full') onRequestFullGraph();
            }}
          >
            <option value="circular">{t('graph.layoutCircular', MAX_GRAPH_NODES)}</option>
            <option value="full">{t('graph.layoutForce')}</option>
          </select>
        </label>
        {layout === 'full' && (
          <label className="filter-control">
            <span>{t('graph.quadLimit')}</span>
            <select
              value={quadLimit}
              onChange={(event) => onRequestFullGraph(Number(event.target.value))}
            >
              {[MAX_VISIBLE_QUADS, 25_000, 50_000, 100_000, 150_000, MAX_QUADS].map((limit) => (
                <option key={limit} value={limit}>{formatNumber(limit)}</option>
              ))}
            </select>
          </label>
        )}
        <label className="filter-control">
          <span>{t('graph.filter')}</span>
          <input
            type="search"
            maxLength={maxSearchLength}
            dir="auto"
            value={filter}
            onChange={(event) => setFilter(event.target.value)}
            placeholder={t('graph.filterPlaceholder')}
          />
        </label>
      </div>
      {fullGraphLoading && layout === 'full' && (
        <p className="view-help" role="status">
          {t('graph.preparing', quadLimit)}
        </p>
      )}
      {fullGraphError && layout === 'full' && (
        <p className="diagnostics" role="alert">{fullGraphError}</p>
      )}
      {graph && (
        <>
          <p className="view-help">
            {truncated ? t('graph.filterHelpLimited', MAX_GRAPH_NODES) : t('graph.filterHelp')}
            {layout === 'full' && ` ${t('graph.forceHelp', quadLimit)}`}
          </p>
          {graph.order ? (
            <GraphExplorer
              maxSearchLength={maxSearchLength}
              graph={graph}
              layout={layout}
              index={index}
              onReset={() => setResetKey((key) => key + 1)}
            />
          ) : <p className="empty-state">{t('graph.noNodes')}</p>}
        </>
      )}
    </div>
  );
}

function GraphExplorer({ graph, layout, index, onReset, maxSearchLength }) {
  const searchRef = useRef(null);
  const inspectorHeadingRef = useRef(null);
  const [selection, setSelection] = useState(null);
  const [typeKey, setTypeKey] = useState(null);
  const [query, setQuery] = useState('');
  const [notice, setNotice] = useState('');
  const [version, setVersion] = useState(0);
  const results = useMemo(() => searchNodes(index, query), [index, query]);
  const nodeId = selection?.kind === 'node' && graph.hasNode(selection.key) ? selection.key : null;
  const edgeId = selection?.kind === 'edge' && graph.hasEdge(selection.key) ? selection.key : null;

  const selectItem = useCallback((kind, key) => {
    setTypeKey(null);
    setSelection({ kind, key });
    setNotice('');
  }, []);

  const clearSelection = useCallback(() => {
    setSelection(null);
    setTypeKey(null);
    setNotice('');
  }, []);

  const centerOn = useCallback((node, zoomIn = true) => {
    const renderer = rendererRef.current;
    if (!renderer || !graph.hasNode(node)) return;
    renderer.refresh();
    const data = renderer.getNodeDisplayData(node);
    if (!data) return;
    const camera = renderer.getCamera();
    camera.animate({
      x: data.x, y: data.y, ratio: zoomIn ? Math.min(camera.ratio, 0.5) : camera.ratio,
    }, { duration: 500 });
  }, [graph]);

  const expand = useCallback((node) => {
    if (layingOutRef.current) {
      setNotice(t('graph.waitExpand'));
      return;
    }
    const added = expandNode(graph, index, node);
    const remaining = hiddenNeighborCount(graph, index, node);
    selectItem('node', node);
    setVersion((value) => value + 1);
    const { label } = index.nodes.get(node);
    setNotice(!added.length ? t('graph.allShownOf', label)
      : remaining ? t('graph.addedRemaining', added.length, label, remaining)
        : t('graph.added', added.length, label));
    // Added nodes can enlarge the graph bounds, which reframes the view; keep the expanded node in sight.
    if (added.length) centerOn(node, false);
  }, [graph, index, centerOn, selectItem]);

  const jumpTo = useCallback((node) => {
    if (layingOutRef.current && !graph.hasNode(node)) {
      setNotice(t('graph.waitReveal'));
      return;
    }
    const revealed = revealNode(graph, index, node);
    selectItem('node', node);
    setQuery('');
    setVersion((value) => value + 1);
    setNotice(revealed ? t('graph.revealed', index.nodes.get(node).label) : '');
    centerOn(node);
    inspectorHeadingRef.current?.focus();
  }, [graph, index, centerOn, selectItem]);

  const expandRef = useRef(expand);
  expandRef.current = expand;
  const eventsRef = useRef(null);
  eventsRef.current = { selectItem, clearSelection, expand: expandRef.current };
  const { containerRef, rendererRef, layingOutRef, error, layingOut } = useSigmaGraph(graph, layout, eventsRef);

  useEffect(() => {
    clearSelection();
  }, [graph, layout, clearSelection]);

  useEffect(() => {
    const renderer = rendererRef.current;
    if (renderer) applyExplorationState(renderer, graph, nodeId, edgeId, typeKey);
  }, [graph, nodeId, edgeId, typeKey, version]);

  return (
    <div
      className="graph-explorer"
      onKeyDown={(event) => {
        if (event.key === 'Escape') clearSelection();
      }}
    >
      <div className="graph-explorer-bar">
        <form
          className="graph-search"
          role="search"
          aria-label={t('graph.searchLabel')}
          onSubmit={(event) => {
            event.preventDefault();
            if (results[0]) jumpTo(results[0].id);
          }}
        >
          <label className="filter-control">
            <span>{t('graph.search')}</span>
            <input
              ref={searchRef}
              type="search"
              maxLength={maxSearchLength}
              dir="auto"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder={t('graph.searchPlaceholder')}
              aria-controls={query.trim() ? 'graph-search-results' : undefined}
              aria-describedby="graph-access-help"
            />
          </label>
          <span className="visually-hidden" role="status">
            {query.trim() && (results.length ? t('graph.matchingNodes', results.length) : t('graph.noMatchingNodes'))}
          </span>
          {query.trim() && (
            <ul id="graph-search-results" className="graph-search-results">
              {results.length ? results.map((node) => (
                <li key={node.id}>
                  <button type="button" onClick={() => jumpTo(node.id)} title={node.term.value}>
                    <span className={`graph-swatch graph-swatch-${node.shape}`} style={{ background: node.color }} aria-hidden="true" />
                    <span className="graph-search-label">
                      <bdi>{node.label}</bdi>{node.term.language && ` @${node.term.language}`}
                    </span>
                    {!graph.hasNode(node.id) && <span className="graph-search-hidden">{t('graph.hidden')}</span>}
                  </button>
                </li>
              )) : <li className="graph-search-empty">{t('graph.noMatchingNodes')}</li>}
            </ul>
          )}
        </form>
        <button type="button" className="graph-button" onClick={onReset}>{t('graph.reset')}</button>
      </div>
      <p className="view-help" role="status">
        {t('graph.showing', graph.order, graph.size)}
        {' '}{t('graph.help')}
        {layingOut && ` ${t('graph.computing')}`}
        {notice && ` ${notice}`}
      </p>
      <p className="visually-hidden" id="graph-access-help">
        {t('graph.accessHelp')}
      </p>
      <ul className="graph-legend" aria-label={t('graph.legendLabel')}>
        {index.legend.map((entry) => {
          const label = entry.key.startsWith('type:') ? entry.label : t(`graph.legend.${entry.key}`);
          return (
            <li key={entry.key}>
              <button
                type="button"
                aria-pressed={typeKey === entry.key}
                title={entry.title ?? t('graph.highlight', label.toLocaleLowerCase(document.documentElement.lang || undefined))}
                onClick={() => {
                  setSelection(null);
                  setNotice('');
                  setTypeKey((key) => key === entry.key ? null : entry.key);
                }}
              >
                <span className={`graph-swatch graph-swatch-${entry.shape}`} style={{ background: entry.color }} aria-hidden="true" />
                <bdi>{label}</bdi>
                <span className="graph-legend-count">{formatNumber(entry.count)}</span>
              </button>
            </li>
          );
        })}
      </ul>
      <div className="graph-workspace">
        <div
          className="graph-frame"
          dir="ltr"
          ref={containerRef}
          role="img"
          tabIndex={0}
          aria-label={t('graph.canvasLabel', graph.order, graph.size)}
          aria-describedby="graph-access-help"
          aria-busy={layingOut}
        />
        <GraphInspector
          headingRef={inspectorHeadingRef}
          graph={graph}
          index={index}
          node={nodeId ? index.nodes.get(nodeId) : null}
          edge={edgeId}
          layingOut={layingOut}
          onJumpTo={jumpTo}
          onInspectEdge={(edge) => {
            selectItem('edge', edge);
            inspectorHeadingRef.current?.focus();
          }}
          onExpand={expand}
          onCenter={centerOn}
          onClear={() => {
            clearSelection();
            searchRef.current?.focus();
          }}
        />
      </div>
      {error && <p className="diagnostics" role="alert">{error}</p>}
    </div>
  );
}

function applyExplorationState(renderer, graph, nodeId, edgeId, typeKey) {
  const neighborhood = nodeId ? new Set([nodeId, ...graph.neighbors(nodeId)])
    : edgeId ? new Set(graph.extremities(edgeId)) : null;
  const selectedNodes = [];
  const dimmedNodes = [];
  const plainNodes = [];
  graph.forEachNode((node, { styleKey }) => {
    if (neighborhood ? neighborhood.has(node) : typeKey && styleKey === typeKey) {
      if (node !== nodeId) selectedNodes.push(node);
    } else {
      (neighborhood || typeKey ? dimmedNodes : plainNodes).push(node);
    }
  });
  const plainNodeState = { isDimmed: false, isSelected: false, isInNeighborhood: false, isFocused: false };
  const selectedNodeState = { ...plainNodeState, isSelected: true, isInNeighborhood: Boolean(neighborhood) };
  renderer.setNodesState(dimmedNodes, { ...plainNodeState, isDimmed: true });
  renderer.setNodesState(plainNodes, plainNodeState);
  renderer.setNodesState(selectedNodes, selectedNodeState);
  if (nodeId) renderer.setNodeState(nodeId, { ...selectedNodeState, isFocused: true });

  const selectedEdges = [];
  const dimmedEdges = [];
  const plainEdges = [];
  graph.forEachEdge((edge, attributes, source, target, sourceAttributes, targetAttributes) => {
    const selected = edgeId ? edge === edgeId
      : nodeId ? source === nodeId || target === nodeId
        : typeKey && (sourceAttributes.styleKey === typeKey || targetAttributes.styleKey === typeKey);
    if (selected) {
      selectedEdges.push(edge);
    } else {
      (neighborhood || typeKey ? dimmedEdges : plainEdges).push(edge);
    }
  });
  renderer.setEdgesState(selectedEdges, { isDimmed: false, isSelected: true, isIncident: Boolean(neighborhood) });
  renderer.setEdgesState(dimmedEdges, { isDimmed: true, isSelected: false, isIncident: false });
  renderer.setEdgesState(plainEdges, { isDimmed: false, isSelected: false, isIncident: false });
}
