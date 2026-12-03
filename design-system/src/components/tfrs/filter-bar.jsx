import * as React from 'react';
import { Check, ListFilter, X } from 'lucide-react';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { Command, CommandEmpty, CommandGroup, CommandInput, CommandItem, CommandList } from '@/components/ui/command';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from '@/components/ui/dropdown-menu';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';

// Field · operator · value filter tokens for big tables (SKU catalog, quotes, jobs).
// Adapted from 21st.dev "Filter Token Bar" (Travis's TFRS list): kept the token model and roving-tabindex toolbar,
// replaced framer-motion, zinc/blue colors and the custom portal with TFRS tokens, Radix Popover and cmdk.
//
// fields: [{ id, label, icon?, operators: [{ value, label, multi? }], options: [{ value, label }] }]
// value:  [{ id, field, operator, values: [] }]       onChange(nextFilters)
// applyFilters(rows, filters, getters) is exported for client-side filtering.

const OPS = { is: (v, vals) => vals.includes(v), is_not: (v, vals) => !vals.includes(v), is_any: (v, vals) => vals.includes(v) };
export function applyFilters(rows, filters, get = (r, f) => r[f]) {
  return rows.filter((r) => filters.every((f) => !f.values.length || (OPS[f.operator] ?? OPS.is)(get(r, f.field), f.values)));
}

let seq = 0;
const tokenCls = 'inline-flex h-control-sm items-center gap-1 px-2 text-2xs font-medium outline-none transition-colors hover:bg-accent focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ring';

function OptionList({ field, selected, multi, onToggle, autoFocus = true }) {
  return (
    <Command>
      <CommandInput placeholder={`Search ${field.label.toLowerCase()}`} autoFocus={autoFocus} />
      <CommandList>
        <CommandEmpty>No match.</CommandEmpty>
        <CommandGroup>
          {field.options.map((o) => {
            const on = selected.includes(o.value);
            return (
              <CommandItem key={o.value} value={o.label} onSelect={() => onToggle(o.value)} aria-selected={on || undefined} data-checked={on || undefined}>
                <span aria-hidden className={cn('grid size-4 place-items-center border border-input', multi ? 'rounded-sm' : 'rounded-full', on && 'border-primary bg-primary text-primary-foreground')}>
                  {on && <Check className="size-3" strokeWidth={3} />}
                </span>
                {o.label}
              </CommandItem>
            );
          })}
        </CommandGroup>
      </CommandList>
    </Command>
  );
}

export function FilterBar({ fields, value, onChange, className, label = 'Filters' }) {
  const bar = React.useRef(null);
  const [adding, setAdding] = React.useState(false);
  const [pending, setPending] = React.useState(null); // field chosen in the add popover
  const byId = React.useMemo(() => Object.fromEntries(fields.map((f) => [f.id, f])), [fields]);
  const update = (id, patch) => onChange(value.map((f) => (f.id === id ? { ...f, ...patch } : f)));
  const remove = (id) => { onChange(value.filter((f) => f.id !== id)); requestAnimationFrame(() => bar.current?.querySelector('[data-add]')?.focus()); };
  const toggle = (f, field, v) => {
    const multi = field.operators.find((o) => o.value === f.operator)?.multi;
    const values = multi ? (f.values.includes(v) ? f.values.filter((x) => x !== v) : [...f.values, v]) : [v];
    update(f.id, { values });
  };

  // Roving tabindex: one tab stop for the whole bar, arrows move between buttons.
  const items = () => [...(bar.current?.querySelectorAll('[data-rove]') ?? [])];
  const [focusIdx, setFocusIdx] = React.useState(0);
  React.useLayoutEffect(() => { items().forEach((el, i) => el.setAttribute('tabindex', i === focusIdx ? '0' : '-1')); });
  const onKeyDown = (e) => {
    const list = items(); const i = list.indexOf(document.activeElement); if (i < 0) return;
    const next = { ArrowRight: i + 1, ArrowLeft: i - 1, Home: 0, End: list.length - 1 }[e.key];
    if (next == null) { if ((e.key === 'Backspace' || e.key === 'Delete') && list[i].dataset.remove) { e.preventDefault(); remove(list[i].dataset.remove); } return; }
    e.preventDefault(); const n = (next + list.length) % list.length; setFocusIdx(n); list[n].focus();
  };
  const onFocus = (e) => { const i = items().indexOf(e.target); if (i >= 0) setFocusIdx(i); };

  return (
    <div ref={bar} role="toolbar" aria-label={label} onKeyDown={onKeyDown} onFocus={onFocus} className={cn('flex flex-wrap items-center gap-2', className)}>
      {value.map((f) => {
        const field = byId[f.field]; if (!field) return null;
        const op = field.operators.find((o) => o.value === f.operator) ?? field.operators[0];
        const names = f.values.map((v) => field.options.find((o) => o.value === v)?.label ?? v);
        const Icon = field.icon;
        return (
          <div key={f.id} role="group" aria-label={`${field.label} ${op.label} ${names.join(', ') || 'any'}`} className="inline-flex items-stretch divide-x overflow-hidden rounded-lg border bg-card shadow-sm">
            <span className={cn(tokenCls, 'pointer-events-none text-muted-foreground')}>{Icon && <Icon aria-hidden className="size-3.5" />}{field.label}</span>
            <DropdownMenu>
              <DropdownMenuTrigger asChild><button type="button" data-rove className={tokenCls} aria-label={`Operator: ${op.label}`}>{op.label}</button></DropdownMenuTrigger>
              <DropdownMenuContent align="start">
                {field.operators.map((o) => <DropdownMenuItem key={o.value} onSelect={() => update(f.id, { operator: o.value, values: o.multi ? f.values : f.values.slice(0, 1) })}>{o.label}</DropdownMenuItem>)}
              </DropdownMenuContent>
            </DropdownMenu>
            <Popover>
              <PopoverTrigger asChild>
                <button type="button" data-rove className={cn(tokenCls, 'max-w-48 text-foreground')} aria-label={`Values: ${names.join(', ') || 'none'}`}>
                  <span className="truncate">{names.length > 2 ? `${names.length} ${field.label.toLowerCase()}s` : names.join(', ') || 'Choose…'}</span>
                </button>
              </PopoverTrigger>
              <PopoverContent align="start" className="w-64 p-0"><OptionList field={field} selected={f.values} multi={op.multi} onToggle={(v) => toggle(f, field, v)} /></PopoverContent>
            </Popover>
            <button type="button" data-rove data-remove={f.id} onClick={() => remove(f.id)} className={cn(tokenCls, 'px-1.5 text-muted-foreground hover:text-foreground')} aria-label={`Remove ${field.label} filter`}><X className="size-3.5" /></button>
          </div>
        );
      })}

      <Popover open={adding} onOpenChange={(o) => { setAdding(o); if (!o) setPending(null); }}>
        <PopoverTrigger asChild>
          <Button data-rove data-add variant="outline" size="sm" className="border-dashed"><ListFilter />{value.length ? 'Add filter' : 'Filter'}</Button>
        </PopoverTrigger>
        <PopoverContent align="start" className="w-64 p-0">
          {!pending ? (
            <Command>
              <CommandInput placeholder="Filter by…" autoFocus />
              <CommandList><CommandEmpty>No field.</CommandEmpty><CommandGroup>
                {fields.map((fd) => { const I = fd.icon; return <CommandItem key={fd.id} value={fd.label} onSelect={() => setPending(fd)}>{I && <I aria-hidden className="size-4 text-muted-foreground" />}{fd.label}</CommandItem>; })}
              </CommandGroup></CommandList>
            </Command>
          ) : (
            <OptionList field={pending} selected={[]} multi={pending.operators[0].multi} onToggle={(v) => {
              onChange([...value, { id: `f${++seq}`, field: pending.id, operator: pending.operators[0].value, values: [v] }]);
              setAdding(false); setPending(null);
            }} />
          )}
        </PopoverContent>
      </Popover>

      {value.length > 0 && <Button data-rove variant="ghost" size="sm" onClick={() => onChange([])}>Clear all</Button>}
    </div>
  );
}
