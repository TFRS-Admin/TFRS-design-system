import * as React from 'react';
import { Menu, PanelLeftClose, PanelLeftOpen } from 'lucide-react';
import { cn } from '@/lib/utils';
import { Sheet, SheetContent, SheetTitle } from '@/components/ui/sheet';
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '@/components/ui/tooltip';

// Operations app frame. Adapted from 21st.dev "Sidebar" (wensity) and "Dashboard Shell" (isaiahbjork).
// The sidebar is navy in both modes so every TFRS internal app has the same frame. Active item: gold 3px rule.
// nav: [{ section, items: [{ id, label, icon: Icon, badge?, href? }] }]
function NavList({ nav, activeId, onNavigate, collapsed }) {
  return (
    <nav aria-label="Main" className="flex-1 overflow-y-auto px-2 py-3">
      {nav.map((group) => (
        <div key={group.section} className="mb-4">
          {!collapsed && <p className="px-3 pb-1.5 text-[11px] font-semibold uppercase tracking-[0.12em] text-sidebar-foreground/70">{group.section}</p>}
          <ul className="grid gap-0.5">
            {group.items.map((it) => {
              const active = it.id === activeId;
              const Icon = it.icon;
              const link = (
                <a href={it.href ?? '#'} aria-current={active ? 'page' : undefined} onClick={(e) => { if (onNavigate) { e.preventDefault(); onNavigate(it.id); } }}
                  className={cn('relative flex h-9 items-center gap-3 rounded-md px-3 text-sm text-sidebar-foreground transition-colors hover:bg-sidebar-accent hover:text-sidebar-accent-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sidebar-ring',
                    active && 'bg-sidebar-accent font-medium text-sidebar-accent-foreground before:absolute before:inset-y-1.5 before:left-0 before:w-[3px] before:rounded-full before:bg-sidebar-primary', collapsed && 'justify-center px-0')}>
                  {Icon && <Icon className={cn('size-4 shrink-0', active && 'text-sidebar-primary')} aria-hidden />}
                  {collapsed ? <span className="sr-only">{it.label}</span> : <span className="truncate">{it.label}</span>}
                  {it.badge != null && !collapsed && <span className="num ml-auto rounded-full bg-sidebar-primary px-1.5 text-[11px] font-semibold text-sidebar-primary-foreground">{it.badge}</span>}
                  {it.badge != null && collapsed && <span aria-hidden className="absolute right-2 top-1.5 size-1.5 rounded-full bg-sidebar-primary" />}
                </a>
              );
              return <li key={it.id}>{collapsed ? <Tooltip><TooltipTrigger asChild>{link}</TooltipTrigger><TooltipContent side="right">{it.label}{it.badge != null && ` (${it.badge})`}</TooltipContent></Tooltip> : link}</li>;
            })}
          </ul>
        </div>
      ))}
    </nav>
  );
}

export function Brand({ product = 'Hub', collapsed }) {
  return (
    <div className={cn('flex h-14 items-center gap-2.5 border-b border-sidebar-border px-4', collapsed && 'justify-center px-0')}>
      <span aria-hidden className="grid size-8 shrink-0 place-items-center rounded-md bg-destructive font-display text-sm font-bold text-destructive-foreground">TF</span>
      {!collapsed && <span className="leading-tight"><span className="block font-display text-sm font-bold uppercase tracking-[0.04em] text-sidebar-accent-foreground">TFRS</span><span className="block text-[11px] text-sidebar-foreground">{product}</span></span>}
    </div>
  );
}

export function AppShell({ nav, activeId, onNavigate, product, header, footer, children }) {
  const [collapsed, setCollapsed] = React.useState(false);
  const [mobileOpen, setMobileOpen] = React.useState(false);
  return (
    <TooltipProvider delayDuration={200}>
      <div className="flex min-h-screen bg-background">
        <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-2 focus:top-2 focus:z-[60] focus:rounded-md focus:bg-card focus:px-3 focus:py-2">Skip to content</a>
        <aside className={cn('sticky top-0 hidden h-screen shrink-0 flex-col bg-sidebar transition-[width] md:flex', collapsed ? 'w-[var(--sidebar-width-icon)]' : 'w-[var(--sidebar-width)]')}>
          <Brand product={product} collapsed={collapsed} />
          <NavList nav={nav} activeId={activeId} onNavigate={onNavigate} collapsed={collapsed} />
          {footer && <div className="border-t border-sidebar-border p-2">{footer(collapsed)}</div>}
        </aside>
        <Sheet open={mobileOpen} onOpenChange={setMobileOpen}>
          <SheetContent side="left" className="w-[var(--sidebar-width)] gap-0 border-sidebar-border bg-sidebar p-0 text-sidebar-foreground">
            <SheetTitle className="sr-only">Navigation</SheetTitle>
            <Brand product={product} />
            <NavList nav={nav} activeId={activeId} onNavigate={(id) => { onNavigate?.(id); setMobileOpen(false); }} />
          </SheetContent>
        </Sheet>
        <div className="flex min-w-0 flex-1 flex-col">
          <header className="sticky top-0 z-30 flex h-14 items-center gap-2 border-b bg-card/95 px-4 backdrop-blur md:px-6">
            <button type="button" onClick={() => setMobileOpen(true)} className="grid size-9 place-items-center rounded-md hover:bg-muted md:hidden" aria-label="Open navigation"><Menu className="size-4" /></button>
            <button type="button" onClick={() => setCollapsed((c) => !c)} className="hidden size-9 place-items-center rounded-md text-muted-foreground hover:bg-muted hover:text-foreground md:grid" aria-label={collapsed ? 'Expand sidebar' : 'Collapse sidebar'} aria-expanded={!collapsed}>
              {collapsed ? <PanelLeftOpen className="size-4" /> : <PanelLeftClose className="size-4" />}
            </button>
            {header}
          </header>
          <main id="main" className="flex-1 px-4 py-6 md:px-6">{children}</main>
        </div>
      </div>
    </TooltipProvider>
  );
}
