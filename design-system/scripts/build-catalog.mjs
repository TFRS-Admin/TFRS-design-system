// Builds the library catalog: library/catalog/catalog.json (every part, with its category, slot and fit facts),
// one Markdown table per category in library/catalog/, and library/TAXONOMY.md.
// Facts are read from each part's files every time, so they never go stale. Nothing in a part's own code is changed.
// Usage: node scripts/build-catalog.mjs   (npm run catalog)
import fs from 'node:fs';
import path from 'node:path';

const root = path.resolve(import.meta.dirname, '..');
const lib = path.join(root, 'library');
const outDir = path.join(lib, 'catalog');
const taxonomy = JSON.parse(fs.readFileSync(path.join(lib, 'taxonomy.json'), 'utf8'));

// ---------- placing a part into a slot ----------
const norm = (w) => w.toLowerCase().replace(/(ies)$/, 'y').replace(/(sses|shes|ches|xes)$/, (m) => m.slice(0, -2)).replace(/([^s])s$/, '$1');
const tokens = (s) => String(s || '').toLowerCase().replace(/([a-z])([A-Z])/g, '$1 $2').split(/[^a-z0-9]+/).filter(Boolean).map(norm);
const slotIndex = [];
taxonomy.categories.forEach((cat, ci) => cat.slots.forEach((slot, si) => {
  for (const kw of slot.keywords) slotIndex.push({ cat: cat.id, slot: slot.id, kw: tokens(kw), order: ci * 100 + si });
}));
const containsPhrase = (hay, phrase) => {
  for (let i = 0; i + phrase.length <= hay.length; i++) if (phrase.every((p, j) => hay[i + j] === p)) return true;
  return false;
};
// Longest matching phrase wins ("hover card" beats "card"); ties go to the slot listed first in taxonomy.json.
const place = (words) => {
  let best = null;
  for (const e of slotIndex) {
    if (!e.kw.length || !containsPhrase(words, e.kw)) continue;
    if (!best || e.kw.length > best.kw.length || (e.kw.length === best.kw.length && e.order < best.order)) best = e;
  }
  return best && { category: best.cat, slot: best.slot };
};
const IGNORE = new Set(['dark', 'light', 'with', 'and', 'the', 'one', 'two', 'three', 'four', 'default', 'simple', 'custom', 'component', 'components', 'demo', 'example', 'ui', 'src', 'index', 'application', 'marketing', 'v1', 'v2', 'variant', 'style', 'using', 'for', 'block', 'blocks']);

// ---------- fit facts, read from the code ----------
const SHADCN = /\b(bg|text|border|ring|fill|stroke|outline|from|to|via|divide|placeholder)-(background|foreground|primary|secondary|muted|accent|destructive|card|popover|border|input|ring|sidebar)(-foreground)?\b|var\(--(background|foreground|primary|muted|accent|card|border|ring)\)|hsl\(var\(--/;
const DAISY = /\b(btn|badge|alert|card|menu|tab|toggle|checkbox|radio|range|input|select|textarea|progress|loading|navbar|footer|hero|stat|collapse|modal|drawer|dropdown|join|steps|timeline|chat)(-(primary|secondary|accent|neutral|info|success|warning|error|ghost|outline|bordered|lg|sm|xs|md|box|body|title|actions|content|figure|start|end|bubble|item|horizontal|vertical))?\b[^"]*\b(bg-base-(100|200|300)|text-base-content|(btn|badge|alert|text|bg)-(primary|secondary|accent|neutral|info|success|warning|error))\b/;
const DAISY_SIMPLE = /\b(bg-base-(100|200|300)|text-base-content|btn-(primary|secondary|accent|neutral|ghost)|badge-(primary|secondary|accent|neutral)|text-primary-content)\b/;
const PALETTE = /\b(bg|text|border|ring|from|to|via|fill|stroke|divide|outline|shadow|decoration|placeholder)-(slate|gray|zinc|neutral|stone|red|orange|amber|yellow|lime|green|emerald|teal|cyan|sky|blue|indigo|violet|purple|fuchsia|pink|rose)-(50|[1-9]00|950)\b|#[0-9a-fA-F]{6}\b|#[0-9a-fA-F]{3}\b(?![0-9a-fA-F])|rgba?\(\s*\d/g;
const MOTION = ['motion', 'framer-motion', 'gsap', '@gsap/react', 'react-spring', 'popmotion', 'lenis', '@motionone/utils'];
const CANVAS = ['three', '@react-three/fiber', '@react-three/drei', 'ogl', 'cobe', '@paper-design/shaders-react', 'matter-js'];
const PRIMITIVES = { '@radix-ui': 'Radix', 'radix-ui': 'Radix', '@base-ui/react': 'Base UI', 'react-aria-components': 'React Aria', '@react-aria': 'React Aria', '@react-stately': 'React Aria', '@headlessui/react': 'Headless UI', vaul: 'Vaul', cmdk: 'cmdk' };
const ICONS = { 'lucide-react': 'Lucide', 'lucide-react-legacy': 'Lucide', '@tabler/icons-react': 'Tabler', '@heroicons/react': 'Heroicons', 'react-icons': 'react-icons', '@remixicon/react': 'Remix', '@hugeicons/react': 'Hugeicons', '@radix-ui/react-icons': 'Radix icons' };
const SKIP_PKGS = new Set(['react', 'react-dom', 'cn']); // cn = the usual class-name helper (@/lib/utils), not a real package
// import x from 'p' (also across several lines), import 'p', import('p'), export ... from 'p'
const IMPORT_RE = /(?:^\s*(?:import|export)\b[^'";]*?\bfrom\s*|^\s*import\s*|\bimport\s*\(\s*)['"]([^'"\n]+)['"]/gm;

const walk = (d) => fs.readdirSync(d, { withFileTypes: true }).flatMap((e) => (e.isDirectory() ? walk(path.join(d, e.name)) : [path.join(d, e.name)]));
const licenceId = (l = '') => (l.match(/^(MIT-0|MIT|Apache-2\.0|Apache|BSD[-\w.]*|ISC|Ours)/i) || [l.split(/[ ,]/)[0]])[0];

const facts = (dir, meta) => {
  const files = walk(dir).filter((f) => !f.includes(`${path.sep}stand-ins${path.sep}`));
  const codeFiles = files.filter((f) => /\.(jsx?|tsx?|html|vue|svelte|css)$/.test(f) && !/(^|\/)preview\.jsx$/.test(f) && !/Demo\.(t|j)sx$/.test(f));
  const code = codeFiles.map((f) => fs.readFileSync(f, 'utf8')).join('\n');
  const format = codeFiles.some((f) => /\.(t|j)sx$/.test(f)) ? 'react' : codeFiles.some((f) => /\.html$/.test(f)) ? 'html' : codeFiles.some((f) => /\.vue$/.test(f)) ? 'vue' : 'other';
  const pkgs = new Set();
  for (const m of code.matchAll(IMPORT_RE)) {
    const spec = m[1];
    if (spec.startsWith('.') || spec.startsWith('@/') || spec.startsWith('@repo/') || spec.startsWith('~/')) continue;
    const name = spec.startsWith('@') ? spec.split('/').slice(0, 2).join('/') : spec.split('/')[0];
    if (!SKIP_PKGS.has(name)) pkgs.add(name);
  }
  const packages = [...pkgs].sort();
  const colorSystem = SHADCN.test(code) ? 'shadcn' : (DAISY_SIMPLE.test(code) || DAISY.test(code)) ? 'daisyui' : 'none';
  const fixed = code.match(PALETTE) || [];
  const hardCodedColors = fixed.length;
  const fixedColorSamples = [...new Set(fixed)].slice(0, 6);
  const primitives = [...new Set(packages.map((p) => PRIMITIVES[p] || PRIMITIVES[p.split('/')[0]]).filter(Boolean))].sort();
  const icons = [...new Set(packages.map((p) => ICONS[p]).filter(Boolean))].sort();
  const needs = [];
  if (packages.some((p) => p === 'next' || p.startsWith('next/'))) needs.push('nextjs');
  if (/from\s+['"]next\//.test(code)) needs.includes('nextjs') || needs.push('nextjs');
  if ((meta.standInImports || []).length || fs.existsSync(path.join(dir, 'stand-ins'))) needs.push('stand-ins');
  if (/React 19/i.test(meta.notes || '')) needs.push('react-19');
  if (/@import\s+['"]tailwindcss['"]|@theme\b|\b[a-z-]+-\(--[a-z]/.test(code) || /Tailwind 4/i.test(meta.notes || '')) needs.push('tailwind-4');
  return {
    format,
    colorSystem,
    themeReady: colorSystem !== 'none' && hardCodedColors === 0,
    hardCodedColors,
    fixedColorSamples,
    packages,
    motion: packages.some((p) => MOTION.includes(p)),
    canvas: packages.some((p) => CANVAS.includes(p)),
    primitives,
    icons,
    needs,
  };
};

// ---------- fit for each target app (library/targets/<name>.json) ----------
const targetsDir = path.join(lib, 'targets');
const targets = fs.existsSync(targetsDir) ? fs.readdirSync(targetsDir).filter((f) => f.endsWith('.json')).map((f) => ({ id: f.replace(/\.json$/, ''), ...JSON.parse(fs.readFileSync(path.join(targetsDir, f), 'utf8')) })) : [];
const matches = (list, pkg) => list.some((x) => (x.endsWith('/*') ? pkg.startsWith(x.slice(0, -1)) : x === pkg));
// ready = drops in; swap = drops in after a one-line import change; packages = needs packages installed; adapt = needs code changes; convert = plain HTML to turn into a component
const fitFor = (t, f) => {
  if (f.format !== 'react') return { fit: 'convert', missing: [] };
  const have = [...(t.installed || []), ...(t.installedWithShadcn || []), ...(t.ignore || [])];
  const missing = f.packages.filter((p) => !p.startsWith('next') && !matches(have, p));
  const blockers = f.needs.filter((n) => (t.blockers || {})[n]);
  if (blockers.length) return { fit: 'adapt', missing, blockers };
  if (!missing.length) return { fit: 'ready', missing };
  if (missing.every((m) => (t.swaps || {})[m])) return { fit: 'swap', missing };
  return { fit: 'packages', missing };
};

// ---------- build ----------
const parts = [];
for (const src of fs.readdirSync(lib, { withFileTypes: true }).filter((e) => e.isDirectory() && !e.name.startsWith('_') && e.name !== 'catalog')) {
  for (const p of fs.readdirSync(path.join(lib, src.name), { withFileTypes: true }).filter((e) => e.isDirectory())) {
    const dir = path.join(lib, src.name, p.name);
    const metaFile = path.join(dir, 'meta.json');
    if (!fs.existsSync(metaFile)) continue;
    let meta;
    try { meta = JSON.parse(fs.readFileSync(metaFile, 'utf8')); } catch { continue; }
    const kit = tokens(src.name.replace(/^(oss|21st)-/, ''));
    const kitWords = new Set(kit);
    const dropKit = (ws) => { let i = 0; while (i < ws.length && i < kit.length && ws[i] === kit[i]) i++; return i === kit.length ? ws.slice(i) : ws; };
    const nameWords = [...dropKit(tokens(p.name)), '|', ...dropKit(tokens(meta.name))].filter((w) => !IGNORE.has(w));
    const tagWords = (meta.tags || []).flatMap((t) => [...tokens(t), '|']).filter((w) => !IGNORE.has(w) && !kitWords.has(w));
    let placed = meta.catalog?.category && meta.catalog?.slot ? { ...meta.catalog, how: 'set by hand' } : null;
    if (!placed) { const r = place(nameWords); if (r) placed = { ...r, how: 'name' }; }
    if (!placed) { const r = place(tagWords); if (r) placed = { ...r, how: 'tags' }; }
    if (!placed && taxonomy.sourceDefaults[src.name]) placed = { ...taxonomy.sourceDefaults[src.name], how: 'source' };
    if (!placed) placed = { category: 'other', slot: 'unplaced', how: 'none' };
    const remap = (taxonomy.sectionRemap || {})[`${placed.category}/${placed.slot}`];
    if (remap && placed.how !== 'set by hand' && ((taxonomy.sectionSources || []).includes(src.name) || /^marketing/.test(p.name))) placed = { ...remap, how: placed.how };
    const licence = meta.license || '';
    const partFacts = facts(dir, meta);
    const forced = (taxonomy.colorSystemBySource || {})[src.name];
    if (forced) { partFacts.colorSystem = forced; partFacts.themeReady = partFacts.hardCodedColors === 0; }
    parts.push({
      id: `${src.name}/${p.name}`,
      name: meta.name || p.name,
      source: src.name,
      category: placed.category,
      slot: placed.slot,
      placedBy: placed.how,
      ...partFacts,
      targets: Object.fromEntries(targets.map((t) => [t.id, fitFor(t, partFacts)])),
      bg: meta.bg || null,
      wide: !!meta.wide,
      license: licenceId(licence),
      licenceNote: /check before|before client use|not sure|unclear/i.test(`${licence} ${meta.notes || ''}`) ? 'check before client use' : '',
      notes: meta.notes || '',
      tags: meta.tags || [],
      url: meta.url || null,
      path: `design-system/library/${src.name}/${p.name}`,
    });
  }
}
parts.sort((a, b) => a.id.localeCompare(b.id));

// ---------- write (or, with --check, compare with what is saved) ----------
const CHECK = process.argv.includes('--check');
const stale = [];
const out = new Map();
const write = (file, text) => out.set(file, text);
write(path.join(outDir, 'catalog.json'), JSON.stringify({ about: 'Generated by npm run catalog. Do not edit by hand: change taxonomy.json, a part\'s meta.json "catalog" block, or the builder.', count: parts.length, parts }, null, 1) + '\n');

const yes = (b) => (b ? 'yes' : '');
const cell = (s) => String(s ?? '').replace(/\|/g, '/').replace(/\n/g, ' ');
const catName = Object.fromEntries(taxonomy.categories.map((c) => [c.id, c.name]));
const index = ['# Library catalog', '', `Generated by \`npm run catalog\` from ${parts.length} parts. Read \`../AGENT-GUIDE.md\` for how to pick. Machine-readable copy: \`catalog.json\`.`, '', 'Columns: **Colors** = which color names the part uses (`shadcn` follows any theme, `daisyui` follows a daisyUI theme, `none` brings its own). **Fixed colors** = how many fixed colors are written in its code. **Theme-ready** = follows a theme and has no fixed colors.', '', '| Category | Parts | File |', '|---|---|---|'];
for (const cat of taxonomy.categories) {
  const inCat = parts.filter((p) => p.category === cat.id);
  index.push(`| ${cat.name} | ${inCat.length} | [${cat.id}.md](${cat.id}.md) |`);
  const md = [`# ${cat.name}`, '', `${inCat.length} parts. Generated by \`npm run catalog\`; do not edit by hand.`, ''];
  for (const slot of cat.slots) {
    const inSlot = inCat.filter((p) => p.slot === slot.id);
    md.push(`## ${slot.name} (\`${slot.id}\`, ${inSlot.length})`, '');
    if (!inSlot.length) { md.push('None yet.', ''); continue; }
    md.push('| Part id | Name | Format | Colors | Fixed colors | Theme-ready | Motion | Primitives | Needs | Licence |', '|---|---|---|---|---|---|---|---|---|---|');
    for (const p of inSlot) md.push(`| \`${p.id}\` | ${cell(p.name)} | ${p.format} | ${p.colorSystem} | ${p.hardCodedColors} | ${yes(p.themeReady)} | ${yes(p.motion)}${p.canvas ? ' 3D/canvas' : ''} | ${cell(p.primitives.join(', '))} | ${cell(p.needs.join(', '))} | ${p.license}${p.licenceNote ? ' (check before client use)' : ''} |`);
    md.push('');
  }
  write(path.join(outDir, `${cat.id}.md`), md.join('\n'));
}
write(path.join(outDir, 'README.md'), index.join('\n') + '\n');

const tax = ['# Library taxonomy', '', 'Generated from `taxonomy.json` by `npm run catalog`. To add a slot, edit `taxonomy.json` and rebuild.', '', 'How a part is placed: the builder matches the slot keywords against the part\'s folder name and display name (longest phrase wins, then the order below), then its tags, then a default for its source. Anything still unplaced lands in **Not yet placed** and an agent sets `"catalog": {"category", "slot"}` in its meta.json.', '', '## Fit facts every part gets', '', '| Fact | Meaning |', '|---|---|', '| format | `react` (JSX/TSX), `html` (plain HTML + Tailwind), `vue`, `other` |', '| colorSystem | `shadcn` uses the shared color names (bg-background, text-primary...), `daisyui` uses daisyUI theme names (bg-base-100, btn-primary...), `none` brings its own colors |', '| hardCodedColors | count of fixed colors in its code (Tailwind palette classes like bg-blue-500, hex, rgb) |', '| themeReady | follows a theme (shadcn or daisyui) and has no fixed colors |', '| packages | npm packages it imports (React itself left out) |', '| motion / canvas | uses an animation library / uses WebGL, 3D or physics |', '| primitives | headless libraries it builds on (Radix, Base UI, React Aria, Headless UI...) |', '| icons | icon set it imports |', '| needs | `nextjs` (imports next/*), `stand-ins` (uses helper files saved beside it), `react-19`, `tailwind-4` |', '| license, licenceNote | short licence id; `check before client use` where the source says so |', ''];
for (const cat of taxonomy.categories) {
  tax.push(`## ${cat.name} (\`${cat.id}\`)`, '', '| Slot | Means | Keywords |', '|---|---|---|');
  for (const s of cat.slots) tax.push(`| \`${s.id}\` | ${s.name} | ${s.keywords.join(', ')} |`);
  tax.push('');
}
write(path.join(lib, 'TAXONOMY.md'), tax.join('\n'));

if (CHECK) {
  const saved = fs.existsSync(outDir) ? fs.readdirSync(outDir).filter((f) => /\.(md|json)$/.test(f)).map((f) => path.join(outDir, f)) : [];
  for (const [file, text] of out) if (!fs.existsSync(file) || fs.readFileSync(file, 'utf8') !== text) stale.push(path.relative(root, file));
  for (const file of saved) if (!out.has(file)) stale.push(path.relative(root, file));
  const unplaced = parts.filter((p) => p.slot === 'unplaced');
  const problems = [];
  if (unplaced.length) console.log(`${unplaced.length} part(s) have no category yet. Add "catalog": {"category": "...", "slot": "..."} to their meta.json (see library/TAXONOMY.md), or add a keyword to library/taxonomy.json (not an error; they show under "Not yet placed"):\n${unplaced.map((p) => '   - ' + p.id).join('\n')}`);
  if (stale.length) problems.push(`The catalog is out of date (${stale.length} file(s) differ, e.g. ${stale.slice(0, 3).join(', ')}). Run: npm run catalog, then commit the result.`);
  console.log(`Catalog check: ${parts.length} parts.`);
  if (problems.length) { console.log(problems.map((p) => ' - ' + p).join('\n')); process.exit(1); }
  console.log('All good: the catalog files are current.');
  process.exit(0);
}
fs.mkdirSync(outDir, { recursive: true });
for (const f of fs.readdirSync(outDir)) if (f.endsWith('.md') || f.endsWith('.json')) fs.unlinkSync(path.join(outDir, f));
for (const [file, text] of out) fs.writeFileSync(file, text);

const by = (k) => Object.entries(parts.reduce((a, p) => ((a[p[k]] = (a[p[k]] || 0) + 1), a), {})).sort((a, b) => b[1] - a[1]);
console.log(`Catalog: ${parts.length} parts. Placed by: ${by('placedBy').map(([k, v]) => `${k} ${v}`).join(', ')}.`);
console.log(`Categories: ${by('category').map(([k, v]) => `${catName[k] || k} ${v}`).join(', ')}.`);
for (const t of targets) console.log(`${t.name}: ${Object.entries(parts.reduce((a, p) => ((a[p.targets[t.id].fit] = (a[p.targets[t.id].fit] || 0) + 1), a), {})).map(([k, v]) => `${k} ${v}`).join(', ')}.`);
console.log(`Colors: ${by('colorSystem').map(([k, v]) => `${k} ${v}`).join(', ')}; theme-ready ${parts.filter((p) => p.themeReady).length}.`);
