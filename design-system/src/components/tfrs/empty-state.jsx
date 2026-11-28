import { cn } from '@/lib/utils';

// Adapted from 21st.dev "Empty State" (wensity). Always say why it's empty and what to do next.
export function EmptyState({ icon, title, description, action, size = 'default', className }) {
  return (
    <div className={cn('flex flex-col items-center justify-center gap-2 text-center', size === 'sm' ? 'py-8' : 'py-14', className)}>
      {icon && <span className="mb-1 grid size-10 place-items-center rounded-full bg-muted text-muted-foreground [&_svg]:size-5">{icon}</span>}
      <p className="text-sm font-semibold">{title}</p>
      {description && <p className="max-w-sm text-sm text-muted-foreground">{description}</p>}
      {action && <div className="mt-2 flex gap-2">{action}</div>}
    </div>
  );
}
