import { AlertTriangle, WifiOff, Lock } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';

// Failed-load state. Say what failed, whether the data is safe, and what to do. Pair with EmptyState (nothing to show)
// and Skeleton (still loading) so every data surface has all three.
// kind: 'error' (default) | 'offline' | 'forbidden'
const KINDS = {
  error: [AlertTriangle, 'Could not load this', 'The request failed. Nothing was changed.'],
  offline: [WifiOff, 'You are offline', 'Changes are not saved until the connection is back.'],
  forbidden: [Lock, 'You do not have access', 'Ask an admin to add you to this area.'],
};

export function ErrorState({ kind = 'error', title, description, onRetry, detail, size = 'default', className }) {
  const [Icon, t, d] = KINDS[kind];
  return (
    <div role="alert" className={cn('flex flex-col items-center justify-center gap-2 text-center', size === 'sm' ? 'py-8' : 'py-14', className)}>
      <span className="mb-1 grid size-10 place-items-center rounded-full bg-destructive-subtle text-destructive-text [&_svg]:size-5"><Icon aria-hidden /></span>
      <p className="text-sm font-semibold">{title ?? t}</p>
      <p className="max-w-sm text-sm text-muted-foreground">{description ?? d}</p>
      {detail && <p className="font-mono text-2xs text-muted-foreground">{detail}</p>}
      {onRetry && kind !== 'forbidden' && <Button variant="outline" size="sm" className="mt-2" onClick={onRetry}>Try again</Button>}
    </div>
  );
}
