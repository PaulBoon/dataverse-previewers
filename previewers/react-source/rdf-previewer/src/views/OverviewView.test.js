import assert from 'node:assert/strict';
import test from 'node:test';
import { fileURLToPath } from 'node:url';
import { Store } from 'n3';
import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { createServer } from 'vite';

import { queryOverview, summarizeOverview } from '../core/overview.js';
import { parseRdf } from '../core/parse.js';

test('Overview shows an undescribed IRI alongside the linked resource properties', async (t) => {
  const vite = await createServer({
    root: fileURLToPath(new URL('../..', import.meta.url)),
    server: { middlewareMode: true, hmr: false, watch: null },
    optimizeDeps: { noDiscovery: true },
  });
  t.after(() => vite.close());
  const { default: OverviewView } = await vite.ssrLoadModule('/src/views/OverviewView.jsx');
  const { setTranslations, messagesFrom } = await vite.ssrLoadModule('/src/core/i18n.js');
  const { default: english } = await vite.ssrLoadModule('/src/public/rdf-i18n-en.json');
  setTranslations('en', messagesFrom(english));
  const { quads, prefixes } = parseRdf(`
    @prefix ex: <https://example.org/> .
    ex:a ex:link ex:local, ex:external .
    ex:local ex:name "Local" .
  `);
  const store = new Store(quads);
  const summary = summarizeOverview(store);
  const facets = queryOverview(store, summary, null, ['https://example.org/link']);
  const html = renderToStaticMarkup(createElement(OverviewView, { data: { summary, facets }, prefixes }));
  assert.match(html, /ex:name/);
  assert.match(html, /ex:link: values not described in the loaded data \(1 of 1\)/);
  assert.match(html, /href="https:\/\/example\.org\/external"/);
  assert.doesNotMatch(html, /href="https:\/\/example\.org\/local"/);
});
