import assert from 'node:assert/strict';
import test from 'node:test';
import { readdirSync, readFileSync } from 'node:fs';

import {
  createTranslator, getTranslations, loadTranslations, normalizeLocale, pickLocale, t, textDirection,
} from './i18n.js';

const publicDir = new URL('../public/', import.meta.url);
const readJson = (name) => JSON.parse(readFileSync(new URL(name, publicDir), 'utf8'));
const english = readJson('rdf-i18n-en.json');
const params = (message) => [...new Set(message.match(/\$\d+/g))].sort();

test('substitutes parameters, formats numbers, and chooses plural forms', () => {
  const translate = createTranslator('nl', {
    rows: '$1 {{PLURAL:$1|rij|rijen}} in $2',
    explicit: '{{PLURAL:$1|0=geen|één item|$1 items}}',
  });
  assert.equal(translate('rows', 1, 'A'), '1 rij in A');
  assert.equal(translate('rows', 12345, 'A'), '12.345 rijen in A');
  assert.equal(translate('explicit', 0), 'geen');
  assert.equal(translate('explicit', 1), 'één item');
  assert.equal(translate('explicit', 3), '3 items');
  assert.equal(translate('missing.key'), 'missing.key');
  const element = { type: 'strong' };
  assert.deepEqual(translate.parts('rows', 2, element), ['2', ' rijen in ', element]);
});

test('detects right-to-left locales and isolates their string parameters', () => {
  assert.equal(textDirection('ar_LB'), 'rtl');
  assert.equal(textDirection('he'), 'rtl');
  assert.equal(textDirection('nl'), 'ltr');

  const arabic = createTranslator('ar', {
    rows: '{{PLURAL:$1|zero|one|two|few|many|other}}',
    label: 'IRI: $1',
  });
  assert.equal(arabic.direction, 'rtl');
  assert.deepEqual([0, 1, 2, 3, 11, 100].map((n) => arabic('rows', n)),
    ['zero', 'one', 'two', 'few', 'many', 'other']);
  assert.equal(arabic('label', 'http://x/'), 'IRI: \u2068http://x/\u2069');
  assert.equal(createTranslator('nl', { label: 'IRI: $1' })('label', 'http://x/'), 'IRI: http://x/');
});

test('normalizes locales and falls back from region to language to English', () => {
  assert.equal(normalizeLocale('pt-br'), 'pt_BR');
  assert.equal(normalizeLocale('../en'), null);
  assert.equal(pickLocale('nl_BE', ['en', 'nl']), 'nl');
  assert.equal(pickLocale('pt-br', ['en', 'pt_BR']), 'pt_BR');
  assert.equal(pickLocale('it', ['en', 'nl']), 'en');
  assert.equal(pickLocale('../../evil', ['en', 'nl']), 'en');
});

test('requests only listed locales and falls back to bundled English', async (t2) => {
  const requested = [];
  t2.mock.method(globalThis, 'fetch', async (url) => {
    requested.push(new URL(url).pathname);
    if (String(url).endsWith('rdf-i18n-en.json')) return new Response('{}', { status: 404 });
    return Response.json({ 'app.title': 'RDF-voorbeeld' });
  });
  const base = 'https://example.org/previewers/RDFPreview.html';
  await loadTranslations(base, 'it', english);
  assert.equal(t('app.title'), english['app.title']);
  assert.equal(getTranslations().locale, 'en');
  await loadTranslations(base, 'nl_BE', english);
  assert.equal(t('app.title'), 'RDF-voorbeeld');
  assert.equal(getTranslations().locale, 'nl_BE');
  assert.equal(t('tab.source'), english['tab.source']);
  // No URL locale, then browser languages in order of preference.
  await loadTranslations(base, [null, 'it-IT', 'nl', 'en'], english);
  assert.equal(getTranslations().locale, 'nl');
  await loadTranslations(base, ['it', 'en-GB', 'nl'], english);
  assert.equal(getTranslations().locale, 'en_GB');
  assert.deepEqual(requested, [
    '/previewers/rdf-i18n-en.json', '/previewers/rdf-i18n-en.json', '/previewers/rdf-i18n-nl.json',
    '/previewers/rdf-i18n-en.json', '/previewers/rdf-i18n-nl.json', '/previewers/rdf-i18n-en.json',
  ]);
});

test('every listed translation exists and matches the English keys and parameters', () => {
  const locales = english['@metadata'].locales;
  const files = readdirSync(publicDir).filter((name) => /^rdf-i18n-.+\.json$/.test(name));
  assert.deepEqual(files.map((name) => name.slice(9, -5)).sort(), [...locales].sort());
  for (const locale of locales.filter((code) => code !== 'en')) {
    const messages = readJson(`rdf-i18n-${locale}.json`);
    for (const [key, message] of Object.entries(english)) {
      if (key.startsWith('@')) continue;
      assert.equal(typeof messages[key], 'string', `${locale} lacks ${key}`);
      assert.deepEqual(params(messages[key]), params(message), `${locale} ${key} parameters`);
    }
  }
});

test('every literal message key used in the source is defined in English', () => {
  const sourceDir = new URL('../', import.meta.url);
  const files = readdirSync(sourceDir, { recursive: true })
    .filter((name) => /\.(js|jsx)$/.test(name) && !name.endsWith('.test.js'));
  const pattern = /(?:\b(?:t|tParts)\(\s*|id=|messageKey:\s*)['"]([a-z]+\.[\w.-]+)['"]/g;
  const missing = new Set();
  let found = 0;
  for (const file of files) {
    for (const [, key] of readFileSync(new URL(file, sourceDir), 'utf8').matchAll(pattern)) {
      found += 1;
      if (!Object.hasOwn(english, key)) missing.add(`${file}: ${key}`);
    }
  }
  assert.ok(found > 100, `only ${found} message keys found`);
  assert.deepEqual([...missing], []);
});
