import { cn } from '@/lib/utils';

const usd = new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' });
export const money = (n) => (n == null ? '—' : usd.format(n));

// ▲/▼ with a word for screen readers. For sell price, up is neutral-to-bad for the customer, so tone is opt-in.
export function PriceDelta({ from, to, tone = 'auto', className }) {
  if (from == null || to == null || from === to) return <span className={cn('num text-2xs text-muted-foreground', className)}>no change</span>;
  const up = to > from;
  const pct = ((to - from) / from) * 100;
  const t = tone === 'auto' ? (up ? 'warning' : 'success') : tone;
  return (
    <span className={cn('num inline-flex items-center gap-0.5 rounded-sm px-1 text-2xs font-semibold', { warning: 'bg-warning-subtle text-warning-text', success: 'bg-success-subtle text-success-text', neutral: 'bg-muted text-muted-foreground', danger: 'bg-destructive-subtle text-destructive-text' }[t], className)}>
      <span aria-hidden>{up ? '▲' : '▼'}</span>
      <span className="sr-only">{up ? 'up' : 'down'}</span>
      {Math.abs(pct).toFixed(1)}%
    </span>
  );
}

// Field-level diff for review screens: old value struck through in muted, new value in foreground.
export function DiffField({ label, from, to, format = (v) => v, mono }) {
  const changed = from !== to;
  return (
    <div className="grid grid-cols-[8rem_1fr] items-baseline gap-3 border-b py-2 last:border-0">
      <dt className="text-2xs font-medium uppercase tracking-wider text-muted-foreground">{label}</dt>
      <dd className={cn('flex flex-wrap items-baseline gap-2 text-sm', mono && 'type-sku')}>
        {changed && from != null && <del className="text-muted-foreground decoration-muted-foreground/60"><span className="sr-only">was </span>{format(from)}</del>}
        <ins className={cn('no-underline', changed ? 'font-semibold text-foreground' : 'text-foreground')}>{changed && <span className="sr-only">now </span>}{format(to)}</ins>
        {changed && typeof from === 'number' && typeof to === 'number' && <PriceDelta from={from} to={to} />}
      </dd>
    </div>
  );
}
