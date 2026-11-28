import * as React from 'react';
import { CalendarDays } from 'lucide-react';
import { format } from 'date-fns';
import { cn } from '@/lib/utils';
import { useFieldControl } from '@/components/ui/field';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { Calendar } from '@/components/ui/calendar';

// Date and date-range pickers for install windows, job dates and report ranges. Values are Date objects (or { from, to }).
// Presets on the range picker are for the reports the Hub actually runs: last 7 / 30 days, this month.
const trigger = 'flex h-control w-full items-center justify-between gap-2 rounded-md border border-input bg-card px-3 text-left text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-1 focus-visible:ring-offset-background disabled:cursor-not-allowed disabled:opacity-50 aria-[invalid=true]:border-destructive';

function DatePicker(allProps) {
  const { value, onValueChange, placeholder = 'Pick a date', invalid, disabled, className, id, disabledDays, ...aria } = useFieldControl(allProps);
  const [open, setOpen] = React.useState(false);
  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger asChild>
        <button id={id} type="button" disabled={disabled} aria-invalid={invalid || undefined} aria-haspopup="dialog" {...aria} className={cn(trigger, !value && 'text-muted-foreground', className)}>
          <span className="num">{value ? format(value, 'MMM d, yyyy') : placeholder}</span><CalendarDays className="size-4 shrink-0 opacity-60" aria-hidden />
        </button>
      </PopoverTrigger>
      <PopoverContent className="w-auto p-0" align="start">
        <Calendar mode="single" selected={value} onSelect={(d) => { onValueChange?.(d); if (d) setOpen(false); }} defaultMonth={value} disabled={disabledDays} autoFocus />
      </PopoverContent>
    </Popover>
  );
}

const day = (n) => { const d = new Date(); d.setHours(12, 0, 0, 0); d.setDate(d.getDate() + n); return d; };
const PRESETS = [
  ['Last 7 days', () => ({ from: day(-6), to: day(0) })],
  ['Last 30 days', () => ({ from: day(-29), to: day(0) })],
  ['This month', () => { const n = new Date(); return { from: new Date(n.getFullYear(), n.getMonth(), 1, 12), to: day(0) }; }],
];

function DateRangePicker(allProps) {
  const { value, onValueChange, placeholder = 'Pick a range', invalid, disabled, className, id, presets = true, ...aria } = useFieldControl(allProps);
  const [open, setOpen] = React.useState(false);
  const label = value?.from ? (value.to ? `${format(value.from, 'MMM d')} – ${format(value.to, 'MMM d, yyyy')}` : format(value.from, 'MMM d, yyyy')) : placeholder;
  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger asChild>
        <button id={id} type="button" disabled={disabled} aria-invalid={invalid || undefined} aria-haspopup="dialog" {...aria} className={cn(trigger, !value?.from && 'text-muted-foreground', className)}>
          <span className="num truncate">{label}</span><CalendarDays className="size-4 shrink-0 opacity-60" aria-hidden />
        </button>
      </PopoverTrigger>
      <PopoverContent className="w-auto p-0" align="start">
        {presets && (
          <div className="flex flex-wrap gap-1 border-b p-2" role="group" aria-label="Presets">
            {PRESETS.map(([l, f]) => <button key={l} type="button" onClick={() => { onValueChange?.(f()); setOpen(false); }} className="h-control-sm rounded-md px-2 text-2xs font-medium hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">{l}</button>)}
          </div>
        )}
        <Calendar mode="range" selected={value} onSelect={(r) => { onValueChange?.(r); if (r?.from && r?.to && r.to > r.from) setOpen(false); }} defaultMonth={value?.from} numberOfMonths={1} autoFocus />
      </PopoverContent>
    </Popover>
  );
}

export { DatePicker, DateRangePicker };
