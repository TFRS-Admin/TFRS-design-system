import * as React from 'react';
import { Check, RotateCcw } from 'lucide-react';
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
const swatches = [['white', 'Summit white', 'bg-white'], ['black', 'Black', 'bg-black'], ['gray', 'Gray', 'bg-neutral-500']];

export function ConfiguratorView({ actions }) {
  const [tab, setTab] = React.useState('Rear lighting');
  const [paint, setPaint] = React.useState('white');
  const [picked, setPicked] = React.useState({ grille: 367.99 });
  const view = ['Rear lighting', 'Bumper'].includes(tab) ? 'rear' : 'front';
  const total = Object.values(picked).reduce((t, v) => t + v, 0);
  const toggle = (it, one) => setPicked((p) => { const n = { ...p }; if (n[it.id] != null) delete n[it.id]; else { if (one) Object.keys(n).forEach((k) => (GROUPS.Lightbar.concat(GROUPS['Siren / Controller']).flatMap((g) => g.items).find((x) => x.id === k)?.one === one) && delete n[k]); n[it.id] = it.from ?? 0; } return n; });
  const groups = GROUPS[tab] || [];
  const lines = Object.entries(picked).map(([k, v]) => [Object.values(GROUPS).flatMap((g) => g.flatMap((x) => x.items)).find((i) => i.id === k)?.name, v]);
  const steps = TABS;
  const idx = steps.indexOf(tab);
  return (
    <div className="dark flex min-h-screen flex-col bg-background text-foreground lg:h-screen">
      <header className="flex h-14 shrink-0 items-center gap-6 border-b px-4 md:px-6">
        <span className="flex items-center gap-2 font-display text-base font-bold uppercase tracking-[0.03em]"><span aria-hidden className="size-6 rounded-sm bg-destructive" />Texas First Response</span>
        <span className="hidden text-sm text-muted-foreground md:inline">Build sheet for 2027 Chevrolet Tahoe PPV / SSV</span>
        <div className="ml-auto flex items-center gap-2">{actions}<span className="hidden text-sm text-muted-foreground lg:inline">(832) 225-2838</span></div>
      </header>
      <div className="grid min-h-0 min-w-0 flex-1 lg:grid-cols-[12.5rem_minmax(0,1fr)_21rem]">
        <nav aria-label="Build steps" className="flex gap-1 overflow-x-auto border-b p-2 lg:flex-col lg:overflow-visible lg:border-b-0 lg:border-r lg:p-3">
          <ol className="flex gap-1 lg:grid lg:w-full">
            {steps.map((t, i) => (
              <li key={t}><button type="button" aria-current={tab === t ? 'step' : undefined} onClick={() => setTab(t)} className={cn('flex w-full items-center gap-2.5 whitespace-nowrap rounded-lg px-2.5 py-2 text-left text-sm outline-none focus-visible:ring-2 focus-visible:ring-ring', tab === t ? 'bg-card font-medium shadow-card' : 'text-muted-foreground hover:text-foreground')}>
                <span aria-hidden className={cn('grid size-5 shrink-0 place-items-center rounded-full text-[10px] font-semibold', i < idx ? 'bg-primary text-primary-foreground' : tab === t ? 'bg-foreground text-background' : 'border')}>{i < idx ? <Check className="size-3" /> : i + 1}</span>{t}
              </button></li>
            ))}
          </ol>
        </nav>
        <main className="flex min-h-0 min-w-0 flex-col gap-4 overflow-y-auto p-4 md:p-5">
          <div className="flex items-center justify-between">
            <div role="tablist" aria-label="View" className="flex gap-1.5">
              {['front', 'rear'].map((v) => <button key={v} role="tab" aria-selected={view === v} onClick={() => setTab(v === 'rear' ? 'Rear lighting' : 'Front lighting')} className={cn('h-9 rounded-full px-5 text-sm font-semibold outline-none focus-visible:ring-2 focus-visible:ring-ring', view === v ? 'bg-primary text-primary-foreground' : 'bg-card text-foreground shadow-card')}>{v === 'front' ? 'Front' : 'Rear'}</button>)}
            </div>
            <div role="radiogroup" aria-label="Paint" className="flex items-center gap-2 text-xs text-muted-foreground">Paint
              {swatches.map(([k, label, bg]) => <button key={k} role="radio" aria-checked={paint === k} aria-label={label} onClick={() => setPaint(k)} className={cn('size-6 rounded-full ring-offset-2 ring-offset-background outline-none focus-visible:ring-2 focus-visible:ring-ring', bg, paint === k ? 'ring-2 ring-primary' : 'ring-1 ring-border')} />)}
            </div>
          </div>
          <figure className="relative h-60 shrink-0 overflow-hidden rounded-xl bg-stage text-stage-foreground shadow-card sm:h-72 lg:h-[22rem]">
            <img src={`/stage/tahoe-${view}-${paint}.webp`} alt={`2027 Chevrolet Tahoe PPV, ${view} view, ${swatches.find((s) => s[0] === paint)[1]}`} className="absolute inset-0 size-full scale-[1.3] object-contain" />
            <button type="button" className="absolute left-3 top-3 rounded-md bg-card/95 px-3 py-1.5 text-xs font-semibold text-foreground shadow-card">Lighting: red / blue · <span className="underline">Change</span></button>
          </figure>
          <section aria-label={tab}>
            {groups.length === 0 && <p className="text-sm text-muted-foreground">{tab === 'Summary' ? 'Review the build sheet on the right, then send it to sales.' : 'Nothing to pick on this step in the showcase. Real steps follow the vehicle spec.'}</p>}
            {groups.map((g) => (
              <div key={g.h} className="mb-4">
                <h2 className="type-h2">{g.h}</h2><p className="mb-2 mt-0.5 text-sm text-muted-foreground">{g.sub}</p>
                <ul className="divide-y overflow-hidden rounded-xl bg-card shadow-card">
                  {g.items.map((it) => { const on = picked[it.id] != null; return (
                    <li key={it.id}>
                      <button type="button" aria-pressed={on} onClick={() => toggle(it, it.one)} className={cn('flex w-full items-center gap-3 px-4 py-3 text-left outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ring', on && 'bg-primary/5')}>
                        <span aria-hidden className={cn('grid size-5 shrink-0 place-items-center rounded-md border', on && 'border-primary bg-primary text-primary-foreground')}>{on && <Check className="size-3.5" />}</span>
                        <span className="min-w-0 flex-1"><span className="block text-sm font-medium">{it.name}</span>{it.note && <span className="block text-2xs text-muted-foreground">{it.note}</span>}</span>
                        <span className="num text-sm text-muted-foreground">{it.from == null ? 'Priced by sales' : money(it.from)}</span>
                      </button>
                    </li>); })}
                </ul>
              </div>
            ))}
          </section>
        </main>
        <aside aria-label="Build sheet" className="flex min-h-0 flex-col border-t lg:border-l lg:border-t-0">
          <div className="flex-1 overflow-y-auto p-4">
            <h2 className="type-h3">Build sheet</h2>
            {lines.length === 0 ? <p className="mt-2 text-sm text-muted-foreground">Add equipment to build your quote.</p> : (
              <ul className="mt-3 divide-y text-sm">{lines.map(([n, v]) => <li key={n} className="flex justify-between gap-3 py-2"><span>{n}</span><span className="num">{money(v)}</span></li>)}</ul>
            )}
          </div>
          <div className="grid gap-3 border-t bg-card p-4">
            <div className="flex items-baseline justify-between"><span className="text-sm text-muted-foreground">Equipment total</span><span className="num text-2xl font-semibold">{money(total)}</span></div>
            <p className="text-2xs text-muted-foreground">Equipment only. Install is quoted separately. Sales sends the quote from QuickBooks.</p>
            <Button variant="brand" disabled={!total}>Send build to sales</Button>
            <Button variant="ghost" size="sm" onClick={() => setPicked({})}><RotateCcw />Reset build</Button>
          </div>
        </aside>
      </div>
    </div>
  );
}
