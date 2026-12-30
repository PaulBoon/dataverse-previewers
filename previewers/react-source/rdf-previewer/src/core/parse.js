import { Parser } from 'n3';
import { t } from './i18n.js';

export function parserFormat(contentType) {
  if (/n-quads/i.test(contentType)) return 'N-Quads';
  if (/trig/i.test(contentType)) return 'TriG';
  if (/n-triples/i.test(contentType)) return 'N-Triples';
  return 'Turtle';
}

export function detectRdfFormat(contentType = '', sample = '', final = true) {
  if (/rdf\+xml|application\/xml|text\/xml/i.test(contentType)) return 'RDF/XML';
  if (/ld\+json|application\/json|\+json/i.test(contentType)) return 'JSON-LD';
  if (/n-quads/i.test(contentType)) return 'N-Quads';
  if (/trig/i.test(contentType)) return 'TriG';
  if (/n-triples/i.test(contentType)) return 'N-Triples';
  if (/turtle/i.test(contentType)) return 'Turtle';

  const undecided = final ? 'Turtle' : null;
  let text = sample.trimStart();
  if (!text) return undecided;
  if (text.startsWith('{') || text.startsWith('[')) return 'JSON-LD';

  while (text.startsWith('<')) {
    // A name followed by whitespace can open XML markup, but not a Turtle IRI.
    const boundary = text.search(/[ \t\r\n>]/);
    if (boundary === -1) return undecided;
    if (text[boundary] !== '>') return /^<[!?_:\p{L}]/u.test(text) ? 'RDF/XML' : 'Turtle';

    // Compact XML comments and processing instructions can also be relative IRIs.
    const comment = text.startsWith('<!--');
    if (!comment && !text.startsWith('<?')) return 'Turtle';
    const marker = comment ? '-->' : '?>';
    const end = text.indexOf(marker, comment ? 4 : 2);
    if (end === -1) return undecided;
    // Don't look through a Turtle predicate for a closing marker inside a literal.
    if (end > boundary && /^\s*(?:<|a\b|#)/.test(text.slice(boundary + 1, end))) return 'Turtle';
    text = text.slice(end + marker.length).trimStart();
    if (!text) return undecided;
  }
  return 'Turtle';
}

export function diagnosticFromError(error) {
  const contextLine = error?.context?.line ?? error?.line ?? error?.lineNumber;
  const message = error?.message ?? t('error.parseFailed');
  if (Number.isFinite(contextLine)) return { line: contextLine, message };

  // RDF/XML reports either "Line N column M" or a numeric "N:M:" XML position.
  const lineMatch = message.match(/^(\d+):\d+:/)
    ?? message.match(/\bline\s+(\d+)(?:\s+column\s+\d+|\s+at|[,:])/i);
  return { line: Number(lineMatch?.[1] ?? 1), message };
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
