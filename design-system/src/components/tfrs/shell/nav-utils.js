// Pure helpers for the nested navigation. No React here, so they can be unit tested.
// Shape:  nav = [{ id, section?, items: [Item] }]
//         Item = { id, label, icon?, href?, badge?, roles?, children?: [Item] }   (children may nest one more level)

export const MAX_DEPTH = 3;

export function walk(items, fn, parents = []) {
  for (const it of items) {
    fn(it, parents);
    if (it.children) walk(it.children, fn, [...parents, it]);
  }
}

/** Ids of every ancestor of `activeId` (so they can start open). */
export function ancestorIds(nav, activeId) {
  let found = [];
  for (const g of nav) walk(g.items, (it, parents) => { if (it.id === activeId) found = parents.map((p) => p.id); });
  return found;
}

/** Flat list used by global search: [{ id, label, trail, href }] */
export function flattenNav(nav) {
  const out = [];
  for (const g of nav) walk(g.items, (it, parents) => {
    if (it.children?.length) return;
    out.push({ id: it.id, label: it.label, href: it.href, trail: [g.section, ...parents.map((p) => p.label)].filter(Boolean) });
  });
  return out;
}

const allowed = (it, roles) => !it.roles || it.roles.some((r) => roles.includes(r));

/** Role filter + per-person hide list. Parents with no visible children and no link disappear. */
export function filterNav(nav, { roles = [], hidden = [] } = {}) {
  const hide = new Set(hidden);
  const prune = (items) => items
    .filter((it) => allowed(it, roles) && !hide.has(it.id))
    .map((it) => (it.children ? { ...it, children: prune(it.children) } : it))
    .filter((it) => !it.children || it.children.length > 0 || it.href);
  return nav.map((g) => ({ ...g, items: prune(g.items) })).filter((g) => g.items.length > 0);
}

/** Per-person order. custom = { order: { [parentId|groupId]: [childId, ...] }, hidden: [ids], renamed: { [id]: 'Label' } } */
export function applyNavCustomization(nav, custom = {}) {
  const order = custom.order || {}; const renamed = custom.renamed || {};
  const sort = (key, items) => {
    const ids = order[key]; const mapped = items.map((it) => ({ ...it, label: renamed[it.id] || it.label, ...(it.children ? { children: sort(it.id, it.children) } : {}) }));
    if (!ids) return mapped;
    const rank = (id) => { const i = ids.indexOf(id); return i === -1 ? 1e6 : i; };
    return [...mapped].sort((a, b) => rank(a.id) - rank(b.id));
  };
  const groups = nav.map((g) => ({ ...g, items: sort(g.id, g.items) }));
  const grank = (id) => { const i = (order.__groups || []).indexOf(id); return i === -1 ? 1e6 : i; };
  return order.__groups ? [...groups].sort((a, b) => grank(a.id) - grank(b.id)) : groups;
}

/** Move an id up (-1) or down (+1) inside its sibling list; returns a new custom object. */
export function moveInCustomization(nav, custom = {}, parentKey, id, delta) {
  const order = { ...(custom.order || {}) };
  let siblings;
  if (parentKey === '__groups') siblings = nav.map((g) => g.id);
  else { let list = null; for (const g of nav) { if (g.id === parentKey) list = g.items; walk(g.items, (it) => { if (it.id === parentKey) list = it.children; }); } siblings = (list || []).map((x) => x.id); }
  const current = order[parentKey] ? [...order[parentKey], ...siblings.filter((s) => !order[parentKey].includes(s))] : siblings;
  const i = current.indexOf(id); const j = i + delta;
  if (i < 0 || j < 0 || j >= current.length) return custom;
  [current[i], current[j]] = [current[j], current[i]];
  return { ...custom, order: { ...order, [parentKey]: current } };
}

export function toggleHidden(custom = {}, id) {
  const hidden = new Set(custom.hidden || []);
  hidden.has(id) ? hidden.delete(id) : hidden.add(id);
  return { ...custom, hidden: [...hidden] };
}

/** Path from the section down to the item with `id`: [section, child, leaf]. Empty if not found. */
export function findPath(nav, id) {
  let path = [];
  for (const g of nav) walk(g.items, (it, parents) => { if (it.id === id) path = [...parents, it]; });
  return path;
}

/** First item with a link under `item` (or the item itself). */
export function firstLeaf(item) {
  if (!item.children?.length) return item;
  for (const c of item.children) { const l = firstLeaf(c); if (l) return l; }
  return item.href ? item : null;
}

export function itemById(nav, id) { let r = null; for (const g of nav) walk(g.items, (it) => { if (it.id === id) r = it; }); return r; }

export function togglePin(custom = {}, id) {
  const pins = new Set(custom.pins || []);
  pins.has(id) ? pins.delete(id) : pins.add(id);
  return { ...custom, pins: [...pins] };
}

export function renameItem(custom = {}, id, label) {
  const renamed = { ...(custom.renamed || {}) };
  if (label.trim()) renamed[id] = label; else delete renamed[id];
  return { ...custom, renamed };
}
