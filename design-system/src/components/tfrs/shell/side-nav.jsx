import * as React from 'react';
import { ChevronRight } from 'lucide-react';
import { cn } from '@/lib/utils';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { Tooltip, TooltipContent, TooltipTrigger } from '@/components/ui/tooltip';
import { ancestorIds } from './nav-utils';

// Classic nested sidebar (GHL style): groups > top-level menus > collapsible sub menus (bottom level).
// Expanded: sub menus open inline. Collapsed to icons: a menu with children opens a flyout panel.
// Arrow keys move between links; Right opens a menu, Left closes it, Home/End jump.

const rowBase = 'relative flex w-full items-center gap-3 rounded-md text-sm text-sidebar-foreground outline-none transition-colors hover:bg-sidebar-accent hover:text-sidebar-accent-foreground focus-visible:ring-2 focus-visible:ring-sidebar-ring';
const activeCls = 'bg-sidebar-accent font-medium text-sidebar-accent-foreground before:absolute before:inset-y-1.5 before:left-0 before:w-[3px] before:rounded-full before:bg-sidebar-primary';

function Badge({ value, collapsed }) {
  if (value == null) return null;
  if (collapsed) return <span aria-hidden className="absolute right-1.5 top-1 size-2 rounded-full bg-sidebar-primary" />;
  return <span className="num ml-auto rounded-full bg-sidebar-primary px-1.5 text-[11px] font-semibold text-sidebar-primary-foreground">{value}</span>;
}

function Leaf({ item, depth, activeId, onNavigate, collapsed, inFlyout }) {
  const active = item.id === activeId; const Icon = item.icon;
  return (
    <a href={item.href ?? '#'} data-nav-item aria-current={active ? 'page' : undefined}
      onClick={(e) => { if (onNavigate) { e.preventDefault(); onNavigate(item.id, item); } }}
      className={cn(rowBase, 'h-9', active && activeCls, collapsed && !inFlyout ? 'justify-center px-0' : depth === 0 ? 'px-3' : 'pr-3', !collapsed && depth === 1 && 'pl-9', !collapsed && depth === 2 && 'pl-12', inFlyout && depth === 1 && 'pl-3', inFlyout && depth === 2 && 'pl-6')}>
      {Icon && depth === 0 && <Icon className={cn('size-4 shrink-0', active && 'text-sidebar-primary')} aria-hidden />}
      {collapsed && !inFlyout ? <span className="sr-only">{item.label}</span> : <span className="truncate">{item.label}</span>}
      <Badge value={item.badge} collapsed={collapsed && !inFlyout} />
    </a>
  );
}

function Branch({ item, depth, activeId, onNavigate, collapsed, inFlyout, open, setOpen }) {
  const Icon = item.icon; const isOpen = open.has(item.id); const regionId = `nav-${item.id}`;
  const hasActive = ancestorIds([{ items: [item] }], activeId).length > 0 || item.id === activeId;
  return (
    <>
      <button type="button" data-nav-item aria-expanded={isOpen} aria-controls={regionId} onClick={() => setOpen(item.id, !isOpen)}
        className={cn(rowBase, 'h-9', depth === 0 ? 'px-3' : depth === 1 ? 'pl-9 pr-3' : 'pl-12 pr-3', inFlyout && (depth === 1 ? 'pl-3' : 'pl-6'), hasActive && !isOpen && 'text-sidebar-accent-foreground')}>
        {Icon && depth === 0 && <Icon className={cn('size-4 shrink-0', hasActive && 'text-sidebar-primary')} aria-hidden />}
        <span className="truncate">{item.label}</span>
        <Badge value={item.badge} />
        <ChevronRight aria-hidden className={cn('size-3.5 shrink-0 transition-transform motion-reduce:transition-none', item.badge == null && 'ml-auto', isOpen && 'rotate-90')} />
      </button>
      <ul id={regionId} hidden={!isOpen} className={cn('grid gap-0.5', depth === 0 && !inFlyout && 'mt-0.5')}>
        {isOpen && item.children.map((c) => <Node key={c.id} item={c} depth={depth + 1} activeId={activeId} onNavigate={onNavigate} collapsed={collapsed} inFlyout={inFlyout} open={open} setOpen={setOpen} />)}
      </ul>
    </>
  );
}

function Flyout({ item, activeId, onNavigate, collapsed, open, setOpen }) {
  const [pop, setPop] = React.useState(false); const timer = React.useRef(0); const Icon = item.icon;
  const hasActive = ancestorIds([{ items: [item] }], activeId).length > 0;
  const enter = () => { clearTimeout(timer.current); setPop(true); };
  const leave = () => { clearTimeout(timer.current); timer.current = setTimeout(() => setPop(false), 140); };
  React.useEffect(() => () => clearTimeout(timer.current), []);
  return (
    <Popover open={pop} onOpenChange={setPop}>
      <PopoverTrigger asChild>
        <button type="button" data-nav-item aria-haspopup="menu" aria-expanded={pop} aria-label={item.label} onMouseEnter={enter} onMouseLeave={leave}
          className={cn(rowBase, 'h-9 justify-center px-0', hasActive && activeCls)}>
          {Icon && <Icon className={cn('size-4 shrink-0', hasActive && 'text-sidebar-primary')} aria-hidden />}
          <Badge value={item.badge} collapsed />
        </button>
      </PopoverTrigger>
      <PopoverContent side="right" align="start" sideOffset={8} onMouseEnter={enter} onMouseLeave={leave} onOpenAutoFocus={(e) => e.preventDefault()}
        className="w-60 border-sidebar-border bg-sidebar p-2 text-sidebar-foreground">
        <p className="px-3 pb-1.5 pt-1 text-sm font-semibold text-sidebar-accent-foreground">{item.label}</p>
        <ul className="grid gap-0.5">
          {item.children.map((c) => <Node key={c.id} item={c} depth={1} activeId={activeId} collapsed={false} inFlyout open={open} setOpen={setOpen}
            onNavigate={(id, it) => { setPop(false); onNavigate?.(id, it); }} />)}
        </ul>
      </PopoverContent>
    </Popover>
  );
}

function Node(props) {
  const { item, depth, collapsed, inFlyout } = props;
  const has = item.children?.length > 0;
  let body;
  if (!has) body = <Leaf {...props} />;
  else if (collapsed && !inFlyout && depth === 0) body = <Flyout {...props} />;
  else body = <Branch {...props} />;
  if (collapsed && !inFlyout && !has) {
    return <li>{<Tooltip><TooltipTrigger asChild>{body}</TooltipTrigger><TooltipContent side="right">{item.label}{item.badge != null && ` (${item.badge})`}</TooltipContent></Tooltip>}</li>;
  }
  if (collapsed && !inFlyout && has && depth === 0) return <li>{body}</li>;
  return <li>{body}</li>;
}

export function SideNav({ nav, activeId, onNavigate, collapsed = false, label = 'Main', className }) {
  const [openIds, setOpenIds] = React.useState(() => new Set(ancestorIds(nav, activeId)));
  React.useEffect(() => { setOpenIds((s) => new Set([...s, ...ancestorIds(nav, activeId)])); }, [activeId]);
  const setOpen = React.useCallback((id, v) => setOpenIds((s) => { const n = new Set(s); v ? n.add(id) : n.delete(id); return n; }), []);
  const ref = React.useRef(null);
  const onKeyDown = (e) => {
    const t = e.target; if (!(t instanceof HTMLElement) || !t.hasAttribute('data-nav-item')) return;
    const items = [...ref.current.querySelectorAll('[data-nav-item]')]; const i = items.indexOf(t); let n = -1;
    if (e.key === 'ArrowDown') n = Math.min(items.length - 1, i + 1);
    else if (e.key === 'ArrowUp') n = Math.max(0, i - 1);
    else if (e.key === 'Home') n = 0; else if (e.key === 'End') n = items.length - 1;
    else if (e.key === 'ArrowRight' && t.getAttribute('aria-expanded') === 'false') { t.click(); e.preventDefault(); return; }
    else if (e.key === 'ArrowLeft' && t.getAttribute('aria-expanded') === 'true') { t.click(); e.preventDefault(); return; }
    if (n >= 0) { e.preventDefault(); items[n].focus(); }
  };
  return (
    <nav ref={ref} aria-label={label} onKeyDown={onKeyDown} className={cn('flex-1 overflow-y-auto px-2 py-3', className)}>
      {nav.map((g) => (
        <div key={g.id} className="mb-4" role="group" aria-label={g.section || undefined}>
          {g.section && !collapsed && <p className="px-3 pb-1.5 text-[11px] font-semibold uppercase tracking-[0.12em] text-sidebar-foreground/70">{g.section}</p>}
          {g.section && collapsed && <div aria-hidden className="mx-3 mb-2 border-t border-sidebar-border" />}
          <ul className="grid gap-0.5">
            {g.items.map((it) => <Node key={it.id} item={it} depth={0} activeId={activeId} onNavigate={onNavigate} collapsed={collapsed} open={openIds} setOpen={setOpen} />)}
          </ul>
        </div>
      ))}
    </nav>
  );
}
