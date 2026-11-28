import * as React from 'react';
import * as RadioGroupPrimitive from '@radix-ui/react-radio-group';
import * as CheckboxPrimitive from '@radix-ui/react-checkbox';
import { Check } from 'lucide-react';
import { cn } from '@/lib/utils';
import { money } from '@/components/tfrs/price-delta';

// Configurator options with a price add-on. Adapted from 21st.dev "Choice Cards" (felipemenezes098).
// Single choice: <ChoiceCardGroup type="single">; add-ons: type="multiple". The whole card is the control.
const cardCls = 'group relative flex w-full cursor-pointer items-start gap-3 rounded-lg border bg-card p-4 text-left transition-colors hover:border-foreground/30 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background data-[state=checked]:border-brand data-[state=checked]:bg-accent data-[disabled]:cursor-not-allowed data-[disabled]:opacity-50';
const Mark = ({ round }) => (
  <span aria-hidden className={cn('mt-0.5 grid size-5 shrink-0 place-items-center border-2 border-input text-brand-foreground group-data-[state=checked]:border-brand group-data-[state=checked]:bg-brand', round ? 'rounded-full' : 'rounded-sm')}>
    <Check className="size-3 opacity-0 group-data-[state=checked]:opacity-100" strokeWidth={3} />
  </span>
);
const Body = ({ title, description, sku, badge }) => (
  <span className="grid flex-1 gap-0.5">
    <span className="flex items-center gap-2 text-sm font-semibold">{title}{badge}</span>
    {description && <span className="text-2xs text-muted-foreground">{description}</span>}
    {sku && sku !== 'incl.' && <span className="type-sku text-2xs text-muted-foreground">{sku}</span>}
  </span>
);
const Price = ({ price }) => price != null && <span className="num font-mono text-sm font-medium">{price === 0 ? 'Included' : `+${money(price)}`}</span>;

export function ChoiceCardGroup({ type = 'single', options, value, onValueChange, className, ...props }) {
  if (type === 'single') {
    return (
      <RadioGroupPrimitive.Root value={value} onValueChange={onValueChange} className={cn('grid gap-3 sm:grid-cols-2', className)} {...props}>
        {options.map((o) => (
          <RadioGroupPrimitive.Item key={o.value} value={o.value} disabled={o.disabled} className={cardCls}>
            <Mark round /><Body {...o} /><Price price={o.price} />
          </RadioGroupPrimitive.Item>
        ))}
      </RadioGroupPrimitive.Root>
    );
  }
  const set = new Set(value ?? []);
  return (
    <div role="group" className={cn('grid gap-3 sm:grid-cols-2', className)} {...props}>
      {options.map((o) => (
        <CheckboxPrimitive.Root key={o.value} checked={set.has(o.value)} disabled={o.disabled} className={cardCls}
          onCheckedChange={(c) => { const n = new Set(set); c ? n.add(o.value) : n.delete(o.value); onValueChange?.([...n]); }}>
          <Mark /><Body {...o} /><Price price={o.price} />
        </CheckboxPrimitive.Root>
      ))}
    </div>
  );
}
