import * as React from 'react';
import { Boxes, Building2, ClipboardList, FileText, FolderKanban, Gauge, Package, Settings, Truck, Users, Store, ShoppingCart } from 'lucide-react';
import { AppShellV2 } from '@/components/tfrs/shell';
import { Button } from '@/components/ui/button';
import { PageHeader } from '@/components/tfrs/page-header';

// Demo navs. Labels follow the module specs; no customer data.
const TFRS_NAV = [
  { id: 'overview', items: [{ id: 'dashboard', label: 'Dashboard', icon: Gauge, href: '#dashboard' }] },
  { id: 'catalog-g', section: 'Catalog', items: [
    { id: 'catalog', label: 'Parts catalog', icon: Package, children: [
      { id: 'skus', label: 'SKUs', href: '#skus' }, { id: 'products', label: 'Products and families', href: '#products' },
      { id: 'vendors', label: 'Vendors', children: [{ id: 'vendor-list', label: 'All vendors', href: '#vendors' }, { id: 'vendor-terms', label: 'Terms and portals', href: '#terms' }, { id: 'vendor-cost', label: 'Cost and markup', href: '#cost', roles: ['admin'] }] },
    ] },
    { id: 'price-review', label: 'Price review', icon: ClipboardList, badge: 5, href: '#review' },
    { id: 'inventory', label: 'Inventory', icon: Boxes, children: [{ id: 'by-vendor', label: 'By vendor', href: '#by-vendor' }, { id: 'low-stock', label: 'Low stock', badge: 3, href: '#low-stock' }] },
  ] },
  { id: 'buying', section: 'Buying', items: [
    { id: 'procurement', label: 'Procurement', icon: Truck, children: [{ id: 'pos', label: 'Purchase orders', href: '#pos' }, { id: 'receiving', label: 'Receiving', href: '#receiving' }, { id: 'quotes', label: 'Vendor quotes', href: '#vquotes' }] },
  ] },
  { id: 'admin', section: 'Admin', items: [{ id: 'settings', label: 'Settings', icon: Settings, roles: ['admin'], children: [{ id: 'users', label: 'Users and roles', href: '#users' }, { id: 'imports', label: 'Imports', href: '#imports' }] }] },
];
const SUPPLY_NAV = [
  { id: 'store', section: 'TFR Supply', items: [
    { id: 'products-s', label: 'Products', icon: Store, children: [{ id: 'listings', label: 'Listings', href: '#listings' }, { id: 'collections', label: 'Collections', href: '#collections' }] },
    { id: 'orders', label: 'Orders', icon: ShoppingCart, href: '#orders' },
  ] },
];
const PORTAL_NAV = [
  { id: 'portal', items: [{ id: 'home', label: 'Home', icon: Gauge, href: '#home' }, { id: 'builds', label: 'Saved builds', icon: FolderKanban, href: '#builds' }, { id: 'quotes', label: 'Quotes', icon: FileText, children: [{ id: 'open', label: 'Open', href: '#open' }, { id: 'past', label: 'Past', href: '#past' }] }, { id: 'agency', label: 'My agency', icon: Building2, children: [{ id: 'contacts', label: 'Contacts', href: '#contacts' }, { id: 'fleet', label: 'Fleet', href: '#fleet' }] }, { id: 'team', label: 'Team', icon: Users, roles: ['buyer'], href: '#team' }] },
];

export function ShellDemo({ variant = 'hub', roles = ['admin'] }) {
  const [ws, setWs] = React.useState('tfrs');
  const [active, setActive] = React.useState(variant === 'portal' ? 'open' : 'skus');
  const [custom, setCustom] = React.useState({});
  const nav = variant === 'portal' ? PORTAL_NAV : ws === 'tfrs' ? TFRS_NAV : SUPPLY_NAV;
  const workspaces = variant === 'portal' ? null : [{ id: 'tfrs', name: 'TFRS', short: 'TF' }, { id: 'supply', name: 'TFRSupply', short: 'TS' }];
  return (
    <AppShellV2 workspaces={workspaces} workspaceId={ws} onWorkspaceChange={(id) => { setWs(id); setActive(id === 'tfrs' ? 'skus' : 'listings'); }}
      nav={nav} activeId={active} onNavigate={(id) => setActive(id)} product={variant === 'portal' ? 'Agency portal' : 'Hub'} roles={roles}
      customization={custom} onCustomizationChange={setCustom} onCustomizationReset={() => setCustom({})}
      user={{ name: 'Sample User', initials: 'SU', role: variant === 'portal' ? 'Agency buyer' : 'Admin' }} topbar={<span className="text-sm text-muted-foreground">{variant === 'portal' ? 'Agency portal' : ws === 'tfrs' ? 'TFRS' : 'TFRSupply'} / <span className="text-foreground">{active}</span></span>}>
      <PageHeader title="Nested sidebar" description="Collapse the sidebar to icons and hover a menu to open its flyout. Use Customize menu to hide or reorder items. Press Ctrl K to search pages." />
      <ul className="mt-6 max-w-2xl divide-y rounded-md border bg-card text-sm">
        {['Menus open and close with the arrow keys; Right opens, Left closes.', 'Cost and markup, and Settings, only show for the admin role.', 'The workspace rail switches the whole menu.', 'At 390 px the menu opens as a drawer.'].map((t) => <li key={t} className="px-4 py-3">{t}</li>)}
      </ul>
      <div className="mt-6"><Button variant="outline" size="sm" onClick={() => setCustom({})}>Reset menu</Button></div>
    </AppShellV2>
  );
}
