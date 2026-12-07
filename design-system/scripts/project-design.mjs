// Project design folders: each project keeps its own design systems and chosen parts in a `design/` folder (made from ../project-template/design),
// and this script checks that folder and builds a small viewer page of only what the project chose.
// Usage: npm run project:new -- <path to project's design folder> "<Project name>"
//        npm run project:check -- <design folder>
//        npm run project:viewer -- <design folder> [--out file.html]
import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';

const root = path.resolve(import.meta.dirname, '..');
const template = path.resolve(root, '..', 'project-template', 'design');
const CLEARED = /^(MIT|MIT-0|Apache|BSD|ISC|Ours)/i;
const [cmd, ...rest] = process.argv.slice(2);
const flag = (n) => { const i = rest.indexOf(n); return i >= 0 ? rest[i + 1] : null; };
const positional = rest.filter((a, i) => !a.startsWith('--') && rest[i - 1] !== '--out');
const fail = (msg) => { console.error(msg); process.exit(1); };
const readJson = (f) => JSON.parse(fs.readFileSync(f, 'utf8'));

function copyDir(from, to) {
  fs.mkdirSync(to, { recursive: true });
  for (const e of fs.readdirSync(from, { withFileTypes: true })) {
    const a = path.join(from, e.name), b = path.join(to, e.name);
    if (e.isDirectory()) copyDir(a, b); else fs.copyFileSync(a, b);
  }
}

function load(dir) {
  const d = path.resolve(dir);
  const problems = []; const warnings = [];
  for (const f of ['project.json', 'picks.json']) if (!fs.existsSync(path.join(d, f))) problems.push(`${f} is missing in ${d}`);
  if (problems.length) return { problems, warnings };
  let project, picks;
  try { project = readJson(path.join(d, 'project.json')); picks = readJson(path.join(d, 'picks.json')); } catch (e) { return { problems: [`project.json or picks.json is not valid JSON: ${e.message}`], warnings }; }
  const sysRoot = path.join(d, 'systems');
  const systems = fs.existsSync(sysRoot) ? fs.readdirSync(sysRoot, { withFileTypes: true }).filter((e) => e.isDirectory()).map((e) => e.name) : [];
  if (!systems.length) problems.push('systems/ needs at least one design system folder (system.json and theme.css)');
  for (const s of systems) for (const f of ['system.json', 'theme.css']) if (!fs.existsSync(path.join(sysRoot, s, f))) problems.push(`systems/${s}/${f} is missing`);
  if (!project.name) problems.push('project.json needs a "name"');
  if (!project.defaultSystem || !systems.includes(project.defaultSystem)) problems.push(`project.json "defaultSystem" must be one of: ${systems.join(', ') || '(none yet)'}`);
  const { parts } = readJson(path.join(root, 'library/catalog/catalog.json'));
  const byId = Object.fromEntries(parts.map((p) => [p.id, p]));
  for (const s of picks.slots || []) {
    if (!s.role) problems.push('every slot in picks.json needs a "role" (where it is used, e.g. "Hero")');
    if (!s.pick) { if (!s.gap) problems.push(`slot "${s.role}": no pick and no "gap" note saying what is missing`); continue; }
    for (const id of [s.pick, ...(s.alternates || [])]) {
      const p = byId[id]; const tag = `slot "${s.role}", ${id}`;
      if (!p) { problems.push(`${tag}: not in the library catalog (find ids with: npm run find -- <word>)`); continue; }
      if (!CLEARED.test(p.license)) problems.push(`${tag}: licence "${p.license}" is not cleared for client work`);
      if (p.licenceNote) warnings.push(`${tag}: marked "${p.licenceNote}" (check before client use)`);
    }
  }
  const roles = new Set((picks.slots || []).map((s) => s.role));
  for (const pg of picks.pages || []) {
    if (!pg.id || !pg.name || !Array.isArray(pg.sections)) problems.push('every page in picks.json needs "id", "name" and a "sections" list of roles');
    for (const r of pg.sections || []) if (!roles.has(r)) problems.push(`page "${pg.name}": section "${r}" is not a role in slots`);
  }
  return { d, project, picks, systems, problems, warnings };
}

function report(r, where) {
  r.warnings.forEach((w) => console.warn(`warning: ${w}`));
  if (r.problems.length) { r.problems.forEach((p) => console.error(`problem: ${p}`)); fail(`${where}: ${r.problems.length} problem(s)`); }
}

if (cmd === 'new') {
  const [dir, name] = positional;
  if (!dir || !name) fail('Usage: npm run project:new -- <design folder> "<Project name>"');
  const to = path.resolve(dir);
  if (fs.existsSync(to) && fs.readdirSync(to).length) fail(`${to} already has files; will not overwrite`);
  copyDir(template, to);
  const pj = path.join(to, 'project.json'); const p = readJson(pj);
  p.name = name; p.id = name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
  fs.writeFileSync(pj, JSON.stringify(p, null, 2) + '\n');
  console.log(`Created ${to}. Next: choose parts in picks.json, then npm run project:viewer -- ${dir}`);
} else if (cmd === 'check') {
  if (!positional[0]) fail('Usage: npm run project:check -- <design folder>');
  const r = load(positional[0]); report(r, positional[0]);
  const n = new Set((r.picks.slots || []).flatMap((s) => [s.pick, ...(s.alternates || [])]).filter(Boolean)).size;
  console.log(`OK: ${r.project.name}: ${r.systems.length} design system(s), ${(r.picks.slots || []).length} slot(s), ${n} part(s) chosen`);
} else if (cmd === 'viewer') {
  if (!positional[0]) fail('Usage: npm run project:viewer -- <design folder> [--out file.html]');
  const r = load(positional[0]); report(r, positional[0]);
  const build = path.join(root, '.project-build'); fs.rmSync(build, { recursive: true, force: true }); fs.mkdirSync(build);
  const ids = [...new Set((r.picks.slots || []).flatMap((s) => [s.pick, ...(s.alternates || [])]).filter(Boolean))];
  const q = (s) => JSON.stringify(s);
  const lib = (id) => path.join(root, 'library', ...id.split('/'));
  const missing = ids.filter((id) => !fs.existsSync(path.join(lib(id), 'preview.jsx')));
  if (missing.length) fail(`No preview.jsx saved for: ${missing.join(', ')}`);
  const entry = [
    `import { mountProject } from '../src/project-viewer-main.jsx';`,
    `import project from ${q(path.join(r.d, 'project.json'))};`,
    `import picks from ${q(path.join(r.d, 'picks.json'))};`,
    ...r.systems.flatMap((s, i) => [`import sys${i} from ${q(path.join(r.d, 'systems', s, 'system.json'))};`, `import css${i} from ${q(path.join(r.d, 'systems', s, 'theme.css') + '?raw')};`,
      ...['logo', 'wordmark', 'mark'].filter((f) => fs.existsSync(path.join(r.d, 'systems', s, 'brand', f + '.svg'))).map((f) => `import brand${i}_${f} from ${q(path.join(r.d, 'systems', s, 'brand', f + '.svg') + '?raw')};`)]),
    ...ids.map((id, i) => `import meta${i} from ${q(path.join(lib(id), 'meta.json'))};`),
    `const previews = {${ids.map((id) => `${q(id)}: () => import(${q(path.join(lib(id), 'preview.jsx'))})`).join(', ')}};`,
    `const metas = {${ids.map((id, i) => `${q(id)}: meta${i}`).join(', ')}};`,
    `const systems = [${r.systems.map((s, i) => `{ id: ${q(s)}, system: sys${i}, css: css${i}, brand: {${['logo', 'wordmark', 'mark'].filter((f) => fs.existsSync(path.join(r.d, 'systems', s, 'brand', f + '.svg'))).map((f) => `${f}: brand${i}_${f}`).join(', ')}} }`).join(', ')}];`,
    `mountProject({ project, picks, systems, previews, metas });`,
  ].join('\n');
  fs.writeFileSync(path.join(build, 'entry.jsx'), entry);
  fs.writeFileSync(path.join(build, 'index.html'), `<!doctype html>\n<html lang="en"><head><meta charset="UTF-8" /><meta name="viewport" content="width=device-width, initial-scale=1.0" /><title>${r.project.name.replace(/[<&]/g, '')}: design</title><meta name="claude:search" content="A private project design page. It shows the user interface parts chosen for one project, grouped by where each is used, with extra variants kept under the default. A switch changes the project's design system colors and a light and dark toggle is included. Also called a component viewer or style guide." /></head><body><div id="root"></div><script type="module" src="./entry.jsx"></script></body></html>\n`);
  execFileSync('npx', ['vite', 'build', '-c', 'vite.project-viewer.config.js'], { cwd: root, stdio: 'inherit' });
  const out = path.resolve(flag('--out') || path.join(r.d, 'viewer.html'));
  fs.copyFileSync(path.join(root, 'dist-project', '.project-build', 'index.html'), out);
  fs.rmSync(build, { recursive: true, force: true });
  console.log(`Wrote ${out} (${(fs.statSync(out).size / 1024).toFixed(0)} KB, ${ids.length} parts)`);
} else fail('Commands: new, check, viewer');
