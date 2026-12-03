import * as React from 'react';
import { Check, ChevronDown, ChevronRight, ChevronUp, Menu, PanelLeftClose, PanelLeftOpen, Pin, Rocket, Search, SlidersHorizontal, X, Zap } from 'lucide-react';
import { cn } from '@/lib/utils';
import { Sheet, SheetContent, SheetTitle } from '@/components/ui/sheet';
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '@/components/ui/tooltip';
import { Dialog, DialogContent, DialogTitle } from '@/components/ui/dialog';
import { Command, CommandEmpty, CommandGroup, CommandInput, CommandItem, CommandList } from '@/components/ui/command';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuLabel, DropdownMenuSeparator, DropdownMenuSub, DropdownMenuSubContent, DropdownMenuSubTrigger, DropdownMenuTrigger } from '@/components/ui/dropdown-menu';
import { Kbd } from '@/components/ui/kbd';
import { NavCustomizer } from './nav-customizer';
import { ancestorIds, applyNavCustomization, filterNav, findPath, firstLeaf, flattenNav, itemById, togglePin } from './nav-utils';

// App shell for every TFRS app except the configurator. Modeled on the GoHighLevel sub-account layout Travis chose (2026-12-03 video):
//   workspace rail | main menu (launchpad, pinned and recent pages, sections, settings) | section panel that opens beside it |
//   breadcrumb top bar where every crumb is a menu | collapses to one icon column.
// nav = [{ id, items: [Item] }] with Item = { id, label, icon?, href?, badge?, roles?, children? }. The "footer" group sits under a divider.
const focusRing = 'outline-none focus-visible:ring-2 focus-visible:ring-ring';

function Rail({ workspaces, agency, activeId, onChange }) {
  return (
    <nav aria-label="Workspaces" className="flex w-12 shrink-0 flex-col items-center gap-2 border-r bg-background py-3">
      {agency && <WsButton ws={agency} onClick={agency.onSelect} />}
      {agency && <span aria-hidden className="h-px w-5 bg-border" />}
      {workspaces.map((w) => <WsButton key={w.id} ws={w} active={w.id === activeId} onClick={() => onChange?.(w.id)} />)}
    </nav>
  );
}
function WsButton({ ws, active, onClick }) {
  return (
    <Tooltip><TooltipTrigger asChild>
      <button type="button" aria-label={ws.name} aria-current={active ? 'true' : undefined} onClick={onClick}
        className={cn('grid size-8 place-items-center rounded-lg font-display text-[11px] font-bold uppercase', focusRing, active ? 'bg-primary text-primary-foreground shadow-card' : 'bg-muted text-muted-foreground hover:text-foreground')}>{ws.short}</button>
    </TooltipTrigger><TooltipContent side="right">{ws.name}</TooltipContent></Tooltip>
  );
}

function PinButton({ item, pinned, onTogglePin }) {
  return (
    <button type="button" aria-label={`${pinned ? 'Unpin' : 'Pin'} ${item.label}`} aria-pressed={pinned} onClick={() => onTogglePin(item.id)}
      className={cn('grid size-6 shrink-0 place-items-center rounded text-muted-foreground hover:text-foreground', focusRing, pinned ? 'opacity-100' : 'opacity-0 focus-visible:opacity-100 group-hover/row:opacity-100')}>
      <Pin className={cn('size-3.5', pinned && 'fill-current')} aria-hidden />
    </button>
  );
}

// Rows used inside the section panel and the phone drawer. Items with children expand in place.
function Rows({ items, depth = 0, activeId, pins, onTogglePin, onNavigate, open, toggle }) {
  return (
    <ul className="grid gap-0.5">
      {items.map((it) => {
        const Icon = it.icon; const kids = it.children?.length > 0; const isOpen = open.has(it.id); const active = it.id === activeId;
        return (
          <li key={it.id}>
            <div className={cn('group/row flex items-center rounded-lg', active && 'bg-card shadow-card')} style={{ marginLeft: depth * 12 }}>
              <button type="button" aria-expanded={kids ? isOpen : undefined} aria-current={active ? 'page' : undefined}
                onClick={() => (kids ? toggle(it.id) : onNavigate(it.id, it))}
                className={cn('flex h-9 min-w-0 flex-1 items-center gap-2.5 rounded-lg px-2.5 text-left text-sm', focusRing, active ? 'font-medium text-foreground' : 'text-muted-foreground hover:bg-card hover:text-foreground')}>
                {Icon ? <Icon className="size-4 shrink-0" aria-hidden /> : <span className="size-4 shrink-0" aria-hidden />}
                <span className="truncate">{it.label}</span>
                {it.badge != null && <span className="ml-auto rounded-full bg-primary/10 px-2 text-[11px] font-semibold leading-5 text-primary tabular-nums">{it.badge}</span>}
              </button>
              <PinButton item={it} pinned={pins.includes(it.id)} onTogglePin={onTogglePin} />
              {kids && <button type="button" tabIndex={-1} aria-hidden onClick={() => toggle(it.id)} className="grid size-6 shrink-0 place-items-center text-muted-foreground">{isOpen ? <ChevronUp className="size-3.5" /> : <ChevronDown className="size-3.5" />}</button>}
            </div>
            {kids && isOpen && <div className="mt-0.5"><Rows items={it.children} depth={depth + 1} activeId={activeId} pins={pins} onTogglePin={onTogglePin} onNavigate={onNavigate} open={open} toggle={toggle} /></div>}
          </li>
        );
      })}
    </ul>
  );
}

function useOpenSet(nav, activeId) {
  const [open, setOpen] = React.useState(() => new Set(ancestorIds(nav, activeId)));
  const toggle = React.useCallback((id) => setOpen((s) => { const n = new Set(s); n.has(id) ? n.delete(id) : n.add(id); return n; }), []);
  return [open, toggle];
}

function SectionPanel({ section, nav, activeId, pins, onTogglePin, onNavigate, onClose }) {
  const [open, toggle] = useOpenSet(nav, activeId);
  return (
    <nav aria-label={`${section.label} menu`} className="absolute left-full top-0 z-40 flex h-full w-[13.5rem] flex-col border-r bg-background shadow-pop">
      <div className="flex h-12 items-center justify-between px-3"><h2 className="text-sm font-semibold">{section.label}</h2>
        <button type="button" aria-label={`Close ${section.label} menu`} onClick={onClose} className={cn('grid size-6 place-items-center rounded text-muted-foreground hover:text-foreground', focusRing)}><X className="size-4" /></button></div>
      <div className="min-h-0 flex-1 overflow-y-auto px-2 pb-3"><Rows items={section.children} activeId={activeId} pins={pins} onTogglePin={onTogglePin} onNavigate={onNavigate} open={open} toggle={toggle} /></div>
    </nav>
  );
}

function MainRow({ item, active, compact, onClick, trailing, pinned, onTogglePin, current }) {
  const Icon = item.icon;
  const btn = (
    <button type="button" onClick={onClick} aria-current={active ? 'page' : undefined} aria-expanded={current === 'open' ? true : undefined} aria-label={compact ? item.label : undefined}
      className={cn('flex min-w-0 flex-1 items-center gap-2.5 rounded-lg text-sm', focusRing, compact ? 'size-9 flex-none justify-center' : 'h-9 px-2.5 text-left',
        active ? 'font-medium text-foreground' : 'text-muted-foreground hover:text-foreground')}>
      {Icon ? <Icon className="size-4 shrink-0" aria-hidden /> : <span className="size-4 shrink-0" aria-hidden />}
      {!compact && <span className="truncate">{item.label}</span>}
      {!compact && item.badge != null && <span className="ml-auto rounded-full bg-primary/10 px-2 text-[11px] font-semibold leading-5 text-primary tabular-nums">{item.badge}</span>}
    </button>
  );
  if (compact) return <Tooltip><TooltipTrigger asChild><div className={cn('rounded-lg', active && 'bg-card shadow-card')}>{btn}</div></TooltipTrigger><TooltipContent side="right">{item.label}</TooltipContent></Tooltip>;
  return (
    <div className={cn('group/row flex items-center rounded-lg', active && 'border bg-card shadow-sm', !active && 'hover:bg-card', !active && current === 'open' && 'bg-card')}>
      {btn}{onTogglePin && <PinButton item={item} pinned={pinned} onTogglePin={onTogglePin} />}{trailing}
    </div>
  );
}

function MainPanel({ title, ws, nav, activeId, pathIds, launchpad, quickActions, pinnedItems, recentItems, pins, onTogglePin, onNavigate, onSections, openSectionId, collapsed, onToggleCollapsed, onEdit, onSearch, inline, workspaces, onWorkspaceChange }) {
  const [open, toggle] = useOpenSet(nav, activeId);
  const sectionClick = (s) => { if (!s.children?.length) onNavigate(s.id, s); else if (inline) toggle(s.id); else onSections(s.id); };
  const LaunchIcon = launchpad?.icon || Rocket;
  const groups = nav.map((g) => g.items);
  const header = collapsed ? (
    <DropdownMenu modal={false}><DropdownMenuTrigger className={cn('mx-auto grid size-8 place-items-center rounded-full bg-primary font-display text-[10px] font-bold text-primary-foreground', focusRing)} aria-label={`Workspace: ${ws?.name || title}`}>{ws?.short || 'TF'}</DropdownMenuTrigger>
      <DropdownMenuContent side="right" align="start"><DropdownMenuLabel>Workspaces</DropdownMenuLabel>{workspaces?.map((w) => <DropdownMenuItem key={w.id} onSelect={() => onWorkspaceChange?.(w.id)}>{w.name}{w.id === ws?.id && <Check className="ml-auto" />}</DropdownMenuItem>)}</DropdownMenuContent></DropdownMenu>
  ) : (
    <div className="flex min-w-0 items-center gap-1"><span className="min-w-0 flex-1 truncate text-sm font-semibold">{ws?.name || title}</span>
      {onEdit && <button type="button" aria-label="Customize menu" onClick={onEdit} className={cn('grid size-7 place-items-center rounded text-muted-foreground hover:text-foreground', focusRing)}><SlidersHorizontal className="size-4" /></button>}
      {!inline && <button type="button" aria-label="Collapse sidebar" aria-expanded onClick={onToggleCollapsed} className={cn('grid size-7 place-items-center rounded text-muted-foreground hover:text-foreground', focusRing)}><PanelLeftClose className="size-4" /></button>}</div>
  );
  return (
    <nav aria-label="Main menu" className={cn('flex h-full flex-col bg-background', collapsed ? 'w-11 items-stretch' : 'w-[13.5rem]')}>
      <div className={cn('flex h-12 shrink-0 items-center', collapsed ? 'justify-center' : 'px-3')}>{header}</div>
      <div className={cn('min-h-0 flex-1 overflow-y-auto pb-3', collapsed ? 'flex flex-col items-center gap-1 px-1' : 'px-2')}>
        {collapsed && <button type="button" aria-label="Expand sidebar" aria-expanded={false} onClick={onToggleCollapsed} className={cn('grid size-8 place-items-center rounded-md text-muted-foreground hover:text-foreground', focusRing)}><PanelLeftOpen className="size-4" /></button>}
        {launchpad && (
          <div className={cn(!collapsed && 'mb-3 rounded-xl bg-card shadow-card')}>
            <MainRow item={{ ...launchpad, icon: LaunchIcon }} compact={collapsed} active={activeId === launchpad.id} onClick={() => onNavigate(launchpad.id, launchpad)} />
            {!collapsed && launchpad.progress != null && <div className="mx-2 h-0.5 bg-border"><div className="h-full bg-sidebar-primary" style={{ width: `${launchpad.progress}%` }} /><span className="sr-only">{launchpad.progress}% complete</span></div>}
            {quickActions && (
              <DropdownMenu modal={false}><DropdownMenuTrigger className={cn(collapsed ? 'grid size-8 place-items-center rounded-md text-muted-foreground hover:text-foreground' : 'flex h-8 w-full items-center gap-2.5 px-2 text-sm text-muted-foreground hover:text-foreground', focusRing)} aria-label="Quick actions">
                <Zap className="size-4 shrink-0" aria-hidden />{!collapsed && <><span className="truncate">Quick actions</span><ChevronRight className="ml-auto size-3.5" aria-hidden /></>}</DropdownMenuTrigger>
                <DropdownMenuContent side="right" align="start">{quickActions.map((a) => <DropdownMenuItem key={a.id} onSelect={() => onNavigate(a.id, a)}>{a.icon && <a.icon />}{a.label}</DropdownMenuItem>)}</DropdownMenuContent></DropdownMenu>
            )}
          </div>
        )}
        {[['Pinned', pinnedItems], ['Recent', recentItems]].map(([label, list]) => list.length > 0 && (
          <div key={label} className={cn(!collapsed && 'mb-2')}>
            {collapsed ? <span aria-hidden className="my-1 block h-px w-5 bg-border" /> : <div className="flex items-center justify-between px-2 pb-1 pt-1"><h2 className="text-[11px] font-semibold text-muted-foreground">{label}</h2>{label === 'Recent' && <button type="button" onClick={onSearch} className={cn('rounded text-[11px] text-muted-foreground hover:text-foreground', focusRing)}>View all</button>}</div>}
            <ul aria-label={label} className={cn('grid gap-0.5', collapsed && 'justify-items-center')}>{list.map((it) => <li key={it.id}><MainRow item={it} compact={collapsed} active={false} onClick={() => onNavigate(it.id, firstLeaf(it) || it)} pinned={pins.includes(it.id)} onTogglePin={collapsed ? undefined : onTogglePin} /></li>)}</ul>
          </div>
        ))}
        {groups.map((items, gi) => (
          <div key={gi} className={cn('border-t pt-2', gi > 0 && 'mt-2', collapsed && 'flex flex-col items-center gap-0.5')}>
            <ul className={cn('grid gap-0.5', collapsed && 'justify-items-center')}>
              {items.map((s) => {
                const kids = s.children?.length > 0; const inPath = pathIds.includes(s.id); const isOpen = inline ? open.has(s.id) : openSectionId === s.id;
                return (
                  <li key={s.id}>
                    <MainRow item={s} compact={collapsed} active={inPath || s.id === activeId} current={isOpen ? 'open' : undefined} onClick={() => sectionClick(s)}
                      trailing={kids && !collapsed ? (inline ? (isOpen ? <ChevronUp className="mr-2 size-3.5 text-muted-foreground" aria-hidden /> : <ChevronDown className="mr-2 size-3.5 text-muted-foreground" aria-hidden />) : <ChevronRight className="mr-2 size-3.5 text-muted-foreground" aria-hidden />) : null} />
                    {inline && kids && isOpen && <div className="mb-1 mt-0.5 pl-2"><Rows items={s.children} activeId={activeId} pins={pins} onTogglePin={onTogglePin} onNavigate={onNavigate} open={open} toggle={toggle} /></div>}
                  </li>
                );
              })}
            </ul>
          </div>
        ))}
      </div>
    </nav>
  );
}

function MenuTree({ items, pathIds, onNavigate }) {
  return items.map((it) => {
    const Icon = it.icon; const here = pathIds.includes(it.id);
    if (it.children?.length) return (
      <DropdownMenuSub key={it.id}><DropdownMenuSubTrigger>{Icon && <Icon />}<span>{it.label}</span>{here && <Check aria-hidden />}</DropdownMenuSubTrigger>
        <DropdownMenuSubContent><MenuTree items={it.children} pathIds={pathIds} onNavigate={onNavigate} /></DropdownMenuSubContent></DropdownMenuSub>
    );
    return <DropdownMenuItem key={it.id} onSelect={() => onNavigate(it.id, it)}>{Icon && <Icon />}<span>{it.label}</span>{here && <Check className="ml-auto" aria-hidden />}</DropdownMenuItem>;
  });
}

// Every crumb is a menu: the first lists every section (with fly-out submenus), the others list their siblings.
function Breadcrumbs({ nav, path, onNavigate }) {
  const pathIds = path.map((p) => p.id);
  const levels = path.map((p, i) => ({ item: p, siblings: i === 0 ? nav.flatMap((g) => g.items) : path[i - 1].children || [] }));
  return (
    <nav aria-label="Breadcrumb" className="min-w-0"><ol className="flex min-w-0 items-center text-sm">
      {levels.map(({ item, siblings }, i) => {
        const last = i === levels.length - 1;
        return (
          <li key={item.id} className={cn('flex min-w-0 items-center', !last && 'hidden sm:flex')}>
            {i > 0 && <ChevronRight className="mx-0.5 size-3.5 shrink-0 text-muted-foreground" aria-hidden />}
            <DropdownMenu modal={false}><DropdownMenuTrigger className={cn('flex min-w-0 items-center gap-1 rounded px-1.5 py-1 hover:bg-muted data-[state=open]:bg-muted', focusRing, last ? 'font-medium text-foreground' : 'text-muted-foreground')} aria-current={last ? 'page' : undefined}>
              <span className="truncate">{item.label}</span><ChevronDown className="size-3 shrink-0" aria-hidden /></DropdownMenuTrigger>
              <DropdownMenuContent align="start" className="max-h-[70vh] min-w-48 overflow-y-auto"><MenuTree items={siblings} pathIds={pathIds} onNavigate={onNavigate} /></DropdownMenuContent></DropdownMenu>
          </li>
        );
      })}
    </ol></nav>
  );
}

export function AppShell({
  workspaces: allWorkspaces, agency, workspaceId, onWorkspaceChange, nav, activeId, onNavigate, product, roles = [], launchpad, quickActions, initialRecents = [],
  customization, onCustomizationChange, onCustomizationReset, user, onSignOut, actions, defaultCollapsed = false, children,
}) {
  // Sub-account style: a person sees only the workspaces their role allows; leadership sees all.
  const workspaces = React.useMemo(() => allWorkspaces?.filter((w) => !w.roles || w.roles.some((r) => roles.includes(r))), [allWorkspaces, roles]);
  const [collapsed, setCollapsed] = React.useState(defaultCollapsed);
  const [mobileOpen, setMobileOpen] = React.useState(false);
  const [searchOpen, setSearchOpen] = React.useState(false);
  const [editOpen, setEditOpen] = React.useState(false);
  const [openSectionId, setOpenSectionId] = React.useState(null);
  const [recents, setRecents] = React.useState(initialRecents);
  const asideRef = React.useRef(null);
  const custom = customization || {};
  const visible = React.useMemo(() => filterNav(applyNavCustomization(nav, custom), { roles, hidden: custom.hidden }), [nav, customization, roles]);
  const index = React.useMemo(() => flattenNav(visible), [visible]);
  const path = React.useMemo(() => findPath(visible, activeId), [visible, activeId]);
  const pathIds = path.map((p) => p.id);
  const ws = workspaces?.find((w) => w.id === workspaceId);
  const pins = custom.pins || [];
  const sectionsOnly = visible.map((g) => g);
  const openSection = openSectionId && itemById(visible, openSectionId);

  React.useEffect(() => { // remember the last pages visited
    const leaf = path[path.length - 1]; if (!leaf || leaf.children?.length) return;
    setRecents((r) => [leaf.id, ...r.filter((x) => x !== leaf.id)].slice(0, 8));
  }, [activeId]); // eslint-disable-line react-hooks/exhaustive-deps
  React.useEffect(() => {
    const k = (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') { e.preventDefault(); setSearchOpen(true); }
      if (e.key === 'Escape') setOpenSectionId(null);
    };
    const down = (e) => { if (asideRef.current && !asideRef.current.contains(e.target) && !e.target.closest?.('[role="dialog"],[role="menu"]')) setOpenSectionId(null); };
    addEventListener('keydown', k); addEventListener('mousedown', down);
    return () => { removeEventListener('keydown', k); removeEventListener('mousedown', down); };
  }, []);

  // Pinned and Recent sit on top. Every item also stays in its own section below.
  const withIcon = (id) => { const it = itemById(visible, id); if (!it) return null; if (it.icon) return it; const anc = findPath(visible, id).reverse().find((p) => p.icon); return anc ? { ...it, icon: anc.icon } : it; };
  const pinnedItems = React.useMemo(() => pins.map(withIcon).filter(Boolean), [pins, visible]);
  const recentItems = React.useMemo(() => recents.filter((r) => !pins.includes(r) && r !== activeId).map(withIcon).filter(Boolean).slice(0, 4), [pins, recents, visible, activeId]);
  const go = (id, item) => { setSearchOpen(false); setMobileOpen(false); setOpenSectionId(null); onNavigate?.(id, item); };
  const onTogglePin = (id) => onCustomizationChange?.(togglePin(custom, id));
  const mainProps = { nav: visible, activeId, pathIds, launchpad, quickActions, pinnedItems, recentItems, pins, onTogglePin: onCustomizationChange ? onTogglePin : undefined, onNavigate: go, onSearch: () => setSearchOpen(true), onEdit: onCustomizationChange ? () => setEditOpen(true) : undefined, ws, title: product, workspaces, onWorkspaceChange };

  return (
    <TooltipProvider delayDuration={200}>
      <div className="flex min-h-screen bg-background">
        <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-2 focus:top-2 focus:z-[60] focus:rounded-md focus:bg-card focus:px-3 focus:py-2">Skip to content</a>
        <div ref={asideRef} className="sticky top-0 z-40 hidden h-screen shrink-0 border-r md:flex">
          {!collapsed && workspaces?.length > 1 && <Rail workspaces={workspaces} agency={agency} activeId={workspaceId} onChange={(id) => { setOpenSectionId(null); onWorkspaceChange?.(id); }} />}
          <MainPanel {...mainProps} collapsed={collapsed} onToggleCollapsed={() => { setCollapsed((c) => !c); setOpenSectionId(null); }} onSections={(id) => setOpenSectionId((c) => (c === id ? null : id))} openSectionId={openSectionId} />
          {openSection && <SectionPanel section={openSection} nav={visible} activeId={activeId} pins={pins} onTogglePin={onTogglePin} onNavigate={go} onClose={() => setOpenSectionId(null)} />}
        </div>
        <Sheet open={mobileOpen} onOpenChange={setMobileOpen}>
          <SheetContent side="left" className="w-[17rem] gap-0 bg-background p-0">
            <SheetTitle className="sr-only">Navigation</SheetTitle>
            <div className="flex h-full">{workspaces?.length > 1 && <Rail workspaces={workspaces} agency={agency} activeId={workspaceId} onChange={onWorkspaceChange} />}<div className="min-w-0 flex-1"><MainPanel {...mainProps} inline collapsed={false} /></div></div>
          </SheetContent>
        </Sheet>
        <div className="flex min-w-0 flex-1 flex-col">
          <header className="sticky top-0 z-30 flex h-12 items-center gap-2 border-b bg-background/95 px-3 backdrop-blur-none md:px-6">
            <button type="button" onClick={() => setMobileOpen(true)} className={cn('grid size-8 place-items-center rounded-md hover:bg-muted md:hidden', focusRing)} aria-label="Open navigation"><Menu className="size-4" /></button>
            <div className="min-w-0 flex-1"><Breadcrumbs nav={visible} path={path} onNavigate={go} /></div>
            <button type="button" onClick={() => setSearchOpen(true)} className={cn('flex h-9 items-center gap-2 rounded-lg bg-card px-3 text-sm text-muted-foreground shadow-card hover:text-foreground', focusRing)} aria-label="Search">
              <Search className="size-4" aria-hidden /><span className="hidden sm:inline">Search</span><Kbd className="hidden sm:inline-flex">Ctrl K</Kbd>
            </button>
            {actions}
            {user && (
              <DropdownMenu modal={false}>
                <DropdownMenuTrigger className={cn('flex h-9 items-center gap-2 rounded-lg px-1.5 text-sm hover:bg-muted', focusRing)} aria-label="Account menu">
                  <span aria-hidden className="grid size-6 place-items-center rounded-full bg-primary text-[10px] font-semibold text-primary-foreground">{user.initials}</span><span className="hidden max-w-28 truncate md:inline">{user.name}</span>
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
          <main id="main" className="flex-1 px-4 py-6 md:px-8">{children}</main>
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
      {onCustomizationChange && <NavCustomizer open={editOpen} onOpenChange={setEditOpen} nav={applyNavCustomization(filterNav(nav, { roles }), custom)} value={custom} onChange={onCustomizationChange} onReset={onCustomizationReset} />}
    </TooltipProvider>
  );
}
export { AppShell as AppShellV2 };
