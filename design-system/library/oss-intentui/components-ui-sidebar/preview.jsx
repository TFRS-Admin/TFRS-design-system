import { SidebarProvider, Sidebar, SidebarHeader, SidebarContent, SidebarSection, SidebarItem, SidebarLabel, SidebarInset, SidebarTrigger } from './Component';

export default function Preview() {
  return (
    <div className="h-72 w-full overflow-hidden rounded-lg border" style={{ transform: 'translateZ(0)' }}>
      <SidebarProvider>
        <Sidebar collapsible="none">
          <SidebarHeader><span className="font-medium">Acme</span></SidebarHeader>
          <SidebarContent>
            <SidebarSection title="Menu">
              <SidebarItem isCurrent href="#"><SidebarLabel>Overview</SidebarLabel></SidebarItem>
              <SidebarItem href="#"><SidebarLabel>Orders</SidebarLabel></SidebarItem>
              <SidebarItem href="#"><SidebarLabel>Settings</SidebarLabel></SidebarItem>
            </SidebarSection>
          </SidebarContent>
        </Sidebar>
        <SidebarInset><div className="p-4"><SidebarTrigger /> Page content</div></SidebarInset>
      </SidebarProvider>
    </div>
  );
}
