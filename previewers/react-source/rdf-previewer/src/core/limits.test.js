import assert from 'node:assert/strict';
import test from 'node:test';

import { DEFAULT_LIMITS, loadPreviewConfig } from './limits.js';

const defaults = { ...DEFAULT_LIMITS, enableGraph: true, enableSparql: true };

test('applies deployment overrides independently and warns about invalid or unknown keys', async (t) => {
  t.mock.method(globalThis, 'fetch', async () => Response.json({
    maxDownloadMiB: 8,
    maxQuads: 0,
    maxSearchLength: '12',
    maxSparqlQueryLength: 131_073,
    sparqlTimeoutSeconds: 4,
    enableGraph: false,
    enableSparql: 'false',
    extra: true,
  }));
  const warn = t.mock.method(console, 'warn', () => {});

  assert.deepEqual(await loadPreviewConfig('https://example.test/config.json'), {
    ...defaults,
    maxDownloadMiB: 8,
    sparqlTimeoutSeconds: 4,
    enableGraph: false,
  });
  assert.equal(warn.mock.callCount(), 5);
});

test('a missing config is optional, but a malformed config warns and uses defaults', async (t) => {
  const fetchConfig = t.mock.method(globalThis, 'fetch', async () => new Response(null, { status: 404 }));
  const warn = t.mock.method(console, 'warn', () => {});
  const url = 'https://example.test/config.json';
  assert.deepEqual(await loadPreviewConfig(url), defaults);
  assert.equal(fetchConfig.mock.calls[0].arguments[1].cache, 'no-cache');
  assert.equal(warn.mock.callCount(), 0);

  fetchConfig.mock.mockImplementation(async () => new Response('{'));
  assert.deepEqual(await loadPreviewConfig(url), defaults);
  assert.equal(warn.mock.callCount(), 1);
});

test('HTTP and network failures for the optional config use defaults without warnings or errors', async (t) => {
  const fetchConfig = t.mock.method(globalThis, 'fetch', async () => new Response(null, { status: 503 }));
  const warn = t.mock.method(console, 'warn', () => {});
  const error = t.mock.method(console, 'error', () => {});
  t.mock.method(console, 'debug', () => {});
  const url = 'https://example.test/config.json';
  assert.deepEqual(await loadPreviewConfig(url), defaults);

  fetchConfig.mock.mockImplementation(async () => { throw new TypeError('Failed to fetch'); });
  assert.deepEqual(await loadPreviewConfig(url), defaults);
  assert.equal(warn.mock.callCount(), 0);
  assert.equal(error.mock.callCount(), 0);
});
