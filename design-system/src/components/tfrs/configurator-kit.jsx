import * as React from 'react';
import { Check } from 'lucide-react';
import { cn } from '@/lib/utils';
import { Checkbox } from '@/components/ui/checkbox';
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';

// Configurator kit (brand layer, dark chrome with a light steel stage under the vehicle). Live prices come from the catalog feed;
// an item with no price says "Priced by sales". Vehicle renders use one locked square size so any vehicle can swap in.
const priceLabel = (p) => (p == null ? 'Priced by sales' : p.toLocaleString('en-US', { style: 'currency', currency: 'USD' }));

/** The steel stage. `views`: [{ id, label, src, alt }], one image per view, all the same square size. Overlays (lights) go in children. */
export function StageViewer({ views, view, onViewChange, children, className }) {
  const current = views.find((v) => v.id === view) || views[0];
  return (
    <figure className={cn('overflow-hidden rounded-lg border border-stage-border bg-stage text-stage-foreground', className)}>
      <div className="relative mx-auto aspect-square w-full max-w-[34rem]">
        {current.src ? <img src={current.src} alt={current.alt} className="size-full object-contain" /> : <div role="img" aria-label={current.alt} className="grid size-full place-items-center text-sm text-stage-foreground">Vehicle render ({current.label})</div>}
        <div className="absolute inset-0">{children}</div>
      </div>
      <div role="tablist" aria-label="Vehicle view" className="flex justify-center gap-1 border-t border-stage-border p-2">
        {views.map((v) => (
          <button key={v.id} type="button" role="tab" aria-selected={v.id === current.id} onClick={() => onViewChange?.(v.id)}
            className={cn('rounded-md px-3 py-1.5 text-sm font-medium outline-none focus-visible:ring-2 focus-visible:ring-ring', v.id === current.id ? 'bg-primary text-primary-foreground' : 'text-stage-foreground hover:bg-stage-border')}>{v.label}</button>
        ))}
      </div>
    </figure>
  );
}

/** One selectable option as a card. `multiple` = checkbox behavior, otherwise radio. */
export function OptionCard({ title, description, price, image, selected, onSelect, multiple, disabled, className }) {
  return (
    <button type="button" role={multiple ? 'checkbox' : 'radio'} aria-checked={!!selected} disabled={disabled} onClick={onSelect}
      className={cn('relative flex w-full flex-col gap-2 rounded-lg border p-3 text-left outline-none transition-colors focus-visible:ring-2 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50',
        selected ? 'border-brand bg-card ring-1 ring-brand' : 'bg-card hover:border-foreground', className)}>
      {image && <img src={image} alt="" className="aspect-[4/3] w-full rounded-md object-contain" />}
      <span className="flex items-start justify-between gap-2"><span className="text-sm font-semibold">{title}</span>
        <span aria-hidden className={cn('grid size-5 shrink-0 place-items-center rounded-full border', selected ? 'border-brand bg-brand text-brand-foreground' : 'border-input')}>{selected && <Check className="size-3" strokeWidth={3} />}</span></span>
      {description && <span className="text-xs text-muted-foreground">{description}</span>}
      <span className={cn('num mt-auto text-sm', price == null ? 'text-muted-foreground' : 'font-semibold')}>{priceLabel(price)}</span>
    </button>
  );
}

/** Dense yes/no line for small parts (gun locks, cameras, labels). */
export function CompactCheckRow({ label, detail, price, checked, onCheckedChange, id }) {
  const autoId = React.useId();
  const rid = id || autoId;
  return (
    <div className="flex items-center gap-3 border-b py-2 last:border-b-0">
      <Checkbox id={rid} checked={checked} onCheckedChange={(v) => onCheckedChange?.(!!v)} />
      <label htmlFor={rid} className="min-w-0 flex-1 cursor-pointer"><span className="block truncate text-sm font-medium">{label}</span>{detail && <span className="block truncate text-2xs text-muted-foreground">{detail}</span>}</label>
      <span className={cn('num shrink-0 text-sm', price == null ? 'text-muted-foreground' : 'font-semibold')}>{priceLabel(price)}</span>
    </div>
  );
}

/** Chip picker in a dialog: choose a color set or a pattern from a short list. */
export function ChipModal({ open, onOpenChange, title, description, options, value, onSelect }) {
  const [pending, setPending] = React.useState(value);
  React.useEffect(() => { if (open) setPending(value); }, [open, value]);
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader><DialogTitle>{title}</DialogTitle>{description && <DialogDescription>{description}</DialogDescription>}</DialogHeader>
        <div role="radiogroup" aria-label={title} className="flex flex-wrap gap-2">
          {options.map((o) => <button key={o.id} type="button" role="radio" aria-checked={pending === o.id} onClick={() => setPending(o.id)}
            className={cn('rounded-full border px-3 py-1.5 text-sm font-medium outline-none focus-visible:ring-2 focus-visible:ring-ring', pending === o.id ? 'border-brand bg-brand text-brand-foreground' : 'bg-card hover:border-foreground')}>{o.label}</button>)}
        </div>
        <DialogFooter><Button variant="ghost" onClick={() => onOpenChange(false)}>Cancel</Button><Button onClick={() => { onSelect(pending); onOpenChange(false); }}>Apply</Button></DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

/**
 * Flash pattern preview from the shared pattern catalog: pattern = { id, name, phases: [{ ms, on: [laneIndex...] }] }, lanes = [{ id, label, color }]
 * (color is a token class like 'bg-destructive'). Animation is OFF by default (Travis: stays off until he says on); with it off, the
 * phases are shown as a static strip so the pattern can still be read.
 */
export function FlashPatternPreview({ pattern, lanes, animate = false, className }) {
  const [i, setI] = React.useState(0);
  const reduce = typeof matchMedia !== 'undefined' && matchMedia('(prefers-reduced-motion: reduce)').matches;
  React.useEffect(() => {
    if (!animate || reduce) return undefined;
    const t = setTimeout(() => setI((x) => (x + 1) % pattern.phases.length), pattern.phases[i].ms); return () => clearTimeout(t);
  }, [animate, reduce, i, pattern]);
  return (
    <div className={cn('grid gap-1', className)} role="img" aria-label={`${pattern.name}: ${pattern.phases.length} phases, lanes ${lanes.map((l) => l.label).join(', ')}`}>
      {lanes.map((l, li) => (
        <div key={l.id} className="flex items-center gap-2"><span className="w-16 shrink-0 text-2xs text-muted-foreground">{l.label}</span>
          <span className="flex flex-1 gap-0.5">{pattern.phases.map((p, pi) => <span key={pi} className={cn('h-3 flex-1 rounded-sm', p.on.includes(li) ? l.color : 'bg-muted', animate && !reduce && pi === i && 'ring-1 ring-foreground')} />)}</span></div>
      ))}
    </div>
  );
}
