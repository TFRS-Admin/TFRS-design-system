import * as React from 'react';
import { Check, ChevronLeft, ChevronRight, Star } from 'lucide-react';
import { Dialog, DialogContent, DialogDescription, DialogTitle } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';

// Product and install-photo grid for SKU records and job closeouts.
// Pattern modelled on Immich (AGPL-3.0), which Travis saved on 21st.dev: date-grouped square tiles, a check
// that appears on hover or once selection starts, shift-click range select, and a lightbox with arrow keys.
// Clean-room rebuild; no Immich code used.
//
// groups: [{ label, items: [{ id, src?, alt, primary? }] }]   (no src renders a labelled placeholder)
// selected: Set; onSelectedChange(next)

export function MediaGrid({ groups, selected = new Set(), onSelectedChange, className }) {
  const flat = React.useMemo(() => groups.flatMap((g) => g.items), [groups]);
  const [open, setOpen] = React.useState(null); // index into flat
  const anchor = React.useRef(null);
  const selecting = selected.size > 0;

  const toggle = (item, e) => {
    const n = new Set(selected);
    if (e?.shiftKey && anchor.current != null) {
      const a = flat.findIndex((x) => x.id === anchor.current), b = flat.findIndex((x) => x.id === item.id);
      flat.slice(Math.min(a, b), Math.max(a, b) + 1).forEach((x) => n.add(x.id));
    } else n.has(item.id) ? n.delete(item.id) : n.add(item.id);
    anchor.current = item.id; onSelectedChange?.(n);
  };
  const step = (d) => setOpen((i) => (i + d + flat.length) % flat.length);
  const cur = open != null ? flat[open] : null;

  return (
    <div className={cn('grid gap-6', className)}>
      {groups.map((g) => (
        <section key={g.label} aria-label={g.label} className="grid gap-2">
          <h3 className="type-eyebrow">{g.label}</h3>
          <ul className="grid grid-cols-3 gap-1 sm:grid-cols-4 lg:grid-cols-6">
            {g.items.map((it) => {
              const on = selected.has(it.id);
              return (
                <li key={it.id} className="group relative aspect-square overflow-hidden rounded-sm bg-muted">
                  <button type="button" onClick={(e) => (selecting ? toggle(it, e) : setOpen(flat.indexOf(it)))} aria-label={selecting ? `${on ? 'Deselect' : 'Select'} ${it.alt}` : `Open ${it.alt}`}
                    className={cn('absolute inset-0 grid place-items-center transition-transform focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ring', on && 'scale-90 rounded-sm')}>
                    {it.src ? <img src={it.src} alt="" className="size-full object-cover" /> : <span className="px-2 text-center text-2xs text-muted-foreground">{it.alt}</span>}
                  </button>
                  <button type="button" onClick={(e) => toggle(it, e)} aria-pressed={on} aria-label={`Select ${it.alt}`}
                    className={cn('absolute left-1.5 top-1.5 grid size-5 place-items-center rounded-full border-2 border-card bg-foreground/30 text-brand-foreground opacity-0 transition-opacity focus-visible:opacity-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring group-hover:opacity-100', (on || selecting) && 'opacity-100', on && 'border-brand bg-brand')}>
                    {on && <Check className="size-3" strokeWidth={3} />}
                  </button>
                  {it.primary && <span className="absolute bottom-1.5 right-1.5 inline-flex items-center gap-1 rounded-sm bg-card px-1.5 py-0.5 text-2xs font-medium"><Star aria-hidden className="size-3 fill-brand text-brand" />Primary</span>}
                </li>
              );
            })}
          </ul>
        </section>
      ))}

      <Dialog open={open != null} onOpenChange={(o) => !o && setOpen(null)}>
        <DialogContent className="max-w-3xl" onKeyDown={(e) => { if (e.key === 'ArrowRight') step(1); if (e.key === 'ArrowLeft') step(-1); }}>
          {cur && (<>
            <DialogTitle>{cur.alt}</DialogTitle>
            <DialogDescription>{open + 1} of {flat.length}. Use the arrow keys to move between images.</DialogDescription>
            <div className="grid aspect-video place-items-center overflow-hidden rounded-md bg-muted">
              {cur.src ? <img src={cur.src} alt={cur.alt} className="max-h-full object-contain" /> : <span className="text-sm text-muted-foreground">{cur.alt}</span>}
            </div>
            <div className="flex justify-between">
              <Button variant="outline" onClick={() => step(-1)}><ChevronLeft />Previous</Button>
              <Button variant="outline" onClick={() => step(1)}>Next<ChevronRight /></Button>
            </div>
          </>)}
        </DialogContent>
      </Dialog>
    </div>
  );
}
