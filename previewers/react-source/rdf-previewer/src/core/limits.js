export const DEFAULT_LIMITS = Object.freeze({
  maxDownloadMiB: 25,
  maxQuads: 200_000,
  maxSearchLength: 2_048,
  maxSparqlQueryLength: 32_768,
  sparqlTimeoutSeconds: 15,
});

const CEILINGS = {
  maxDownloadMiB: 100,
  maxQuads: 500_000,
  maxSearchLength: 8_192,
  maxSparqlQueryLength: 131_072,
  sparqlTimeoutSeconds: 120,
};

export async function loadLimits(url) {
  try {
    const response = await fetch(url, {
      cache: 'no-cache',
      redirect: 'error',
      signal: AbortSignal.timeout(3_000),
    });
    if (response.status === 404) return DEFAULT_LIMITS;
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    const overrides = await response.json();
    if (!overrides || typeof overrides !== 'object' || Array.isArray(overrides)) {
      throw new Error('Expected a JSON object.');
    }

    const limits = { ...DEFAULT_LIMITS };
    for (const [key, value] of Object.entries(overrides)) {
      if (!Object.hasOwn(CEILINGS, key)) {
        console.warn(`RDF preview config: ignoring unknown setting "${key}".`);
      } else if (!Number.isSafeInteger(value) || value < 1 || value > CEILINGS[key]) {
        console.warn(`RDF preview config: "${key}" must be an integer from 1 to ${CEILINGS[key]}; using the default.`);
      } else {
        limits[key] = value;
      }
    }
    return limits;
  } catch (error) {
    console.warn('RDF preview config could not be loaded; using default limits.', error);
    return DEFAULT_LIMITS;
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
