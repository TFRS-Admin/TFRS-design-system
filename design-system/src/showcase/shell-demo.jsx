import * as React from 'react';
import { BarChart3, Boxes, Building2, ClipboardList, FileText, FolderKanban, Gauge, Landmark, List, Package, Plus, Rocket, Settings, ShoppingCart, Store, Truck, Users, Calendar, MessageSquare, Tags, Upload, Layers, Contact, MapPin, Factory, Car, Plug } from 'lucide-react';
import { AppShell } from '@/components/tfrs/shell';
import { Button } from '@/components/ui/button';
import { ListPage } from '@/components/tfrs/templates';

// Demo navs. Labels follow the module specs; no customer data. Same layout as the GHL sub-account menu Travis picked:
// sections on the left, each opening a panel of items, items may expand again, settings sits under a divider.
const HUB_NAV = [
  { id: 'main', items: [
    { id: 'dashboard', label: 'Dashboard', icon: Gauge, href: '#dashboard' },
    { id: 'catalog', label: 'Catalog', icon: Package, children: [
      { id: 'parts', label: 'Parts', icon: List, children: [
        { id: 'skus', label: 'Parts (SKUs)', icon: List, href: '#skus' },
        { id: 'bundles', label: 'Bundles', icon: Boxes, href: '#bundles' },
        { id: 'content', label: 'Product content', icon: FileText, href: '#content' },
      ] },
      { id: 'families', label: 'Products', icon: Layers, children: [
        { id: 'products', label: 'Products and families', href: '#products' },
        { id: 'categories', label: 'Categories', href: '#categories' },
        { id: 'manufacturers', label: 'Manufacturers', href: '#manufacturers' },
        { id: 'fitment', label: 'Vehicle fitment', href: '#fitment' },
      ] },
    ] },
    { id: 'vendors', label: 'Vendors', icon: Store, children: [
      { id: 'directory', label: 'Directory', icon: Store, children: [
        { id: 'vendor-list', label: 'All vendors', href: '#vendors' },
        { id: 'distributors', label: 'Distributors', href: '#distributors' },
        { id: 'vendor-terms', label: 'Terms and portals', href: '#terms' },
      ] },
      { id: 'price-lists', label: 'Price lists', icon: Upload, children: [{ id: 'price-upload', label: 'Upload a list', href: '#upload' }, { id: 'price-history', label: 'Import history', href: '#import-history' }, { id: 'price-review', label: 'Price review', badge: 5, href: '#review' }] },
    ] },
    { id: 'inventory', label: 'Inventory', icon: Boxes, children: [{ id: 'stock', label: 'Stock', icon: Tags, children: [{ id: 'by-vendor', label: 'Parts by vendor', href: '#by-vendor' }] }, { id: 'adjust', label: 'Adjustments', icon: ClipboardList, href: '#adjustments' }] },
    { id: 'purchasing', label: 'Purchasing', icon: Truck, children: [{ id: 'orders-g', label: 'Orders', icon: FileText, children: [{ id: 'pos', label: 'Purchase orders', href: '#pos' }, { id: 'receiving', label: 'Receiving', href: '#receiving' }] }, { id: 'quotes', label: 'Vendor quotes', icon: MessageSquare, href: '#vquotes' }, { id: 'vendor-mail', label: 'Vendor alerts', icon: Truck, children: [{ id: 'all-alerts', label: 'All alerts', badge: 10, href: '#alerts' }, { id: 'backorders', label: 'Backorders and delays', badge: 1, href: '#backorders' }, { id: 'unmatched', label: 'Unmatched', badge: 2, href: '#unmatched' }, { id: 'shipments', label: 'Shipments and tracking', badge: 4, href: '#shipments' }, { id: 'confirmations', label: 'Order confirmations', href: '#confirmations' }, { id: 'price-changes', label: 'Price changes', href: '#price-changes' }, { id: 'vendor-invoices', label: 'Vendor invoices', roles: ['admin'], badge: 3, href: '#vinvoices' }, { id: 'other-notices', label: 'Other notices', href: '#other' }] }] },
    { id: 'sync', label: 'Connections', icon: Plug, roles: ['admin'], children: [{ id: 'feed', label: 'Catalog feed', href: '#feed' }, { id: 'shopify', label: 'Shopify store', href: '#shopify' }, { id: 'qbo', label: 'QuickBooks items', href: '#qbo' }] },
  ] },
  { id: 'footer', items: [{ id: 'settings', label: 'Settings', icon: Settings, roles: ['admin'], children: [{ id: 'users', label: 'Users and roles', icon: Users, href: '#users' }, { id: 'vendor-cost', label: 'Cost and markup', icon: BarChart3, href: '#cost' }, { id: 'audit', label: 'Audit log', icon: ClipboardList, href: '#audit' }] }] },
];
const CLIENT_NAV = [
  { id: 'main', items: [
    { id: 'dashboard', label: 'Dashboard', icon: Gauge, href: '#dashboard' },
    { id: 'crm', label: 'Clients', icon: Contact, children: [
      { id: 'states', label: 'States', icon: MapPin, href: '#states' }, { id: 'counties', label: 'Counties', icon: MapPin, href: '#counties' },
      { id: 'municipalities', label: 'Municipalities', icon: Landmark, href: '#municipalities' }, { id: 'agencies', label: 'Agencies', icon: Building2, href: '#agencies' },
      { id: 'companies', label: 'Companies', icon: Building2, href: '#companies' }, { id: 'contacts', label: 'Contacts', icon: Users, href: '#contacts' },
    ] },
    { id: 'fleet-s', label: 'Fleet', icon: Truck, children: [{ id: 'units', label: 'Vehicles', href: '#units' }, { id: 'equipment', label: 'Installed equipment', href: '#equipment' }, { id: 'fleet-imports', label: 'Fleet imports', href: '#fleet-imports' }] },
    { id: 'intel', label: 'Intelligence', icon: Rocket, children: [{ id: 'intel-review', label: 'Review queue', badge: 8, href: '#intel-review' }, { id: 'intel-sources', label: 'Sources', href: '#sources' }, { id: 'web-visits', label: 'Website visits', href: '#visits' }] },
    { id: 'access', label: 'Portal access', icon: Users, children: [{ id: 'accounts', label: 'Accounts', href: '#accounts' }, { id: 'invites', label: 'Invitations', href: '#invitations' }, { id: 'requests', label: 'Client requests', href: '#requests' }] },
  ] },
  { id: 'footer', items: [{ id: 'settings', label: 'Settings', icon: Settings, children: [{ id: 'fields', label: 'Custom fields', href: '#fields' }, { id: 'ghl', label: 'GoHighLevel sync', href: '#ghl' }] }] },
];
const PORTAL_NAV = [
  { id: 'main', items: [
    { id: 'home', label: 'Home', icon: Gauge, href: '#home' }, { id: 'builds', label: 'Saved builds', icon: FolderKanban, href: '#builds' },
    { id: 'quotes', label: 'Quotes', icon: FileText, children: [{ id: 'open', label: 'Open', icon: FileText, href: '#open' }, { id: 'past', label: 'Past', icon: FileText, href: '#past' }] },
    { id: 'agency', label: 'My agency', icon: Building2, children: [{ id: 'my-contacts', label: 'Contacts', icon: Users, href: '#contacts' }, { id: 'my-fleet', label: 'Fleet', icon: Truck, href: '#fleet' }, { id: 'my-equipment', label: 'Equipment', icon: Package, href: '#equipment' }] },
    { id: 'configurator', label: 'Configurator', icon: Car, href: '#configurator' },
    { id: 'my-requests', label: 'Requests', icon: MessageSquare, href: '#requests' },
    { id: 'team', label: 'Team', icon: Users, roles: ['buyer'], href: '#team' },
  ] },
];
const SUPPLY_NAV = [{ id: 'main', items: [
  { id: 'products-s', label: 'Products', icon: Store, children: [{ id: 'listings', label: 'Listings', icon: List, href: '#listings' }, { id: 'collections', label: 'Collections', icon: Layers, href: '#collections' }] },
  { id: 'orders', label: 'Orders', icon: ShoppingCart, href: '#orders' },
] }];

// What needs a person today, and the actions staff reach for most, per workspace. Counts are placeholders in the demo.
const EXTRAS = {
  hub: { attention: [{ id: 'backorders', label: 'Backorders and delays', icon: Truck, badge: 1, href: '#backorders' }, { id: 'unmatched', label: 'Unmatched alerts', icon: MessageSquare, badge: 2, href: '#unmatched' }, { id: 'vendor-invoices', label: 'Invoices awaiting match', icon: FileText, badge: 3, roles: ['admin'], href: '#vinvoices' }, { id: 'shipments', label: 'Shipments this week', icon: Truck, badge: 4, href: '#shipments' }, { id: 'price-review', label: 'Price review', icon: Upload, badge: 5, href: '#review' }],
    quick: [{ id: 'new-sku', label: 'New SKU', icon: Plus }, { id: 'upload-list', label: 'Upload a price list', icon: Upload }, { id: 'new-po', label: 'New purchase order', icon: Plus }, { id: 'new-bundle', label: 'New bundle', icon: Boxes }] },
  client: { attention: [{ id: 'intel-review', label: 'Review queue', icon: Rocket, badge: 8, href: '#intel-review' }, { id: 'requests', label: 'Client requests', icon: MessageSquare, badge: 2, href: '#requests' }],
    quick: [{ id: 'new-agency', label: 'New agency', icon: Building2 }, { id: 'new-contact', label: 'New contact', icon: Users }, { id: 'invite', label: 'Invite to portal', icon: Plus }] },
  supply: { attention: [{ id: 'orders', label: 'Orders to ship', icon: ShoppingCart, badge: 4, href: '#orders' }],
    quick: [{ id: 'new-listing', label: 'New listing', icon: Plus }] },
};

/** The shell the logged-in website portal and the configurator both use: same chrome, nav and brand layer. */
export function FamilyShell({ active, actions, children, collapsed = false }) {
  const [custom, setCustom] = React.useState({ pins: ['configurator'] });
  return (
    <AppShell nav={PORTAL_NAV} activeId={active} roles={['buyer']} product="Agency portal" defaultCollapsed={collapsed} initialRecents={['open']}
      customization={custom} onCustomizationChange={setCustom} onCustomizationReset={() => setCustom({})}
      user={{ name: 'Sample Buyer', initials: 'SB', role: 'Agency buyer' }} actions={actions}>{children}</AppShell>
  );
}

export function ShellDemo({ variant = 'hub', roles = ['admin'], actions, sidebarTone = typeof location !== 'undefined' && location.search.includes('tone=dark') ? 'dark' : 'light' }) {
  const [ws, setWs] = React.useState('hub');
  const [active, setActive] = React.useState(variant === 'portal' ? 'open' : 'skus');
  const [custom, setCustom] = React.useState({ pins: variant === 'portal' ? [] : ['by-vendor', 'pos', 'skus'] });
  const nav = variant === 'portal' ? PORTAL_NAV : ws === 'hub' ? HUB_NAV : ws === 'client' ? CLIENT_NAV : SUPPLY_NAV;
  const workspaces = variant === 'portal' ? null : [{ id: 'hub', name: 'Vendor and Catalog Hub', short: 'VC' }, { id: 'client', name: 'Client Hub', short: 'CH', roles: ['admin', 'leadership'] }, { id: 'supply', name: 'TFRSupply', short: 'TS' }];
  const first = { hub: 'skus', client: 'municipalities', supply: 'listings' };
  return (
    <AppShell workspaces={workspaces} agency={{ short: 'TF', name: 'Texas First Response' }} workspaceId={ws} onWorkspaceChange={(id) => { setWs(id); setActive(first[id]); }}
      sidebarTone={sidebarTone} nav={nav} activeId={active} onNavigate={(id) => setActive(id)} product={variant === 'portal' ? 'Agency portal' : 'Hub'} roles={roles}
      attention={variant === 'portal' ? undefined : EXTRAS[ws].attention}
      quickActions={variant === 'portal' ? [{ id: 'new-build', label: 'Start a new build', icon: Plus }, { id: 'ask', label: 'Ask for a quote', icon: MessageSquare }] : EXTRAS[ws].quick}
      initialRecents={variant === 'portal' ? [] : ['vendor-list', 'categories']}
      customization={custom} onCustomizationChange={setCustom} onCustomizationReset={() => setCustom({})}
      user={{ name: 'Sample User', initials: 'SU', role: variant === 'portal' ? 'Agency buyer' : 'Admin' }} actions={actions}>
      <ListPage title="Nested sidebar" description="Click a section to open its panel; groups inside it open and close in place. Pin items to Recents, collapse to icons, rename or reorder with Customize menu. Every crumb at the top is a menu. Press Ctrl K to search.">
      <ul className="mt-6 max-w-2xl divide-y rounded-xl bg-card text-sm shadow-card">
        {['Three levels: section, group, page. Sections open a panel beside the menu; groups open in place.', 'Cost and markup, and Settings, only show for the admin role.', 'The far-left rail switches between the hubs.', 'At 390 px the menu opens as a drawer.'].map((t) => <li key={t} className="px-4 py-3">{t}</li>)}
      </ul>
      <div className="mt-6"><Button variant="outline" size="sm" onClick={() => setCustom({})}>Reset menu</Button></div>
      </ListPage>
    </AppShell>
  );
}
