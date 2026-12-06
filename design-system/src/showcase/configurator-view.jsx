import * as React from 'react';
import { Check, ChevronDown, RotateCcw } from 'lucide-react';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import { money } from '@/components/tfrs/line-items';

// Baseline = Travis's existing configurator (artifact, 5 vehicles): top bar, big light-steel stage on the left with Front/Rear and paint
// swatches, lighting and vehicle chips on the stage, scrollable tabs with option cards on the right, a total bar that is always visible
// (Total price, Reset build, Get a quote), "Frequently added together", one-per-group rules and "Priced by sales". Only the chrome changes.
const TABS = ['Vehicle', 'Lightbar', 'Siren / Controller', 'Front lighting', 'Side lighting', 'Rear lighting', 'Bumper', 'Console', 'Summary'];
const GROUPS = {
  'Lightbar': [{ h: 'Lightbar', sub: 'Choose Valor, Allegiant or Integrity. One per build.', items: [
    { id: 'bar', name: 'FedSig lightbar', from: 2105.99, note: 'Prices from $2,105.99 to $2,995.99', one: 'bar' }] }],
  'Siren / Controller': [{ h: 'Siren / controller', sub: 'FedSig siren controller. Choose a control head and any siren features.', items: [
    { id: 'pf', name: 'PathFinder controller', from: null, one: 'ctl' }] }],
  'Front lighting': [{ h: 'AUX front lighting', sub: 'Grille, fog and interior windshield lighting. Front view.', items: [
    { id: 'grille', name: 'FedSig grille lights', from: 367.99 }, { id: 'fog', name: 'FedSig fog lights', from: 441.99 },
    { id: 'wsl', name: 'FedSig windshield lights', from: 1021.99 }, { id: 'mirror', name: 'FedSig mirror lights', from: 599.99 }] }],
  'Rear lighting': [{ h: 'AUX rear lighting', sub: 'Rear glass, spoiler and D-pillar lighting. Rear view.', items: [
    { id: 'dp', name: 'FedSig D-pillar lights', from: 1638.99 }, { id: 'rgb', name: 'FedSig rear glass light bar', from: 1362.99 },
    { id: 'rgp', name: 'FedSig rear glass perimeter lights', from: 1077.99 }, { id: 'spl', name: 'FedSig spoiler lights', from: 1413.99 }] }],
};
const VERTICALS = ['Law enforcement', 'Fire and EMS', 'Municipal and commercial'];
const AUTO = [['Hardware kit', 38.5], ['Mounting brackets', 128]];
const swatches = [['white', 'Summit white', 'bg-white'], ['black', 'Black', 'bg-black'], ['gray', 'Gray', 'bg-neutral-500']];

export function ConfiguratorView({ actions }) {
  const [tab, setTab] = React.useState('Rear lighting');
  const [paint, setPaint] = React.useState('white');
  const [picked, setPicked] = React.useState({ grille: 367.99 });
  const [open, setOpen] = React.useState(false);
  const [vertical, setVertical] = React.useState('Law enforcement');
  const view = ['Rear lighting', 'Bumper'].includes(tab) ? 'rear' : 'front';
  const autoTotal = Object.keys(picked).length ? AUTO.reduce((t, [, v]) => t + v, 0) : 0;
  const total = Object.values(picked).reduce((t, v) => t + v, 0) + autoTotal;
  const toggle = (it, one) => setPicked((p) => { const n = { ...p }; if (n[it.id] != null) delete n[it.id]; else { if (one) Object.keys(n).forEach((k) => (GROUPS.Lightbar.concat(GROUPS['Siren / Controller']).flatMap((g) => g.items).find((x) => x.id === k)?.one === one) && delete n[k]); n[it.id] = it.from ?? 0; } return n; });
  const groups = GROUPS[tab] || [];
  return (
    <div className="dark flex min-h-screen flex-col lg:h-screen bg-background text-foreground">
      <header className="flex h-14 shrink-0 items-center gap-6 border-b px-4 md:px-6">
        <span className="flex shrink-0 items-center gap-2 font-display text-base font-bold uppercase tracking-[0.03em]"><span aria-hidden className="size-6 rounded-sm bg-destructive" /><span className="hidden sm:inline">Texas First Response</span></span>
        <div role="tablist" aria-label="Vertical" className="flex min-w-0 gap-1 overflow-x-auto">
          {VERTICALS.map((v) => <button key={v} role="tab" aria-selected={vertical === v} onClick={() => setVertical(v)} className={cn('h-14 shrink-0 whitespace-nowrap border-b-2 px-3 text-sm font-medium outline-none focus-visible:ring-2 focus-visible:ring-ring', vertical === v ? 'border-primary text-foreground' : 'border-transparent text-muted-foreground hover:text-foreground')}>{v}</button>)}
        </div>
        <div className="ml-auto flex shrink-0 items-center gap-2">{actions}<span className="hidden text-sm text-muted-foreground lg:inline">(832) 225-2838</span></div>
      </header>
      <div className="grid min-h-0 min-w-0 flex-1 lg:grid-cols-[minmax(0,1fr)_30rem]">
        <section aria-label="Vehicle" className="flex min-h-0 min-w-0 flex-col gap-3 p-4 md:p-5">
          <div className="flex items-center justify-between">
            <div role="tablist" aria-label="View" className="flex gap-1.5">
              {['front', 'rear'].map((v) => <button key={v} role="tab" aria-selected={view === v} onClick={() => setTab(v === 'rear' ? 'Rear lighting' : 'Front lighting')} className={cn('h-9 rounded-full px-5 text-sm font-semibold uppercase tracking-wide outline-none focus-visible:ring-2 focus-visible:ring-ring', view === v ? 'bg-primary text-primary-foreground' : 'bg-card text-foreground shadow-card')}>{v}</button>)}
            </div>
            <div role="radiogroup" aria-label="Paint" className="flex items-center gap-2 text-xs text-muted-foreground">Color
              {swatches.map(([k, label, bg]) => <button key={k} role="radio" aria-checked={paint === k} aria-label={label} onClick={() => setPaint(k)} className={cn('size-6 rounded-full ring-offset-2 ring-offset-background outline-none focus-visible:ring-2 focus-visible:ring-ring', bg, paint === k ? 'ring-2 ring-primary' : 'ring-1 ring-border')} />)}
            </div>
          </div>
          <figure className="relative h-64 min-h-0 flex-1 overflow-hidden rounded-xl sm:h-80 lg:h-auto bg-stage text-stage-foreground shadow-card">
            <img src={`${import.meta.env.BASE_URL}stage/tahoe-${view}-${paint}.webp`} alt={`2027 Chevrolet Tahoe PPV, ${view} view, ${swatches.find((s) => s[0] === paint)[1]}`} className="absolute inset-0 size-full scale-[1.3] object-contain" />
            <button type="button" className="absolute left-3 top-3 rounded-md bg-card/95 px-3 py-1.5 text-xs font-semibold text-foreground shadow-card">Lighting: red / blue · <span className="underline">Change</span></button>
            <span className="absolute right-4 top-14 hidden rounded-md sm:top-4 sm:block bg-card/95 px-3 py-1.5 text-xs font-semibold text-foreground shadow-card">2027 Chevrolet Tahoe PPV / SSV · {swatches.find((s) => s[0] === paint)[1]}</span>
          </figure>
        </section>
        <aside aria-label="Options" className="flex min-h-0 min-w-0 flex-col border-t lg:border-l lg:border-t-0">
          <div role="tablist" aria-label="Build steps" className="flex shrink-0 gap-5 overflow-x-auto border-b px-4">
            {TABS.map((t) => <button key={t} role="tab" aria-selected={tab === t} onClick={() => setTab(t)} className={cn('relative whitespace-nowrap py-3 text-sm font-medium outline-none focus-visible:ring-2 focus-visible:ring-ring', tab === t ? 'text-foreground after:absolute after:inset-x-0 after:bottom-0 after:h-0.5 after:bg-primary' : 'text-muted-foreground hover:text-foreground')}>{t}</button>)}
          </div>
          <div className="min-h-0 flex-1 overflow-y-auto p-4">
            {groups.length === 0 && <p className="text-sm text-muted-foreground">{tab === 'Summary' ? (Object.keys(picked).length ? `${Object.keys(picked).length} item${Object.keys(picked).length > 1 ? 's' : ''} in this build. Equipment only, install is quoted separately.` : 'Nothing added yet.') : 'Nothing to pick on this tab in the showcase. Real tabs follow the vehicle spec.'}</p>}
            {groups.map((g) => (
              <section key={g.h} className="mb-6">
                <h2 className="type-h2">{g.h}</h2><p className="mb-3 mt-0.5 text-sm text-muted-foreground">{g.sub}</p>
                <ul className="grid grid-cols-2 gap-3">
                  {g.items.map((it) => { const on = picked[it.id] != null; return (
                    <li key={it.id}>
                      <button type="button" aria-pressed={on} onClick={() => toggle(it, it.one)} className={cn('flex h-full w-full flex-col overflow-hidden rounded-xl bg-card text-left shadow-card outline-none focus-visible:ring-2 focus-visible:ring-ring', on && 'ring-2 ring-primary')}>
                        <span aria-hidden className="relative block aspect-[4/3] bg-muted"><span className={cn('absolute right-2 top-2 grid size-5 place-items-center rounded-full border bg-card', on && 'border-primary bg-primary text-primary-foreground')}>{on && <Check className="size-3" />}</span></span>
                        <span className="grid gap-0.5 p-3"><span className="text-sm font-semibold">{it.name}</span><span className="num text-sm text-muted-foreground">{it.from == null ? 'Priced by sales' : money(it.from)}</span>{it.note && <span className="text-2xs text-muted-foreground">{it.note}</span>}</span>
                      </button>
                    </li>); })}
                </ul>
              </section>
            ))}
          </div>
        </aside>
      </div>
      <footer className="sticky bottom-0 flex h-16 shrink-0 items-center gap-2 border-t bg-card px-3 sm:gap-4 md:px-6">
        <button type="button" aria-expanded={open} onClick={() => setOpen((o) => !o)} className="flex items-center gap-3 rounded-md text-left outline-none focus-visible:ring-2 focus-visible:ring-ring">
          <span><span className="block text-2xs font-medium text-muted-foreground">Total price</span><span className="num block text-2xl font-semibold leading-none">{money(total)}</span></span>
          <ChevronDown className={cn('size-4 text-muted-foreground transition-transform', open && 'rotate-180')} aria-hidden />
        </button>
        <span className="hidden text-sm text-muted-foreground md:inline">{total ? 'Equipment only. Install is quoted separately.' : 'Add equipment to build your quote'}</span>
        <Button variant="ghost" className="ml-auto" onClick={() => setPicked({})} aria-label="Reset build"><RotateCcw /><span className="hidden sm:inline">Reset build</span></Button>
        <Button variant="brand" disabled={!total}>Get an instant quote</Button>
      </footer>
      {open && <div role="region" aria-label="Build breakdown" className="absolute inset-x-0 bottom-16 border-t bg-card px-6 py-3 text-sm shadow-raised"><ul>{Object.keys(picked).length > 0 && AUTO.map(([n, v]) => <li key={n} className="flex justify-between py-1 text-muted-foreground"><span>{n} (included)</span><span className="num">{money(v)}</span></li>)}{Object.entries(picked).map(([k, v]) => <li key={k} className="flex justify-between py-1"><span>{Object.values(GROUPS).flatMap((g) => g.flatMap((x) => x.items)).find((i) => i.id === k)?.name}</span><span className="num">{money(v)}</span></li>)}</ul></div>}
    </div>
  );
}
