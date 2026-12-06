import * as React from 'react';
import { Search, Inbox, Truck, Check, Pencil, Upload, Boxes } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Field } from '@/components/ui/field';
import { Label } from '@/components/ui/label';
import { Checkbox } from '@/components/ui/checkbox';
import { Switch } from '@/components/ui/switch';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Combobox } from '@/components/ui/combobox';
import { MultiSelect } from '@/components/ui/multi-select';
import { DatePicker, DateRangePicker } from '@/components/ui/date-picker';
import { Calendar } from '@/components/ui/calendar';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Alert } from '@/components/ui/alert';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { Progress } from '@/components/ui/progress';
import { Skeleton } from '@/components/ui/skeleton';
import { Kbd } from '@/components/ui/kbd';
import { Separator } from '@/components/ui/separator';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { Tooltip, TooltipContent, TooltipTrigger } from '@/components/ui/tooltip';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle, AlertDialogTrigger } from '@/components/ui/alert-dialog';
import { Sheet, SheetContent, SheetDescription, SheetHeader, SheetTitle, SheetTrigger } from '@/components/ui/sheet';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuSeparator, DropdownMenuTrigger } from '@/components/ui/dropdown-menu';
import { Command, CommandEmpty, CommandGroup, CommandInput, CommandItem, CommandList, CommandShortcut } from '@/components/ui/command';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { DataTable, SortHeader } from '@/components/ui/data-table';
import { Toaster, toast } from '@/components/ui/sonner';
import { ActivityTimeline } from '@/components/tfrs/activity-timeline';
import { ApprovalQueue } from '@/components/tfrs/approval-queue';
import { Board } from '@/components/tfrs/board';
import { Chart } from '@/components/tfrs/chart';
import { ChoiceCardGroup } from '@/components/tfrs/choice-card';
import { StageViewer, OptionCard, CompactCheckRow, ChipModal, FlashPatternPreview } from '@/components/tfrs/configurator-kit';
import { DocumentGrid } from '@/components/tfrs/document-grid';
import { EmptyState } from '@/components/tfrs/empty-state';
import { ErrorState } from '@/components/tfrs/error-state';
import { FeatureGrid } from '@/components/tfrs/feature-grid';
import { FileDropzone } from '@/components/tfrs/file-dropzone';
import { FilterBar } from '@/components/tfrs/filter-bar';
import { MetricsBar, TrendChart, BarList } from '@/components/tfrs/insights';
import { LineItemEditor, QuoteSummary, InstantQuote } from '@/components/tfrs/line-items';
import { LogoCloud } from '@/components/tfrs/logo-cloud';
import { MediaGrid } from '@/components/tfrs/media-grid';
import { NotificationInbox } from '@/components/tfrs/notification-inbox';
import { PageHeader } from '@/components/tfrs/page-header';
import { PriceDelta, DiffField, money } from '@/components/tfrs/price-delta';
import { QuoteRequest } from '@/components/tfrs/quote-request';
import { RequestInspector } from '@/components/tfrs/request-inspector';
import { SignInCard, MfaCard, ResetPasswordCard } from '@/components/tfrs/sign-in';
import { StatCard, StatCardGroup, Sparkline } from '@/components/tfrs/stat-card';
import { StatusBadge } from '@/components/tfrs/status-badge';
import { Stepper } from '@/components/tfrs/stepper';
import { TagInput } from '@/components/tfrs/tag-input';
import { TreeBrowser } from '@/components/tfrs/tree-browser';
import { ListPage, RecordPage, BoardPage } from '@/components/tfrs/templates';
import { cn } from '@/lib/utils';
import { SKUS, QUEUE } from './data';

/* ---- sample data (demo only, no real customers) ---- */
const COLUMNS = [
  { id: 'name', label: 'Part', type: 'text' }, { id: 'sku', label: 'SKU', type: 'text', width: 'minmax(9rem,1fr)' },
  { id: 'qty', label: 'On hand', type: 'number', sum: true, width: '7rem' }, { id: 'sell', label: 'Sell price', type: 'money', width: '8rem' },
  { id: 'stock', label: 'Stock', type: 'status', options: ['in_stock', 'low_stock', 'out_of_stock'], width: '9rem' },
];
const GROUPS = [
  { id: 'whelen', name: 'Whelen', color: 'navy', rows: [{ id: 'a', name: 'Liberty II 48" LED lightbar', sku: 'WHE-LIBERTY2-48', qty: 4, sell: 2730, stock: 'in_stock' }, { id: 'b', name: 'ION T-Series surface mount, amber', sku: 'WHE-ION-TS', qty: 18, sell: 120.25, stock: 'in_stock' }] },
  { id: 'fedsig', name: 'Federal Signal', color: 'gold', rows: [{ id: 'c', name: 'PathFinder siren / light controller', sku: 'FSG-PATHFINDER', qty: 2, sell: 1365.63, stock: 'low_stock' }] },
  { id: 'havis', name: 'Havis', color: 'red', rows: [{ id: 'd', name: 'Vehicle-specific console, Tahoe 2021+', sku: 'HAV-C-VS-1012', qty: 0, sell: 640, stock: 'out_of_stock' }] },
];
const CATALOG = [
  { sku: 'WHE-LIBERTY2-48', name: 'Liberty II 48" LED lightbar, red/blue', price: 2730 }, { sku: 'FSG-PATHFINDER', name: 'PathFinder siren / light controller', price: 1365.63 },
  { sku: 'SET-PK0400', name: 'PK0400 push bumper, Explorer PIU', price: 581.25 }, { sku: 'CGX-CARGORAXX', name: 'CargoRaxx cargo system', price: null },
];
const AUTO = [{ id: 'a1', name: 'Hardware kit, lightbar install', sku: 'HW-LB-KIT', qty: 1, price: 38.5 }, { id: 'a2', name: 'Mounting brackets, Tahoe PPV roof', sku: 'MB-TAH-ROOF', qty: 2, price: 64 }];
const LANES = [{ id: 'l', label: 'Left', color: 'bg-destructive' }, { id: 'r', label: 'Right', color: 'bg-info' }];
const PATTERN = { id: 'alt', name: 'Alternating', phases: [{ ms: 150, on: [0] }, { ms: 150, on: [] }, { ms: 150, on: [1] }, { ms: 150, on: [] }, { ms: 150, on: [0] }, { ms: 150, on: [1] }] };
const DOCS = [
  { id: 'd1', title: 'Whelen dealer price file, November 2026', kind: 'xlsx', rows: 142, from: 'Whelen', date: '2026-11-26', tags: ['Price file'], status: 'pending' },
  { id: 'd3', title: 'Liberty II install guide', kind: 'pdf', from: 'Whelen', date: '2026-11-20', pages: 24, tags: ['Spec sheet', 'Lightbars'] },
  { id: 'd4', title: 'PO 10482, Sample County Sheriff, 6 Tahoes', kind: 'pdf', from: 'Sample County Sheriff', date: '2026-11-19', pages: 3, tags: ['Purchase order'], status: 'approved' },
  { id: 'd5', title: 'Unit 2214 closeout photos', kind: 'image', from: 'Shop floor', date: '2026-11-18', tags: ['Job 2214', 'Closeout'] },
];
const WEEK = [['Mon', 18400, 15200], ['Tue', 22950, 19800], ['Wed', 14100, 17650], ['Thu', 31200, 21400], ['Fri', 27600, 24100], ['Sat', 4200, 3900], ['Sun', 1800, 2600]].map(([label, value, previous]) => ({ label, value, previous }));
const CALL = { id: 'c2', when: '17:58', target: 'Shopify', method: 'POST', url: 'https://demo-store.myshopify.com/admin/api/2026-10/graphql.json', status: 422, ms: 288, bytes: 640, label: 'productSet C3-Z3-SRN',
  request: { headers: { 'content-type': 'application/json' }, body: { variables: { input: { handle: 'c3-z3-srn', files: [] } } } },
  response: { headers: { 'content-type': 'application/json' }, body: { data: { productSet: { userErrors: [{ field: ['files'], message: 'Product needs at least one image' }] } } } } };
const PHOTOS = [{ label: 'Product images', items: ['Front, lit red/blue', 'Front, unlit', 'Side profile', 'Controller'].map((alt, i) => ({ id: `p${i}`, alt, primary: i === 0 })) }];
const SERVICES = [
  { title: 'Patrol and tactical', description: 'Turnkey patrol upfits with warning and comms hardware your agency already runs.', includes: ['Federal Signal', 'Whelen', 'Havis'] },
  { title: 'Wildland brush trucks', description: '4x4 diesel brush truck for pump-and-roll work, ready on delivery.', includes: ['500-gal tank', 'Akron turret'] },
  { title: 'Fire command platforms', description: 'Incident command vehicles with scene lighting and console integration.', includes: ['Whelen', 'Havis console'] },
];
const TREE = [{ id: 'tx', label: 'Texas', count: 254, children: [{ id: 'tx-harris', label: 'Harris County', count: 41, children: [{ id: 'houston', label: 'Houston', count: 12 }, { id: 'pasadena', label: 'Pasadena', count: 6 }] }, { id: 'tx-travis', label: 'Travis County', count: 23 }] }, { id: 'ok', label: 'Oklahoma', count: 18 }];
const TIMELINE = [{ label: 'Today', events: [{ id: 'a', actor: 'Sample User', action: 'approved the price file for', target: 'Setina', time: '9:12 AM', icon: Check }, { id: 'b', actor: 'System', action: 'matched shipment to', target: 'PO 1042', time: '8:40 AM', icon: Truck }] }, { label: 'Yesterday', events: [{ id: 'c', actor: 'Sample User', action: 'changed vendor markup on', target: 'Havis', time: '4:05 PM', icon: Pencil }] }];
const NOTES = [
  { id: 1, title: 'Backorder: Whelen 9PDCDC', detail: 'Ship date moved to Dec 18', time: '10 min ago', unread: true, icon: Truck },
  { id: 2, title: 'Shipment from Havis', detail: 'Tracking added to PO 1042', time: '2 h ago', unread: true, icon: Truck },
  { id: 3, title: 'Price file approved', detail: 'Setina, 214 lines', time: 'Yesterday', unread: false, icon: Upload },
];
const SKU_FIELDS = [
  { id: 'vendor', label: 'Vendor', icon: Truck, operators: [{ value: 'is_any', label: 'is any of', multi: true }, { value: 'is_not', label: 'is not', multi: true }], options: [...new Set(SKUS.map((s) => s.vendor))].map((v) => ({ value: v, label: v })) },
  { id: 'category', label: 'Category', icon: Boxes, operators: [{ value: 'is_any', label: 'is any of', multi: true }], options: [...new Set(SKUS.map((s) => s.category))].map((v) => ({ value: v, label: v })) },
];
const Stage = ({ children }) => <div className="grid gap-3">{children}</div>;
const Row = ({ children }) => <div className="flex flex-wrap items-center gap-3">{children}</div>;

/* ---- one small stateful wrapper so each demo can hold its own state ---- */
function With({ init, children }) { const s = React.useState(init); return children(...s); }

/* ---- the catalog: id, name, group, import path, one line, live demo ---- */
const U = (n) => `@/components/ui/${n}`;
const T = (n) => `@/components/tfrs/${n}`;
export const ENTRIES = [
  // Actions and status
  { id: 'button', name: 'Button', group: 'Actions and status', path: U('button'), blurb: 'Every action. Six looks and four sizes.', demo: () => <Stage><Row><Button>Primary</Button><Button variant="secondary">Secondary</Button><Button variant="outline">Outline</Button><Button variant="ghost">Ghost</Button><Button variant="destructive">Delete</Button><Button variant="destructive-outline">Archive</Button></Row><Row><Button size="sm">Small</Button><Button>Default</Button><Button size="lg">Large</Button><Button disabled>Disabled</Button></Row></Stage> },
  { id: 'badge', name: 'Badge', group: 'Actions and status', path: U('badge'), blurb: 'Small labels.', demo: () => <Row>{['neutral', 'brand', 'info', 'success', 'warning', 'danger'].map((v) => <Badge key={v} variant={v}>{v}</Badge>)}</Row> },
  { id: 'status-badge', name: 'StatusBadge', group: 'Actions and status', path: T('status-badge'), blurb: 'One word for every status in the apps, always the same color.', demo: () => <Row>{['approved', 'pending', 'rejected', 'in_stock', 'low_stock', 'out_of_stock', 'synced', 'failed', 'draft', 'quoted'].map((s) => <StatusBadge key={s} status={s} />)}</Row> },
  { id: 'price-delta', name: 'PriceDelta and DiffField', group: 'Actions and status', path: T('price-delta'), blurb: 'Shows a price going up, down or staying put.', demo: () => <Stage><Row><PriceDelta from={100} to={104.2} /><PriceDelta from={100} to={96.5} /><PriceDelta from={10} to={10} /></Row><dl className="max-w-xs"><DiffField label="Cost" from={2120} to={2184} format={money} /><DiffField label="Sell" from={2650} to={2730} format={money} /></dl></Stage> },
  { id: 'alert', name: 'Alert', group: 'Actions and status', path: U('alert'), blurb: 'A message in the page.', demo: () => <Stage><Alert variant="info" title="New price file from Whelen">142 lines matched, 6 new SKUs.</Alert><Alert variant="success" title="Batch approved">Sell prices updated on 140 SKUs.</Alert><Alert variant="warning" title="MAP check needed">4 sell prices are below MAP.</Alert><Alert variant="danger" title="Shopify sync failed" action={<Button size="sm" variant="outline">Retry</Button>}>Token expired at 2:14 PM.</Alert></Stage> },
  { id: 'progress', name: 'Progress', group: 'Actions and status', path: U('progress'), blurb: 'A bar that fills.', demo: () => <div className="grid w-full max-w-sm gap-3"><Progress value={30} aria-label="30 percent" /><Progress value={72} aria-label="72 percent" /></div> },
  { id: 'skeleton', name: 'Skeleton', group: 'Actions and status', path: U('skeleton'), blurb: 'Gray placeholders while data loads.', demo: () => <div className="grid w-full max-w-sm gap-2"><Skeleton className="h-4 w-2/3" /><Skeleton className="h-4 w-full" /><Skeleton className="h-20 w-full" /></div> },
  { id: 'kbd', name: 'Kbd', group: 'Actions and status', path: U('kbd'), blurb: 'Shows a keyboard key.', demo: () => <Row><Kbd>⌘</Kbd><Kbd>K</Kbd><Kbd>Alt</Kbd></Row> },
  { id: 'avatar', name: 'Avatar', group: 'Actions and status', path: U('avatar'), blurb: 'Initials in a circle.', demo: () => <Row><Avatar><AvatarFallback>SU</AvatarFallback></Avatar><Avatar><AvatarFallback>TF</AvatarFallback></Avatar></Row> },
  { id: 'separator', name: 'Separator', group: 'Actions and status', path: U('separator'), blurb: 'A thin dividing line.', demo: () => <div className="w-full max-w-sm"><p className="text-sm">Above</p><Separator className="my-3" /><p className="text-sm">Below</p></div> },
  // Forms
  { id: 'input', name: 'Input and Textarea', group: 'Forms', path: U('input'), blurb: 'Text boxes with a label, hint and error message from Field.', demo: () => <div className="grid w-full max-w-sm gap-3"><Field label="Part number" hint="Without the vendor prefix"><Input placeholder="LIBERTY2-48" /></Field><Field label="Notes" error="Add a short note"><Textarea /></Field></div> },
  { id: 'checkbox', name: 'Checkbox, Switch, Radio', group: 'Forms', path: U('checkbox'), blurb: 'Yes/no and pick-one controls.', demo: () => <Row><Label className="flex items-center gap-2"><Checkbox defaultChecked /> Include install</Label><Label className="flex items-center gap-2"><Switch defaultChecked /> Notify me</Label><RadioGroup defaultValue="a" className="flex gap-4"><Label className="flex items-center gap-2"><RadioGroupItem value="a" /> Pickup</Label><Label className="flex items-center gap-2"><RadioGroupItem value="b" /> Ship</Label></RadioGroup></Row> },
  { id: 'select', name: 'Select', group: 'Forms', path: U('select'), blurb: 'Pick one from a short list.', demo: () => <Select defaultValue="whelen"><SelectTrigger className="w-56" aria-label="Vendor"><SelectValue /></SelectTrigger><SelectContent><SelectItem value="whelen">Whelen</SelectItem><SelectItem value="fsg">Federal Signal</SelectItem></SelectContent></Select> },
  { id: 'combobox', name: 'Combobox', group: 'Forms', path: U('combobox'), blurb: 'Pick one from a long list by typing.', demo: () => <With init="">{(v, set) => <div className="w-64"><Combobox value={v} onValueChange={set} placeholder="Pick a vendor" options={[['whelen', 'Whelen', 'WHE'], ['fsg', 'Federal Signal', 'FSG'], ['havis', 'Havis', 'HAV']].map(([value, label, hint]) => ({ value, label, hint }))} /></div>}</With> },
  { id: 'multi-select', name: 'MultiSelect', group: 'Forms', path: U('multi-select'), blurb: 'Pick several, shown as chips.', demo: () => <With init={['Whelen']}>{(v, set) => <div className="w-72"><MultiSelect value={v} onValueChange={set} placeholder="Any vendor" options={['Whelen', 'Federal Signal', 'Havis', 'Code 3'].map((x) => ({ value: x, label: x }))} /></div>}</With> },
  { id: 'date-picker', name: 'DatePicker and DateRangePicker', group: 'Forms', path: U('date-picker'), blurb: 'Pick a day or a range, with presets.', demo: () => <With init={undefined}>{(d, setD) => <With init={undefined}>{(r, setR) => <Row><DatePicker value={d} onValueChange={setD} /><DateRangePicker value={r} onValueChange={setR} /></Row>}</With>}</With> },
  { id: 'calendar', name: 'Calendar', group: 'Forms', path: U('calendar'), blurb: 'A month grid.', demo: () => <With init={new Date()}>{(d, set) => <Calendar mode="single" selected={d} onSelect={set} />}</With> },
  { id: 'tag-input', name: 'TagInput', group: 'Forms', path: T('tag-input'), blurb: 'Type and press Enter to add a tag.', demo: () => <With init={['Law enforcement', 'Light bars']}>{(v, set) => <div className="w-full max-w-md"><TagInput value={v} onChange={set} max={6} label="Product tags" /></div>}</With> },
  { id: 'file-dropzone', name: 'FileDropzone', group: 'Forms', path: T('file-dropzone'), blurb: 'Drop a vendor price file. Shows progress per file.', demo: () => <div className="w-full max-w-md"><FileDropzone files={[{ name: 'whelen-2026-11.xlsx', progress: 64 }, { name: 'fsg-q4-pricing.csv', progress: 100 }]} /></div> },
  { id: 'filter-bar', name: 'FilterBar', group: 'Forms', path: T('filter-bar'), blurb: 'Build filters like "Vendor is any of Whelen".', demo: () => <With init={[]}>{(v, set) => <FilterBar fields={SKU_FIELDS} value={v} onChange={set} label="SKU filters" />}</With> },
  { id: 'choice-card', name: 'ChoiceCardGroup', group: 'Forms', path: T('choice-card'), blurb: 'Big pick-one or pick-many cards.', demo: () => <With init="a">{(v, set) => <div className="w-full"><ChoiceCardGroup type="single" aria-label="Lightbar" value={v} onValueChange={set} options={[{ value: 'a', title: 'Liberty II 48"', description: 'Red and blue', price: 2730 }, { value: 'b', title: 'Legacy 54"', description: 'Red and white', price: 2310 }]} /></div>}</With> },
  { id: 'sign-in', name: 'SignInCard, MfaCard, ResetPasswordCard', group: 'Forms', path: T('sign-in'), blurb: 'Sign in, 6-digit code and password reset.', demo: () => <div className="grid w-full gap-4 md:grid-cols-3"><SignInCard onSubmit={() => {}} /><MfaCard onSubmit={() => {}} /><ResetPasswordCard onSubmit={() => {}} /></div> },
  { id: 'quote-request', name: 'QuoteRequest', group: 'Forms', path: T('quote-request'), blurb: 'The public "get a quote" form.', demo: () => <div className="w-full max-w-3xl"><QuoteRequest phone="(555) 010-0100" onSubmit={() => {}} /></div> },
  // Overlays
  { id: 'dialog', name: 'Dialog', group: 'Overlays', path: U('dialog'), blurb: 'A window over the page.', demo: () => <Dialog><DialogTrigger asChild><Button variant="outline">Open dialog</Button></DialogTrigger><DialogContent><DialogHeader><DialogTitle>Rename vendor</DialogTitle><DialogDescription>Shown on every quote.</DialogDescription></DialogHeader><Input aria-label="Name" defaultValue="Whelen" /><DialogFooter><Button>Save</Button></DialogFooter></DialogContent></Dialog> },
  { id: 'alert-dialog', name: 'AlertDialog', group: 'Overlays', path: U('alert-dialog'), blurb: 'Asks "are you sure" before something that can\'t be undone.', demo: () => <AlertDialog><AlertDialogTrigger asChild><Button variant="destructive-outline">Archive vendor</Button></AlertDialogTrigger><AlertDialogContent><AlertDialogHeader><AlertDialogTitle>Archive this vendor?</AlertDialogTitle><AlertDialogDescription>Its SKUs stay, but it leaves the vendor list.</AlertDialogDescription></AlertDialogHeader><AlertDialogFooter><AlertDialogCancel>Cancel</AlertDialogCancel><AlertDialogAction>Archive</AlertDialogAction></AlertDialogFooter></AlertDialogContent></AlertDialog> },
  { id: 'sheet', name: 'Sheet', group: 'Overlays', path: U('sheet'), blurb: 'A panel that slides in from the side.', demo: () => <Sheet><SheetTrigger asChild><Button variant="outline">Open sheet</Button></SheetTrigger><SheetContent><SheetHeader><SheetTitle>Filters</SheetTitle><SheetDescription>Narrow the SKU list.</SheetDescription></SheetHeader></SheetContent></Sheet> },
  { id: 'popover', name: 'Popover', group: 'Overlays', path: U('popover'), blurb: 'A small box that opens next to a button.', demo: () => <Popover><PopoverTrigger asChild><Button variant="outline">Open popover</Button></PopoverTrigger><PopoverContent className="text-sm">Margin is 25% on this SKU.</PopoverContent></Popover> },
  { id: 'tooltip', name: 'Tooltip', group: 'Overlays', path: U('tooltip'), blurb: 'A hint on hover or focus.', demo: () => <Tooltip><TooltipTrigger asChild><Button variant="outline">Hover me</Button></TooltipTrigger><TooltipContent>Last synced 2 min ago</TooltipContent></Tooltip> },
  { id: 'dropdown-menu', name: 'DropdownMenu', group: 'Overlays', path: U('dropdown-menu'), blurb: 'A list of actions behind a button.', demo: () => <DropdownMenu><DropdownMenuTrigger asChild><Button variant="outline">Actions</Button></DropdownMenuTrigger><DropdownMenuContent><DropdownMenuItem>Edit</DropdownMenuItem><DropdownMenuItem>Duplicate</DropdownMenuItem><DropdownMenuSeparator /><DropdownMenuItem>Archive</DropdownMenuItem></DropdownMenuContent></DropdownMenu> },
  { id: 'command', name: 'Command', group: 'Overlays', path: U('command'), blurb: 'Search-and-run palette.', demo: () => <Command className="w-full max-w-sm rounded-lg border"><CommandInput placeholder="Type a command…" /><CommandList><CommandEmpty>No results.</CommandEmpty><CommandGroup heading="Go to"><CommandItem>SKUs<CommandShortcut>G S</CommandShortcut></CommandItem><CommandItem>Vendor intake<CommandShortcut>G V</CommandShortcut></CommandItem></CommandGroup></CommandList></Command> },
  { id: 'sonner', name: 'Toast', group: 'Overlays', path: U('sonner'), blurb: 'A short message that fades.', demo: () => <Row><Button variant="outline" onClick={() => toast.success('Queued 12 SKUs for Shopify')}>Show a toast</Button></Row> },
  { id: 'notification-inbox', name: 'NotificationInbox', group: 'Overlays', path: T('notification-inbox'), blurb: 'The bell. Unread count, tabs, mark all read.', demo: () => <With init={NOTES}>{(items, set) => <NotificationInbox items={items} onMarkAllRead={() => set(items.map((i) => ({ ...i, unread: false })))} onItemClick={() => {}} onViewAll={() => {}} />}</With> },
  { id: 'chip-modal', name: 'ChipModal', group: 'Overlays', path: T('configurator-kit'), blurb: 'A pick-one window for configurator options.', demo: () => <With init={false}>{(open, setOpen) => <With init="alt">{(v, setV) => <><Button variant="outline" onClick={() => setOpen(true)}>Change pattern</Button><ChipModal open={open} onOpenChange={setOpen} title="Flash pattern" description="Pick a pattern." options={[{ id: 'alt', label: 'Alternating' }, { id: 'sim', label: 'Simultaneous' }]} value={v} onSelect={setV} /></>}</With>}</With> },
  // Structure
  { id: 'card', name: 'Card', group: 'Structure', path: U('card'), blurb: 'A raised white box.', demo: () => <Card className="w-full max-w-sm"><CardHeader><CardTitle>Liberty II 48"</CardTitle><CardDescription>Whelen · Lightbars</CardDescription></CardHeader><CardContent className="text-sm">Sell $2,730.00</CardContent></Card> },
  { id: 'tabs', name: 'Tabs', group: 'Structure', path: U('tabs'), blurb: 'Switch between views of one thing.', demo: () => <Tabs defaultValue="a" className="w-full max-w-md"><TabsList><TabsTrigger value="a">Overview</TabsTrigger><TabsTrigger value="b">Catalog</TabsTrigger></TabsList><TabsContent value="a" className="text-sm">Overview content</TabsContent><TabsContent value="b" className="text-sm">Catalog content</TabsContent></Tabs> },
  { id: 'accordion', name: 'Accordion', group: 'Structure', path: U('accordion'), blurb: 'Sections that open and close.', demo: () => <Accordion type="single" collapsible defaultValue="a" className="w-full max-w-md"><AccordionItem value="a"><AccordionTrigger>What does the vendor see?</AccordionTrigger><AccordionContent className="text-muted-foreground">The report with each rejected line and its reason.</AccordionContent></AccordionItem><AccordionItem value="b"><AccordionTrigger>Can I undo?</AccordionTrigger><AccordionContent className="text-muted-foreground">Yes, for 10 seconds.</AccordionContent></AccordionItem></Accordion> },
  { id: 'scroll-area', name: 'ScrollArea', group: 'Structure', path: U('scroll-area'), blurb: 'A scrolling box with a styled bar.', demo: () => <ScrollArea className="h-32 w-64 rounded-md border p-3 text-sm">{Array.from({ length: 12 }, (_, i) => <p key={i} className="py-1">Line {i + 1}</p>)}</ScrollArea> },
  { id: 'table', name: 'Table', group: 'Structure', path: U('table'), blurb: 'A plain table.', demo: () => <div className="w-full overflow-x-auto"><Table><TableHeader><TableRow><TableHead>SKU</TableHead><TableHead>Vendor</TableHead><TableHead className="text-right">Sell</TableHead></TableRow></TableHeader><TableBody>{SKUS.slice(0, 3).map((s) => <TableRow key={s.id}><TableCell className="font-mono">{s.sku}</TableCell><TableCell>{s.vendor}</TableCell><TableCell className="text-right font-mono">{money(s.sell)}</TableCell></TableRow>)}</TableBody></Table></div> },
  { id: 'data-table', name: 'DataTable', group: 'Structure', path: U('data-table'), blurb: 'Search, sort, pages and bulk actions.', demo: () => <div className="w-full"><DataTable getRowId={(r) => r.id} pageSize={4} searchPlaceholder="Search SKU, name, vendor" data={SKUS} columns={[{ accessorKey: 'sku', header: ({ column }) => <SortHeader column={column}>SKU</SortHeader> }, { accessorKey: 'name', header: 'Name' }, { accessorKey: 'vendor', header: 'Vendor' }, { accessorKey: 'sell', header: 'Sell', cell: ({ getValue }) => <span className="font-mono">{money(getValue())}</span> }, { accessorKey: 'stock', header: 'Stock', cell: ({ getValue }) => <StatusBadge status={getValue()} /> }]} /></div> },
  { id: 'page-header', name: 'PageHeader', group: 'Structure', path: T('page-header'), blurb: 'Title, status and actions at the top of a page.', demo: () => <div className="w-full"><PageHeader crumbs="Vendors / GT Distributors" title="GT Distributors" status={<StatusBadge status="active" />} description="Whelen comes through GT. Call for every price." actions={<Button>Add note</Button>} /></div> },
  { id: 'empty-state', name: 'EmptyState', group: 'Structure', path: T('empty-state'), blurb: 'What shows when there is nothing yet.', demo: () => <EmptyState size="sm" icon={<Inbox />} title="No unmatched lines" description="Every line in this file matched a SKU." /> },
  { id: 'error-state', name: 'ErrorState', group: 'Structure', path: T('error-state'), blurb: 'What shows when loading fails, with a retry.', demo: () => <ErrorState size="sm" title="Could not load SKUs" description="The catalog request timed out. Nothing was changed." detail="GET /entities/Sku 504" onRetry={() => {}} /> },
  { id: 'feature-grid', name: 'FeatureGrid', group: 'Structure', path: T('feature-grid'), blurb: 'Services or features in a grid (public website).', demo: () => <div className="w-full"><FeatureGrid items={SERVICES} columns={3} /></div> },
  { id: 'logo-cloud', name: 'LogoCloud', group: 'Structure', path: T('logo-cloud'), blurb: 'A row of brand names.', demo: () => <div className="w-full"><LogoCloud label="Authorized installer" items={['Whelen', 'Federal Signal', 'Havis', 'Code 3'].map((name) => ({ name }))} /></div> },
  { id: 'stepper', name: 'Stepper', group: 'Structure', path: T('stepper'), blurb: 'Shows where you are in a multi-step flow.', demo: () => <With init={1}>{(c, set) => <div className="w-full"><Stepper current={c} onStepClick={set} steps={[{ id: 'v', title: 'Vehicle', description: 'Tahoe PPV' }, { id: 'l', title: 'Lightbar' }, { id: 's', title: 'Siren' }, { id: 'q', title: 'Quote' }]} /></div>}</With> },
  { id: 'tree-browser', name: 'TreeBrowser', group: 'Structure', path: T('tree-browser'), blurb: 'Open and close nested lists, like client by county.', demo: () => <With init="tx">{(s, set) => <div className="w-full max-w-sm"><TreeBrowser nodes={TREE} selectedId={s} onSelect={(n) => set(n.id)} defaultExpanded={['tx']} label="Clients by place" /></div>}</With> },
  { id: 'activity-timeline', name: 'ActivityTimeline', group: 'Structure', path: T('activity-timeline'), blurb: 'Who did what, grouped by day.', demo: () => <div className="w-full max-w-md"><ActivityTimeline groups={TIMELINE} /></div> },
  { id: 'document-grid', name: 'DocumentGrid', group: 'Structure', path: T('document-grid'), blurb: 'Files as cards, with select.', demo: () => <With init={new Set()}>{(s, set) => <div className="w-full"><DocumentGrid docs={DOCS} selected={s} onSelectedChange={set} onOpen={() => {}} /></div>}</With> },
  { id: 'media-grid', name: 'MediaGrid', group: 'Structure', path: T('media-grid'), blurb: 'Photos in groups, with select and a primary image.', demo: () => <With init={new Set()}>{(s, set) => <div className="w-full"><MediaGrid groups={PHOTOS} selected={s} onSelectedChange={set} /></div>}</With> },
  { id: 'templates', name: 'ListPage, RecordPage, BoardPage', group: 'Structure', path: T('templates'), blurb: 'Page frames for the three page types in the apps.', demo: () => <div className="w-full rounded-lg border p-4"><ListPage title="SKUs" description="8,412 active" actions={<Button size="sm">Add SKU</Button>}><p className="text-sm text-muted-foreground">The list goes here.</p></ListPage></div> },
  // Data and boards
  { id: 'stat-card', name: 'StatCard and StatCardGroup', group: 'Data and boards', path: T('stat-card'), blurb: 'Big numbers with change and a tiny trend line.', demo: () => <div className="w-full"><StatCardGroup><StatCard label="Active SKUs" value={8412} delta={0.021} deltaLabel=" this month" trend={[8120, 8150, 8190, 8205, 8239, 8300, 8412]} /><StatCard label="Quoted" value={120250} format="currency" delta={0.15} /><StatCard label="Win rate" value={0.42} format="percent" delta={0.04} /></StatCardGroup></div> },
  { id: 'sparkline', name: 'Sparkline', group: 'Data and boards', path: T('stat-card'), blurb: 'A tiny trend line.', demo: () => <div className="h-10 w-40 text-info"><Sparkline values={[3, 5, 4, 7, 6, 9, 12]} /></div> },
  { id: 'metrics-bar', name: 'MetricsBar', group: 'Data and boards', path: T('insights'), blurb: 'A row of numbers compared with the last period.', demo: () => <div className="w-full"><MetricsBar metrics={[{ label: 'Quoted', value: 120250, previous: 104650, format: 'currency' }, { label: 'Win rate', value: 0.42, previous: 0.38, format: 'percent' }, { label: 'Leads', value: 37, previous: 29 }]} /></div> },
  { id: 'trend-chart', name: 'TrendChart', group: 'Data and boards', path: T('insights'), blurb: 'A line with last period behind it, and a one-line takeaway.', demo: () => <div className="w-full"><TrendChart label="Thursday carried the week" data={WEEK} format="currency" /></div> },
  { id: 'bar-list', name: 'BarList', group: 'Data and boards', path: T('insights'), blurb: 'A ranked list with bars.', demo: () => <div className="w-full max-w-md"><BarList title="Quoted by agency" columnLabel="Quoted" format="currency" items={[{ label: 'Sample County Sheriff', value: 48200 }, { label: 'Example City PD', value: 31750 }, { label: 'Demo Fire Rescue', value: 17400 }]} /></div> },
  { id: 'chart', name: 'Chart', group: 'Data and boards', path: T('chart'), blurb: 'Line and bar charts in the brand colors.', demo: () => <div className="grid w-full gap-4 md:grid-cols-2"><Chart title="Quoted vs. booked" kind="line" format="currency" config={{ quoted: { label: 'Quoted', color: 'chart-1' }, booked: { label: 'Booked', color: 'chart-2' } }} data={WEEK.map((d, i) => ({ label: d.label, quoted: d.value, booked: Math.round(d.value * [0.4, 0.7, 0.5, 0.3, 0.8, 0.6, 0.5][i])}))} /><Chart title="Margin by vendor" kind="bar" format="percent" config={{ margin: { label: 'Margin', color: 'chart-1' } }} data={[{ label: 'Whelen', margin: 0.27 }, { label: 'Fed Signal', margin: 0.24 }, { label: 'Havis', margin: 0.31 }]} /></div> },
  { id: 'board', name: 'Board', group: 'Data and boards', path: T('board'), blurb: 'Colored groups, click a cell to edit, group totals.', demo: () => <With init={GROUPS}>{(g, set) => <div className="w-full"><Board groups={g} columns={COLUMNS} caption="Inventory by vendor" onCellChange={(gid, rid, cid, val) => set(g.map((x) => x.id !== gid ? x : { ...x, rows: x.rows.map((r) => r.id === rid ? { ...r, [cid]: val } : r) }))} onAddRow={() => {}} /></div>}</With> },
  { id: 'approval-queue', name: 'ApprovalQueue', group: 'Data and boards', path: T('approval-queue'), blurb: 'Review vendor price changes. Approve, reject with a reason, undo. Keys j k x a r.', demo: () => <With init={QUEUE}>{(items, set) => <div className="w-full"><ApprovalQueue items={items} onChange={set} onSelectItem={() => {}} listHeight="18rem" /></div>}</With> },
  { id: 'line-items', name: 'LineItemEditor, QuoteSummary, InstantQuote', group: 'Data and boards', path: T('line-items'), blurb: 'Build a quote. Hardware is added automatically. "Get an instant quote" at the end.', demo: () => <With init={[{ id: '1', sku: 'WHE-LIBERTY2-48', name: 'Liberty II 48" LED lightbar, red/blue', qty: 1, price: 2730 }, { id: '2', sku: 'CGX-CARGORAXX', name: 'CargoRaxx cargo system', qty: 1, price: null }]}>{(lines, set) => <div className="grid w-full gap-4 lg:grid-cols-[1fr_20rem]"><LineItemEditor lines={lines} onChange={set} catalog={CATALOG} /><div className="grid content-start gap-4"><QuoteSummary lines={lines} autoLines={AUTO} /><InstantQuote status="draft" quoteNo="1042" onCreate={() => {}} /></div></div>}</With> },
  { id: 'request-inspector', name: 'RequestInspector', group: 'Data and boards', path: T('request-inspector'), blurb: 'Shows one API call: request, response, status, retry.', demo: () => <div className="w-full"><RequestInspector call={CALL} onRetry={() => {}} /></div> },
  // Configurator
  { id: 'stage-viewer', name: 'StageViewer', group: 'Configurator', path: T('configurator-kit'), blurb: 'The vehicle picture with Front / Rear tabs.', demo: () => <With init="front">{(v, set) => <div className="w-full max-w-xs"><StageViewer views={[{ id: 'front', label: 'Front', alt: 'Front of the vehicle render' }, { id: 'rear', label: 'Rear', alt: 'Rear of the vehicle render' }]} view={v} onViewChange={set} /></div>}</With> },
  { id: 'option-card', name: 'OptionCard', group: 'Configurator', path: T('configurator-kit'), blurb: 'One option with price. Click to select.', demo: () => <With init={true}>{(s, set) => <div className="w-full max-w-sm"><OptionCard title='Liberty II 48" lightbar' description="Red and blue, roof mount" price={2730} selected={s} onSelect={() => set(!s)} /></div>}</With> },
  { id: 'compact-check-row', name: 'CompactCheckRow', group: 'Configurator', path: T('configurator-kit'), blurb: 'A tight checkbox line for small add-ons.', demo: () => <With init={false}>{(c, set) => <div className="w-full max-w-sm rounded-lg border bg-card px-3"><CompactCheckRow id="g" label="Gun lock, rear console" detail="Havis" price={null} checked={c} onCheckedChange={set} /><CompactCheckRow id="h" label="Camera mount" detail="Customer supplied" price={0} checked onCheckedChange={() => {}} /></div>}</With> },
  { id: 'flash-pattern', name: 'FlashPatternPreview', group: 'Configurator', path: T('configurator-kit'), blurb: 'Shows a light pattern. Animation is off unless asked.', demo: () => <div className="w-full max-w-sm rounded-lg border bg-card p-3"><FlashPatternPreview pattern={PATTERN} lanes={LANES} /></div> },
];

const GROUP_ORDER = ['Actions and status', 'Forms', 'Overlays', 'Structure', 'Data and boards', 'Configurator'];

class Guard extends React.Component {
  state = { err: null };
  static getDerivedStateFromError(err) { return { err }; }
  componentDidCatch(err) { console.error('PARTERR', err && err.stack); }
  render() {
    if (this.state.err) return <Alert variant="danger" title="This component could not be shown">{String(this.state.err.message || this.state.err)}. Usually a package it needs is not installed yet; ask Claude to run the library check.</Alert>;
    return this.props.children;
  }
}

function ComponentCards({ entries, empty }) {
  if (!entries.length) return empty;
  return entries.map((e) => (
    <Card key={e.id} id={e.id} className="scroll-mt-32">
      <CardHeader className="pb-3">
        <div className="flex flex-wrap items-center gap-2"><CardTitle as="h3" className="text-base">{e.name}</CardTitle>{e.badges}</div>
        <CardDescription>{e.blurb}</CardDescription>
        <code className="w-fit rounded bg-muted px-1.5 py-0.5 font-mono text-2xs text-muted-foreground">{e.path}</code>
      </CardHeader>
      <CardContent className={cn('flex flex-wrap items-start gap-3 overflow-x-auto', e.dark && 'dark rounded-b-lg bg-background text-foreground')}><Guard><React.Suspense fallback={<Skeleton className="h-24 w-full" />}>{e.demo()}</React.Suspense></Guard></CardContent>
    </Card>
  ));
}


const BACKDROPS = [['light', 'Light', 'bg-background text-foreground'], ['gray', 'Gray', 'bg-muted text-foreground'], ['dark', 'Dark', 'dark bg-background text-foreground']];

function SavedCard({ e, layout, onOpen }) {
  const [bd, setBd] = React.useState(e.dark ? 'dark' : 'light');
  const [copied, setCopied] = React.useState(false);
  const copy = () => { navigator.clipboard?.writeText(e.path).then(() => { setCopied(true); setTimeout(() => setCopied(false), 1500); }).catch(() => {}); };
  const cls = BACKDROPS.find((b) => b[0] === bd)[2];
  return (
    <Card id={e.id} className={cn('scroll-mt-32 flex flex-col', (layout === 'stacked' || e.wide) && 'md:col-span-2')}>
      <CardHeader className="pb-3">
        <div className="flex flex-wrap items-center gap-2"><CardTitle as="h3" className="text-base">{e.name}</CardTitle>{e.badges}</div>
        <CardDescription>{e.blurb}</CardDescription>
        <div className="flex flex-wrap items-center gap-2">
          <code className="w-fit rounded bg-muted px-1.5 py-0.5 font-mono text-2xs text-muted-foreground">{e.path}</code>
          <Button size="sm" variant="ghost" onClick={copy}>{copied ? 'Copied' : 'Copy path'}</Button>
          <div role="group" aria-label="Backdrop" className="ml-auto flex gap-1">{BACKDROPS.map(([id, label]) => <Button key={id} size="sm" variant={bd === id ? 'secondary' : 'ghost'} aria-pressed={bd === id} onClick={() => setBd(id)}>{label}</Button>)}</div>
          <Button size="sm" variant="outline" onClick={() => onOpen(e)}>Full screen</Button>
        </div>
      </CardHeader>
      <CardContent className={cn('flex flex-wrap items-start gap-3 overflow-auto rounded-b-lg', cls, layout === 'grid' && 'max-h-[26rem]')}><Guard><React.Suspense fallback={<Skeleton className="h-24 w-full" />}>{e.demo()}</React.Suspense></Guard></CardContent>
    </Card>
  );
}

function FullScreen({ e, onClose }) {
  const [bd, setBd] = React.useState(e.dark ? 'dark' : 'light');
  React.useEffect(() => { const k = (ev) => ev.key === 'Escape' && onClose(); window.addEventListener('keydown', k); return () => window.removeEventListener('keydown', k); }, [onClose]);
  const cls = BACKDROPS.find((b) => b[0] === bd)[2];
  return (
    <div role="dialog" aria-modal="true" aria-label={e.name} className="fixed inset-0 z-50 flex flex-col bg-background">
      <div className="flex flex-wrap items-center gap-2 border-b px-4 py-2">
        <h2 className="text-base font-semibold">{e.name}</h2>
        <div role="group" aria-label="Backdrop" className="ml-auto flex gap-1">{BACKDROPS.map(([id, label]) => <Button key={id} size="sm" variant={bd === id ? 'secondary' : 'ghost'} aria-pressed={bd === id} onClick={() => setBd(id)}>{label}</Button>)}</div>
        <Button size="sm" onClick={onClose}>Close (Esc)</Button>
      </div>
      <div className={cn('flex-1 overflow-auto p-6', cls)}><Guard><React.Suspense fallback={<Skeleton className="h-24 w-full" />}>{e.demo()}</React.Suspense></Guard></div>
    </div>
  );
}

/* saved: [{ source, folder, meta, Preview }] from the library/ folder; systems: [{ id, ...system.json }] */
export function LibraryView({ actions, saved = [], systems = [], packs = [] }) {
  const [q, setQ] = React.useState('');
  const [tab, setTab] = React.useState('built-in');
  const [group, setGroup] = React.useState('All');
  const [src, setSrc] = React.useState('All');
  const [tag, setTag] = React.useState('All');
  const [layout, setLayout] = React.useState('grid');
  const [open, setOpen] = React.useState(null);
  const has = (e, t) => `${e.name} ${e.blurb} ${e.path} ${t || ''}`.toLowerCase().includes(q.toLowerCase());
  const list = ENTRIES.filter((e) => (group === 'All' || e.group === group) && (!q || has(e)));
  const savedEntries = saved.map((c) => ({
    id: `saved-${c.source}-${c.folder}`, name: c.meta.name || c.folder, path: `library/${c.source}/${c.folder}/`, dark: c.meta.bg === 'dark',
    blurb: c.meta.notes || 'No notes yet.', tags: (c.meta.tags || []).join(' '), tagList: c.meta.tags || [], source: c.source, wide: !!c.meta.wide,
    badges: <>{c.meta.source && <Badge variant="neutral">{c.meta.source}</Badge>}{c.meta.license && <Badge variant={/paid|commercial/i.test(c.meta.license) ? 'warning' : 'success'}>{c.meta.license}</Badge>}{(c.meta.tags || []).map((t) => <Badge key={t} variant="neutral">{t}</Badge>)}</>,
    demo: () => <c.Preview />,
  }));
  const sources = [...new Set(savedEntries.map((e) => e.source))];
  const tagCounts = savedEntries.flatMap((e) => e.tagList).reduce((m, t) => ({ ...m, [t]: (m[t] || 0) + 1 }), {});
  const allTags = Object.keys(tagCounts).filter((t) => tagCounts[t] >= 2).sort((a, b) => tagCounts[b] - tagCounts[a] || a.localeCompare(b));
  const savedList = savedEntries.filter((e) => (src === 'All' || e.source === src) && (tag === 'All' || e.tagList.includes(tag)) && (!q || has(e, e.tags)));
  const tabs = [['built-in', `TFRS parts (${ENTRIES.length})`], ...(saved.length || systems.length ? [['saved', `Saved library (${saved.length})`], ...(packs.length ? [['packs', `Packs (${packs.length})`]] : []), ['systems', `Design systems (${systems.length})`]] : [])];
  const savedById = Object.fromEntries(savedEntries.map((e) => [`${e.source}/${e.path.split('/')[2]}`, e]));
  const packList = packs.filter((pk) => !q || `${pk.name} ${pk.for} ${(pk.slots || []).map((sl) => `${sl.role} ${sl.pick || ''}`).join(' ')}`.toLowerCase().includes(q.toLowerCase()));
  return (
    <div className="min-h-screen bg-background">
      <header className="sticky top-0 z-30 border-b bg-background/95 backdrop-blur">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center gap-3 px-4 py-3 md:px-8">
          <div className="mr-2"><p className="type-eyebrow">TFRS design systems and component library</p><h1 className="text-lg font-semibold">Component library</h1></div>
          {tab !== 'systems' && <div className="relative ml-auto w-full sm:w-64"><Search className="pointer-events-none absolute left-2.5 top-2.5 size-4 text-muted-foreground" aria-hidden /><Input aria-label="Search components" className="pl-8" placeholder="Search components" value={q} onChange={(e) => setQ(e.target.value)} /></div>}
          <div className={cn('flex items-center gap-2', tab === 'systems' && 'ml-auto')}>{actions}</div>
        </div>
        <nav aria-label="Library sections" className="mx-auto flex max-w-6xl gap-1 overflow-x-auto px-4 pb-2 md:px-8">
          {tabs.length > 1 && tabs.map(([id, label]) => <Button key={id} size="sm" variant={tab === id ? 'default' : 'outline'} aria-pressed={tab === id} onClick={() => setTab(id)}>{label}</Button>)}
          {tab === 'built-in' && ['All', ...GROUP_ORDER].map((g) => <Button key={g} size="sm" variant={group === g ? 'secondary' : 'ghost'} aria-pressed={group === g} onClick={() => setGroup(g)}>{g}</Button>)}
          {tab === 'saved' && ['All', ...sources].map((g) => <Button key={g} size="sm" variant={src === g ? 'secondary' : 'ghost'} aria-pressed={src === g} onClick={() => setSrc(g)}>{g}</Button>)}
        </nav>
      </header>
      <main className="mx-auto grid max-w-6xl gap-6 px-4 py-6 md:px-8">
        {tab === 'built-in' && (list.length === 0 ? <EmptyState icon={<Search />} title="No component matches" description="Try a shorter word, like “table” or “quote”." /> : GROUP_ORDER.filter((g) => list.some((e) => e.group === g)).map((g) => (
          <section key={g} aria-labelledby={`g-${g}`} className="grid gap-4">
            <h2 id={`g-${g}`} className="type-h1">{g}</h2>
            <ComponentCards entries={list.filter((e) => e.group === g)} />
          </section>
        )))}
        {tab === 'saved' && (
          <>
            <div className="flex flex-wrap items-center gap-2">
              <p className="text-sm text-muted-foreground" aria-live="polite">Showing {savedList.length} of {savedEntries.length}</p>
              <div role="group" aria-label="Layout" className="ml-auto flex gap-1">{[['grid', 'Gallery'], ['stacked', 'Stacked']].map(([id, label]) => <Button key={id} size="sm" variant={layout === id ? 'secondary' : 'ghost'} aria-pressed={layout === id} onClick={() => setLayout(id)}>{label}</Button>)}</div>
            </div>
            <div role="group" aria-label="Filter by kind" className="flex flex-wrap gap-1.5">{['All', ...allTags].map((t) => <Button key={t} size="sm" variant={tag === t ? 'default' : 'outline'} aria-pressed={tag === t} onClick={() => setTag(t)}>{t}{t !== 'All' && <span className="ml-1 text-muted-foreground">{tagCounts[t]}</span>}</Button>)}</div>
            {savedList.length === 0 ? <EmptyState icon={<Boxes />} title="Nothing matches" description="Try another kind or clear the search." /> : <div className="grid gap-4 md:grid-cols-2">{savedList.map((e) => <SavedCard key={e.id} e={e} layout={layout} onOpen={setOpen} />)}</div>}
            {open && <FullScreen e={open} onClose={() => setOpen(null)} />}
          </>
        )}
        {tab === 'packs' && (
          <>
            <p className="text-sm text-muted-foreground">Each pack is a set of parts picked to work together for one kind of job. Use the Colors switch at the top to see a pack in its design system's colors. Rules and alternates: <code className="font-mono text-xs">design-system/packs/&lt;pack&gt;/README.md</code>.</p>
            {packList.length === 0 ? <EmptyState icon={<Boxes />} title="No pack matches" description="Clear the search." /> : packList.map((pk) => (
              <section key={pk.id} aria-labelledby={`pk-${pk.id}`} className="grid gap-4">
                <div className="grid gap-1">
                  <div className="flex flex-wrap items-center gap-2"><h2 id={`pk-${pk.id}`} className="type-h1">{pk.name}</h2><Badge variant="neutral">{`System: ${pk.system}`}</Badge><Badge variant="neutral">{`${(pk.slots || []).length} slots`}</Badge></div>
                  <p className="text-sm text-muted-foreground">{pk.for}</p>
                </div>
                <div className="grid gap-4 md:grid-cols-2">
                  {(pk.slots || []).map((sl) => {
                    const e = sl.pick && savedById[sl.pick];
                    return (
                      <div key={sl.role} className={cn('grid content-start gap-1.5', e?.wide && 'md:col-span-2')}>
                        <p className="text-sm font-medium">{sl.role}{sl.alternates?.length ? <span className="font-normal text-muted-foreground">{` · ${sl.alternates.length} alternate${sl.alternates.length > 1 ? 's' : ''}`}</span> : null}</p>
                        {e ? <SavedCard e={e} layout="stacked" onOpen={setOpen} /> : <Card><CardHeader><CardTitle as="h3" className="text-base">Nothing saved for this yet</CardTitle><CardDescription>{sl.gap || 'No pick.'}</CardDescription></CardHeader></Card>}
                      </div>
                    );
                  })}
                </div>
              </section>
            ))}
            {open && <FullScreen e={open} onClose={() => setOpen(null)} />}
          </>
        )}
        {tab === 'systems' && (systems.length === 0 ? <EmptyState icon={<Boxes />} title="No design systems listed" description="Add systems/<name>/system.json." /> : systems.map((sys) => (
          <Card key={sys.id}>
            <CardHeader><div className="flex flex-wrap items-center gap-2"><CardTitle as="h2">{sys.name}</CardTitle>{sys.status && <Badge variant="neutral">{sys.status}</Badge>}</div><CardDescription>{sys.description}</CardDescription><code className="w-fit rounded bg-muted px-1.5 py-0.5 font-mono text-2xs text-muted-foreground">{sys.path}</code></CardHeader>
            <CardContent className="grid gap-4">
              {sys.colors?.length > 0 && <div><p className="mb-2 text-sm font-medium">Colors</p><ul className="flex flex-wrap gap-3">{sys.colors.map((c) => <li key={c.name} className="w-24 text-xs"><div className="h-12 rounded-md border" style={{ background: c.value }} /><p className="mt-1 font-medium">{c.name}</p><p className="font-mono text-muted-foreground">{c.value}</p></li>)}</ul></div>}
              {sys.fonts?.length > 0 && <div><p className="mb-1 text-sm font-medium">Type</p><p className="text-sm text-muted-foreground">{sys.fonts.join(' · ')}</p></div>}
              {sys.uses?.length > 0 && <div><p className="mb-1 text-sm font-medium">Used by</p><p className="text-sm text-muted-foreground">{sys.uses.join(' · ')}</p></div>}
            </CardContent>
          </Card>
        )))}
      </main>
    </div>
  );
}
