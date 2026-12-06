import * as React from 'react';
import { IconChartAreaLine, IconCreditCard, IconFolders, IconInbox, IconLayoutDashboard, IconUsers } from '@tabler/icons-react';
import { Sidebar, SidebarFooter, SidebarHeader, SidebarItem, SidebarNav, SidebarSection, SidebarToggle, useSidebar } from './Component';

const Count = ({ children }) => <span className="rounded-md bg-foreground/[0.07] px-1.5 py-0.5 text-[10.5px] font-medium leading-none text-muted-foreground tabular-nums">{children}</span>;
function Mark() {
  const { collapsed } = useSidebar();
  return (<div className="flex min-w-0 items-center gap-2.5"><div className="flex size-6 shrink-0 items-center justify-center rounded-[7px] bg-primary text-[12px] font-bold text-primary-foreground">T</div>{!collapsed && <span className="truncate text-[13.5px] font-semibold leading-none">TFRS</span>}</div>);
}
function User() {
  const { collapsed } = useSidebar();
  return (<><div className="flex size-6 shrink-0 items-center justify-center rounded-full bg-muted text-[10px] font-semibold">TR</div>{!collapsed && <div className="min-w-0 flex-1"><div className="truncate text-[12.5px] font-medium leading-tight">Travis</div><div className="truncate text-[11px] leading-tight text-muted-foreground">owner</div></div>}</>);
}
const ic = (I) => <I className="size-[18px]" stroke={1.75} />;
export default function Preview() {
  const [active, setActive] = React.useState('dashboard');
  const items = [['dashboard', 'Dashboard', IconLayoutDashboard], ['analytics', 'Analytics', IconChartAreaLine], ['projects', 'Projects', IconFolders], ['inbox', 'Inbox', IconInbox, '12']];
  return (
    <div className="flex h-[380px] w-full max-w-2xl overflow-hidden rounded-2xl border border-border bg-muted text-left">
      <Sidebar variant="collapsible" width={228} aria-label="Main navigation">
        <SidebarHeader><Mark /><SidebarToggle className="ml-auto" /></SidebarHeader>
        <SidebarNav>
          <SidebarSection label="Workspace">
            {items.map(([id, label, I, b]) => <SidebarItem key={id} icon={ic(I)} active={active === id} badge={b ? <Count>{b}</Count> : undefined} onClick={() => setActive(id)}>{label}</SidebarItem>)}
          </SidebarSection>
          <SidebarSection label="Settings">
            <SidebarItem icon={ic(IconUsers)} active={active === 'members'} onClick={() => setActive('members')}>Members</SidebarItem>
            <SidebarItem icon={ic(IconCreditCard)} active={active === 'billing'} onClick={() => setActive('billing')}>Billing</SidebarItem>
          </SidebarSection>
        </SidebarNav>
        <SidebarFooter><User /></SidebarFooter>
      </Sidebar>
      <div className="flex-1 p-5"><div className="text-sm font-semibold">Overview</div><div className="mt-1 text-xs text-muted-foreground">Click the toggle in the sidebar header to collapse it.</div></div>
    </div>
  );
}
