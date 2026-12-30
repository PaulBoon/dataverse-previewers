import { Parser } from 'n3';
import { t } from './i18n.js';

export function parserFormat(contentType) {
  if (/n-quads/i.test(contentType)) return 'N-Quads';
  if (/trig/i.test(contentType)) return 'TriG';
  if (/n-triples/i.test(contentType)) return 'N-Triples';
  return 'Turtle';
}

export function detectRdfFormat(contentType = '', sample = '') {
  if (/rdf\+xml|application\/xml|text\/xml/i.test(contentType)) return 'RDF/XML';
  if (/ld\+json|application\/json|\+json/i.test(contentType)) return 'JSON-LD';
  if (/n-quads/i.test(contentType)) return 'N-Quads';
  if (/trig/i.test(contentType)) return 'TriG';
  if (/n-triples/i.test(contentType)) return 'N-Triples';
  if (/turtle/i.test(contentType)) return 'Turtle';

  const text = sample.replace(/^\uFEFF/, '').trimStart();
  if (text.startsWith('{') || text.startsWith('[')) return 'JSON-LD';
  if (text.startsWith('<') && /(?:<\?xml|rdf:RDF|RDF\b)/i.test(text)) return 'RDF/XML';
  return 'Turtle';
}

export function diagnosticFromError(error) {
  // extracts a source line number from an N3 parser error message
  const lineMatch = error?.message?.match(/line\s+(\d+)(?:\s+at|[,:])/i);
  const contextLine = error?.context?.line ?? error?.line ?? error?.lineNumber;
  return {
    line: Number.isFinite(contextLine) ? contextLine : Number(lineMatch?.[1] ?? 1),
    message: error?.message ?? t('error.parseFailed'),
  };
}

export function parseRdf(source, options = {}) {
  const parser = new Parser({
    format: options.format ?? parserFormat(options.contentType ?? ''),
    baseIRI: options.baseIRI,
  });
  try {
    const quads = parser.parse(source);
    return {
      quads,
      errors: [],
      prefixes: { ...commonPrefixes, ...parser._prefixes },
    };
  } catch (error) {
    return {
      quads: [],
      errors: [diagnosticFromError(error)],
      prefixes: commonPrefixes,
    };
  }
}

export const commonPrefixes = {
  rdf: 'http://www.w3.org/1999/02/22-rdf-syntax-ns#',
  rdfs: 'http://www.w3.org/2000/01/rdf-schema#',
  xsd: 'http://www.w3.org/2001/XMLSchema#',
  owl: 'http://www.w3.org/2002/07/owl#',
  dcterms: 'http://purl.org/dc/terms/',
  schema: 'https://schema.org/',
};
