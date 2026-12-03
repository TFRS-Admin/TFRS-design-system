import * as React from 'react';
import { Check, ChevronsUpDown, X } from 'lucide-react';
import { cn } from '@/lib/utils';
import { useFieldControl } from '@/components/ui/field';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { Command, CommandEmpty, CommandGroup, CommandInput, CommandItem, CommandList } from '@/components/ui/command';

// Pick several (vendors, tags, vehicle types). Built on the same cmdk list as Combobox so type-to-filter works the same.
// Chips are removable with the mouse or Backspace on the focused trigger; the list stays open while you pick.
// options: [{ value, label, hint? }]; value: string[]
function MultiSelect(allProps) {
  const { options = [], value = [], onValueChange, placeholder = 'Select…', searchPlaceholder = 'Search…', emptyText = 'No match.', maxChips = 3, invalid, disabled, className, id, ...aria } = useFieldControl(allProps);
  const [open, setOpen] = React.useState(false);
  const by = Object.fromEntries(options.map((o) => [o.value, o]));
  const toggle = (v) => onValueChange?.(value.includes(v) ? value.filter((x) => x !== v) : [...value, v]);
  const shown = value.slice(0, maxChips);
  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger asChild>
        <button id={id} type="button" role="combobox" aria-expanded={open} aria-invalid={invalid || undefined} disabled={disabled} {...aria}
          onKeyDown={(e) => { if (e.key === 'Backspace' && value.length && !open) { e.preventDefault(); onValueChange?.(value.slice(0, -1)); } }}
          className={cn('flex min-h-control w-full items-center justify-between gap-2 rounded-lg border border-input bg-card px-2 py-1 text-left text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-1 focus-visible:ring-offset-background disabled:cursor-not-allowed disabled:opacity-50 aria-[invalid=true]:border-destructive', className)}>
          <span className="flex flex-wrap items-center gap-1">
            {value.length === 0 && <span className="px-1 text-muted-foreground">{placeholder}</span>}
            {shown.map((v) => (
              <span key={v} className="inline-flex h-5 items-center gap-1 rounded-sm border bg-muted px-1.5 text-2xs font-semibold">
                {by[v]?.label ?? v}
                <span role="button" tabIndex={-1} aria-label={`Remove ${by[v]?.label ?? v}`} onClick={(e) => { e.stopPropagation(); toggle(v); }} className="grid size-3.5 place-items-center rounded-sm hover:bg-border"><X className="size-3" aria-hidden /></span>
              </span>
            ))}
            {value.length > maxChips && <span className="num px-1 text-2xs font-semibold text-muted-foreground">+{value.length - maxChips} more</span>}
          </span>
          <ChevronsUpDown className="size-4 shrink-0 opacity-60" aria-hidden />
        </button>
      </PopoverTrigger>
      <PopoverContent className="w-[var(--radix-popover-trigger-width)] p-0" align="start">
        <Command>
          <CommandInput placeholder={searchPlaceholder} />
          <CommandList aria-multiselectable="true">
            <CommandEmpty>{emptyText}</CommandEmpty>
            <CommandGroup>
              {options.map((o) => {
                const on = value.includes(o.value);
                return (
                  <CommandItem key={o.value} value={`${o.label} ${o.hint ?? ''}`} onSelect={() => toggle(o.value)} aria-selected={on}>
                    <span className={cn('grid size-4 place-items-center rounded-sm border', on ? 'border-primary bg-primary text-primary-foreground' : 'border-input')}>{on && <Check className="size-3" aria-hidden />}</span>
                    <span className="truncate">{o.label}</span>
                    {o.hint && <span className="ml-auto font-mono text-2xs text-muted-foreground">{o.hint}</span>}
                  </CommandItem>
                );
              })}
            </CommandGroup>
          </CommandList>
        </Command>
        {value.length > 0 && <div className="flex items-center justify-between border-t px-3 py-1.5 text-2xs text-muted-foreground"><span className="num">{value.length} selected</span><button type="button" onClick={() => onValueChange?.([])} className="font-medium underline underline-offset-2 hover:text-foreground">Clear</button></div>}
      </PopoverContent>
    </Popover>
  );
}

export { MultiSelect };
