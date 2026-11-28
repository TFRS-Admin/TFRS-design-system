import { ArrowDownRight, ArrowUpRight, Minus } from 'lucide-react';
import { cn } from '@/lib/utils';

// Adapted from 21st.dev "Stat Card" (aadixc0de / chatcn): its private --chatcn-* palette and injected <style> were
// removed and replaced with TFRS semantic tokens. Delta tone follows which direction is good news.
function fmt(v, format) {
  if (typeof v !== 'number') return v ?? '—';
  const o = format === 'currency' ? { style: 'currency', currency: 'USD', maximumFractionDigits: 0 } : format === 'percent' ? { style: 'percent', maximumFractionDigits: 1 } : format === 'compact' ? { notation: 'compact', maximumFractionDigits: 1 } : { maximumFractionDigits: 2 };
  return new Intl.NumberFormat('en-US', o).format(v);
}

export function Sparkline({ values = [], className }) {
  if (values.length < 2) return null;
  const min = Math.min(...values), span = Math.max(...values) - min || 1;
  const pts = values.map((v, i) => [(i / (values.length - 1)) * 94 + 3, 29 - ((v - min) / span) * 26]);
  const d = pts.map(([x, y], i) => `${i ? 'L' : 'M'}${x},${y}`).join('');
  const [lx, ly] = pts[pts.length - 1];
  return (
    <svg aria-hidden viewBox="0 0 100 32" preserveAspectRatio="none" className={cn('h-8 w-24 overflow-visible text-chart-1', className)}>
      <path d={`${d}L${lx},32L3,32Z`} fill="currentColor" opacity="0.1" />
      <path d={d} fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" vectorEffect="non-scaling-stroke" />
      <path d={`M${lx},${ly}h0`} stroke="currentColor" strokeWidth="6" strokeLinecap="round" vectorEffect="non-scaling-stroke" />
    </svg>
  );
}

export function StatCard({ label, value, format, unit, delta, deltaLabel, goodDirection = 'up', trend, hint, loading, className }) {
  let tone = 'text-muted-foreground', Icon = Minus, word = 'No change';
  if (delta) {
    const up = delta > 0; Icon = up ? ArrowUpRight : ArrowDownRight; word = up ? 'Up' : 'Down';
    if (goodDirection !== 'neutral') tone = (goodDirection === 'up') === up ? 'text-success-text' : 'text-destructive-text';
  }
  return (
    <div className={cn('flex min-w-0 flex-col gap-1 rounded-lg border bg-card p-4', className)} aria-busy={loading || undefined}>
      <span className="type-eyebrow truncate">{label}</span>
      <div className="flex items-end justify-between gap-3">
        {loading ? <span className="my-1 block h-7 w-24 animate-pulse rounded bg-muted" /> : (
          <span className="num whitespace-nowrap font-display text-3xl font-bold leading-none tracking-tight">
            {fmt(value, format)}{unit && <span className="ml-1 font-sans text-sm font-normal text-muted-foreground">{unit}</span>}
          </span>
        )}
        {trend && <Sparkline values={trend} className="mb-0.5 h-7 max-w-20 flex-1" />}
      </div>
      {delta != null && (
        <span className={cn('num flex items-center gap-1 text-2xs font-medium', tone)}>
          <Icon className="size-3.5" aria-hidden /><span className="sr-only">{word}</span>
          {fmt(delta, 'percent').replace('-', '−')}{deltaLabel && <span className="font-normal text-muted-foreground">{deltaLabel}</span>}
        </span>
      )}
      {hint && <p className="text-2xs text-muted-foreground">{hint}</p>}
    </div>
  );
}
