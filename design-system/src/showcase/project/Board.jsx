import * as React from 'react';
import { cn } from '@/lib/utils';
import { PartView, Segmented } from './Gallery';
import { zoneOf, ZONE_ORDER, naturalWidth } from './util';

/* The board: every part the project chose, live and moving, laid out like a wireframe sheet. Each part sits in a dashed frame at the width it would
   normally have, grouped by what it does, with its job and size marked in small type. */
function Measured({ children }) {
  const ref = React.useRef(null); const [size, setSize] = React.useState(null);
  React.useEffect(() => { const el = ref.current; if (!el || !window.ResizeObserver) return; const ro = new ResizeObserver(([x]) => setSize([Math.round(x.contentRect.width), Math.round(x.contentRect.height)])); ro.observe(el); return () => ro.disconnect(); }, []);
  return <><div className="max-h-[720px] overflow-auto"><div ref={ref} className="w-fit min-w-full">{children}</div></div>{size && <span className="absolute -bottom-2.5 right-2 bg-[hsl(var(--background))] px-1 font-mono text-2xs text-muted-foreground">{size[0]} × {size[1]}</span>}</>;
}
const Tick = ({ c }) => <span aria-hidden className={cn('absolute size-2.5 border-foreground/50', c)} />;

export function Board({ slots, entries }) {
  const [zoom, setZoom] = React.useState(0.75);
  const [view, setView] = React.useState('all'); const [surface, setSurface] = React.useState('paper');
  const frames = slots.filter((s) => s.pick).flatMap((sl) => [sl.pick, ...(sl.alternates || [])].filter((id) => entries[id]).map((id, i) => ({ sl, id, i, e: entries[id] })));
  const shown = frames.filter((f) => view === 'all' || (view === 'default' && f.i === 0) || (view === 'alt' && f.i > 0));
  const groups = ZONE_ORDER.map((z) => [z, shown.filter((f) => zoneOf(f.sl.slot) === z)]).filter(([, l]) => l.length);
  return (
    <div className="grid gap-4">
      <div className="flex flex-wrap items-center gap-3">
        <div><h2 className="text-xl font-semibold tracking-tight">All parts, on the board</h2><p className="max-w-2xl text-sm text-muted-foreground">Everything chosen, running live, drawn like a wireframe sheet. {shown.length} of {frames.length} shown. Scroll sideways inside a group for wide parts.</p></div>
        <div className="ml-auto flex flex-wrap items-center gap-3">
          <Segmented value={view} onChange={setView} label="Which parts" options={[['all', 'All'], ['default', 'Defaults'], ['alt', 'Also kept']]} />
          <Segmented value={surface} onChange={setSurface} label="Board surface" options={[['paper', 'Paper'], ['dark', 'Dark']]} />
          <label className="flex items-center gap-2 text-xs text-muted-foreground">Zoom<input type="range" min="0.4" max="1" step="0.05" value={zoom} onChange={(e) => setZoom(+e.target.value)} className="w-28" aria-label="Board zoom" /><span className="w-9 font-mono">{Math.round(zoom * 100)}%</span></label>
        </div>
      </div>
      <div className={cn('overflow-auto rounded-2xl border bg-background p-6 text-foreground', surface === 'dark' && 'dark')} style={{ backgroundImage: 'linear-gradient(hsl(var(--border) / .45) 1px, transparent 1px), linear-gradient(90deg, hsl(var(--border) / .45) 1px, transparent 1px)', backgroundSize: '24px 24px' }}>
        <div style={{ zoom }} className="grid gap-12">
          {groups.map(([z, list]) => (
            <section key={z} aria-label={z} className="grid gap-4">
              <h3 className="inline-flex w-fit items-center gap-2 rounded-md bg-foreground px-2.5 py-1 font-mono text-xs uppercase tracking-widest text-background">{z}<span className="opacity-60">{list.length}</span></h3>
              <div className="flex flex-wrap items-start gap-x-10 gap-y-12">
                {list.map(({ sl, id, i, e }) => (
                  <figure key={id + sl.role} className="grid grid-cols-[minmax(0,1fr)] gap-2" style={{ width: Math.min(naturalWidth(sl.slot), 1180) }}>
                    <figcaption className="flex items-baseline gap-2 font-mono text-2xs uppercase tracking-wider text-muted-foreground"><span className={cn('rounded px-1 py-0.5', i === 0 ? 'bg-primary text-primary-foreground' : 'border')}>{i === 0 ? 'Default' : `Also kept ${i}`}</span><span className="truncate text-foreground">{sl.role}</span></figcaption>
                    <div className="relative min-w-0 border border-dashed border-foreground/40 bg-background/80 p-3"><Tick c="-left-px -top-px border-l-2 border-t-2" /><Tick c="-right-px -top-px border-r-2 border-t-2" /><Tick c="-bottom-px -left-px border-b-2 border-l-2" /><Tick c="-bottom-px -right-px border-b-2 border-r-2" /><Measured><PartView e={e} /></Measured></div>
                    <p className="truncate font-mono text-2xs text-muted-foreground">{e.name}</p>
                  </figure>
                ))}
              </div>
            </section>
          ))}
        </div>
      </div>
    </div>
  );
}
