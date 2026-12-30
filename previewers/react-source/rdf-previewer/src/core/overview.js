import { t } from './i18n.js';
const RDF_TYPE = 'http://www.w3.org/1999/02/22-rdf-syntax-ns#type';
export const FACET_LIMIT = 10;
const BLANK_NODES = {
  id: '_:', termType: 'BlankNode', value: '', toJSON: () => ({ termType: 'BlankNode', value: '' }),
};

function countTerm(counts, term) {
  const entry = counts.get(term.id);
  if (entry) entry.count++;
  else counts.set(term.id, { term, count: 1 });
}

function countProperty(properties, predicate, object) {
  let entry = properties.get(predicate.id);
  if (!entry) {
    entry = { term: predicate, count: 0, datatypes: new Set(), resourceKinds: new Set() };
    properties.set(predicate.id, entry);
  }
  entry.count++;
  if (object.termType === 'Literal') entry.datatypes.add(object.datatype.value);
  else entry.resourceKinds.add(object.termType);
}

function topEntries(entries, limit = FACET_LIMIT) {
  return [...entries.values()]
    .sort((a, b) => b.count - a.count || a.term.id.localeCompare(b.term.id))
    .slice(0, limit)
    .map(({ term, count }) => ({ id: term.id, term: term.toJSON(), count }));
}

function topProperties(properties, limit) {
  return topEntries(properties, limit).map((entry) => {
    const { datatypes, resourceKinds } = properties.get(entry.id);
    return { ...entry, datatypes: [...datatypes].sort(), resourceKinds: [...resourceKinds].sort() };
  });
}

export function summarizeOverview(store) {
  const subjects = new Set();
  const objects = new Set();
  const properties = new Map();
  const classes = new Map();
  for (const { subject, predicate, object } of store) {
    subjects.add(subject.id);
    objects.add(object.id);
    countProperty(properties, predicate, object);
    if (predicate.value === RDF_TYPE && (object.termType === 'NamedNode' || object.termType === 'BlankNode')) {
      if (!classes.has(object.id)) classes.set(object.id, { term: object, members: new Set() });
      classes.get(object.id).members.add(subject.id);
    }
  }
  return {
    subjects: subjects.size,
    predicates: properties.size,
    objects: objects.size,
    classes: topEntries([...classes.values()].map(({ term, members }) => ({ term, count: members.size }))),
    properties: topProperties(properties),
  };
}

export function queryOverview(store, summary, classId, propertyPath, allProperties = false, valueLimit = FACET_LIMIT) {
  let subjects = classId === null ? null : new Set(
    store.getSubjects(RDF_TYPE, classId).map((subject) => subject.id),
  );
  function* matchingQuads(predicateId) {
    for (const quad of store.match(null, predicateId)) {
      if (subjects === null || subjects.has(quad.subject.id)) yield quad;
    }
  }

  const path = [];
  let values = new Map();
  let propertyId = null;
  for (const [index, id] of propertyPath.entries()) {
    const targets = new Map();
    let hasLiteral = false;
    let predicate;
    values = new Map();
    for (const quad of matchingQuads(id)) {
      predicate = quad.predicate;
      const { object } = quad;
      if (object.termType === 'Literal') hasLiteral = true;
      else if (object.termType === 'NamedNode' || object.termType === 'BlankNode') targets.set(object.id, object);
      // Blank node labels are meaningless to users, so they share one row.
      if (object.termType === 'BlankNode') countTerm(values, BLANK_NODES);
      else countTerm(values, object);
    }

    if (!predicate) throw new Error(t('error.propertyNotFound'));
    // Follow links automatically only when they lead to resources described in this file.
    const describedTargets = !hasLiteral
      && [...targets.values()].some((target) => store.some(() => true, target, null, null, null));
    if (!describedTargets) {
      if (index !== propertyPath.length - 1) throw new Error(t('error.propertyPathEnd'));
      propertyId = id;
      break;
    }
    path.push({ id, term: predicate.toJSON() });
    subjects = new Set(targets.keys());
  }

  let properties = summary.properties;
  let propertyCount = summary.predicates;
  if (subjects !== null || allProperties) {
    const counts = new Map();
    for (const { predicate, object } of matchingQuads(null)) countProperty(counts, predicate, object);
    propertyCount = counts.size;
    properties = topProperties(counts, allProperties ? Infinity : FACET_LIMIT);
  }
  return {
    classId, path, propertyId, properties, propertyCount, allProperties,
    values: topEntries(values, valueLimit), valueCount: values.size,
  };
}
