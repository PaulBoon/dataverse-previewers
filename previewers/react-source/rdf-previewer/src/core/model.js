export function groupBySubject(quads) {
  const groups = new Map();
  for (const quad of quads) {
    const key = quad.subject.id;
    if (!groups.has(key)) {
      groups.set(key, { term: quad.subject, rows: [] });
    }
    groups.get(key).rows.push(quad);
  }
  return [...groups.values()];
}

export function blankNodeChildren(quads, blankNodeId) {
  return quads.filter((quad) => quad.subject.termType === 'BlankNode'
    && quad.subject.id === blankNodeId);
}

export function createPrefixedNameFormatter(prefixes) {
  const entries = Object.entries(prefixes).sort(
    ([, first], [, second]) => second.length - first.length,
  );
  return (value) => {
    const match = entries.find(([, namespace]) => value.startsWith(namespace));
    return match ? `${match[0]}:${value.slice(match[1].length)}` : null;
  };
}

export function shortenIri(value, prefixes) {
  const prefixedName = createPrefixedNameFormatter(prefixes)(value);
  if (prefixedName !== null) return prefixedName;
  try {
    const url = new URL(value);
    if (url.hash.length > 1) return `${url.host}${url.pathname}#${url.hash.slice(1)}`;
    const pathParts = url.pathname.split('/').filter(Boolean);
    if (pathParts.length) return `${url.host}/…/${pathParts.at(-1)}`;
  } catch {
    return value;
  }
  return value;
}

export function termLabel(term, prefixes) {
  if (term.termType === 'NamedNode') return shortenIri(term.value, prefixes);
  if (term.termType === 'Literal') return term.value;
  if (term.termType === 'Variable') return `?${term.value}`;
  return `_:${term.value}`;
}

export function safeExternalUrl(value) {
  try {
    const url = new URL(value);
    return url.protocol === 'http:' || url.protocol === 'https:' ? value : null;
  } catch {
    return null;
  }
}

export function buildGraph(quads, maxQuads = Infinity) {
  const nodeTerms = new Map();
  const edges = [];

  const addNode = (term) => {
    const key = termKey(term);
    if (!nodeTerms.has(key)) nodeTerms.set(key, term);
    return key;
  };

  for (const quad of quads) {
    if (edges.length === maxQuads) break;
    const source = addNode(quad.subject);
    const target = addNode(quad.object);
    const edge = { source, target, predicate: quad.predicate };
    if (quad.graph.termType !== 'DefaultGraph') {
      edge.graphName = quad.graph.termType === 'BlankNode' ? `_:${quad.graph.value}` : quad.graph.value;
    }
    edges.push(edge);
  }

  return { nodes: [...nodeTerms.entries()].map(([id, term]) => ({ id, term })), edges };
}

function termKey(term) {
  // N3's literal ID includes the language or datatype, not just the lexical value.
  return `${term.termType}:${term.termType === 'Literal' ? term.id : term.value}`;
}
