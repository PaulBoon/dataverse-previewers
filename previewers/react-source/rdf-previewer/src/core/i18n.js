export const DEFAULT_LOCALE = 'en';

const LOCALE_PATTERN = /^[a-z]{2,3}(?:[_-][a-z0-9]{2,8})*$/i;
const PLURAL_CATEGORIES = ['zero', 'one', 'two', 'few', 'many', 'other'];
const PLURAL_PATTERN = /\{\{PLURAL:\$(\d+)\|([^}]*)\}\}/g;
const PARAM_PATTERN = /\$(\d+)/;

let active = createTranslator(DEFAULT_LOCALE, {});

/** Normalizes Dataverse locale codes such as `pt-br` to `pt_BR`; returns null when invalid. */
export function normalizeLocale(value) {
  if (typeof value !== 'string' || !LOCALE_PATTERN.test(value)) return null;
  const [language, ...subtags] = value.split(/[_-]/);
  return [
    language.toLowerCase(),
    ...subtags.map((tag) => (
      tag.length === 2 ? tag.toUpperCase()
        : tag.length === 4 ? `${tag[0].toUpperCase()}${tag.slice(1).toLowerCase()}`
          : tag.toLowerCase()
    )),
  ].join('_');
}

function matchLocale(candidate, byLowerCase) {
  const normalized = normalizeLocale(candidate);
  if (!normalized) return null;
  const parts = normalized.split('_');
  for (let length = parts.length; length > 0; length -= 1) {
    const match = byLowerCase.get(parts.slice(0, length).join('_').toLowerCase());
    if (match) return { locale: match, regional: normalized };
  }
  return null;
}

/**
 * Picks the first candidate with a translation, most specific first (`pt_BR`,
 * then `pt`), and falls back to English. `regional` keeps the requested region.
 */
export function resolveLocale(requested, available) {
  const candidates = (Array.isArray(requested) ? requested : [requested]).filter(Boolean);
  const byLowerCase = new Map([DEFAULT_LOCALE, ...available].map((locale) => [locale.toLowerCase(), locale]));
  for (const candidate of candidates) {
    const match = matchLocale(candidate, byLowerCase);
    if (match) return match;
  }
  return { locale: DEFAULT_LOCALE, regional: DEFAULT_LOCALE };
}

export function pickLocale(requested, available) {
  return resolveLocale(requested, available).locale;
}

export function toLanguageTag(locale) {
  return locale.replace(/_/g, '-');
}

// Fallback for browsers without Intl.Locale text info, such as Firefox.
const RTL_LANGUAGES = new Set(['ar', 'arc', 'ckb', 'dv', 'fa', 'he', 'ks', 'ps', 'sd', 'ug', 'ur', 'yi']);

/** Returns `rtl` or `ltr` for a locale such as `ar_LB`. */
export function textDirection(locale) {
  try {
    const info = new Intl.Locale(toLanguageTag(locale));
    const direction = (info.getTextInfo?.() ?? info.textInfo)?.direction;
    if (direction === 'rtl' || direction === 'ltr') return direction;
  } catch {
    // Fall through to the language list.
  }
  return RTL_LANGUAGES.has(locale.split('_')[0].toLowerCase()) ? 'rtl' : 'ltr';
}

function intlFor(locale) {
  const tag = toLanguageTag(locale);
  try {
    return { numbers: new Intl.NumberFormat(tag), plurals: new Intl.PluralRules(tag) };
  } catch {
    return { numbers: new Intl.NumberFormat('en'), plurals: new Intl.PluralRules('en') };
  }
}

/** Keeps string messages only and drops metadata such as `@metadata`. */
export function messagesFrom(json) {
  if (!json || typeof json !== 'object' || Array.isArray(json)) return {};
  return Object.fromEntries(Object.entries(json).filter(([key, value]) => (
    !key.startsWith('@') && typeof value === 'string'
  )));
}

/**
 * Creates a translator for messages in jquery.i18n syntax: `$1` parameters and
 * `{{PLURAL:$1|one|other}}`, including explicit forms such as `0=none`.
 */
export function createTranslator(locale, messages) {
  const { numbers, plurals } = intlFor(locale);
  const direction = textDirection(locale);
  const categories = PLURAL_CATEGORIES.filter((category) => (
    plurals.resolvedOptions().pluralCategories.includes(category)
  ));

  function plural(count, forms) {
    const explicit = forms.find((form) => {
      const match = /^(\d+)=/.exec(form);
      return match && Number(match[1]) === count;
    });
    if (explicit) return explicit.slice(explicit.indexOf('=') + 1);
    const regular = forms.filter((form) => !/^\d+=/.test(form));
    const index = Number.isFinite(count) ? categories.indexOf(plurals.select(count)) : -1;
    return regular[index < 0 ? regular.length - 1 : Math.min(index, regular.length - 1)] ?? '';
  }

  function formatParam(value) {
    if (typeof value === 'number') return numbers.format(value);
    // Isolate inserted text such as IRIs so it cannot reorder a right-to-left sentence.
    return direction === 'rtl' && typeof value === 'string' ? `\u2068${value}\u2069` : value;
  }

  /** Returns message parts; non-text parameters such as React elements are kept as separate parts. */
  function parts(key, ...params) {
    const template = Object.hasOwn(messages, key) ? messages[key] : key;
    const text = template.replace(PLURAL_PATTERN, (_, index, forms) => (
      plural(Number(params[index - 1]), forms.split('|'))
    ));
    return text.split(PARAM_PATTERN).map((part, index) => {
      if (index % 2 === 0) return part;
      const value = params[Number(part) - 1];
      return value === undefined || value === null ? `$${part}` : formatParam(value);
    }).filter((part) => part !== '');
  }

  const translate = (key, ...params) => parts(key, ...params).join('');
  translate.parts = parts;
  translate.number = (value) => numbers.format(value);
  translate.locale = locale;
  translate.direction = direction;
  translate.messages = messages;
  return translate;
}

export function setTranslations(locale, messages) {
  active = createTranslator(locale, messages);
  return active;
}

export function getTranslations() {
  return { locale: active.locale, messages: active.messages };
}

export function getTextDirection() {
  return active.direction;
}

export function t(key, ...params) {
  return active(key, ...params);
}

export function tParts(key, ...params) {
  return active.parts(key, ...params);
}

export function formatNumber(value) {
  return active.number(value);
}

async function fetchJson(url) {
  try {
    const response = await fetch(url, {
      cache: 'no-cache',
      redirect: 'error',
      signal: AbortSignal.timeout(3_000),
    });
    if (!response.ok) return null;
    return await response.json();
  } catch (error) {
    console.warn(`Could not load RDF preview translations from ${url}.`, error);
    return null;
  }
}

/**
 * Loads `rdf-i18n-en.json` and the best match for the requested locales, in
 * order of preference (a single locale or a list). English
 * lists the available locales in `@metadata.locales`, so missing languages are
 * never requested. `bundledEnglish` covers keys absent from the deployed files.
 */
export async function loadTranslations(baseUrl, requested, bundledEnglish) {
  const deployedEnglish = await fetchJson(new URL(`rdf-i18n-${DEFAULT_LOCALE}.json`, baseUrl));
  const english = { ...messagesFrom(bundledEnglish), ...messagesFrom(deployedEnglish) };
  const listed = (deployedEnglish ?? bundledEnglish)?.['@metadata']?.locales;
  const available = Array.isArray(listed) ? listed.filter((locale) => normalizeLocale(locale) === locale) : [];
  const resolved = resolveLocale(requested, available);
  let { locale } = resolved;
  let localized = {};
  if (locale !== DEFAULT_LOCALE) {
    const json = await fetchJson(new URL(`rdf-i18n-${locale}.json`, baseUrl));
    if (json) localized = messagesFrom(json);
    else locale = DEFAULT_LOCALE;
  }
  // Keep the requested region for number formatting and `lang`, e.g. `ar_LB` uses Arabic-Indic digits.
  const language = (code) => code.split('_')[0].toLowerCase();
  if (language(resolved.regional) === language(locale)) locale = resolved.regional;
  return setTranslations(locale, { ...english, ...localized });
}
