// Fails if any component uses a raw hex color or a raw Tailwind palette color (bg-teal-400, text-gray-500...).
import fs from 'node:fs'; import path from 'node:path';
const roots = ['src/components/ui', 'src/components/tfrs']; let bad = 0;
const raw = /\b(?:bg|text|border)-(?:white|black)\b/g;
const palette = /\b(?:bg|text|border|ring|fill|stroke|from|to|via|outline|decoration|divide|shadow)-(?:slate|gray|zinc|neutral|stone|red|orange|amber|yellow|lime|green|emerald|teal|cyan|sky|blue|indigo|violet|purple|fuchsia|pink|rose)-\d{2,3}\b/g;
const files = (d) => fs.readdirSync(d, { withFileTypes: true }).flatMap((e) => e.isDirectory() ? files(path.join(d, e.name)) : [path.join(d, e.name)]);
for (const r of roots) for (const full of files(r)) {
  const f = path.relative(r, full); const src = fs.readFileSync(full, 'utf8');
  for (const [i, line] of src.split('\n').entries()) {
    const hits = [...(line.match(/#[0-9a-fA-F]{3,8}\b/g) || []), ...(line.match(palette) || []), ...(line.match(raw) || [])];
    if (hits.length) { bad++; console.log(`${r}/${f}:${i + 1} ${hits.join(', ')}`); }
  }
}
console.log(bad ? `${bad} lines use raw colors` : 'Token lint: 0 raw colors in components'); process.exit(bad ? 1 : 0);
