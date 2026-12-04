import * as React from 'react';
import { ChevronRight } from 'lucide-react';
import { Skeleton } from '@/components/ui/skeleton';
import { EmptyState } from '@/components/tfrs/empty-state';
import { ErrorState } from '@/components/tfrs/error-state';
import { cn } from '@/lib/utils';

// WAI-ARIA tree for State > County > Municipality > Agency and any nested list. Pattern from 21st.dev "Tree View"
// (uiable, id 27939) plus the ARIA tree keyboard model. Rebuilt clean: one roving tabindex, arrows, Home/End, typeahead, counts.
// nodes: [{ id, label, count?, icon?, children?: nodes }]   state: 'full' | 'loading' | 'error'
function flatten(nodes, expanded, level = 1, out = []) {
  nodes.forEach((n) => { out.push({ n, level }); if (n.children?.length && expanded.has(n.id)) flatten(n.children, expanded, level + 1, out); });
  return out;
}
export function TreeBrowser({ nodes = [], state = 'full', selectedId, onSelect, defaultExpanded = [], label = 'Browse', onRetry, className }) {
  const [expanded, setExpanded] = React.useState(() => new Set(defaultExpanded));
  const [focusId, setFocusId] = React.useState(selectedId ?? nodes[0]?.id);
  const refs = React.useRef({});
  const rows = React.useMemo(() => flatten(nodes, expanded), [nodes, expanded]);
  const toggle = (id, on) => setExpanded((s) => { const x = new Set(s); (on ?? !x.has(id)) ? x.add(id) : x.delete(id); return x; });
  const focus = (id) => { setFocusId(id); refs.current[id]?.focus(); };
  if (state === 'loading') return <div className={cn('grid gap-2', className)} aria-busy>{[0, 1, 2, 3, 4].map((n) => <Skeleton key={n} className="h-7 w-full" />)}</div>;
  if (state === 'error') return <ErrorState size="sm" title="Could not load this list" onRetry={onRetry} className={className} />;
  if (!nodes.length) return <EmptyState size="sm" title="Nothing here yet" className={className} />;
  const onKeyDown = (e, idx) => {
    const { n, level } = rows[idx]; const has = !!n.children?.length;
    const go = (i) => rows[i] && (e.preventDefault(), focus(rows[i].n.id));
    if (e.key === 'ArrowDown') go(idx + 1);
    else if (e.key === 'ArrowUp') go(idx - 1);
    else if (e.key === 'Home') go(0);
    else if (e.key === 'End') go(rows.length - 1);
    else if (e.key === 'ArrowRight' && has) { e.preventDefault(); expanded.has(n.id) ? go(idx + 1) : toggle(n.id, true); }
    else if (e.key === 'ArrowLeft') { e.preventDefault(); if (has && expanded.has(n.id)) toggle(n.id, false); else { for (let i = idx - 1; i >= 0; i--) if (rows[i].level < level) { focus(rows[i].n.id); break; } } }
    else if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); onSelect?.(n); }
    else if (e.key.length === 1 && /\S/.test(e.key)) { const k = e.key.toLowerCase(); const t = [...rows.slice(idx + 1), ...rows.slice(0, idx)].find((r) => r.n.label.toLowerCase().startsWith(k)); if (t) focus(t.n.id); }
  };
  return (
    <ul role="tree" aria-label={label} className={cn('text-sm', className)}>
      {rows.map(({ n, level }, idx) => {
        const has = !!n.children?.length; const open = expanded.has(n.id); const sel = n.id === selectedId; const Icon = n.icon;
        return (
          <li key={n.id} role="none">
            <div role="treeitem" aria-level={level} aria-expanded={has ? open : undefined} aria-selected={sel} tabIndex={n.id === focusId ? 0 : -1} ref={(el) => { refs.current[n.id] = el; }}
              onFocus={() => setFocusId(n.id)} onKeyDown={(e) => onKeyDown(e, idx)} onClick={() => { onSelect?.(n); if (has) toggle(n.id); }}
              style={{ paddingLeft: `${(level - 1) * 1 + 0.25}rem` }}
              className={cn('flex h-8 cursor-pointer items-center gap-1.5 rounded-md pr-2 hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring', sel && 'bg-muted font-medium')}>
              <ChevronRight aria-hidden className={cn('size-3.5 shrink-0 text-muted-foreground transition-transform', open && 'rotate-90', !has && 'invisible')} />
              {Icon && <Icon aria-hidden className="size-4 shrink-0 text-muted-foreground" />}
              <span className="min-w-0 flex-1 truncate">{n.label}</span>
              {n.count != null && <span className="text-xs tabular-nums text-muted-foreground">{n.count}</span>}
            </div>
          </li>
        );
      })}
    </ul>
  );
}
