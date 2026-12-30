import { DEFAULT_LIMITS, validateSparqlQuery } from './limits.js';
import { MAX_SPARQL_RESULTS } from './sparql-constants.js';
import { t } from './i18n.js';

let enginePromise;

export { MAX_SPARQL_RESULTS } from './sparql-constants.js';

export async function executeSparql(store, query, limit = MAX_SPARQL_RESULTS, maxLength = DEFAULT_LIMITS.maxSparqlQueryLength) {
  validateSparqlQuery(query, maxLength);

  enginePromise ??= import('@comunica/query-sparql-rdfjs')
    .then(({ QueryEngine }) => new QueryEngine());
  const engine = await enginePromise;
  const output = await engine.query(query, { sources: [store] });
  if (output.resultType === 'bindings') {
    const metadata = await output.metadata();
    const variables = metadata.variables.map((variable) => variable.value);
    const bindings = await readLimited(await output.execute(), limit, (binding) => (
      variables.map((variable) => {
        const term = binding.get(variable);
        return term ? serializeTerm(term) : null;
      })
    ));
    return { type: 'bindings', variables, rows: bindings.items, truncated: bindings.truncated };
  }
  if (output.resultType === 'boolean') {
    return { type: 'boolean', value: await output.execute() };
  }
  if (output.resultType === 'quads') {
    const quads = await readLimited(await output.execute(), limit, (quad) => ({
      subject: serializeTerm(quad.subject),
      predicate: serializeTerm(quad.predicate),
      object: serializeTerm(quad.object),
      graph: serializeTerm(quad.graph),
    }));
    return { type: 'quads', rows: quads.items, truncated: quads.truncated };
  }
  if (output.resultType === 'void') return { type: 'void' };
  throw new Error(t('error.unsupportedResult', String(output.resultType)));
}

async function readLimited(stream, limit, serialize) {
  const items = [];
  for await (const item of stream) {
    if (items.length === limit) {
      stream.destroy();
      return { items, truncated: true };
    }
    items.push(serialize(item));
  }
  return { items, truncated: false };
}

function serializeTerm(term) {
  return {
    termType: term.termType,
    value: term.value,
    ...(term.language ? { language: term.language } : {}),
    ...(term.datatype ? { datatype: serializeTerm(term.datatype) } : {}),
  };
}
