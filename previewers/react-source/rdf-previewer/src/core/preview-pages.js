import { DEFAULT_LIMITS, validateSearchText } from './limits.js';
import { groupBySubject, termLabel } from './model.js';
import { t } from './i18n.js';

const SOURCE_PAGE_SIZE = 10_000;
const RESOURCE_PAGE_SIZE = 1_000;

function pageBounds(count, pageSize, requestedPage) {
  const pageCount = Math.max(1, Math.ceil(count / pageSize));
  const page = Math.min(requestedPage, pageCount);
  return { page, pageCount, start: (page - 1) * pageSize, end: Math.min(page * pageSize, count) };
}

function sourcePageForLine(line) {
  return Math.floor((line - 1) / SOURCE_PAGE_SIZE) + 1;
}

export function sourcePage(lines, page, line) {
  if (line !== undefined) page = sourcePageForLine(line);
  const bounds = pageBounds(lines.length, SOURCE_PAGE_SIZE, page);
  return { ...bounds, lines: lines.slice(bounds.start, bounds.end), lineCount: lines.length };
}

export function createSourceFinder(lines, maxLength = DEFAULT_LIMITS.maxSearchLength) {
  let lastQuery;
  let pattern;
  let count;
  let hitsByLine;

  return (query, index) => {
    validateSearchText(query, maxLength);
    if (!query.length || !Number.isSafeInteger(index) || index < 0) {
      throw new Error(t('error.invalidSourceSearch'));
    }
    if (query !== lastQuery) {
      pattern = new RegExp(query.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'giu');
      hitsByLine = [];
      count = 0;
      for (let row = 0; row < lines.length; row++) {
        const first = count;
        while (pattern.exec(lines[row])) count++;
        if (count > first) hitsByLine.push({ row, first });
      }
      lastQuery = query;
    }
    if (!count) return { count, match: null };
    if (index >= count) throw new Error(t('error.sourceMatchNotFound'));

    // Keep an index per matching line, not a separate entry for every occurrence.
    let low = 0;
    let high = hitsByLine.length;
    while (low + 1 < high) {
      const mid = Math.floor((low + high) / 2);
      if (hitsByLine[mid].first <= index) low = mid;
      else high = mid;
    }
    const { row, first } = hitsByLine[low];
    pattern.lastIndex = 0;
    let hit;
    for (let i = first; i <= index; i++) hit = pattern.exec(lines[row]);
    const line = row + 1;
    return {
      count, index,
      match: { line, page: sourcePageForLine(line), start: hit.index, length: hit[0].length },
    };
  };
}

function indexGroups(groups) {
  let count = 0;
  const positions = new Map(groups.map(({ term, rows }) => {
    const position = count;
    count += rows.length;
    return [term.id, position];
  }));
  return { groups, positions, count };
}

export function createResourcePager(store, prefixes, subjectOrder, maxLength = DEFAULT_LIMITS.maxSearchLength) {
  const groups = groupBySubject(store);
  const bySubject = new Map(groups.map((group) => [group.term.id, group]));
  const all = indexGroups([...subjectOrder].map((id) => bySubject.get(id)));
  let lastFilter = '';
  let matching = all;

  return (page, filter, target) => {
    validateSearchText(filter, maxLength);
    const needle = filter.trim().toLowerCase();
    if (needle !== lastFilter) {
      const matches = (term) => termLabel(term, prefixes).toLowerCase().includes(needle)
        || term.value.toLowerCase().includes(needle);
      if (needle) {
        const groups = [];
        for (const group of all.groups) {
          if (matches(group.term)) {
            groups.push(group);
          } else {
            const rows = group.rows.filter(({ predicate, object }) => matches(predicate) || matches(object));
            if (rows.length) groups.push({ term: group.term, rows });
          }
        }
        matching = indexGroups(groups);
      } else {
        matching = all;
      }
      lastFilter = needle;
    }

    if (target !== undefined) {
      const position = matching.positions.get(target);
      if (position === undefined) throw new Error(t('error.resourceNotFound'));
      page = Math.floor(position / RESOURCE_PAGE_SIZE) + 1;
    }

    const bounds = pageBounds(matching.count, RESOURCE_PAGE_SIZE, page);
    const localIds = new Set();
    const groups = [];
    for (const { term, rows } of matching.groups) {
      const offset = matching.positions.get(term.id);
      if (offset >= bounds.end) break;
      if (offset + rows.length <= bounds.start) continue;
      const start = Math.max(0, bounds.start - offset);
      const end = Math.min(rows.length, bounds.end - offset);
      const visibleRows = rows.slice(start, end);
      localIds.add(term.id);
      for (const { predicate, object } of visibleRows) {
        if (all.positions.has(predicate.id)) localIds.add(predicate.id);
        if (all.positions.has(object.id)) localIds.add(object.id);
      }
      groups.push({ id: term.id, term: term.toJSON(), rows: visibleRows.map((quad) => quad.toJSON()), start, end, total: rows.length });
    }
    return { ...bounds, groups, localIds: [...localIds], matches: matching.groups.length, total: all.groups.length, statementCount: matching.count };
  };
}
