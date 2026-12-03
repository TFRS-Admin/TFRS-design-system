import * as React from 'react';
import { cn } from '@/lib/utils';
import { Tooltip, TooltipContent, TooltipTrigger } from '@/components/ui/tooltip';

// Far-left rail of workspaces (sub-accounts), e.g. TFRS and TFRSupply. Switching changes the whole menu and the data scope.
// workspaces: [{ id, name, short }]   Arrow Up/Down move between workspaces; Enter or click selects.
export function WorkspaceRail({ workspaces, activeId, onChange, footer, className }) {
  const ref = React.useRef(null);
  const onKeyDown = (e) => {
    const btns = [...ref.current.querySelectorAll('button[data-ws]')]; const i = btns.indexOf(document.activeElement);
    const to = e.key === 'ArrowDown' ? i + 1 : e.key === 'ArrowUp' ? i - 1 : e.key === 'Home' ? 0 : e.key === 'End' ? btns.length - 1 : null;
    if (to == null) return; e.preventDefault(); btns[(to + btns.length) % btns.length]?.focus();
  };
  return (
    <nav ref={ref} aria-label="Workspaces" onKeyDown={onKeyDown} className={cn('flex w-14 shrink-0 flex-col items-center gap-2 border-r border-sidebar-border bg-sidebar py-3', className)}>
      {workspaces.map((w) => {
        const active = w.id === activeId;
        return (
          <Tooltip key={w.id}>
            <TooltipTrigger asChild>
              <button type="button" data-ws aria-label={w.name} aria-current={active ? 'true' : undefined} tabIndex={active ? 0 : -1} onClick={() => onChange?.(w.id)}
                className={cn('relative grid size-10 place-items-center rounded-md font-display text-sm font-bold uppercase tracking-wide outline-none focus-visible:ring-2 focus-visible:ring-sidebar-ring',
                  active ? 'bg-sidebar-primary text-sidebar-primary-foreground' : 'bg-sidebar-accent text-sidebar-foreground hover:text-sidebar-accent-foreground')}>
                {w.short}
              </button>
            </TooltipTrigger>
            <TooltipContent side="right">{w.name}</TooltipContent>
          </Tooltip>
        );
      })}
      {footer && <div className="mt-auto flex flex-col items-center gap-2">{footer}</div>}
    </nav>
  );
}
