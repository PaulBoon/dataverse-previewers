import { MultiDirectedGraph } from 'graphology';
import forceAtlas2 from 'graphology-layout-forceatlas2';

self.onmessage = ({ data }) => {
  try {
    const graph = new MultiDirectedGraph();
    graph.import(data);
    const positions = forceAtlas2(graph, {
      iterations: 100,
      settings: {
        ...forceAtlas2.inferSettings(graph),
        barnesHutOptimize: true,
      },
    });
    if (Object.values(positions).some(({ x, y }) => !Number.isFinite(x) || !Number.isFinite(y))) {
      self.postMessage({ type: 'error', messageKey: 'error.layoutPositions' });
      return;
    }
    self.postMessage({ type: 'done', positions });
  } catch (reason) {
    // This worker has no translations; the UI translates messageKey.
    self.postMessage(reason instanceof Error
      ? { type: 'error', message: reason.message }
      : { type: 'error', messageKey: 'error.layoutFailed' });
  }
};
