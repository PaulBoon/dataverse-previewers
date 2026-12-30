import { useEffect, useRef, useState } from 'react';
import Sigma from 'sigma';

import LayoutWorker from '../core/layout.worker.js?worker&inline';
import { t } from '../core/i18n';
import { createSigmaSettings } from './graph-renderer';

export default function useSigmaGraph(graph, layout, eventsRef) {
  const containerRef = useRef(null);
  const rendererRef = useRef(null);
  const layingOutRef = useRef(false);
  const [error, setError] = useState('');
  const [layingOut, setLayingOut] = useState(false);

  useEffect(() => {
    const container = containerRef.current;
    let renderer;
    let worker;
    setError('');
    setLayingOut(false);
    layingOutRef.current = false;

    try {
      renderer = new Sigma(graph, container, createSigmaSettings());
      rendererRef.current = renderer;
      renderer.on('enterNode', ({ node }) => {
        container.title = graph.getNodeAttribute(node, 'title');
      });
      renderer.on('leaveNode', () => container.removeAttribute('title'));
      renderer.on('enterEdge', ({ edge }) => {
        container.title = graph.getEdgeAttribute(edge, 'title');
      });
      renderer.on('leaveEdge', () => container.removeAttribute('title'));
      renderer.on('clickNode', ({ node }) => {
        container.focus({ preventScroll: true });
        eventsRef.current.selectItem('node', node);
      });
      renderer.on('clickEdge', ({ edge }) => {
        container.focus({ preventScroll: true });
        eventsRef.current.selectItem('edge', edge);
      });
      renderer.on('doubleClickNode', (payload) => {
        payload.preventSigmaDefault();
        eventsRef.current.expand(payload.node);
      });
      renderer.on('clickStage', () => eventsRef.current.clearSelection());
    } catch (reason) {
      renderer?.kill();
      rendererRef.current = null;
      container.replaceChildren();
      setError(t('graph.webglError', reason instanceof Error ? reason.message : t('graph.sigmaFailed')));
      return undefined;
    }

    if (layout === 'full' && graph.order > 1) {
      const finishLayout = () => {
        worker?.terminate();
        layingOutRef.current = false;
        setLayingOut(false);
      };
      const failLayout = (message) => {
        finishLayout();
        setError(t('graph.layoutError', message));
      };
      try {
        worker = new LayoutWorker();
        worker.onmessage = ({ data }) => {
          if (data.type === 'error') {
            failLayout(data.messageKey ? t(data.messageKey) : data.message);
            return;
          }
          graph.updateEachNodeAttributes((node, attributes) => ({
            ...attributes,
            ...data.positions[node],
          }), { attributes: ['x', 'y'] });
          finishLayout();
        };
        worker.onerror = () => failLayout(t('graph.layoutWorkerFailed'));
        worker.onmessageerror = () => failLayout(t('graph.layoutUnreadable'));
        layingOutRef.current = true;
        setLayingOut(true);
        worker.postMessage(graph.export());
      } catch (reason) {
        failLayout(reason instanceof Error ? reason.message : t('graph.layoutStart'));
      }
    }

    return () => {
      worker?.terminate();
      renderer.kill();
      rendererRef.current = null;
      container.removeAttribute('title');
    };
  }, [graph, layout, eventsRef]);

  return { containerRef, rendererRef, layingOutRef, error, layingOut };
}
