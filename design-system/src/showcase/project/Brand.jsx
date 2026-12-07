import * as React from 'react';
import { motion } from 'motion/react';
import * as Icons from 'lucide-react';
import { cn } from '@/lib/utils';
import { parseTheme, hslToRgb, toHex, contrast } from './util';

/* The whole design system for one project: identity (logo, wordmark), color, type, space, elevation, icons, motion, imagery, voice.
   Everything comes from systems/<id>/system.json (+ theme.css for color tokens and optional brand/*.svg files). Missing sections are skipped. */

const Section = ({ id, title, blurb, children }) => (
  <section id={`ds-${id}`} className="scroll-mt-40 grid gap-4 border-t pt-8 first:border-t-0 first:pt-0">
    <div><h2 className="text-2xl font-semibold tracking-tight">{title}</h2>{blurb && <p className="mt-1 max-w-2xl text-sm text-muted-foreground">{blurb}</p>}</div>
    {children}
  </section>
);
const Sub = ({ children }) => <p className="text-xs font-medium uppercase tracking-widest text-muted-foreground">{children}</p>;

/* ---------- logo and wordmark ---------- */
function Mark({ b, size = 40, fg, bg }) {
  const shape = b.markShape || 'square';
  if (shape === 'none' || !b.mark) return null;
  return <span aria-hidden className="inline-grid shrink-0 place-items-center font-bold leading-none" style={{ width: size, height: size, background: bg, color: fg, borderRadius: shape === 'circle' ? '9999px' : shape === 'square' ? Math.round(size * 0.12) : 0, fontFamily: b.font, fontSize: size * 0.56, letterSpacing: 0 }}>{b.mark}</span>;
}
function Word({ b, size = 28, color }) {
  return <span style={{ color, fontFamily: b.font, fontWeight: b.weight || 700, textTransform: b.case === 'upper' ? 'uppercase' : b.case === 'lower' ? 'lowercase' : 'none', letterSpacing: b.tracking || '0.02em', fontSize: size, lineHeight: 1 }}>{b.wordmark}</span>;
}
export function Lockup({ b, files, kind = 'horizontal', tone, size = 1 }) {
  const f = files || {};
  const raw = kind === 'wordmark' ? f.wordmark : kind === 'mark' ? f.mark : f.logo;
  if (raw) return <span className="inline-block [&>svg]:h-full [&>svg]:w-auto" style={{ height: (kind === 'mark' ? 48 : 40) * size }} dangerouslySetInnerHTML={{ __html: raw }} />;
  const mk = <Mark b={b} size={44 * size} fg={tone.markFg} bg={tone.mark} />;
  if (kind === 'mark') return mk;
  if (kind === 'wordmark') return <Word b={b} size={30 * size} color={tone.fg} />;
  if (kind === 'stacked') return <span className="inline-flex flex-col items-center gap-2">{mk}<Word b={b} size={24 * size} color={tone.fg} /></span>;
  return <span className="inline-flex items-center" style={{ gap: 12 * size }}>{mk}<Word b={b} size={30 * size} color={tone.fg} />{b.tagline && <span className="border-l pl-3 text-xs" style={{ color: tone.fg, opacity: 0.7, borderColor: tone.fg }}>{b.tagline}</span>}</span>;
}

function Identity({ sys, theme, files }) {
  const b = { wordmark: (sys.brand?.wordmark || sys.name || 'Brand').trim(), mark: sys.brand?.mark ?? (sys.brand?.wordmark || sys.name || 'B').trim()[0]?.toUpperCase(), markShape: 'square', font: undefined, ...(sys.brand || {}) };
  const L = theme.light || {}; const D = theme.dark || theme.light || {};
  const hsl = (v) => (v ? `hsl(${v})` : undefined);
  const mark = sys.brand?.markColor || hsl(L.primary) || '#111'; const markFg = sys.brand?.markForeground || hsl(L['primary-foreground']) || '#fff';
  const tones = [
    ['On light', { bg: hsl(L.background) || '#fff', fg: hsl(L.foreground) || '#111', mark, markFg }],
    ['On dark', { bg: hsl(D.background) || '#111', fg: hsl(D.foreground) || '#fff', mark: sys.brand?.markColorOnDark || mark, markFg }],
    ['On brand color', { bg: mark, fg: markFg, mark: markFg, markFg: mark }],
  ];
  const kinds = [['horizontal', 'Primary lockup', 'Default. Mark left of the wordmark.'], ['stacked', 'Stacked', 'Square spaces: social profiles, app icons, cards.'], ['wordmark', 'Wordmark only', 'When the mark already appears nearby.'], ['mark', 'Mark only', 'Favicon, avatar, tiny spaces.']];
  const usingFiles = Object.keys(files || {}).length > 0;
  return (
    <Section id="identity" title="Logo and wordmark" blurb={usingFiles ? 'Drawn from the logo files saved in this system\'s brand/ folder.' : 'Working placeholder built from this system\'s type and colors. Drop real logo files into systems/<name>/brand/ (logo.svg, wordmark.svg, mark.svg) and they replace these.'}>
      <div className="grid gap-4 md:grid-cols-2">
        {kinds.map(([k, name, use]) => (
          <figure key={k} className="grid gap-2">
            <div className="grid min-h-40 place-items-center rounded-lg border bg-card p-8"><Lockup b={b} files={files} kind={k} tone={tones[0][1]} /></div>
            <figcaption className="text-sm"><span className="font-medium">{name}</span><span className="text-muted-foreground"> · {use}</span></figcaption>
          </figure>
        ))}
      </div>
      <Sub>Backgrounds</Sub>
      <div className="grid gap-3 md:grid-cols-3">
        {tones.map(([name, t]) => <div key={name} className="grid min-h-28 place-items-center rounded-lg border p-6" style={{ background: t.bg }}><Lockup b={b} files={usingFiles ? files : null} kind="horizontal" tone={t} size={0.8} /><span className="mt-3 text-xs" style={{ color: t.fg, opacity: 0.65 }}>{name}</span></div>)}
      </div>
      <div className="grid gap-3 md:grid-cols-3">
        <div className="rounded-lg border p-4 text-sm"><p className="mb-2 font-medium">Clear space</p><div className="grid place-items-center rounded bg-muted p-3"><div className="relative border border-dashed border-primary/50 p-6"><span className="absolute left-1 top-0.5 text-2xs text-muted-foreground">x</span><Lockup b={b} files={files} kind="horizontal" tone={tones[0][1]} size={0.6} /></div></div><p className="mt-2 text-muted-foreground">Keep a margin equal to the mark's height (x) clear on every side.</p></div>
        <div className="rounded-lg border p-4 text-sm"><p className="mb-2 font-medium">Smallest size</p><div className="flex items-end gap-6 rounded bg-muted p-3">{[0.5, 0.35].map((s) => <div key={s} className="grid gap-1"><Lockup b={b} files={files} kind="horizontal" tone={tones[0][1]} size={s} /><span className="text-2xs text-muted-foreground">{Math.round(s * 100)}%</span></div>)}</div><p className="mt-2 text-muted-foreground">Below about 24 px tall, switch to the mark only.</p></div>
        <div className="rounded-lg border p-4 text-sm"><p className="mb-2 font-medium">Do not</p><ul className="grid gap-1 text-muted-foreground"><li>Stretch, rotate or outline it</li><li>Recolor outside the three backgrounds shown</li><li>Place it on busy photos without a solid panel</li><li>Re-set the wordmark in another typeface</li></ul></div>
      </div>
    </Section>
  );
}

/* ---------- color ---------- */
function Swatch({ name, value, note, fg }) {
  return <li className="grid gap-1 text-xs"><div className="h-16 rounded-md border" style={{ background: value }} /><p className="font-medium">{name}</p><p className="font-mono text-muted-foreground">{value}</p>{note && <p className="text-muted-foreground">{note}</p>}</li>;
}
const PAIRS = [['foreground', 'background'], ['card-foreground', 'card'], ['primary-foreground', 'primary'], ['secondary-foreground', 'secondary'], ['muted-foreground', 'muted'], ['accent-foreground', 'accent'], ['destructive-foreground', 'destructive']];
function Colors({ sys, theme }) {
  const [mode, setMode] = React.useState('light');
  const set = (mode === 'dark' && theme.dark) || theme.light || {};
  const names = Object.keys(set);
  return (
    <Section id="color" title="Color" blurb="Brand colors first, then the working tokens every part reads. Contrast is measured here with the WCAG formula; 4.5 or more is fine for text.">
      {sys.colors?.length > 0 && <ul className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">{sys.colors.map((c) => <Swatch key={c.name} name={c.name} value={c.value} note={c.use} />)}</ul>}
      {names.length > 0 && (
        <>
          <div className="flex flex-wrap items-center gap-2"><Sub>Working tokens</Sub>{theme.dark && <div role="group" aria-label="Token mode" className="ml-auto flex gap-1">{['light', 'dark'].map((m) => <button key={m} onClick={() => setMode(m)} aria-pressed={mode === m} className={cn('h-8 rounded-md border px-3 text-sm', mode === m ? 'bg-primary text-primary-foreground' : 'bg-background')}>{m === 'light' ? 'Light' : 'Dark'}</button>)}</div>}</div>
          <ul className="grid grid-cols-2 gap-3 sm:grid-cols-4 lg:grid-cols-6">{names.filter((n) => !/radius|font|shadow|ease|duration/.test(n)).map((n) => { const rgb = hslToRgb(set[n]); return rgb ? <Swatch key={n} name={n} value={toHex(rgb)} /> : null; })}</ul>
          <div className="overflow-x-auto rounded-lg border"><table className="w-full text-sm"><thead className="bg-muted text-left text-xs text-muted-foreground"><tr><th className="p-2 font-medium">Text on background</th><th className="p-2 font-medium">Sample</th><th className="p-2 font-medium">Contrast</th><th className="p-2 font-medium">Result</th></tr></thead><tbody>
            {PAIRS.filter(([f, b]) => set[f] && set[b]).map(([f, b]) => { const c = contrast(set[f], set[b]); return <tr key={f} className="border-t"><td className="p-2 font-mono text-xs">{f} on {b}</td><td className="p-2"><span className="rounded px-2 py-1 text-sm" style={{ background: `hsl(${set[b]})`, color: `hsl(${set[f]})` }}>Aa sample text</span></td><td className="p-2 font-mono">{c ? c.toFixed(2) + ' : 1' : ''}</td><td className="p-2">{c >= 7 ? 'AAA' : c >= 4.5 ? 'AA' : c >= 3 ? 'Large text only' : 'Fails'}</td></tr>; })}
          </tbody></table></div>
        </>
      )}
    </Section>
  );
}

/* ---------- type ---------- */
const DEFAULT_SCALE = [
  { name: 'Display', size: '56px', weight: 700, line: 1.05, sample: 'Built for the long haul' }, { name: 'Heading 1', size: '36px', weight: 700, line: 1.15, sample: 'Page titles read like this' },
  { name: 'Heading 2', size: '24px', weight: 600, line: 1.25, sample: 'Section headings' }, { name: 'Heading 3', size: '18px', weight: 600, line: 1.35, sample: 'Card and group headings' },
  { name: 'Body', size: '16px', weight: 400, line: 1.55, sample: 'Body text carries the explanation. Keep lines under about 75 characters so they stay easy to read.' },
  { name: 'Small', size: '13px', weight: 400, line: 1.5, sample: 'Captions, table cells and helper text' }, { name: 'Label', size: '12px', weight: 600, line: 1.2, tracking: '0.08em', caseStyle: 'uppercase', sample: 'Eyebrow label' },
];
function Type({ sys }) {
  const T = sys.typography || {};
  const fams = T.families?.length ? T.families : (sys.fonts || []).map((f) => ({ role: 'Font', name: f.replace(/\s*\(.*\)/, ''), stack: `'${f.replace(/\s*\(.*\)/, '')}', system-ui, sans-serif`, use: (f.match(/\((.*)\)/) || [])[1] || '' }));
  const famFor = (k) => fams.find((f) => f.key === k)?.stack || fams[0]?.stack;
  const scale = T.scale?.length ? T.scale : DEFAULT_SCALE;
  return (
    <Section id="type" title="Typography" blurb={T.note || 'Typefaces and the sizes used for each job.'}>
      {fams.length > 0 && <div className="grid gap-4 md:grid-cols-3">{fams.map((f) => <div key={f.name} className="grid gap-2 rounded-lg border bg-card p-5"><Sub>{f.role}</Sub><p className="text-5xl leading-none" style={{ fontFamily: f.stack, fontWeight: f.weight || 600 }}>Aa</p><p className="text-lg font-medium" style={{ fontFamily: f.stack }}>{f.name}</p><p className="text-xs text-muted-foreground">{f.use}</p><p className="break-all text-xs" style={{ fontFamily: f.stack }}>ABCDEFGHIJKLMNOPQRSTUVWXYZ abcdefghijklmnopqrstuvwxyz 0123456789</p></div>)}</div>}
      <div className="divide-y rounded-lg border">{scale.map((s) => <div key={s.name} className="grid items-baseline gap-2 p-4 md:grid-cols-[10rem_1fr]"><div className="text-xs text-muted-foreground"><p className="font-medium text-foreground">{s.name}</p><p className="font-mono">{s.size} · {s.weight}{s.line ? ` · ${s.line}` : ''}</p></div><p style={{ fontFamily: famFor(s.family), fontSize: s.size, fontWeight: s.weight, lineHeight: s.line, letterSpacing: s.tracking, textTransform: s.caseStyle }}>{s.sample}</p></div>)}</div>
    </Section>
  );
}

/* ---------- space, shape, elevation ---------- */
function Space({ sys }) {
  const sp = sys.spacing?.length ? sys.spacing : [4, 8, 12, 16, 24, 32, 48, 64];
  const rad = sys.radius?.length ? sys.radius : [{ name: 'Control', value: '6px' }, { name: 'Card', value: '8px' }, { name: 'Pill', value: '9999px' }];
  const el = sys.elevation?.length ? sys.elevation : [{ name: 'Flat', css: 'none' }, { name: 'Raised', css: '0 1px 2px rgb(0 0 0 / .08), 0 1px 3px rgb(0 0 0 / .1)' }, { name: 'Overlay', css: '0 10px 30px rgb(0 0 0 / .18)' }];
  const bp = sys.grid?.breakpoints || [['Phone', '0 to 639px'], ['Tablet', '640 to 1023px'], ['Desktop', '1024px and up']];
  return (
    <Section id="space" title="Space, shape and layout" blurb={sys.grid?.note || 'Spacing steps, corner radii, shadows and breakpoints.'}>
      <div className="grid gap-6 md:grid-cols-2">
        <div className="grid gap-2"><Sub>Spacing scale</Sub>{sp.map((s) => <div key={s} className="flex items-center gap-3 text-xs"><span className="w-10 font-mono text-muted-foreground">{s}px</span><span className="h-3 rounded-sm bg-primary" style={{ width: s * 2 }} /></div>)}</div>
        <div className="grid gap-3"><Sub>Corner radius</Sub><div className="flex flex-wrap gap-4">{rad.map((r) => <div key={r.name} className="grid gap-1 text-xs"><div className="size-20 border-2 border-primary bg-muted" style={{ borderRadius: r.value }} /><p className="font-medium">{r.name}</p><p className="font-mono text-muted-foreground">{r.value}</p></div>)}</div>
          <Sub>Elevation</Sub><div className="flex flex-wrap gap-4">{el.map((e) => <div key={e.name} className="grid gap-1 text-xs"><div className="size-20 rounded-md border bg-card" style={{ boxShadow: e.css }} /><p className="font-medium">{e.name}</p></div>)}</div></div>
      </div>
      <Sub>Breakpoints and controls</Sub>
      <div className="grid gap-3 md:grid-cols-4">{bp.map(([n, v]) => <div key={n} className="rounded-lg border p-3 text-sm"><p className="font-medium">{n}</p><p className="font-mono text-xs text-muted-foreground">{v}</p></div>)}{(sys.controls || [['Control height', '36px'], ['Compact control', '32px']]).map(([n, v]) => <div key={n} className="rounded-lg border p-3 text-sm"><p className="font-medium">{n}</p><p className="font-mono text-xs text-muted-foreground">{v}</p></div>)}</div>
    </Section>
  );
}

/* ---------- icons ---------- */
const SAMPLE = ['Home', 'Search', 'Settings', 'User', 'Bell', 'Mail', 'Calendar', 'FileText', 'Truck', 'Package', 'CreditCard', 'ShieldCheck', 'BarChart3', 'Star', 'Heart', 'Camera', 'Map', 'Phone', 'Check', 'X', 'ChevronRight', 'Plus', 'Trash2', 'Pencil'];
function IconSet({ sys }) {
  const I = sys.iconography || {};
  const [stroke, setStroke] = React.useState(I.stroke || 1.75);
  return (
    <Section id="icons" title="Iconography" blurb={I.note || `${I.set || 'Lucide'} line icons, one stroke weight, drawn on a 24 px grid. Sample set below; drag to see the stroke.`}>
      <label className="flex items-center gap-3 text-sm text-muted-foreground">Stroke<input type="range" min="1" max="2.5" step="0.25" value={stroke} onChange={(e) => setStroke(+e.target.value)} className="w-40" aria-label="Icon stroke weight" /><span className="font-mono">{stroke}</span></label>
      <ul className="grid grid-cols-4 gap-2 sm:grid-cols-8 lg:grid-cols-12">{SAMPLE.map((n) => { const C = Icons[n]; return C ? <li key={n} className="grid place-items-center gap-1 rounded-lg border bg-card p-3 text-2xs text-muted-foreground"><C size={24} strokeWidth={stroke} className="text-foreground" />{n}</li> : null; })}</ul>
    </Section>
  );
}

/* ---------- motion ---------- */
function Motion({ sys }) {
  const M = sys.motion || {};
  const dur = M.durations || [{ name: 'Fast', ms: 120, use: 'Hover, press' }, { name: 'Base', ms: 200, use: 'Menus, tabs' }, { name: 'Slow', ms: 360, use: 'Dialogs, page changes' }];
  const ease = M.easings || [{ name: 'Standard', css: 'cubic-bezier(0.2, 0, 0, 1)', use: 'Most movement' }, { name: 'Enter', css: 'cubic-bezier(0, 0, 0.2, 1)', use: 'Things appearing' }, { name: 'Exit', css: 'cubic-bezier(0.4, 0, 1, 1)', use: 'Things leaving' }];
  const [n, setN] = React.useState(0); const [d, setD] = React.useState(dur[1]?.ms || 200);
  return (
    <Section id="motion" title="Motion" blurb={M.note || 'How things move: how long and with what curve. Press play to see each curve at the chosen duration. Motion always respects the visitor\'s reduced-motion setting.'}>
      <div className="flex flex-wrap items-center gap-2"><Sub>Duration</Sub>{dur.map((x) => <button key={x.name} onClick={() => { setD(x.ms); setN((v) => v + 1); }} aria-pressed={d === x.ms} className={cn('h-8 rounded-md border px-3 text-sm', d === x.ms ? 'bg-primary text-primary-foreground' : 'bg-background')}>{x.name} · {x.ms}ms</button>)}<button onClick={() => setN((v) => v + 1)} className="h-8 rounded-md border bg-background px-3 text-sm">Play again</button></div>
      <div className="grid gap-3">{ease.map((e) => <div key={e.name} className="grid items-center gap-3 rounded-lg border p-3 md:grid-cols-[12rem_1fr]"><div className="text-sm"><p className="font-medium">{e.name}</p><p className="font-mono text-xs text-muted-foreground">{e.css}</p><p className="text-xs text-muted-foreground">{e.use}</p></div><div className="relative h-8 rounded bg-muted" style={{ containerType: 'inline-size' }}><motion.span key={`${e.name}-${n}-${d}`} className="absolute left-1 top-1 size-6 rounded-full bg-primary" initial={{ x: 0 }} animate={{ x: 'calc(100cqw - 2rem)' }} transition={{ duration: d / 1000, ease: (e.css.match(/-?\d*\.?\d+/g) || []).slice(0, 4).map(Number) }} /></div></div>)}</div>
    </Section>
  );
}

/* ---------- imagery and voice ---------- */
function Voice({ sys }) {
  const v = sys.voice, im = sys.imagery;
  if (!v && !im) return null;
  return (
    <Section id="voice" title="Imagery, voice and tone">
      {im && <div className="rounded-lg border p-4 text-sm"><p className="mb-1 font-medium">Imagery</p><p className="text-muted-foreground">{im}</p></div>}
      {v && <div className="grid gap-4 md:grid-cols-2">
        <div className="rounded-lg border p-4 text-sm"><p className="mb-2 font-medium">Do</p><ul className="grid gap-1 text-muted-foreground">{(v.do || []).map((x) => <li key={x} className="flex gap-2"><Icons.Check size={16} className="mt-0.5 shrink-0 text-foreground" />{x}</li>)}</ul></div>
        <div className="rounded-lg border p-4 text-sm"><p className="mb-2 font-medium">Do not</p><ul className="grid gap-1 text-muted-foreground">{(v.dont || []).map((x) => <li key={x} className="flex gap-2"><Icons.X size={16} className="mt-0.5 shrink-0 text-foreground" />{x}</li>)}</ul></div>
      </div>}
    </Section>
  );
}

const NAV = [['identity', 'Logo and wordmark'], ['color', 'Color'], ['type', 'Typography'], ['space', 'Space and shape'], ['icons', 'Icons'], ['motion', 'Motion'], ['voice', 'Imagery and voice']];

export function DesignSystem({ systems, activeId, onActive, roleCount, partCount }) {
  const s = systems.find((x) => x.id === activeId) || systems[0];
  const theme = React.useMemo(() => parseTheme(s.css), [s.css]);
  if (!s) return null;
  const sys = s.system;
  return (
    <div className="grid gap-8 lg:grid-cols-[13rem_1fr]">
      <aside className="lg:sticky lg:top-36 lg:self-start">
        {systems.length > 1 && <div className="mb-4 grid gap-1">{systems.map((x) => <button key={x.id} onClick={() => onActive(x.id)} aria-pressed={x.id === s.id} className={cn('rounded-md border px-3 py-2 text-left text-sm', x.id === s.id ? 'border-primary bg-primary text-primary-foreground' : 'bg-background')}>{x.system.name || x.id}</button>)}</div>}
        <nav aria-label="Design system sections" className="grid gap-0.5 text-sm">{NAV.map(([id, n]) => <a key={id} href={`#ds-${id}`} onClick={(e) => { e.preventDefault(); document.getElementById(`ds-${id}`)?.scrollIntoView({ behavior: 'smooth' }); }} className="rounded px-2 py-1 text-muted-foreground hover:bg-muted hover:text-foreground">{n}</a>)}</nav>
      </aside>
      <div className="grid min-w-0 gap-10">
        <div className="grid gap-2">
          <div className="flex flex-wrap items-center gap-2"><h2 className="text-3xl font-semibold tracking-tight">{sys.name}</h2>{sys.status && <span className="rounded-full border px-2 py-0.5 text-xs text-muted-foreground">{sys.status}</span>}</div>
          <p className="max-w-3xl text-muted-foreground">{sys.description}</p>
          {sys.principles?.length > 0 && <ol className="mt-2 grid gap-2 md:grid-cols-3">{sys.principles.map((p, i) => <li key={p.name || p} className="rounded-lg border bg-card p-4 text-sm"><span className="font-mono text-xs text-muted-foreground">0{i + 1}</span><p className="font-medium">{p.name || p}</p>{p.text && <p className="text-muted-foreground">{p.text}</p>}</li>)}</ol>}
          <p className="text-xs text-muted-foreground">{roleCount} jobs · {partCount} parts chosen for this project. {sys.uses?.length ? `Used by: ${sys.uses.join(', ')}.` : ''}</p>
        </div>
        <Identity sys={sys} theme={theme} files={s.brand} />
        <Colors sys={sys} theme={theme} />
        <Type sys={sys} />
        <Space sys={sys} />
        <IconSet sys={sys} />
        <Motion sys={sys} />
        <Voice sys={sys} />
      </div>
    </div>
  );
}
