// Finds library parts in the catalog. Best fits come first.
// Usage: npm run find -- --slot pricing [--app base44] [--colors shadcn] [--motion no] [--text "glass"] [--limit 15] [--long] [--json]
// --long adds each part's notes, fixed colors and folder; --json prints every fact.
// Run `npm run find -- --slots` to list every slot id.
import fs from 'node:fs';
import path from 'node:path';

const root = path.resolve(import.meta.dirname, '..');
const { parts } = JSON.parse(fs.readFileSync(path.join(root, 'library/catalog/catalog.json'), 'utf8'));
const args = process.argv.slice(2);
const opt = (name, dflt) => { const i = args.indexOf(`--${name}`); return i === -1 ? dflt : args[i + 1]; };

if (args.includes('--slots')) {
  const t = JSON.parse(fs.readFileSync(path.join(root, 'library/taxonomy.json'), 'utf8'));
  for (const c of t.categories) console.log(`${c.name}: ${c.slots.map((s) => s.id).join(', ')}`);
  process.exit(0);
}

const slot = opt('slot'); const category = opt('category'); const app = opt('app'); const colors = opt('colors');
const motion = opt('motion'); const text = (opt('text') || '').toLowerCase(); const limit = Number(opt('limit', 15));
const FIT_ORDER = ['ready', 'swap', 'packages', 'adapt', 'convert'];

let found = parts.filter((p) => (!slot || p.slot === slot) && (!category || p.category === category)
  && (!colors || p.colorSystem === colors)
  && (!motion || (motion === 'no' ? !p.motion && !p.canvas : p.motion || p.canvas))
  && (!text || `${p.id} ${p.name} ${p.tags.join(' ')}`.toLowerCase().includes(text)));
const rank = (p) => [app ? FIT_ORDER.indexOf(p.targets?.[app]?.fit ?? 'convert') : 0, p.themeReady ? 0 : 1, p.hardCodedColors, p.packages.length];
found.sort((a, b) => { const x = rank(a), y = rank(b); for (let i = 0; i < x.length; i++) if (x[i] !== y[i]) return x[i] - y[i]; return a.id.localeCompare(b.id); });

if (args.includes('--json')) { console.log(JSON.stringify(found.slice(0, limit), null, 1)); process.exit(0); }
console.log(`${found.length} part(s) match. Showing ${Math.min(limit, found.length)}, best fit first.`);
for (const p of found.slice(0, limit)) {
  const fit = app ? ` | ${app}: ${p.targets?.[app]?.fit}${p.targets?.[app]?.missing?.length ? ` (needs ${p.targets[app].missing.join(', ')})` : ''}` : '';
  console.log(`- ${p.id} | ${p.name} | ${p.format}, colors ${p.colorSystem}${p.themeReady ? ' (theme-ready)' : `, ${p.hardCodedColors} fixed`}${p.motion ? ', motion' : ''}${p.canvas ? ', 3D/canvas' : ''}${p.needs.length ? `, needs ${p.needs.join(', ')}` : ''}${fit} | ${p.license}${p.licenceNote ? ' (check before client use)' : ''}`);
  if (args.includes('--long')) {
    if (p.notes) console.log(`    notes: ${p.notes}`);
    if (p.fixedColorSamples?.length) console.log(`    fixed colors: ${p.fixedColorSamples.join(', ')}`);
    console.log(`    folder: ${p.path}`);
  }
}
if (found.length > limit) console.log(`(${found.length - limit} more: add --limit ${found.length})`);
