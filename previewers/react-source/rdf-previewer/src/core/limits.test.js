import assert from 'node:assert/strict';
import test from 'node:test';

import { DEFAULT_LIMITS, loadLimits } from './limits.js';

test('applies deployment overrides independently and warns about invalid or unknown keys', async (t) => {
  t.mock.method(globalThis, 'fetch', async () => Response.json({
    maxDownloadMiB: 8,
    maxQuads: 0,
    maxSearchLength: '12',
    maxSparqlQueryLength: 131_073,
    sparqlTimeoutSeconds: 4,
    extra: true,
  }));
  const warn = t.mock.method(console, 'warn', () => {});

  assert.deepEqual(await loadLimits('https://example.test/config.json'), {
    ...DEFAULT_LIMITS,
    maxDownloadMiB: 8,
    sparqlTimeoutSeconds: 4,
  });
  assert.equal(warn.mock.callCount(), 4);
});

test('a missing config is optional, but a malformed config warns and uses defaults', async (t) => {
  const fetchConfig = t.mock.method(globalThis, 'fetch', async () => new Response(null, { status: 404 }));
  const warn = t.mock.method(console, 'warn', () => {});
  const url = 'https://example.test/config.json';
  assert.deepEqual(await loadLimits(url), DEFAULT_LIMITS);
  assert.equal(fetchConfig.mock.calls[0].arguments[1].cache, 'no-cache');
  assert.equal(warn.mock.callCount(), 0);

  fetchConfig.mock.mockImplementation(async () => new Response('{'));
  assert.deepEqual(await loadLimits(url), DEFAULT_LIMITS);
  assert.equal(warn.mock.callCount(), 1);
});
