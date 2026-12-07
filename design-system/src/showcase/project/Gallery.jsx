import * as React from 'react';
import { ChevronLeft, ChevronRight, Maximize2, Copy, Check } from 'lucide-react';
import { Skeleton } from '@/components/ui/skeleton';
import { cn } from '@/lib/utils';
import { Guard } from '../saved-card';
import { DEVICES, zoneOf, ZONE_ORDER, label } from './util';

const BACKDROPS = [['light', 'Light', 'bg-background text-foreground'], ['gray', 'Gray', 'bg-muted text-foreground'], ['dark', 'Dark', 'dark bg-background text-foreground']];

export function PartView({ e, className }) {
  return <Guard><React.Suspense fallback={<Skeleton className={cn('h-40 w-full', className)} />}><e.Preview /></React.Suspense></Guard>;
}

export function Segmented({ value, onChange, options, label: aria }) {
  return <div role="group" aria-label={aria} className="inline-flex rounded-lg border bg-muted/50 p-0.5">{options.map(([id, text]) => <button key={id} type="button" onClick={() => onChange(id)} aria-pressed={value === id} className={cn('h-7 rounded-md px-2.5 text-xs font-medium transition-colors', value === id ? 'bg-background text-foreground shadow-sm' : 'text-muted-foreground hover:text-foreground')}>{text}</button>)}</div>;
}

/* Click-through gallery: one part at a time. Arrow keys or the buttons step through every part (default first, then the alternates kept for the same job). */
export function Gallery({ slots, entries }) {
  const items = React.useMemo(() => slots.flatMap((sl) => (sl.pick ? [sl.pick, ...(sl.alternates || [])].filter((id) => entries[id]).map((id, i, all) => ({ role: sl.role, slot: sl.slot, id, v: i, n: all.length, note: sl.note })) : [{ role: sl.role, slot: sl.slot, gap: sl.gap }])), [slots, entries]);
  const [i, setI] = React.useState(0);
  const [bd, setBd] = React.useState('light'); const [dev, setDev] = React.useState('desktop'); const [full, setFull] = React.useState(false); const [copied, setCopied] = React.useState(false);
  const visible = items.filter((x) => !x.gap);
  const cur = items[Math.min(i, items.length - 1)];
  const step = (d) => setI((v) => { let n = v; do { n = (n + d + items.length) % items.length; } while (items[n].gap && n !== v); return n; });
  React.useEffect(() => { const k = (ev) => { if (/INPUT|TEXTAREA|SELECT/.test(ev.target.tagName)) return; if (ev.key === 'ArrowRight') step(1); if (ev.key === 'ArrowLeft') step(-1); if (ev.key === 'Escape') setFull(false); }; window.addEventListener('keydown', k); return () => window.removeEventListener('keydown', k); });
  if (!cur) return null;
  const e = cur.id && entries[cur.id]; const width = DEVICES.find((d) => d[0] === dev)[2];
  const zones = ZONE_ORDER.map((z) => [z, slots.filter((s) => zoneOf(s.slot) === z)]).filter(([, l]) => l.length);
  const pos = visible.findIndex((x) => x === cur) + 1;
  const stage = (
    <div className={cn('grid min-h-[26rem] place-items-start justify-items-center overflow-auto rounded-xl border p-6', BACKDROPS.find((b) => b[0] === bd)[2], full && 'min-h-0 flex-1 rounded-none border-0')} style={{ backgroundImage: 'radial-gradient(hsl(var(--border)) 1px, transparent 1px)', backgroundSize: '18px 18px' }}>
      {e ? <div className={cn('transition-[width] duration-300', width ? 'rounded-xl border bg-background shadow-lg' : 'w-full')} style={width ? { width, maxWidth: '100%' } : undefined}><div className="p-4"><PartView e={e} /></div></div> : <div className="m-auto max-w-sm text-center text-sm text-muted-foreground"><p className="font-medium text-foreground">Nothing chosen for “{cur.role}” yet</p><p>{cur.gap || 'No pick.'}</p></div>}
    </div>
  );
  const controls = (
    <div className="flex flex-wrap items-center gap-2">
      <Segmented value={bd} onChange={setBd} label="Backdrop" options={BACKDROPS.map(([id, n]) => [id, n])} />
      <Segmented value={dev} onChange={setDev} label="Device width" options={DEVICES.map(([id, n]) => [id, n])} />
      <button type="button" onClick={() => setFull((v) => !v)} className="ml-auto inline-flex h-8 items-center gap-1.5 rounded-lg border bg-background px-3 text-xs font-medium hover:bg-muted"><Maximize2 size={14} />{full ? 'Close (Esc)' : 'Full screen'}</button>
    </div>
  );
  if (full) return <div role="dialog" aria-modal="true" aria-label={e?.name} className="fixed inset-0 z-50 flex flex-col bg-background"><div className="grid gap-2 border-b p-3"><div className="flex items-center gap-3"><button onClick={() => step(-1)} aria-label="Previous part" className="grid size-8 place-items-center rounded-lg border"><ChevronLeft size={16} /></button><p className="text-sm font-medium">{cur.role}{cur.n > 1 ? ` · ${cur.v === 0 ? 'default' : `also kept ${cur.v}`}` : ''}<span className="ml-2 font-normal text-muted-foreground">{e?.name}</span></p><button onClick={() => step(1)} aria-label="Next part" className="grid size-8 place-items-center rounded-lg border"><ChevronRight size={16} /></button></div>{controls}</div>{stage}</div>;
  return (
    <div className="grid gap-6 lg:grid-cols-[14rem_1fr]">
      <nav aria-label="Jobs" className="lg:sticky lg:top-36 lg:max-h-[calc(100vh-10rem)] lg:self-start lg:overflow-auto">
        {zones.map(([z, list]) => <div key={z} className="mb-3"><p className="mb-1 px-2 text-2xs font-medium uppercase tracking-widest text-muted-foreground">{z}</p>{list.map((sl) => { const first = items.findIndex((x) => x.role === sl.role); const active = cur.role === sl.role; return <button key={sl.role} onClick={() => setI(first)} aria-current={active ? 'true' : undefined} className={cn('flex w-full items-center justify-between rounded-md px-2 py-1.5 text-left text-sm transition-colors', active ? 'bg-primary text-primary-foreground' : 'hover:bg-muted')}><span className="truncate">{sl.role}</span><span className={cn('ml-2 font-mono text-2xs', active ? 'opacity-80' : 'text-muted-foreground')}>{sl.pick ? 1 + (sl.alternates || []).length : '—'}</span></button>; })}</div>)}
      </nav>
      <div className="grid min-w-0 content-start gap-4">
        <div className="flex flex-wrap items-center gap-3">
          <button onClick={() => step(-1)} aria-label="Previous part" className="grid size-9 place-items-center rounded-lg border bg-background hover:bg-muted"><ChevronLeft size={18} /></button>
          <div className="min-w-0 flex-1"><p className="text-xs text-muted-foreground">{pos ? `${pos} of ${visible.length}` : ''} · use ← → keys</p><h2 className="truncate text-xl font-semibold tracking-tight">{cur.role}</h2></div>
          <button onClick={() => step(1)} aria-label="Next part" className="grid size-9 place-items-center rounded-lg border bg-background hover:bg-muted"><ChevronRight size={18} /></button>
        </div>
        {cur.n > 1 && <div className="flex flex-wrap gap-1.5" role="group" aria-label="Variants of this job">{items.filter((x) => x.role === cur.role).map((x) => <button key={x.id} onClick={() => setI(items.indexOf(x))} aria-pressed={x === cur} className={cn('h-8 rounded-full border px-3 text-xs transition-colors', x === cur ? 'border-primary bg-primary text-primary-foreground' : 'bg-background hover:bg-muted')}>{x.v === 0 ? 'Default' : `Also kept ${x.v}`} · {entries[x.id].name}</button>)}</div>}
        {cur.note && <p className="text-sm text-muted-foreground">{cur.note}</p>}
        {controls}
        {stage}
        {e && <div className="grid gap-2 rounded-xl border bg-card p-4 text-sm"><div className="flex flex-wrap items-center gap-2"><p className="font-medium">{e.name}</p>{e.badges}</div><p className="text-muted-foreground">{e.blurb}</p><div className="flex items-center gap-2"><code className="rounded bg-muted px-1.5 py-0.5 font-mono text-2xs">{e.path}</code><button onClick={() => { navigator.clipboard?.writeText(e.path).then(() => { setCopied(true); setTimeout(() => setCopied(false), 1400); }).catch(() => {}); }} className="inline-flex items-center gap-1 text-xs text-muted-foreground hover:text-foreground">{copied ? <Check size={12} /> : <Copy size={12} />}{copied ? 'Copied' : 'Copy path'}</button></div></div>}
      </div>
    </div>
  );
}
