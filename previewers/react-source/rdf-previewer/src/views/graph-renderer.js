import { DEFAULT_STYLES } from 'sigma';
import {
  extremityArrow, layerFill, pathCurved, pathLine, pathLoop, sdfCircle, sdfDiamond, sdfSquare,
} from 'sigma/rendering';

const DIMMED_NODE = '#dde4e8';
const DIMMED_EDGE = '#eef2f4';
const ACTIVE_EDGE = '#4d6b78';

export function createSigmaSettings() {
  return {
    primitives: {
      depthLayers: [
        'edges', 'nodes', 'topEdges', 'topNodes', 'selectionLabels',
        'focusedNode', 'hoveredEdge', 'hoveredNode',
      ],
      nodes: {
        shapes: [sdfCircle(), sdfSquare(), sdfDiamond()],
        layers: [layerFill()],
      },
      edges: {
        paths: [pathLine(), pathCurved(), pathLoop()],
        extremities: [extremityArrow()],
      },
    },
    customNodeState: {
      isDimmed: false, isSelected: false, isInNeighborhood: false, isFocused: false,
    },
    customEdgeState: { isDimmed: false, isSelected: false, isIncident: false },
    styles: {
      nodes: {
        ...DEFAULT_STYLES.nodes,
        shape: { attribute: 'shape', defaultValue: 'circle' },
        color: {
          whenState: { isDimmed: true, isHovered: false },
          then: DIMMED_NODE,
          else: { attribute: 'color', defaultValue: '#1184a9' },
        },
        opacity: { whenState: { isDimmed: true, isHovered: false }, then: 0.4, else: 1 },
        depth: {
          whenState: 'isHovered',
          then: 'hoveredNode',
          else: {
            whenState: 'isFocused',
            then: 'focusedNode',
            else: { whenState: 'isSelected', then: 'topNodes', else: 'nodes' },
          },
        },
        labelDepth: {
          whenState: 'isHovered',
          then: 'hoveredNode',
          else: {
            whenState: 'isFocused',
            then: 'focusedNode',
            else: { whenState: 'isSelected', then: 'selectionLabels', else: 'nodes' },
          },
        },
        labelSize: 11,
        labelColor: '#344955',
        labelVisibility: {
          whenState: 'isHovered',
          then: 'visible',
          else: {
            whenState: 'isInNeighborhood',
            then: 'visible',
            else: { whenState: 'isDimmed', then: 'hidden', else: 'auto' },
          },
        },
        backdropVisibility: {
          whenState: 'isHovered',
          then: 'visible',
          else: { whenState: 'isFocused', then: 'visible', else: 'hidden' },
        },
      },
      edges: {
        ...DEFAULT_STYLES.edges,
        head: 'arrow',
        parallelPath: 'curved',
        selfLoopPath: 'loop',
        color: {
          whenState: 'isHovered',
          then: ACTIVE_EDGE,
          else: {
            whenState: 'isSelected',
            then: ACTIVE_EDGE,
            else: { whenState: 'isDimmed', then: DIMMED_EDGE, else: { attribute: 'color' } },
          },
        },
        size: {
          whenState: 'isHovered',
          then: 3,
          else: { whenState: 'isSelected', then: 2, else: { attribute: 'size' } },
        },
        depth: {
          whenState: 'isHovered',
          then: 'hoveredEdge',
          else: { whenState: 'isSelected', then: 'topEdges', else: 'edges' },
        },
        labelDepth: {
          whenState: 'isHovered',
          then: 'hoveredEdge',
          else: 'selectionLabels',
        },
        labelSize: 10,
        labelColor: ACTIVE_EDGE,
        labelBackgroundColor: 'rgba(255, 255, 255, 0.9)',
        labelVisibility: {
          whenState: 'isHovered',
          then: 'visible',
          else: { whenState: 'isIncident', then: 'visible', else: 'hidden' },
        },
      },
    },
    settings: {
      itemSizesReference: 'screen',
      stagePadding: 45,
      enableEdgeEvents: true,
      renderEdgeLabels: true,
    },
  };
}
