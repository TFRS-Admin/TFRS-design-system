import * as React from 'react';
import { Check, Inbox, RotateCcw, X } from 'lucide-react';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import { Checkbox } from '@/components/ui/checkbox';
import { Kbd } from '@/components/ui/kbd';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { toast } from '@/components/ui/sonner';
import { EmptyState } from '@/components/tfrs/empty-state';
import { PriceDelta, money } from '@/components/tfrs/price-delta';

// Vendor price-file review queue. Adapted from 21st.dev "Approval Queue" (my / karaui):
// kept the row + bulk selection, status tabs with counts, reject-with-reason dialog, undo toast and j/k/x/a/r keys.
// Dropped motion/react and the private toast stack (uses sonner + CSS); retargeted rows to SKU price changes.
// item: { id, sku, title, vendor, oldCost, newCost, status: 'pending'|'approved'|'rejected', reason?, batch? }
const REASONS = ['Cost not on vendor price sheet', 'Wrong SKU match', 'Needs MAP check', 'Duplicate line'];

export function ApprovalQueue({ items, onChange, onSelectItem, activeId: activeProp, className, listHeight = '22rem' }) {
  const [tab, setTab] = React.useState('pending');
  const [selected, setSelected] = React.useState(() => new Set());
  const [activeId, setActiveId] = React.useState(activeProp ?? null);
  const [rejecting, setRejecting] = React.useState(null);
  const [reason, setReason] = React.useState('');
  const rowRefs = React.useRef(new Map());
  const rootRef = React.useRef(null);

  const counts = React.useMemo(() => items.reduce((c, r) => ({ ...c, [r.status]: (c[r.status] || 0) + 1 }), { pending: 0, approved: 0, rejected: 0 }), [items]);
  const visible = items.filter((r) => r.status === tab);
  const selVisible = visible.filter((r) => selected.has(r.id)).map((r) => r.id);
  const pendingTab = tab === 'pending';
  const all = visible.length > 0 && selVisible.length === visible.length;

  const focusRow = (id) => { setActiveId(id); onSelectItem?.(id); requestAnimationFrame(() => rowRefs.current.get(id)?.focus()); };
  const decide = (ids, status, why) => {
    if (!ids.length) return;
    const before = items.filter((r) => ids.includes(r.id));
    const rest = visible.filter((r) => !ids.includes(r.id));
    onChange(items.map((r) => (ids.includes(r.id) ? { ...r, status, reason: why } : r)));
    setSelected((s) => { const n = new Set(s); ids.forEach((i) => n.delete(i)); return n; });
    if (rest[0]) focusRow(rest[0].id); else rootRef.current?.focus();
    const label = ids.length === 1 ? before[0].sku : `${ids.length} price changes`;
    (status === 'approved' ? toast.success : toast.error)(`${status === 'approved' ? 'Approved' : 'Rejected'} ${label}`, {
      description: why ? `Reason: ${why}` : undefined,
      action: { label: 'Undo', onClick: () => onChange((cur) => cur.map((r) => before.find((b) => b.id === r.id) ?? r)) },
    });
  };
  const askReject = (ids) => { if (ids.length) { setReason(''); setRejecting(ids); } };

  const state = React.useRef(); state.current = { visible, activeId, selVisible, pendingTab, decide, askReject };
  React.useEffect(() => {
    const root = rootRef.current;
    const onKey = (e) => {
      if (e.metaKey || e.ctrlKey || e.altKey || e.target.closest('input,textarea,select,[role=dialog]')) return;
      const s = state.current; const k = e.key.toLowerCase(); const idx = s.visible.findIndex((r) => r.id === s.activeId);
      if (k === 'j' || k === 'k') { e.preventDefault(); if (!s.visible.length) return; const n = idx < 0 ? 0 : Math.max(0, Math.min(s.visible.length - 1, idx + (k === 'j' ? 1 : -1))); focusRow(s.visible[n].id); return; }
      if (!s.pendingTab) return;
      const targets = s.selVisible.length ? s.selVisible : idx >= 0 ? [s.activeId] : [];
      if (k === 'x' && idx >= 0) { e.preventDefault(); setSelected((p) => { const n = new Set(p); n.has(s.activeId) ? n.delete(s.activeId) : n.add(s.activeId); return n; }); }
      else if (k === 'a' && targets.length) { e.preventDefault(); s.decide(targets, 'approved'); }
      else if (k === 'r' && targets.length) { e.preventDefault(); s.askReject(targets); }
    };
    root.addEventListener('keydown', onKey); return () => root.removeEventListener('keydown', onKey);
  }, []);

  return (
    <section ref={rootRef} tabIndex={-1} aria-label="Price change review queue" className={cn('flex flex-col rounded-lg border bg-card outline-none', className)}>
      <Tabs value={tab} onValueChange={(v) => { setTab(v); setSelected(new Set()); }}>
      <div className="flex items-center justify-between gap-3 px-4 pt-2">
          <TabsList className="border-0">
            {['pending', 'approved', 'rejected'].map((s) => (
              <TabsTrigger key={s} value={s} className="capitalize">{s}<span className="num rounded-full bg-muted px-1.5 text-[11px] text-muted-foreground">{counts[s]}</span></TabsTrigger>
            ))}
          </TabsList>
        {pendingTab && visible.length > 0 && (
          <label className="flex items-center gap-2 text-2xs text-muted-foreground">
            <Checkbox checked={all ? true : selVisible.length ? 'indeterminate' : false} onCheckedChange={() => setSelected(all ? new Set() : new Set(visible.map((r) => r.id)))} aria-label="Select all pending" />All
          </label>
        )}
      </div>
      <div className="border-t" />
      {pendingTab && selVisible.length > 0 && (
        <div className="mx-3 mt-3 flex items-center justify-between rounded-md bg-accent py-1.5 pl-3 pr-1.5" aria-live="polite">
          <span className="num text-2xs font-semibold text-accent-foreground">{selVisible.length} selected</span>
          <span className="flex gap-1.5">
            <Button size="sm" variant="destructive-outline" onClick={() => askReject(selVisible)}><X />Reject</Button>
            <Button size="sm" onClick={() => decide(selVisible, 'approved')}><Check />Approve</Button>
          </span>
        </div>
      )}
      {['pending', 'approved', 'rejected'].map((s) => (
      <TabsContent key={s} value={s} className="mt-0 overflow-y-auto p-2" style={{ height: listHeight }}>
        {visible.length === 0 ? (
          <EmptyState size="sm" icon={<Inbox />} title={pendingTab ? 'Queue is clear' : `Nothing ${tab} yet`} description={pendingTab ? 'New vendor price files land here after import.' : undefined} />
        ) : (
          <ul className="grid gap-0.5" aria-label={`${tab} price changes`}>
            {visible.map((r) => {
              const active = r.id === activeId;
              return (
                <li key={r.id} className={cn('group relative flex items-center gap-3 rounded-md px-2 py-2', active && 'bg-muted before:absolute before:inset-y-2 before:left-0 before:w-[3px] before:rounded-full before:bg-brand')}>
                  {pendingTab && <Checkbox checked={selected.has(r.id)} onCheckedChange={() => setSelected((p) => { const n = new Set(p); n.has(r.id) ? n.delete(r.id) : n.add(r.id); return n; })} aria-label={`Select ${r.sku}`} />}
                  <button ref={(el) => (el ? rowRefs.current.set(r.id, el) : rowRefs.current.delete(r.id))} type="button" onFocus={() => { setActiveId(r.id); onSelectItem?.(r.id); }} onClick={() => focusRow(r.id)}
                    className="min-w-0 flex-1 rounded-sm text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">
                    <span className="block truncate type-sku font-medium">{r.sku}</span>
                    <span className="block truncate text-sm">{r.title}</span>
                    <span className="block truncate text-2xs text-muted-foreground">{r.vendor}{r.batch && ` · ${r.batch}`}{r.status === 'rejected' && r.reason && ` · “${r.reason}”`}</span>
                  </button>
                  <span className="flex shrink-0 flex-col items-end gap-0.5">
                    <span className="num font-mono text-cell font-medium">{money(r.newCost)}</span>
                    <PriceDelta from={r.oldCost} to={r.newCost} />
                  </span>
                  <span className="flex shrink-0 gap-1">
                    {pendingTab ? (<>
                      <Button size="icon-sm" variant="outline" className="hover:border-destructive/40 hover:bg-destructive-subtle hover:text-destructive-text" aria-label={`Reject ${r.sku}`} onClick={() => askReject([r.id])}><X /></Button>
                      <Button size="icon-sm" variant="outline" className="hover:border-success/40 hover:bg-success-subtle hover:text-success-text" aria-label={`Approve ${r.sku}`} onClick={() => decide([r.id], 'approved')}><Check /></Button>
                    </>) : (
                      <Button size="icon-sm" variant="ghost" aria-label={`Move ${r.sku} back to pending`} onClick={() => onChange(items.map((x) => (x.id === r.id ? { ...x, status: 'pending', reason: undefined } : x)))}><RotateCcw /></Button>
                    )}
                  </span>
                </li>
              );
            })}
          </ul>
        )}
      </TabsContent>))}
      </Tabs>
      <p className="flex flex-wrap gap-x-3 gap-y-1 border-t px-4 py-2 text-[11px] text-muted-foreground">
        <span className="inline-flex items-center gap-1"><Kbd>j</Kbd><Kbd>k</Kbd> move</span>
        <span className="inline-flex items-center gap-1"><Kbd>x</Kbd> select</span>
        <span className="inline-flex items-center gap-1"><Kbd>a</Kbd> approve</span>
        <span className="inline-flex items-center gap-1"><Kbd>r</Kbd> reject</span>
      </p>
      <Dialog open={!!rejecting} onOpenChange={(o) => !o && setRejecting(null)}>
        <DialogContent className="max-w-md">
          <DialogHeader>
            <DialogTitle>Reject {rejecting?.length > 1 ? `${rejecting.length} price changes` : 'price change'}?</DialogTitle>
            <DialogDescription>The vendor sees this reason on the intake report. You can undo right after.</DialogDescription>
          </DialogHeader>
          <div className="flex flex-wrap gap-1.5">
            {REASONS.map((x) => (
              <button key={x} type="button" aria-pressed={reason === x} onClick={() => setReason(x)}
                className={cn('h-7 rounded-full border px-2.5 text-2xs focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring', reason === x ? 'border-primary bg-primary text-primary-foreground' : 'text-muted-foreground hover:text-foreground')}>{x}</button>
            ))}
          </div>
          <div className="grid gap-1.5"><Label htmlFor="reject-reason">Reason</Label><Textarea id="reject-reason" rows={3} value={reason} onChange={(e) => setReason(e.target.value)} placeholder="What should the vendor fix?" /></div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setRejecting(null)}>Cancel</Button>
            <Button variant="destructive" disabled={!reason.trim()} onClick={() => { decide(rejecting, 'rejected', reason.trim()); setRejecting(null); }}>Reject</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </section>
  );
}
