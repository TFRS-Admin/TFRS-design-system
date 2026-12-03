import * as React from 'react';
import { ChevronsUpDown, Menu, PanelLeftClose, PanelLeftOpen, Search, SlidersHorizontal } from 'lucide-react';
import { cn } from '@/lib/utils';
import { Sheet, SheetContent, SheetTitle } from '@/components/ui/sheet';
import { TooltipProvider } from '@/components/ui/tooltip';
import { Dialog, DialogContent, DialogTitle } from '@/components/ui/dialog';
import { Command, CommandEmpty, CommandGroup, CommandInput, CommandItem, CommandList } from '@/components/ui/command';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuLabel, DropdownMenuSeparator, DropdownMenuTrigger } from '@/components/ui/dropdown-menu';
import { Kbd } from '@/components/ui/kbd';
import { SideNav } from './side-nav';
import { WorkspaceRail } from './workspace-rail';
import { NavCustomizer } from './nav-customizer';
import { applyNavCustomization, filterNav, flattenNav } from './nav-utils';

// Classic nested app shell for every TFRS app except the configurator:
// workspace rail | nested sidebar (collapses to icons, flyouts) | top bar (breadcrumb, Ctrl K search, actions, profile) | content.
// Used by the ops hub, Client Hub and the logged-in website (client and employee portals).
function Mark({ product, collapsed }) {
  return (
    <div className={cn('flex h-14 items-center gap-2.5 border-b border-sidebar-border px-4', collapsed && 'justify-center px-0')}>
      <span aria-hidden className="grid size-8 shrink-0 place-items-center rounded-md bg-destructive font-display text-sm font-bold text-destructive-foreground">TF</span>
      {!collapsed && <span className="leading-tight"><span className="block font-display text-sm font-bold uppercase tracking-[0.04em] text-sidebar-accent-foreground">TFRS</span><span className="block text-[11px] text-sidebar-foreground">{product}</span></span>}
    </div>
  );
}

export function AppShellV2({
  workspaces, workspaceId, onWorkspaceChange, nav, activeId, onNavigate, product, roles = [],
  customization, onCustomizationChange, onCustomizationReset, user, onSignOut, topbar, actions, defaultCollapsed = false, children,
}) {
  const [collapsed, setCollapsed] = React.useState(defaultCollapsed);
  const [mobileOpen, setMobileOpen] = React.useState(false);
  const [searchOpen, setSearchOpen] = React.useState(false);
  const [editOpen, setEditOpen] = React.useState(false);
  const visible = React.useMemo(() => filterNav(applyNavCustomization(nav, customization), { roles, hidden: customization?.hidden }), [nav, customization, roles]);
  const index = React.useMemo(() => flattenNav(visible), [visible]);
  const ws = workspaces?.find((w) => w.id === workspaceId);
  React.useEffect(() => {
    const k = (e) => { if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') { e.preventDefault(); setSearchOpen(true); } };
    addEventListener('keydown', k); return () => removeEventListener('keydown', k);
  }, []);
  const go = (id, item) => { setSearchOpen(false); setMobileOpen(false); onNavigate?.(id, item); };
  const customize = onCustomizationChange && (
    <button type="button" onClick={() => setEditOpen(true)} className="flex h-9 w-full items-center gap-3 rounded-md px-3 text-sm text-sidebar-foreground outline-none hover:bg-sidebar-accent hover:text-sidebar-accent-foreground focus-visible:ring-2 focus-visible:ring-sidebar-ring">
      <SlidersHorizontal className="size-4 shrink-0" aria-hidden />{!collapsed && <span>Customize menu</span>}{collapsed && <span className="sr-only">Customize menu</span>}
    </button>
  );
  return (
    <TooltipProvider delayDuration={200}>
      <div className="flex min-h-screen bg-background">
        <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-2 focus:top-2 focus:z-[60] focus:rounded-md focus:bg-card focus:px-3 focus:py-2">Skip to content</a>
        <div className="sticky top-0 hidden h-screen shrink-0 md:flex">
          {workspaces?.length > 1 && <WorkspaceRail workspaces={workspaces} activeId={workspaceId} onChange={onWorkspaceChange} />}
          <aside className={cn('flex flex-col bg-sidebar transition-[width] motion-reduce:transition-none', collapsed ? 'w-[var(--sidebar-width-icon)]' : 'w-[var(--sidebar-width)]')}>
            <Mark product={ws ? `${product} · ${ws.name}` : product} collapsed={collapsed} />
            <SideNav nav={visible} activeId={activeId} onNavigate={go} collapsed={collapsed} />
            {customize && <div className="border-t border-sidebar-border p-2">{customize}</div>}
          </aside>
        </div>
        <Sheet open={mobileOpen} onOpenChange={setMobileOpen}>
          <SheetContent side="left" className="w-[19rem] gap-0 border-sidebar-border bg-sidebar p-0 text-sidebar-foreground">
            <SheetTitle className="sr-only">Navigation</SheetTitle>
            <div className="flex h-full">
              {workspaces?.length > 1 && <WorkspaceRail workspaces={workspaces} activeId={workspaceId} onChange={onWorkspaceChange} />}
              <div className="flex min-w-0 flex-1 flex-col"><Mark product={product} /><SideNav nav={visible} activeId={activeId} onNavigate={go} /></div>
            </div>
          </SheetContent>
        </Sheet>
        <div className="flex min-w-0 flex-1 flex-col">
          <header className="sticky top-0 z-30 flex h-14 items-center gap-2 border-b bg-card px-4 md:px-6">
            <button type="button" onClick={() => setMobileOpen(true)} className="grid size-9 place-items-center rounded-md hover:bg-muted md:hidden" aria-label="Open navigation"><Menu className="size-4" /></button>
            <button type="button" onClick={() => setCollapsed((c) => !c)} className="hidden size-9 place-items-center rounded-md text-muted-foreground hover:bg-muted hover:text-foreground md:grid" aria-label={collapsed ? 'Expand sidebar' : 'Collapse sidebar'} aria-expanded={!collapsed}>
              {collapsed ? <PanelLeftOpen className="size-4" /> : <PanelLeftClose className="size-4" />}
            </button>
            <div className="min-w-0 flex-1 truncate">{topbar}</div>
            <button type="button" onClick={() => setSearchOpen(true)} className="flex h-9 items-center gap-2 rounded-md border bg-background px-3 text-sm text-muted-foreground hover:bg-muted" aria-label="Search">
              <Search className="size-4" aria-hidden /><span className="hidden sm:inline">Search</span><Kbd className="hidden sm:inline-flex">Ctrl K</Kbd>
            </button>
            {actions}
            {user && (
              <DropdownMenu>
                <DropdownMenuTrigger className="flex h-9 items-center gap-2 rounded-md px-2 text-sm outline-none hover:bg-muted focus-visible:ring-2 focus-visible:ring-ring" aria-label="Account menu">
                  <span aria-hidden className="grid size-7 place-items-center rounded-full bg-primary text-xs font-semibold text-primary-foreground">{user.initials}</span>
                  <span className="hidden max-w-32 truncate md:inline">{user.name}</span><ChevronsUpDown className="size-3.5 text-muted-foreground" aria-hidden />
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end" className="w-56">
                  <DropdownMenuLabel>{user.name}<span className="block text-xs font-normal text-muted-foreground">{user.role}</span></DropdownMenuLabel>
                  <DropdownMenuSeparator />
                  {onCustomizationChange && <DropdownMenuItem onSelect={() => setEditOpen(true)}>Customize menu</DropdownMenuItem>}
                  <DropdownMenuItem onSelect={onSignOut}>Sign out</DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            )}
          </header>
          <main id="main" className="flex-1 px-4 py-6 md:px-6">{children}</main>
        </div>
      </div>
      <Dialog open={searchOpen} onOpenChange={setSearchOpen}>
        <DialogContent className="overflow-hidden p-0 sm:max-w-lg">
          <DialogTitle className="sr-only">Search</DialogTitle>
          <Command><CommandInput placeholder="Go to a page" aria-label="Go to a page" /><CommandList><CommandEmpty>No matching page.</CommandEmpty>
            <CommandGroup heading="Pages">{index.map((p) => <CommandItem key={p.id} value={`${p.label} ${p.trail.join(' ')}`} onSelect={() => go(p.id, p)}><span>{p.label}</span><span className="ml-auto text-xs text-muted-foreground">{p.trail.join(' / ')}</span></CommandItem>)}</CommandGroup>
          </CommandList></Command>
        </DialogContent>
      </Dialog>
      {onCustomizationChange && <NavCustomizer open={editOpen} onOpenChange={setEditOpen} nav={applyNavCustomization(filterNav(nav, { roles }), customization)} value={customization || {}} onChange={onCustomizationChange} onReset={onCustomizationReset} />}
    </TooltipProvider>
  );
}
