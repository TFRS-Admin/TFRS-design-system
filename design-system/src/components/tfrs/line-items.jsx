import * as React from 'react';
import { Check, ExternalLink, Plus, Trash2 } from 'lucide-react';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Combobox } from '@/components/ui/combobox';

// CPQ quote lines. Prices come from the catalog feed and are frozen onto the line when it is added (ADR-003); the editor never
// accepts a typed price. Cost and margin are never shown here. Money uses one rounding rule: to the cent, half up.
export const roundCents = (n) => Math.round((n + Number.EPSILON) * 100) / 100;
export const money = (n) => n.toLocaleString('en-US', { style: 'currency', currency: 'USD' });
export const lineTotal = (l) => (l.price == null ? null : roundCents(l.price * l.qty));
export const quoteTotals = (lines) => {
  const priced = lines.filter((l) => l.price != null); const subtotal = roundCents(priced.reduce((s, l) => s + lineTotal(l), 0));
  return { subtotal, unpriced: lines.length - priced.length, count: lines.reduce((s, l) => s + l.qty, 0) };
};

// lines: [{ id, sku, name, qty, price|null }]   catalog: [{ sku, name, price|null }]
export function LineItemEditor({ lines, onChange, catalog = [], className, readOnly }) {
  const setQty = (id, qty) => onChange(lines.map((l) => (l.id === id ? { ...l, qty: Math.max(1, Math.floor(qty) || 1) } : l)));
  const remove = (id) => onChange(lines.filter((l) => l.id !== id));
  const add = (sku) => { const c = catalog.find((x) => x.sku === sku); if (!c) return; const hit = lines.find((l) => l.sku === sku);
    onChange(hit ? lines.map((l) => (l.sku === sku ? { ...l, qty: l.qty + 1 } : l)) : [...lines, { id: `${sku}-${Date.now()}`, sku: c.sku, name: c.name, qty: 1, price: c.price }]); };
  return (
    <div className={cn('rounded-md border bg-card', className)}>
      <div role="table" aria-label="Quote lines">
        <div role="row" className="hidden grid-cols-[minmax(0,1fr)_5rem_7rem_7rem_2.5rem] gap-2 border-b bg-muted/60 px-3 py-2 text-xs font-medium text-muted-foreground sm:grid">
          <span role="columnheader">Item</span><span role="columnheader">Qty</span><span role="columnheader" className="text-right">Unit price</span><span role="columnheader" className="text-right">Line total</span><span role="columnheader"><span className="sr-only">Remove</span></span>
        </div>
        {lines.length === 0 && <p role="status" className="p-6 text-center text-sm text-muted-foreground">No lines yet. Add a part below to start the quote.</p>}
        {lines.map((l) => (
          <div key={l.id} role="row" className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-x-2 gap-y-1 border-b px-3 py-2 sm:grid-cols-[minmax(0,1fr)_5rem_7rem_7rem_2.5rem]">
            <div role="cell" className="min-w-0"><p className="truncate text-sm font-medium">{l.name}</p><p className="num text-2xs text-muted-foreground">{l.sku}</p></div>
            <div role="cell"><Input type="number" min={1} aria-label={`Quantity of ${l.sku}`} className="h-control-sm w-20 font-mono" value={l.qty} disabled={readOnly} onChange={(e) => setQty(l.id, Number(e.target.value))} /></div>
            <div role="cell" className="text-right font-mono text-sm tabular-nums">{l.price == null ? <span className="font-sans text-xs text-muted-foreground">Priced by sales</span> : money(l.price)}</div>
            <div role="cell" className="text-right font-mono text-sm font-medium tabular-nums">{l.price == null ? '' : money(lineTotal(l))}</div>
            <div role="cell">{!readOnly && <Button type="button" variant="ghost" size="icon-sm" aria-label={`Remove ${l.sku}`} onClick={() => remove(l.id)}><Trash2 className="size-4" /></Button>}</div>
          </div>
        ))}
      </div>
      {!readOnly && catalog.length > 0 && (
        <div className="flex items-center gap-2 p-3"><Plus className="size-4 shrink-0 text-muted-foreground" aria-hidden />
          <Combobox aria-label="Add a part" placeholder="Search parts by name or SKU" options={catalog.map((c) => ({ value: c.sku, label: `${c.sku} · ${c.name}` }))} value="" onValueChange={add} className="w-full max-w-md" /></div>
      )}
    </div>
  );
}

/** autoLines: [{ id, name, sku, qty, price }] added by the system (hardware, mounting brackets). The customer never picks them.
 *  They are listed on the quote under "Included hardware" and count toward the total, but they are not options in the configurator. */
export function QuoteSummary({ lines, autoLines = [], note = 'Equipment only. Install is quoted separately.', className }) {
  const t = quoteTotals([...lines, ...autoLines]);
  return (
    <section aria-label="Quote summary" className={cn('grid gap-2 rounded-xl bg-card p-4 text-sm shadow-card', className)}>
      <div className="flex justify-between"><span className="text-muted-foreground">{lines.reduce((n, l) => n + l.qty, 0)} {lines.reduce((n, l) => n + l.qty, 0) === 1 ? 'item' : 'items'}</span><span className="font-mono tabular-nums">{money(quoteTotals(lines).subtotal)}</span></div>
      {autoLines.length > 0 && (
        <div role="group" aria-label="Included hardware" className="grid gap-1 border-t pt-2">
          <p className="text-xs font-medium text-muted-foreground">Included hardware and mounting <span className="font-normal">(added automatically)</span></p>
          {autoLines.map((l) => <div key={l.id} className="flex justify-between gap-3 text-xs"><span className="min-w-0 truncate">{l.name}{l.qty > 1 && <span className="text-muted-foreground"> × {l.qty}</span>}</span><span className="font-mono tabular-nums">{l.price == null ? 'Priced by sales' : money(lineTotal(l))}</span></div>)}
        </div>
      )}
      {t.unpriced > 0 && <p className="text-xs text-warning-text">{t.unpriced} {t.unpriced === 1 ? 'line is' : 'lines are'} priced by sales and not in this total.</p>}
      <div className="flex items-baseline justify-between border-t pt-2"><span className="font-semibold">Equipment total</span><span className="font-mono text-lg font-bold tabular-nums">{money(t.subtotal)}</span></div>
      <p className="text-2xs text-muted-foreground">{note}</p>
    </section>
  );
}

/** The quote action. The customer sees "Get an instant quote". Behind it, the quote is made and sent from QuickBooks, never by our own email.
 *  status: 'draft' (not asked yet) | 'created' (quote is ready) | 'sent' (sent to the customer). */
export function InstantQuote({ status = 'draft', quoteNo, href, onCreate, loading, blockedReason, className }) {
  const steps = [['draft', 'Build'], ['created', 'Quote ready'], ['sent', 'Quote sent']];
  const at = steps.findIndex(([k]) => k === status);
  return (
    <section aria-label="Instant quote" className={cn('grid gap-3 rounded-xl bg-card p-4 text-sm shadow-card', className)}>
      <ol className="grid gap-1.5">
        {steps.map(([k, label], i) => (
          <li key={k} aria-current={i === at ? 'step' : undefined} className={cn('flex items-center gap-2', i > at && 'text-muted-foreground', i === at && 'font-medium')}>
            <span aria-hidden className={cn('grid size-4 place-items-center rounded-full text-[10px]', i < at ? 'bg-success text-success-foreground' : i === at ? 'bg-primary text-primary-foreground' : 'bg-muted')}>{i < at ? <Check className="size-3" /> : i + 1}</span>
            {label}{k === 'created' && quoteNo && i <= at && <span className="num font-mono text-2xs text-muted-foreground">#{quoteNo}</span>}
          </li>
        ))}
      </ol>
      {status === 'draft' && <Button onClick={onCreate} loading={loading} disabled={!!blockedReason}>Get an instant quote</Button>}
      {status !== 'draft' && <Button variant="outline" asChild><a href={href} target="_blank" rel="noreferrer">View your quote<ExternalLink aria-hidden /></a></Button>}
      <p className="text-2xs text-muted-foreground">{blockedReason || (status === 'draft' ? 'Your build, hardware and mounting included, priced in seconds.' : status === 'created' ? 'Your quote is ready. Review it and reply to accept.' : 'Your quote was sent. Reply to the email with any changes.')}</p>
    </section>
  );
}
export { InstantQuote as QuickBooksHandoff };
