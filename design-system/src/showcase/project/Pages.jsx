import * as React from 'react';
import { ChevronLeft, ChevronRight, Maximize2, X, Shuffle } from 'lucide-react';
import { cn } from '@/lib/utils';
import { PartView, Segmented } from './Gallery';
import { DEVICES } from './util';

/* Page view: a full page put together from the project's chosen parts, top to bottom, at desktop, tablet or phone width.
   Hover a section to swap in the other parts kept for that job. pages come from picks.json "pages"; if there are none, one page of every job is built. */
export function Pages({ pages, slots, entries }) {
  const [pid, setPid] = React.useState(pages[0]?.id);
  const [dev, setDev] = React.useState('desktop'); const [full, setFull] = React.useState(false);
  const [pick, setPick] = React.useState({}); // role -> variant index
  const page = pages.find((p) => p.id === pid) || pages[0];
  React.useEffect(() => { if (!full) return; const k = (e) => e.key === 'Escape' && setFull(false); window.addEventListener('keydown', k); return () => window.removeEventListener('keydown', k); }, [full]);
  if (!page) return null;
  const width = DEVICES.find((d) => d[0] === dev)[2];
  const sections = page.sections.map((r) => slots.find((s) => s.role === r)).filter(Boolean);
  const body = (
    <div className={cn('mx-auto overflow-hidden rounded-xl border bg-background shadow-xl transition-[width] duration-300', full && 'rounded-none border-0 shadow-none')} style={{ width: width || '100%', maxWidth: '100%' }}>
      <div className="flex items-center gap-2 border-b bg-muted/60 px-3 py-2"><span className="size-2.5 rounded-full bg-border" /><span className="size-2.5 rounded-full bg-border" /><span className="size-2.5 rounded-full bg-border" /><span className="mx-auto w-2/3 truncate rounded-md bg-background px-3 py-0.5 text-center font-mono text-2xs text-muted-foreground">{page.name.toLowerCase().replace(/[^a-z0-9]+/g, '-')}</span></div>
      <div>
        {sections.map((sl) => {
          const ids = sl.pick ? [sl.pick, ...(sl.alternates || [])].filter((id) => entries[id]) : [];
          const v = ids.length ? (pick[sl.role] || 0) % ids.length : 0; const e = ids.length && entries[ids[v]];
          return (
            <div key={sl.role} className="group relative border-b border-dashed border-border/60 last:border-b-0">
              <div className="pointer-events-none absolute inset-x-0 top-0 z-20 flex items-start justify-between p-2 opacity-0 transition-opacity group-hover:opacity-100 group-focus-within:opacity-100">
                <span className="pointer-events-auto rounded-md bg-foreground px-2 py-1 text-2xs font-medium text-background shadow">{sl.role}{e ? ` · ${e.name}` : ''}</span>
                {ids.length > 1 && <span className="pointer-events-auto flex items-center gap-1 rounded-md bg-foreground p-0.5 text-2xs text-background shadow"><button aria-label={`Previous ${sl.role}`} onClick={() => setPick((p) => ({ ...p, [sl.role]: (v - 1 + ids.length) % ids.length }))} className="grid size-6 place-items-center rounded hover:bg-background/20"><ChevronLeft size={14} /></button><Shuffle size={11} aria-hidden /><span className="font-mono">{v + 1}/{ids.length}</span><button aria-label={`Next ${sl.role}`} onClick={() => setPick((p) => ({ ...p, [sl.role]: (v + 1) % ids.length }))} className="grid size-6 place-items-center rounded hover:bg-background/20"><ChevronRight size={14} /></button></span>}
              </div>
              {e ? <div className="p-3"><PartView e={e} /></div> : <div className="grid h-24 place-items-center bg-muted/40 text-xs text-muted-foreground">{sl.role}: {sl.gap || 'nothing chosen yet'}</div>}
            </div>
          );
        })}
      </div>
    </div>
  );
  const bar = (
    <div className="flex flex-wrap items-center gap-2">
      {pages.length > 1 && <Segmented value={page.id} onChange={setPid} label="Page" options={pages.map((p) => [p.id, p.name])} />}
      <Segmented value={dev} onChange={setDev} label="Device width" options={DEVICES.map(([id, n]) => [id, n])} />
      <button type="button" onClick={() => setFull((f) => !f)} className="ml-auto inline-flex h-8 items-center gap-1.5 rounded-lg border bg-background px-3 text-xs font-medium hover:bg-muted">{full ? <><X size={14} />Close (Esc)</> : <><Maximize2 size={14} />Full screen</>}</button>
    </div>
  );
  if (full) return <div role="dialog" aria-modal="true" aria-label={page.name} className="fixed inset-0 z-50 flex flex-col bg-muted/40"><div className="border-b bg-background p-3">{bar}</div><div className="flex-1 overflow-auto p-4">{body}</div></div>;
  return (
    <div className="grid gap-4">
      <div><h2 className="text-xl font-semibold tracking-tight">{page.name}</h2>{page.for && <p className="max-w-3xl text-sm text-muted-foreground">{page.for}</p>}<p className="mt-1 text-xs text-muted-foreground">Hover a section to see its name and swap in the other parts kept for that job.</p></div>
      {bar}
      <div className="rounded-2xl border bg-muted/30 p-4 md:p-6">{body}</div>
    </div>
  );
}
