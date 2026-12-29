const RDF_TYPE = 'http://www.w3.org/1999/02/22-rdf-syntax-ns#type';
export const FACET_LIMIT = 10;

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
  const values = new Map();
  let propertyId = null;
  for (const [index, id] of propertyPath.entries()) {
    const targets = new Set();
    let predicate;
    for (const quad of matchingQuads(id)) {
      predicate = quad.predicate;
      const { object } = quad;
      if (object.termType === 'Literal') countTerm(values, object);
      else if (object.termType === 'NamedNode' || object.termType === 'BlankNode') targets.add(object.id);
    }

    if (!predicate) throw new Error('The property was not found at this point in the path.');
    if (values.size || !targets.size) {
      if (index !== propertyPath.length - 1) throw new Error('The property path cannot continue through this property.');
      propertyId = id;
      break;
    }
    path.push({ id, term: predicate.toJSON() });
    subjects = targets;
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
