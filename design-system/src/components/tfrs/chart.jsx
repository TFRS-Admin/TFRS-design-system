import * as React from 'react';
import { Area, AreaChart, Bar, BarChart, CartesianGrid, Line, LineChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts';
import { cn } from '@/lib/utils';

// Recharts wrapped on TFRS tokens (the shadcn/21st "Chart" pattern: one config object, no hex in call sites).
// Use TrendChart (insights.jsx) for a single bar series with a ghost previous period; use this for lines, areas and
// multi-series comparisons (margin by vendor, quotes vs. wins over time).
//
// config: { key: { label, color: 'chart-1'..'chart-5' } }.  data: rows with an x field plus one field per config key.
// kind: 'bar' | 'line' | 'area'.  A hidden table mirrors the data for screen readers; recharts' own svg is aria-hidden.

const fmtFor = (format) => (v) => typeof v !== 'number' ? v : new Intl.NumberFormat('en-US', format === 'currency' ? { style: 'currency', currency: 'USD', maximumFractionDigits: 0 } : format === 'percent' ? { style: 'percent', maximumFractionDigits: 0 } : { maximumFractionDigits: 0 }).format(v);

function Tip({ active, payload, label, config, fmt }) {
  if (!active || !payload?.length) return null;
  return (
    <div className="rounded-md border bg-popover px-2 py-1.5 text-2xs shadow-pop">
      <p className="mb-1 font-semibold">{label}</p>
      {payload.map((p) => (
        <p key={p.dataKey} className="flex items-center gap-1.5"><span className="size-2 rounded-sm" style={{ background: p.color }} />{config[p.dataKey]?.label ?? p.dataKey}<span className="num ml-auto pl-3 font-medium">{fmt(p.value)}</span></p>
      ))}
    </div>
  );
}

export function Chart({ data, config, xKey = 'label', kind = 'line', format, height = 220, title, className }) {
  const fmt = fmtFor(format);
  const keys = Object.keys(config);
  const color = (k) => `hsl(var(--${config[k].color}))`;
  const Root = kind === 'bar' ? BarChart : kind === 'area' ? AreaChart : LineChart;
  const axis = { stroke: 'hsl(var(--muted-foreground))', fontSize: 11, tickLine: false };
  return (
    <figure className={cn('grid gap-2', className)}>
      {(title || keys.length > 1) && (
        <figcaption className="flex flex-wrap items-center justify-between gap-2">
          {title && <span className="type-h3">{title}</span>}
          {keys.length > 1 && <span aria-hidden className="flex items-center gap-4 text-2xs text-muted-foreground">{keys.map((k) => <span key={k} className="inline-flex items-center gap-1.5"><span className="size-2.5 rounded-sm" style={{ background: color(k) }} />{config[k].label}</span>)}</span>}
        </figcaption>
      )}
      <div aria-hidden style={{ height }}>
        <ResponsiveContainer width="100%" height="100%">
          <Root data={data} margin={{ top: 8, right: 8, bottom: 0, left: 0 }}>
            <CartesianGrid vertical={false} stroke="hsl(var(--border))" strokeDasharray="3 3" />
            <XAxis dataKey={xKey} axisLine={false} {...axis} />
            <YAxis axisLine={false} width={56} tickFormatter={fmt} {...axis} />
            <Tooltip cursor={{ fill: 'hsl(var(--muted) / 0.5)' }} content={<Tip config={config} fmt={fmt} />} />
            {keys.map((k) => kind === 'bar' ? <Bar key={k} dataKey={k} fill={color(k)} radius={[2, 2, 0, 0]} isAnimationActive={false} />
              : kind === 'area' ? <Area key={k} dataKey={k} stroke={color(k)} fill={color(k)} fillOpacity={0.12} strokeWidth={2} isAnimationActive={false} />
              : <Line key={k} dataKey={k} stroke={color(k)} strokeWidth={2} dot={false} isAnimationActive={false} />)}
          </Root>
        </ResponsiveContainer>
      </div>
      <div className="sr-only"><table>
        <caption>{title ?? 'Chart data'}</caption>
        <thead><tr><th scope="col">{xKey}</th>{keys.map((k) => <th key={k} scope="col">{config[k].label}</th>)}</tr></thead>
        <tbody>{data.map((d) => <tr key={d[xKey]}><th scope="row">{d[xKey]}</th>{keys.map((k) => <td key={k}>{fmt(d[k])}</td>)}</tr>)}</tbody>
      </table></div>
    </figure>
  );
}
