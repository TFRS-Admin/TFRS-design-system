import { Check } from 'lucide-react';
import { cn } from '@/lib/utils';

// Configurator progress. Adapted from 21st.dev "Configuration Stepper" (shadcnspace): replaced its hard-coded teal
// completed color with tokens, made it an ordered list with aria-current, and dropped motion/react.
// steps: [{ id, title, description? }]. Completed steps are clickable; future steps are not.
export function Stepper({ steps, current, onStepClick, className }) {
  return (
    <ol className={cn('flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-0', className)}>
      {steps.map((s, i) => {
        const done = i < current, active = i === current;
        return (
          <li key={s.id} className="flex flex-1 items-center gap-3 last:flex-none">
            <button type="button" disabled={!done} onClick={() => onStepClick?.(i)} aria-current={active ? 'step' : undefined}
              className="group flex items-center gap-3 rounded-md text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:cursor-default">
              <span className={cn('num grid size-8 shrink-0 place-items-center rounded-full border-2 text-sm font-bold transition-colors',
                done && 'border-brand bg-brand text-brand-foreground', active && 'border-brand bg-transparent text-foreground', !done && !active && 'border-border text-muted-foreground')}>
                {done ? <Check className="size-4" strokeWidth={3} aria-hidden /> : i + 1}
              </span>
              <span className="grid">
                <span className={cn('text-sm font-semibold', active || done ? 'text-foreground' : 'text-muted-foreground')}>{s.title}<span className="sr-only">{done ? ' (done)' : active ? ' (current)' : ''}</span></span>
                {s.description && <span className="text-2xs text-muted-foreground">{s.description}</span>}
              </span>
            </button>
            {i < steps.length - 1 && <span aria-hidden className={cn('mx-4 hidden h-px flex-1 sm:block', done ? 'bg-brand' : 'bg-border')} />}
          </li>
        );
      })}
    </ol>
  );
}
