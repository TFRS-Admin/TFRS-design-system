import * as React from 'react';
import { ArrowDownRight, ArrowUpRight } from 'lucide-react';
import { cn } from '@/lib/utils';

// Reporting pieces modelled on the Umami (MIT) and Metabase (AGPL) dashboards Travis saved on 21st.dev.
// Clean-room: only the layout ideas were taken (metric strip with period compare, bar chart with a ghost
// previous period, ranked breakdown lists with inline bars). No source was copied, so no license carries over.

const nf = (format) => (v) => typeof v !== 'number' ? v : new Intl.NumberFormat('en-US',
  format === 'currency' ? { style: 'currency', currency: 'USD', maximumFractionDigits: 0 } : format === 'percent' ? { style: 'percent', maximumFractionDigits: 1 } : { maximumFractionDigits: 0 }).format(v);

/** Umami-style metric strip: one row, dividers, value + change vs previous period. */
export function MetricsBar({ metrics, className }) {
  return (
    <dl className={cn('grid grid-cols-2 divide-border overflow-hidden rounded-lg border bg-card sm:flex sm:divide-x', className)}>
      {metrics.map(({ label, value, previous, format, goodDirection = 'up' }) => {
        const delta = previous ? (value - previous) / previous : 0;
        const good = delta === 0 ? null : (delta > 0) === (goodDirection === 'up');
        const Icon = delta >= 0 ? ArrowUpRight : ArrowDownRight;
        return (
          <div key={label} className="flex-1 border-b p-4 sm:border-b-0">
            <dt className="type-eyebrow">{label}</dt>
            <dd className="mt-1 flex flex-wrap items-baseline gap-x-2">
              <span className="num font-display text-2xl font-bold">{nf(format)(value)}</span>
              {previous != null && (
                <span className={cn('num inline-flex items-center text-2xs font-medium', good == null ? 'text-muted-foreground' : good ? 'text-success-text' : 'text-destructive-text')}>
                  <Icon aria-hidden className="size-3.5" />
                  {/* Counts show the absolute change (4 vs 1 is "+3", not "+300%"); rates show points; money shows %. */}
                  <span className="sr-only">{delta >= 0 ? 'Up' : 'Down'} </span>{format === 'percent' ? `${Math.abs((value - previous) * 100).toFixed(1)} pts` : format === 'currency' || value >= 1000 ? `${Math.abs(delta * 100).toFixed(1)}%` : Math.abs(value - previous)}
                  <span className="sr-only"> vs previous period</span>
                </span>
              )}
            </dd>
          </div>
        );
      })}
    </dl>
  );
}

/** Bar chart for a period, with the previous period as ghost bars. Has a hidden data table for screen readers. */
export function TrendChart({ data, label, format, height = 200, showPrevious = true, className }) {
  const fmt = nf(format);
  const max = Math.max(1, ...data.flatMap((d) => [d.value, showPrevious ? d.previous ?? 0 : 0]));
  const ticks = [0, 0.5, 1].map((t) => t * max);
  const [hover, setHover] = React.useState(null);
  return (
    <figure className={cn('grid gap-3', className)}>
      <figcaption className="flex flex-wrap items-center justify-between gap-2">
        <span className="type-h3">{label}</span>
        <span aria-hidden className="flex items-center gap-4 text-2xs text-muted-foreground">
          <span className="inline-flex items-center gap-1.5"><span className="size-2.5 rounded-sm bg-chart-1" />This period</span>
          {showPrevious && <span className="inline-flex items-center gap-1.5"><span className="size-2.5 rounded-sm bg-muted-foreground/30" />Previous</span>}
        </span>
      </figcaption>
      <div aria-hidden className="relative grid grid-cols-[auto_1fr] gap-2">
        <div className="flex flex-col-reverse justify-between text-right text-2xs text-muted-foreground num" style={{ height }}>
          {ticks.map((t) => <span key={t} className="-my-2 leading-4">{fmt(Math.round(t))}</span>)}
        </div>
        <div className="relative" style={{ height }}>
          {ticks.map((t) => <div key={t} className="absolute inset-x-0 border-t border-dashed" style={{ bottom: `${(t / max) * 100}%` }} />)}
          <div className="absolute inset-0 flex items-end gap-[3%]">
            {data.map((d, i) => (
              <div key={d.label} className="relative flex h-full flex-1 items-end justify-center" onPointerEnter={() => setHover(i)} onPointerLeave={() => setHover(null)}>
                {showPrevious && d.previous != null && <div className="absolute bottom-0 w-full rounded-t-sm bg-muted-foreground/20" style={{ height: `${(d.previous / max) * 100}%` }} />}
                <div className={cn('relative w-3/5 rounded-t-sm bg-chart-1 transition-opacity', hover != null && hover !== i && 'opacity-50')} style={{ height: `${(d.value / max) * 100}%` }} />
                {hover === i && (
                  <div className="pointer-events-none absolute bottom-full z-10 mb-1 whitespace-nowrap rounded-md border bg-popover px-2 py-1 text-2xs shadow-pop">
                    <span className="font-medium">{d.label}</span> · <span className="num">{fmt(d.value)}</span>{d.previous != null && <span className="num text-muted-foreground"> (was {fmt(d.previous)})</span>}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
        <span />
        <div className="flex gap-[3%] text-center text-2xs text-muted-foreground">{data.map((d) => <span key={d.label} className="flex-1 truncate">{d.label}</span>)}</div>
      </div>
      <div className="sr-only"><table>
        <caption>{label}</caption>
        <thead><tr><th scope="col">Period</th><th scope="col">Value</th>{showPrevious && <th scope="col">Previous</th>}</tr></thead>
        <tbody>{data.map((d) => <tr key={d.label}><th scope="row">{d.label}</th><td>{fmt(d.value)}</td>{showPrevious && <td>{fmt(d.previous)}</td>}</tr>)}</tbody>
      </table></div>
    </figure>
  );
}

/** Ranked breakdown (top agencies, top SKUs, referrers). The bar is decoration; the number is the data. */
export function BarList({ title, columnLabel = 'Value', items, format, limit = 6, onSelect, className }) {
  const fmt = nf(format);
  const rows = [...items].sort((a, b) => b.value - a.value).slice(0, limit);
  const max = Math.max(1, ...rows.map((r) => r.value));
  const total = items.reduce((s, r) => s + r.value, 0) || 1;
  return (
    <section className={cn('grid content-start gap-2', className)} aria-label={title}>
      <div className="flex items-center justify-between text-2xs font-semibold uppercase tracking-[0.08em] text-muted-foreground"><span>{title}</span><span>{columnLabel}</span></div>
      <ol className="grid gap-1">
        {rows.map((r) => {
          const Tag = onSelect ? 'button' : 'div';
          return (
            <li key={r.label}>
              <Tag type={onSelect ? 'button' : undefined} onClick={onSelect && (() => onSelect(r))}
                className={cn('relative flex h-row w-full items-center justify-between gap-3 overflow-hidden rounded-sm px-2 text-left text-sm', onSelect && 'hover:bg-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring')}>
                <span aria-hidden className="absolute bottom-0 left-0 h-0.5 bg-foreground/60" style={{ width: `${(r.value / max) * 100}%` }} />
                <span className="relative truncate">{r.label}</span>
                <span className="relative flex items-baseline gap-2 num"><span className="font-medium">{fmt(r.value)}</span><span className="w-10 text-right text-2xs text-muted-foreground">{Math.round((r.value / total) * 100)}%</span></span>
              </Tag>
            </li>
          );
        })}
      </ol>
    </section>
  );
}
