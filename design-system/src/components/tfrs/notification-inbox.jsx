import * as React from 'react';
import { Bell } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Skeleton } from '@/components/ui/skeleton';
import { EmptyState } from '@/components/tfrs/empty-state';
import { ErrorState } from '@/components/tfrs/error-state';
import { cn } from '@/lib/utils';

// Bell with a popover inbox. Pattern from 21st.dev "Notification Inbox Popover" (ruixen.ui, id 8245): bell with unread count,
// All / Unread tabs, mark one or all read, footer link. Rebuilt clean on our parts: no new dependencies, all four states.
// items: [{ id, title, detail?, time, unread, icon?, href? }]   state: 'full' | 'loading' | 'error'
export function NotificationInbox({ items = [], state = 'full', onItemClick, onMarkAllRead, onViewAll, onRetry, className }) {
  const [tab, setTab] = React.useState('all');
  const unread = items.filter((i) => i.unread).length;
  const shown = tab === 'unread' ? items.filter((i) => i.unread) : items;
  return (
    <Popover>
      <PopoverTrigger asChild>
        <Button variant="ghost" size="icon" className={cn('relative', className)} aria-label={unread ? `Notifications, ${unread} unread` : 'Notifications'}>
          <Bell aria-hidden />
          {unread > 0 && <span aria-hidden className="absolute right-1 top-1 grid min-w-4 place-items-center rounded-full bg-primary px-1 text-[10px] font-semibold leading-4 text-primary-foreground">{unread > 99 ? '99+' : unread}</span>}
        </Button>
      </PopoverTrigger>
      <PopoverContent align="end" className="w-[22rem] p-0">
        <Tabs value={tab} onValueChange={setTab}>
          <div className="flex items-center justify-between border-b px-3 py-2">
            <TabsList>
              <TabsTrigger value="all">All</TabsTrigger>
              <TabsTrigger value="unread">Unread{unread > 0 && ` (${unread})`}</TabsTrigger>
            </TabsList>
            {unread > 0 && <button type="button" onClick={onMarkAllRead} className="rounded text-xs font-medium text-muted-foreground hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">Mark all read</button>}
          </div>
        <TabsContent value={tab} className="mt-0">
        <div className="max-h-80 overflow-y-auto" aria-live="polite">
          {state === 'loading' && <div className="grid gap-3 p-3">{[0, 1, 2].map((n) => <Skeleton key={n} className="h-10 w-full" />)}</div>}
          {state === 'error' && <ErrorState size="sm" title="Could not load notifications" onRetry={onRetry} />}
          {state === 'full' && shown.length === 0 && <EmptyState size="sm" icon={<Bell />} title={tab === 'unread' ? 'Nothing unread' : 'No notifications yet'} description={tab === 'unread' ? undefined : 'Vendor alerts and approvals show up here.'} />}
          {state === 'full' && shown.length > 0 && (
            <ul>{shown.map((i) => {
              const Icon = i.icon;
              return (
                <li key={i.id}>
                  <button type="button" onClick={() => onItemClick?.(i)} className="flex w-full items-start gap-3 border-b px-3 py-2.5 text-left hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ring">
                    {Icon && <Icon className="mt-0.5 size-4 shrink-0 text-muted-foreground" aria-hidden />}
                    <span className="min-w-0 flex-1">
                      <span className={cn('block text-sm', i.unread ? 'font-semibold' : 'text-muted-foreground')}>{i.title}</span>
                      {i.detail && <span className="block truncate text-xs text-muted-foreground">{i.detail}</span>}
                      <span className="block text-xs text-muted-foreground">{i.time}</span>
                    </span>
                    {i.unread && <><span aria-hidden className="mt-1.5 size-2 shrink-0 rounded-full bg-primary" /><span className="sr-only">Unread</span></>}
                  </button>
                </li>
              );
            })}</ul>
          )}
        </div>
        </TabsContent>
        </Tabs>
        {onViewAll && <div className="p-1"><Button variant="ghost" size="sm" className="w-full" onClick={onViewAll}>View all notifications</Button></div>}
      </PopoverContent>
    </Popover>
  );
}
