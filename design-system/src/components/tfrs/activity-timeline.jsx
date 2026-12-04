import * as React from 'react';
import { History } from 'lucide-react';
import { Skeleton } from '@/components/ui/skeleton';
import { EmptyState } from '@/components/tfrs/empty-state';
import { ErrorState } from '@/components/tfrs/error-state';
import { cn } from '@/lib/utils';

// Activity feed grouped by day on a rail. Pattern from 21st.dev "Activity Timeline" (olewandowski1 / 7Ovr, id 28340).
// Rebuilt clean: icon in the marker instead of avatars (staff and vendors, not social), no new dependencies, all four states.
// groups: [{ label: 'Today', events: [{ id, actor, action, target, time, icon? }] }]   state: 'full' | 'loading' | 'error'
export function ActivityTimeline({ groups = [], state = 'full', onRetry, className }) {
  if (state === 'loading') return <div className={cn('grid gap-4', className)} aria-busy>{[0, 1, 2, 3].map((n) => <Skeleton key={n} className="h-8 w-full" />)}</div>;
  if (state === 'error') return <ErrorState size="sm" title="Could not load activity" onRetry={onRetry} className={className} />;
  if (!groups.some((g) => g.events?.length)) return <EmptyState size="sm" icon={<History />} title="No activity yet" description="Changes to this record show up here." className={className} />;
  return (
    <div className={cn('grid gap-6', className)}>
      {groups.filter((g) => g.events?.length).map((g) => (
        <section key={g.label} aria-label={g.label}>
          <h3 className="mb-3 text-xs font-semibold text-muted-foreground">{g.label}</h3>
          <ol className="relative grid gap-4 before:absolute before:bottom-3 before:left-3.5 before:top-3 before:w-px before:bg-border">
            {g.events.map((e) => {
              const Icon = e.icon;
              return (
                <li key={e.id} className="relative flex items-start gap-3">
                  <span aria-hidden className="relative z-10 grid size-7 shrink-0 place-items-center rounded-full border bg-card text-muted-foreground [&_svg]:size-3.5">{Icon ? <Icon /> : <span className="size-1.5 rounded-full bg-muted-foreground" />}</span>
                  <p className="min-w-0 flex-1 pt-0.5 text-sm text-muted-foreground"><span className="font-medium text-foreground">{e.actor}</span> {e.action} {e.target && <span className="font-medium text-foreground">{e.target}</span>}</p>
                  <time className="shrink-0 pt-1 text-xs tabular-nums text-muted-foreground">{e.time}</time>
                </li>
              );
            })}
          </ol>
        </section>
      ))}
    </div>
  );
}
