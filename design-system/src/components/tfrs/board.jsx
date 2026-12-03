import * as React from 'react';
import { ChevronDown, ChevronRight, Plus } from 'lucide-react';
import { cn } from '@/lib/utils';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { StatusBadge } from '@/components/tfrs/status-badge';
import { Skeleton } from '@/components/ui/skeleton';

// Monday-style board for inventory by vendor and the job tracker (same engine, no forks; see SPEC-boards).
// groups: [{ id, name, color: 'navy'|'gold'|'red'|'blue'|'green', rows: [{ id, ...values }] }]
// columns: [{ id, label, type: 'text'|'number'|'money'|'status', width?, sum?, options? }]  (first column is the item name)
// Click a cell to edit it; Enter saves, Escape cancels. Status cells are menus. Long lists should be windowed by the app (7,200 rows target).
export const GROUP_COLORS = { navy: 'bg-chart-1', gold: 'bg-chart-2', red: 'bg-chart-3', blue: 'bg-chart-4', green: 'bg-chart-5' };
const money = (n) => (n == null ? '' : n.toLocaleString('en-US', { style: 'currency', currency: 'USD' }));
const fmt = (c, v) => (c.type === 'money' ? money(v) : v ?? '');
const has = (c, v) => v !== null && v !== undefined && v !== '';

function Cell({ col, row, onChange, readOnly }) {
  const [editing, setEditing] = React.useState(false);
  const v = row[col.id];
  if (col.type === 'status') {
    if (readOnly) return <StatusBadge status={v} />;
    return (
      <Select value={v} onValueChange={(nv) => onChange(row.id, col.id, nv)}>
        <SelectTrigger aria-label={`${col.label} for ${row[columnsFirst(col)] ?? row.id}`} className="h-control-sm w-full max-w-40 border-transparent bg-transparent px-1 shadow-none hover:border-input"><SelectValue /></SelectTrigger>
        <SelectContent>{(col.options || []).map((o) => <SelectItem key={o} value={o}>{o.replace(/_/g, ' ')}</SelectItem>)}</SelectContent>
      </Select>
    );
  }
  const numeric = col.type === 'number' || col.type === 'money';
  if (editing && !readOnly) {
    const commit = (e) => { const raw = e.target.value; const nv = numeric ? (raw === '' ? null : Number(raw)) : raw; setEditing(false); if (nv !== v) onChange(row.id, col.id, nv); };
    return <Input autoFocus aria-label={`${col.label} for ${row.name ?? row.id}`} type={numeric ? 'number' : 'text'} step={col.type === 'money' ? '0.01' : undefined} defaultValue={v ?? ''} className={cn('h-control-sm px-2', numeric && 'text-right font-mono')}
      onBlur={commit} onKeyDown={(e) => { if (e.key === 'Enter') e.currentTarget.blur(); if (e.key === 'Escape') { e.currentTarget.value = v ?? ''; setEditing(false); } }} />;
  }
  return (
    <button type="button" disabled={readOnly} onClick={() => setEditing(true)} aria-label={`${col.label} for ${row.name ?? row.id}: ${has(col, v) ? fmt(col, v) : 'empty'}. Edit`}
      className={cn('block h-control-sm w-full truncate rounded px-2 text-left text-sm outline-none hover:bg-muted focus-visible:ring-2 focus-visible:ring-ring disabled:cursor-default disabled:hover:bg-transparent', numeric && 'text-right font-mono tabular-nums', col.id === 'name' && 'font-medium')}>
      {has(col, v) ? fmt(col, v) : <span className="text-muted-foreground">Add</span>}
    </button>
  );
}
const columnsFirst = () => 'name';

export function Board({ groups, columns, onCellChange, onAddRow, readOnly, loading, error, className, caption = 'Board' }) {
  const [collapsed, setCollapsed] = React.useState({});
  if (loading) return <div role="status" aria-label="Loading board" className="grid gap-2">{[0, 1, 2, 3, 4].map((i) => <Skeleton key={i} className="h-9 w-full" />)}</div>;
  if (error) return <p role="alert" className="rounded-md border border-destructive bg-destructive-subtle p-4 text-sm text-destructive-text">{error}</p>;
  const grid = { gridTemplateColumns: columns.map((c, i) => (i === 0 ? 'minmax(14rem,2fr)' : c.width || 'minmax(8rem,1fr)')).join(' ') };
  return (
    <div className={cn('overflow-x-auto rounded-md border bg-card', className)}>
      <div role="table" aria-label={caption} className="min-w-[44rem]">
        <div role="rowgroup"><div role="row" style={grid} className="grid border-b bg-muted text-2xs font-semibold uppercase tracking-wide text-muted-foreground">
          {columns.map((c, i) => <div key={c.id} role="columnheader" className={cn('px-3 py-2', i > 0 && (c.type === 'number' || c.type === 'money') && 'text-right')}>{c.label}</div>)}
        </div></div>
        {groups.length === 0 && <p role="status" className="p-6 text-center text-sm text-muted-foreground">No items yet. Add the first item to start this board.</p>}
        {groups.map((g) => {
          const isClosed = collapsed[g.id];
          return (
            <div key={g.id} role="rowgroup" aria-label={g.name}>
              <div role="row" className="border-b bg-card px-1 py-1"><div role="cell" className="flex items-center gap-2">
                <span aria-hidden className={cn('h-6 w-1.5 shrink-0 rounded-full', GROUP_COLORS[g.color] || 'bg-chart-1')} />
                <button type="button" aria-expanded={!isClosed} onClick={() => setCollapsed((c) => ({ ...c, [g.id]: !c[g.id] }))} className="flex items-center gap-1.5 rounded px-1 text-sm font-semibold outline-none focus-visible:ring-2 focus-visible:ring-ring">
                  {isClosed ? <ChevronRight className="size-4" aria-hidden /> : <ChevronDown className="size-4" aria-hidden />}{g.name}<span className="font-normal text-muted-foreground">{g.rows.length} {g.rows.length === 1 ? 'item' : 'items'}</span>
                </button>
              </div></div>
              {!isClosed && g.rows.map((r) => (
                <div key={r.id} role="row" style={grid} className="grid items-center border-b hover:bg-muted">
                  {columns.map((c) => <div key={c.id} role="cell" className="min-w-0 px-1 py-0.5"><Cell col={c} row={r} onChange={(id, col, val) => onCellChange?.(g.id, id, col, val)} readOnly={readOnly} /></div>)}
                </div>
              ))}
              {!isClosed && columns.some((c) => c.sum) && g.rows.length > 0 && (
                <div role="row" style={grid} className="grid border-b bg-background text-xs text-muted-foreground">
                  {columns.map((c, i) => <div key={c.id} role="cell" className={cn('px-3 py-1.5', c.sum && 'text-right font-mono tabular-nums')}>{i === 0 ? 'Total' : c.sum ? fmt(c, g.rows.reduce((s, r) => s + (Number(r[c.id]) || 0), 0)) : ''}</div>)}
                </div>
              )}
              {!isClosed && onAddRow && !readOnly && (
                <div role="row" className="border-b"><div role="cell"><button type="button" onClick={() => onAddRow(g.id)} className="flex h-control-sm w-full items-center gap-1.5 px-3 text-sm text-muted-foreground outline-none hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring"><Plus className="size-4" aria-hidden />Add item to {g.name}</button></div></div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
