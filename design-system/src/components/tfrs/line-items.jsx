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

export function QuoteSummary({ lines, note = 'Equipment only. Install is quoted separately.', className }) {
  const t = quoteTotals(lines);
  return (
    <section aria-label="Quote summary" className={cn('grid gap-2 rounded-xl bg-card p-4 text-sm shadow-card', className)}>
      <div className="flex justify-between"><span className="text-muted-foreground">{t.count} {t.count === 1 ? 'item' : 'items'}</span><span className="font-mono tabular-nums">{money(t.subtotal)}</span></div>
      {t.unpriced > 0 && <p className="text-xs text-warning-text">{t.unpriced} {t.unpriced === 1 ? 'line is' : 'lines are'} priced by sales and not in this total.</p>}
      <div className="flex items-baseline justify-between border-t pt-2"><span className="font-semibold">Equipment total</span><span className="font-mono text-lg font-bold tabular-nums">{money(t.subtotal)}</span></div>
      <p className="text-2xs text-muted-foreground">{note}</p>
    </section>
  );
}

/** Quotes are created and sent from QuickBooks, never from our apps. This panel hands the lines to a QuickBooks estimate and shows where it stands.
 *  status: 'draft' (nothing in QuickBooks yet) | 'created' (estimate exists, not sent) | 'sent' (sent from QuickBooks). */
export function QuickBooksHandoff({ status = 'draft', estimateNo, href, onCreate, loading, blockedReason, className }) {
  const steps = [['draft', 'Build'], ['created', 'Estimate in QuickBooks'], ['sent', 'Sent from QuickBooks']];
  const at = steps.findIndex(([k]) => k === status);
  return (
    <section aria-label="QuickBooks estimate" className={cn('grid gap-3 rounded-xl bg-card p-4 text-sm shadow-card', className)}>
      <ol className="grid gap-1.5">
        {steps.map(([k, label], i) => (
          <li key={k} aria-current={i === at ? 'step' : undefined} className={cn('flex items-center gap-2', i > at && 'text-muted-foreground', i === at && 'font-medium')}>
            <span aria-hidden className={cn('grid size-4 place-items-center rounded-full text-[10px]', i < at ? 'bg-success text-success-foreground' : i === at ? 'bg-primary text-primary-foreground' : 'bg-muted')}>{i < at ? <Check className="size-3" /> : i + 1}</span>
            {label}{k === 'created' && estimateNo && i <= at && <span className="num font-mono text-2xs text-muted-foreground">#{estimateNo}</span>}
          </li>
        ))}
      </ol>
      {status === 'draft' && <Button onClick={onCreate} loading={loading} disabled={!!blockedReason}>Create estimate in QuickBooks</Button>}
      {status !== 'draft' && <Button variant="outline" asChild><a href={href} target="_blank" rel="noreferrer">Open in QuickBooks<ExternalLink aria-hidden /></a></Button>}
      <p className="text-2xs text-muted-foreground">{blockedReason || (status === 'draft' ? 'Lines and frozen prices go across. You review and send the estimate in QuickBooks.' : status === 'created' ? 'Review it in QuickBooks, then send it from there.' : 'The customer got it from QuickBooks. Follow-up happens there.')}</p>
    </section>
  );
}
