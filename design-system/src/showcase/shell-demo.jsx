import * as React from 'react';
import { BarChart3, Boxes, Building2, ClipboardList, FileText, FolderKanban, Gauge, Landmark, List, Package, Plus, Rocket, Settings, ShoppingCart, Store, Truck, Users, Calendar, MessageSquare, Tags, Upload, Layers, Contact, MapPin } from 'lucide-react';
import { AppShell } from '@/components/tfrs/shell';
import { Button } from '@/components/ui/button';
import { PageHeader } from '@/components/tfrs/page-header';

// Demo navs. Labels follow the module specs; no customer data. Same layout as the GHL sub-account menu Travis picked:
// sections on the left, each opening a panel of items, items may expand again, settings sits under a divider.
const HUB_NAV = [
  { id: 'main', items: [
    { id: 'dashboard', label: 'Dashboard', icon: Gauge, href: '#dashboard' },
    { id: 'catalog', label: 'Catalog', icon: Package, children: [
      { id: 'skus', label: 'SKUs', icon: List, href: '#skus' },
      { id: 'products', label: 'Products and families', icon: Layers, href: '#products' },
      { id: 'vendors', label: 'Vendors', icon: Store, children: [{ id: 'vendor-list', label: 'All vendors', href: '#vendors' }, { id: 'vendor-terms', label: 'Terms and portals', href: '#terms' }, { id: 'vendor-cost', label: 'Cost and markup', href: '#cost', roles: ['admin'] }] },
      { id: 'price-review', label: 'Price review', icon: ClipboardList, badge: 5, href: '#review' },
    ] },
    { id: 'inventory', label: 'Inventory', icon: Boxes, children: [{ id: 'by-vendor', label: 'By vendor', icon: Tags, href: '#by-vendor' }, { id: 'low-stock', label: 'Low stock', icon: Boxes, badge: 3, href: '#low-stock' }] },
    { id: 'procurement', label: 'Procurement', icon: Truck, children: [{ id: 'pos', label: 'Purchase orders', icon: FileText, href: '#pos' }, { id: 'receiving', label: 'Receiving', icon: Truck, href: '#receiving' }, { id: 'quotes', label: 'Vendor quotes', icon: MessageSquare, href: '#vquotes' }] },
    { id: 'imports', label: 'Imports', icon: Upload, href: '#imports' },
    { id: 'reporting', label: 'Reporting', icon: BarChart3, children: [{ id: 'sales-rep', label: 'Price changes', href: '#price-changes' }, { id: 'stock-rep', label: 'Stock value', roles: ['admin'], href: '#stock-value' }] },
  ] },
  { id: 'footer', items: [{ id: 'settings', label: 'Settings', icon: Settings, roles: ['admin'], children: [{ id: 'users', label: 'Users and roles', icon: Users, href: '#users' }, { id: 'fields', label: 'Custom fields', href: '#fields' }] }] },
];
const CLIENT_NAV = [
  { id: 'main', items: [
    { id: 'dashboard', label: 'Dashboard', icon: Gauge, href: '#dashboard' },
    { id: 'crm', label: 'Clients', icon: Contact, children: [
      { id: 'municipalities', label: 'Municipalities', icon: Landmark, href: '#municipalities' },
      { id: 'agencies', label: 'Agencies', icon: Building2, children: [{ id: 'agency-list', label: 'Agency list', href: '#agencies' }, { id: 'fleet', label: 'Fleet', href: '#fleet' }] },
      { id: 'contacts', label: 'Contacts', icon: Users, href: '#contacts' },
      { id: 'counties', label: 'Counties', icon: MapPin, href: '#counties' },
    ] },
    { id: 'schedule', label: 'Calendars', icon: Calendar, href: '#calendars' },
  ] },
  { id: 'footer', items: [{ id: 'settings', label: 'Settings', icon: Settings, href: '#settings' }] },
];
const PORTAL_NAV = [
  { id: 'main', items: [
    { id: 'home', label: 'Home', icon: Gauge, href: '#home' }, { id: 'builds', label: 'Saved builds', icon: FolderKanban, href: '#builds' },
    { id: 'quotes', label: 'Quotes', icon: FileText, children: [{ id: 'open', label: 'Open', icon: FileText, href: '#open' }, { id: 'past', label: 'Past', icon: FileText, href: '#past' }] },
    { id: 'agency', label: 'My agency', icon: Building2, children: [{ id: 'my-contacts', label: 'Contacts', icon: Users, href: '#contacts' }, { id: 'my-fleet', label: 'Fleet', icon: Truck, href: '#fleet' }] },
    { id: 'team', label: 'Team', icon: Users, roles: ['buyer'], href: '#team' },
  ] },
];
const SUPPLY_NAV = [{ id: 'main', items: [
  { id: 'products-s', label: 'Products', icon: Store, children: [{ id: 'listings', label: 'Listings', icon: List, href: '#listings' }, { id: 'collections', label: 'Collections', icon: Layers, href: '#collections' }] },
  { id: 'orders', label: 'Orders', icon: ShoppingCart, href: '#orders' },
] }];

export function ShellDemo({ variant = 'hub', roles = ['admin'] }) {
  const [ws, setWs] = React.useState('hub');
  const [active, setActive] = React.useState(variant === 'portal' ? 'open' : 'skus');
  const [custom, setCustom] = React.useState({ pins: variant === 'portal' ? [] : ['price-review', 'by-vendor'] });
  const nav = variant === 'portal' ? PORTAL_NAV : ws === 'hub' ? HUB_NAV : ws === 'client' ? CLIENT_NAV : SUPPLY_NAV;
  const workspaces = variant === 'portal' ? null : [{ id: 'hub', name: 'Vendor and Catalog Hub', short: 'VC' }, { id: 'client', name: 'Client Hub', short: 'CH' }, { id: 'supply', name: 'TFRSupply', short: 'TS' }];
  const first = { hub: 'skus', client: 'municipalities', supply: 'listings' };
  return (
    <AppShell workspaces={workspaces} agency={{ short: 'TF', name: 'Texas First Response' }} workspaceId={ws} onWorkspaceChange={(id) => { setWs(id); setActive(first[id]); }}
      nav={nav} activeId={active} onNavigate={(id) => setActive(id)} product={variant === 'portal' ? 'Agency portal' : 'Hub'} roles={roles}
      launchpad={variant === 'portal' ? undefined : { id: 'launchpad', label: 'Launchpad', icon: Rocket, progress: 40 }}
      quickActions={variant === 'portal' ? undefined : [{ id: 'new-sku', label: 'New SKU', icon: Plus }, { id: 'new-po', label: 'New purchase order', icon: Plus }]}
      initialRecents={variant === 'portal' ? [] : ['vendor-list', 'pos']}
      customization={custom} onCustomizationChange={setCustom} onCustomizationReset={() => setCustom({})}
      user={{ name: 'Sample User', initials: 'SU', role: variant === 'portal' ? 'Agency buyer' : 'Admin' }}>
      <PageHeader title="Nested sidebar" description="Click a section to open its panel. Pin items to Recents, collapse to icons, rename or reorder with Customize menu. Every crumb at the top is a menu. Press Ctrl K to search." />
      <ul className="mt-6 max-w-2xl divide-y rounded-md border bg-card text-sm">
        {['Sections open a panel beside the menu; items with a chevron open in place.', 'Cost and markup, and Settings, only show for the admin role.', 'The far-left rail switches between the hubs.', 'At 390 px the menu opens as a drawer.'].map((t) => <li key={t} className="px-4 py-3">{t}</li>)}
      </ul>
      <div className="mt-6"><Button variant="outline" size="sm" onClick={() => setCustom({})}>Reset menu</Button></div>
    </AppShell>
  );
}
