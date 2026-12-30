export const DEFAULT_LIMITS = Object.freeze({
  maxDownloadMiB: 25,
  maxQuads: 200_000,
  maxSearchLength: 2_048,
  maxSparqlQueryLength: 32_768,
  sparqlTimeoutSeconds: 15,
});

const DEFAULT_CONFIG = Object.freeze({ ...DEFAULT_LIMITS, enableGraph: true, enableSparql: true });

const CEILINGS = {
  maxDownloadMiB: 100,
  maxQuads: 500_000,
  maxSearchLength: 8_192,
  maxSparqlQueryLength: 131_072,
  sparqlTimeoutSeconds: 120,
};

export async function loadPreviewConfig(url) {
  let text;
  try {
    const response = await fetch(url, {
      cache: 'no-cache',
      redirect: 'error',
      signal: AbortSignal.timeout(3_000),
    });
    if (response.status === 404) return DEFAULT_CONFIG;
    if (!response.ok) {
      console.debug(`Optional RDF preview config unavailable (HTTP ${response.status}); using defaults.`);
      return DEFAULT_CONFIG;
    }
    text = await response.text();
  } catch (error) {
    console.debug('Optional RDF preview config unavailable; using defaults.', error);
    return DEFAULT_CONFIG;
  }

  try {
    const overrides = JSON.parse(text);
    if (!overrides || typeof overrides !== 'object' || Array.isArray(overrides)) {
      throw new Error('Expected a JSON object.');
    }

    const config = { ...DEFAULT_CONFIG };
    for (const [key, value] of Object.entries(overrides)) {
      if (key === 'enableGraph' || key === 'enableSparql') {
        if (typeof value === 'boolean') config[key] = value;
        else console.warn(`RDF preview config: "${key}" must be true or false; using the default.`);
      } else if (!Object.hasOwn(CEILINGS, key)) {
        console.warn(`RDF preview config: ignoring unknown setting "${key}".`);
      } else if (!Number.isSafeInteger(value) || value < 1 || value > CEILINGS[key]) {
        console.warn(`RDF preview config: "${key}" must be an integer from 1 to ${CEILINGS[key]}; using the default.`);
      } else {
        config[key] = value;
      }
    }
    return config;
  } catch (error) {
    console.warn('Invalid RDF preview config; using defaults.', error);
    return DEFAULT_CONFIG;
  }
}

export function validateSearchText(text, maxLength) {
  if (typeof text !== 'string') throw new Error('Invalid search text.');
  if (text.length > maxLength) {
    throw new Error(`Search text is limited to ${maxLength.toLocaleString()} characters.`);
  }
}

export function validateSparqlQuery(query, maxLength) {
  if (typeof query !== 'string') throw new Error('Invalid SPARQL query.');
  if (query.length > maxLength) {
    throw new Error(`SPARQL queries are limited to ${maxLength.toLocaleString()} characters.`);
  }
  if (!query.trim()) throw new Error('Enter a SPARQL query.');
}
