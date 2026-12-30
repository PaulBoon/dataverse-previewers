export const MAX_SEARCH_LENGTH = 2_048;
export const MAX_SPARQL_QUERY_LENGTH = 32_768;
export const SPARQL_TIMEOUT_SECONDS = 15;

export function validateSearchText(text) {
  if (typeof text !== 'string') throw new Error('Invalid search text.');
  if (text.length > MAX_SEARCH_LENGTH) {
    throw new Error(`Search text is limited to ${MAX_SEARCH_LENGTH.toLocaleString()} characters.`);
  }
}

export function validateSparqlQuery(query) {
  if (typeof query !== 'string') throw new Error('Invalid SPARQL query.');
  if (query.length > MAX_SPARQL_QUERY_LENGTH) {
    throw new Error(`SPARQL queries are limited to ${MAX_SPARQL_QUERY_LENGTH.toLocaleString()} characters.`);
  }
  if (!query.trim()) throw new Error('Enter a SPARQL query.');
}
