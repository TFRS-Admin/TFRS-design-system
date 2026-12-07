// Checks everything saved under library/: each folder has meta.json and preview.jsx, and every package it imports is installed.
// Prints what is missing in plain words. Exit 1 if anything is wrong.
import fs from 'node:fs'; import path from 'node:path'; import { createRequire } from 'node:module';
const root = path.resolve(import.meta.dirname, '..'); const lib = path.join(root, 'library');
const pkg = JSON.parse(fs.readFileSync(path.join(root, 'package.json'), 'utf8')); const have = new Set(Object.keys({ ...pkg.dependencies, ...pkg.devDependencies }));
let sandboxHave = new Set(); try { const sp = JSON.parse(fs.readFileSync(path.join(root, 'sandbox', 'package.json'), 'utf8')); sandboxHave = new Set(Object.keys({ ...sp.dependencies, ...sp.devDependencies })); } catch {}
const problems = []; let count = 0;
const walk = (d) => fs.readdirSync(d, { withFileTypes: true }).flatMap((e) => (e.isDirectory() ? walk(path.join(d, e.name)) : [path.join(d, e.name)]));
for (const src of fs.existsSync(lib) ? fs.readdirSync(lib, { withFileTypes: true }).filter((e) => e.isDirectory()) : []) {
  for (const c of fs.readdirSync(path.join(lib, src.name), { withFileTypes: true }).filter((e) => e.isDirectory())) {
    const dir = path.join(lib, src.name, c.name); count++; const rel = `library/${src.name}/${c.name}`;
    if (!fs.existsSync(path.join(dir, 'preview.jsx'))) problems.push(`${rel}: no preview.jsx (the file that shows the component)`);
    if (!fs.existsSync(path.join(dir, 'meta.json'))) problems.push(`${rel}: no meta.json (name, where it came from, license)`);
    else { try { const m = JSON.parse(fs.readFileSync(path.join(dir, 'meta.json'), 'utf8')); if (m.license && !/^(MIT|MIT-0|Apache|BSD|ISC|Ours)/i.test(m.license)) problems.push(`${rel}: licence "${m.license}" is not one that is free to resell (allowed: MIT, MIT-0, Apache, BSD, ISC, Ours)`); if (!m.license) problems.push(`${rel}: meta.json has no "license" (write "paid, internal use" or the open-source license)`); } catch { problems.push(`${rel}: meta.json is not valid JSON`); } }
    let sampleOnly = []; let isSandbox = false; try { { const mm = JSON.parse(fs.readFileSync(path.join(dir, 'meta.json'), 'utf8')); sampleOnly = [...(mm.sampleTextImports || []), ...(mm.standInImports || [])]; isSandbox = !!mm.sandbox; } } catch {}
    for (const f of walk(dir).filter((f) => /\.(jsx?|tsx?)$/.test(f))) {
      for (const m of fs.readFileSync(f, 'utf8').matchAll(/(?:^\s*(?:import|export)\b[^'"\n;]*?\bfrom\s*|^\s*import\s*|\bimport\s*\(\s*)['"]([^'"]+)['"]/gm)) {
        const spec = m[1]; if (spec.startsWith('.') || spec.startsWith('@/') || (spec.startsWith('@repo/') && fs.existsSync(path.join(dir, 'stand-ins')))) continue; // @repo/... is the part's own monorepo, kept in stand-ins/
        if (fs.existsSync(path.join(dir, 'stand-ins', spec))) continue; // a helper kept in the part's own stand-ins/ folder
        const name = spec.startsWith('@') ? spec.split('/').slice(0, 2).join('/') : spec.split('/')[0];
        if (!have.has(name) && !(isSandbox && sandboxHave.has(name)) && !sampleOnly.includes(name)) problems.push(`${rel}: needs the package "${name}", which is not installed (npm install ${name})`);
      }
    }
  }
}
console.log(`Library check: ${count} saved component(s).`);
if (problems.length) { console.log(problems.map((p) => ' - ' + p).join('\n')); process.exit(1); }
console.log('All good.');
