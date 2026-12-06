import * as React from 'react';
import { FolderOpen, BarChart3, PlugZap, Tag, Boxes, RefreshCw, Radio, Cable, LayoutDashboard, Package, Inbox, Truck, Building2, FileText, Wrench, Settings, ShieldCheck, Moon, Sun, Search, Plus, Download, MoreHorizontal, Archive, Pencil, Upload, ChevronRight, Check } from 'lucide-react';
import { Toaster, toast } from '@/components/ui/sonner';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Field } from '@/components/ui/field';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';
import { Skeleton } from '@/components/ui/skeleton';
import { Kbd } from '@/components/ui/kbd';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { Checkbox } from '@/components/ui/checkbox';
import { Switch } from '@/components/ui/switch';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Combobox } from '@/components/ui/combobox';
import { MultiSelect } from '@/components/ui/multi-select';
import { DatePicker, DateRangePicker } from '@/components/ui/date-picker';
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle, AlertDialogTrigger } from '@/components/ui/alert-dialog';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '@/components/ui/tooltip';
import { Alert } from '@/components/ui/alert';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuSeparator, DropdownMenuTrigger } from '@/components/ui/dropdown-menu';
import { Progress } from '@/components/ui/progress';
import { Sheet, SheetContent, SheetDescription, SheetFooter, SheetHeader, SheetTitle, SheetTrigger } from '@/components/ui/sheet';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { DataTable, SortHeader, selectColumn } from '@/components/ui/data-table';
import { AppShell } from '@/components/tfrs/shell';
import { ShellDemo, FamilyShell } from './shell-demo';
import { ConfiguratorView } from './configurator-view';
import { KitDemo } from './kit-demo';
import { PageHeader } from '@/components/tfrs/page-header';
import { StatCard, StatCardGroup } from '@/components/tfrs/stat-card';
import { StatusBadge } from '@/components/tfrs/status-badge';
import { EmptyState } from '@/components/tfrs/empty-state';
import { ErrorState } from '@/components/tfrs/error-state';
import { Chart } from '@/components/tfrs/chart';
import { ApprovalQueue } from '@/components/tfrs/approval-queue';
import { NotificationInbox } from '@/components/tfrs/notification-inbox';
import { ActivityTimeline } from '@/components/tfrs/activity-timeline';
import { TagInput } from '@/components/tfrs/tag-input';
import { TreeBrowser } from '@/components/tfrs/tree-browser';
import { DiffField, PriceDelta, money } from '@/components/tfrs/price-delta';
import { Stepper } from '@/components/tfrs/stepper';
import { ChoiceCardGroup } from '@/components/tfrs/choice-card';
import { FileDropzone } from '@/components/tfrs/file-dropzone';
import { FilterBar, applyFilters } from '@/components/tfrs/filter-bar';
import { FeatureGrid } from '@/components/tfrs/feature-grid';
import { LogoCloud } from '@/components/tfrs/logo-cloud';
import { QuoteRequest } from '@/components/tfrs/quote-request';
import { MetricsBar, TrendChart, BarList } from '@/components/tfrs/insights';
import { DocumentGrid } from '@/components/tfrs/document-grid';
import { MediaGrid } from '@/components/tfrs/media-grid';
import { RequestInspector } from '@/components/tfrs/request-inspector';
import { VendorProfileView } from './vendor-profile-view';
import { LibraryView } from './library';
import { SKUS, QUEUE } from './data';
import { cn } from '@/lib/utils';
const SHOTS = import.meta.glob('./review/*.jpg', { eager: true, import: 'default' });
import tokens from '../../tokens/tokens.json';
import contrast from '../../reports/contrast.json';

const VIEWS = [['library', 'Component library'], ['system', 'System'], ['shell', 'Sidebar'], ['portal', 'Portal'], ['kit', 'Boards, quotes, sign-in'], ['polish', 'Before / after'], ['hub', 'Hub dashboard'], ['catalog', 'SKU catalog'], ['review', 'Price review'], ['record', 'SKU record'], ['documents', 'Documents'], ['reports', 'Reports'], ['integrations', 'Integrations'], ['states', 'States & inputs'], ['batch1', 'Inbox, timeline, tags, tree'], ['vendor', 'Vendor profile'], ['configurator', 'Configurator'], ['website', 'example.com']];
const getView = () => (typeof location !== 'undefined' && location.hash.slice(1)) || 'system';

export default function App() {
  const [view, setView] = React.useState(getView);
  const [dark, setDark] = React.useState(() => {
    const q = new URLSearchParams(location.search).get('theme'); if (q) return q === 'dark';
    const t = document.documentElement.getAttribute('data-theme'); if (t) return t === 'dark';
    return !!window.matchMedia?.('(prefers-color-scheme: dark)').matches;
  });
  React.useEffect(() => { const f = () => setView(getView()); addEventListener('hashchange', f); return () => removeEventListener('hashchange', f); }, []);
  const isDark = ['configurator', 'website', 'portal'].includes(view) ? !new URLSearchParams(location.search).has('light') : dark;
  React.useEffect(() => { document.documentElement.classList.toggle('dark', isDark); }, [isDark]);
  const go = (v) => { location.hash = v; setView(v); window.scrollTo(0, 0); };
  const switcher = (
    <div className="flex min-w-0 flex-1 items-center gap-2">
      <nav aria-label="Showcase views" className="hidden min-w-0 gap-1 overflow-x-auto lg:flex">
        {VIEWS.map(([v, l]) => <Button key={v} size="sm" variant={view === v ? 'secondary' : 'ghost'} aria-current={view === v ? 'page' : undefined} onClick={() => go(v)}>{l}</Button>)}
      </nav>
      <div className="lg:hidden">
        <Select value={view} onValueChange={go}><SelectTrigger aria-label="Showcase view" className="h-control-sm w-32 sm:w-44"><SelectValue /></SelectTrigger><SelectContent>{VIEWS.map(([v, l]) => <SelectItem key={v} value={v}>{l}</SelectItem>)}</SelectContent></Select>
      </div>
      {!['configurator', 'website'].includes(view) && <Button variant="ghost" size="icon" className="ml-auto" onClick={() => setDark((d) => !d)} aria-label={dark ? 'Switch to light mode' : 'Switch to dark mode'}>{dark ? <Sun /> : <Moon />}</Button>}
    </div>
  );
  const viewControls = (
    <>
      <Select value={view} onValueChange={go}><SelectTrigger aria-label="Showcase view" className="h-9 w-36 rounded-lg border-0 bg-card shadow-card sm:w-44"><SelectValue /></SelectTrigger><SelectContent>{VIEWS.map(([v, l]) => <SelectItem key={v} value={v}>{l}</SelectItem>)}</SelectContent></Select>
      {!['configurator', 'website', 'portal'].includes(view) && <Button variant="ghost" size="icon" onClick={() => setDark((d) => !d)} aria-label={dark ? 'Switch to light mode' : 'Switch to dark mode'}>{dark ? <Sun /> : <Moon />}</Button>}
    </>
  );
  return (
    <TooltipProvider delayDuration={200}>
      <Toaster />
      {view === 'library' ? <LibraryView actions={viewControls} /> : view === 'kit' ? <KitDemo switcher={switcher} /> : view === 'shell' ? <ShellDemo variant="hub" actions={viewControls} /> : view === 'portal' ? <PortalQuotes actions={viewControls} /> : view === 'configurator' ? <ConfiguratorView actions={viewControls} /> : view === 'website' ? <Website switcher={switcher} /> : view === 'system' ? <SystemDocs switcher={switcher} /> : view === 'polish' ? <Polish switcher={switcher} /> : <HubApp view={view} go={go} actions={viewControls} />}
    </TooltipProvider>
  );
}

/* ---------------- System docs: foundations + components ---------------- */
function Section({ id, eyebrow, title, children, lead }) {
  return (
    <section id={id} className="scroll-mt-20 border-t py-10 first:border-t-0">
      <p className="type-eyebrow">{eyebrow}</p>
      <h2 className="type-h1 mt-1">{title}</h2>
      {lead && <p className="mt-2 max-w-3xl text-sm text-muted-foreground">{lead}</p>}
      <div className="mt-6">{children}</div>
    </section>
  );
}
function Demo({ title, children, className }) {
  return (
    <Card className={className}>
      <CardHeader className="pb-3"><CardTitle as="h3" className="text-sm">{title}</CardTitle></CardHeader>
      <CardContent className="flex flex-wrap items-center gap-3">{children}</CardContent>
    </Card>
  );
}
const SWATCH_GROUPS = [
  ['Surfaces', ['background', 'card', 'muted', 'secondary', 'accent']],
  ['Ink', ['foreground', 'muted-foreground', 'primary', 'brand']],
  ['Status', ['success', 'warning', 'info', 'destructive']],
  ['Lines and focus', ['border', 'input', 'ring']],
  ['Sidebar frame', ['sidebar', 'sidebar-accent', 'sidebar-primary', 'sidebar-border']],
];
function SystemDocs({ switcher }) {
  const mode = document.documentElement.classList.contains('dark') ? 'dark' : 'light';
  const pass = contrast.filter((r) => r.ok).length;
  const [open, setOpen] = React.useState(false);
  const [vendor, setVendor] = React.useState('');
  return (
    <div className="min-h-screen bg-background">
      <header className="sticky top-0 z-30 flex h-14 items-center gap-3 border-b bg-card/95 px-4 backdrop-blur md:px-8">
        <span aria-hidden className="grid size-8 place-items-center rounded-md bg-destructive font-display text-sm font-bold text-destructive-foreground">TF</span>
        <span className="mr-4 hidden font-display text-sm font-bold uppercase tracking-[0.04em] sm:inline">TFRS Design System <span className="font-sans font-normal normal-case tracking-normal text-muted-foreground">v1.0</span></span>
        {switcher}
      </header>
      <main className="mx-auto max-w-6xl px-4 pb-24 md:px-8">
        <div className="grid gap-6 border-b py-10 lg:grid-cols-[1fr_22rem]">
          <div>
            <p className="type-crumb">Acme Fleet Services</p>
            <h1 className="type-h1 mt-1 text-3xl">Design system v1.2</h1>
            <p className="mt-3 max-w-2xl text-sm text-muted-foreground">Tokens, components and reference screens for the Fleet Database (Hub), CPQ, job tracker, configurator and example.com. Built for Base44: shadcn new-york, Radix, Tailwind 3.4. Light is the operations layer, dark is the brand layer.</p>
          </div>
          <dl className="grid grid-cols-[1fr_auto] gap-x-4 gap-y-1.5 self-end rounded-md border bg-card p-4 text-sm">
            <dt className="text-muted-foreground">Contrast pairs at AA</dt><dd className="num text-right font-mono">{pass}/{contrast.length}</dd>
            <dt className="text-muted-foreground">Raw colors in components</dt><dd className="num text-right font-mono">0</dd>
            <dt className="text-muted-foreground">axe violations</dt><dd className="num text-right font-mono">0</dd>
            <dt className="text-muted-foreground">Released</dt><dd className="num text-right font-mono">2026-11-28</dd>
          </dl>
        </div>

        <Section id="color" eyebrow="Foundations" title="Color" lead={`Three tiers: primitives (navy, gold, red, status scales) feed semantic tokens, which feed components. Components never use a primitive. Showing the ${mode} layer; flip the moon icon to see the other.`}>
          <div className="grid gap-6">
            {SWATCH_GROUPS.map(([g, keys]) => (
              <div key={g}>
                <p className="mb-2 text-2xs font-semibold text-muted-foreground">{g}</p>
                <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
                  {keys.map((k) => (
                    <div key={k} className="overflow-hidden rounded-md border bg-card">
                      <div className="h-14 border-b" style={{ background: `hsl(var(--${k}))` }} />
                      <div className="p-2"><p className="type-sku font-medium">--{k}</p><p className="text-2xs text-muted-foreground">{tokens.semantic[mode][k]}</p></div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
            <div>
              <p className="mb-2 text-2xs font-semibold text-muted-foreground">Primitive scales (reference only)</p>
              {['navy', 'gold', 'red'].map((fam) => (
                <div key={fam} className="mb-1 flex overflow-hidden rounded-md border">
                  {Object.keys(tokens.primitive[fam]).map((s) => <div key={s} title={`${fam}.${s}`} className="h-8 flex-1" style={{ background: `hsl(var(--tfrs-${fam}-${s}))` }} />)}
                </div>
              ))}
            </div>
            <Alert variant="warning" title="Two rules people break">Red is for emergencies only: destructive actions, failures, out of stock, and the logo. Gold never appears as text on white (2.3:1). In light mode gold is a fill, a rule or an underline.</Alert>
          </div>
        </Section>

        <Section id="type" eyebrow="Foundations" title="Type" lead="Archivo for UI, Archivo Narrow uppercase for display, JetBrains Mono for SKUs, part numbers and prices in tables.">
          <Card><CardContent className="grid gap-5 pt-5">
            <div className="grid gap-1 sm:grid-cols-[10rem_1fr] sm:items-baseline"><span className="type-sku text-muted-foreground">.type-display</span><span className="type-display">Built for the call</span></div>
            <div className="grid gap-1 sm:grid-cols-[10rem_1fr] sm:items-baseline"><span className="type-sku text-muted-foreground">.type-h1</span><span className="type-h1">Vendor intake</span></div>
            <div className="grid gap-1 sm:grid-cols-[10rem_1fr] sm:items-baseline"><span className="type-sku text-muted-foreground">.type-h2</span><span className="type-h2">Pricing and margin</span></div>
            <div className="grid gap-1 sm:grid-cols-[10rem_1fr] sm:items-baseline"><span className="type-sku text-muted-foreground">.type-h3</span><span className="type-h3">Shopify content</span></div>
            <div className="grid gap-1 sm:grid-cols-[10rem_1fr] sm:items-baseline"><span className="type-sku text-muted-foreground">.type-body</span><span className="type-body">Sell price is cost times one plus the vendor markup. Overrides are logged.</span></div>
            <div className="grid gap-1 sm:grid-cols-[10rem_1fr] sm:items-baseline"><span className="type-sku text-muted-foreground">.type-eyebrow</span><span className="type-eyebrow">Catalog / Whelen</span></div>
            <div className="grid gap-1 sm:grid-cols-[10rem_1fr] sm:items-baseline"><span className="type-sku text-muted-foreground">.type-sku</span><span className="type-sku">WHE-LIBERTY2-48 · $2,730.00</span></div>
          </CardContent></Card>
        </Section>

        <Section id="space" eyebrow="Foundations" title="Space, radius, density">
          <div className="grid gap-4 md:grid-cols-3">
            <Demo title="4px grid: 1 2 3 4 6 8 12 16 24">{[1, 2, 3, 4, 6, 8, 12, 16, 24].map((n) => <span key={n} className="bg-brand/70" style={{ width: n * 4, height: 24 }} title={`${n * 4}px`} />)}</Demo>
            <Demo title="Radius 6px (pills for badges)"><span className="size-12 rounded-sm border-2 border-foreground/40" /><span className="size-12 rounded-md border-2 border-foreground/40" /><span className="size-12 rounded-lg border-2 border-foreground/40" /><span className="h-6 w-16 rounded-full border-2 border-foreground/40" /></Demo>
            <Demo title="Heights: control 36, row 40, compact 32"><span className="h-control w-16 rounded-md bg-muted" /><span className="h-row w-16 rounded-md bg-muted" /><span className="h-row-compact w-16 rounded-md bg-muted" /></Demo>
          </div>
        </Section>

        <Section id="actions" eyebrow="Components" title="Actions and status">
          <div className="grid gap-4">
            <Demo title="Button">
              <Button>Approve batch</Button><Button variant="brand">Request a quote</Button><Button variant="secondary">Save draft</Button><Button variant="outline"><Download />Export</Button><Button variant="ghost">Cancel</Button><Button variant="destructive">Archive</Button><Button variant="destructive-outline">Reject</Button><Button variant="link">View vendor</Button><Button loading>Syncing</Button><Button disabled>Disabled</Button><Button size="icon" variant="outline" aria-label="More"><MoreHorizontal /></Button>
            </Demo>
            <Demo title="Badge and StatusBadge">
              {['approved', 'pending', 'in_progress', 'draft', 'quoted', 'failed', 'out_of_stock', 'archived'].map((s) => <StatusBadge key={s} status={s} />)}
              <PriceDelta from={100} to={104.2} /><PriceDelta from={100} to={96.5} /><PriceDelta from={10} to={10} />
            </Demo>
            <Demo title="Avatar, Kbd, Skeleton, Progress">
              <Avatar><AvatarFallback>TD</AvatarFallback></Avatar><Kbd>⌘</Kbd><Kbd>K</Kbd><Skeleton className="h-4 w-32" /><Progress value={62} className="w-40" aria-label="Import progress" /><Progress value={100} tone="success" className="w-24" aria-label="Done" />
            </Demo>
          </div>
        </Section>

        <Section id="forms" eyebrow="Components" title="Forms" lead="Every control is 36px, has a visible 3:1 border, a focus ring that passes 3:1, and wires its hint and error through Field.">
          <div className="grid gap-4 md:grid-cols-2">
            <Card><CardContent className="grid gap-4 pt-5">
              <Field label="SKU" hint="Vendor prefix, then the part number." required><Input placeholder="WHE-..." className="font-mono" /></Field>
              <Field label="Vendor cost" error="Cost must be more than $0.00."><Input defaultValue="0" startIcon={<span className="text-sm">$</span>} /></Field>
              <Field label="Vendor"><Combobox value={vendor} onValueChange={setVendor} placeholder="Pick a vendor" options={[['whelen', 'Whelen', 'WHE'], ['fsg', 'Federal Signal', 'FSG'], ['c3', 'Code 3', 'C3'], ['so', 'SoundOff Signal', 'SO'], ['havis', 'Havis', 'HAV'], ['setina', 'Setina', 'SET']].map(([value, label, hint]) => ({ value, label, hint }))} /></Field>
              <Field label="Category"><Select><SelectTrigger><SelectValue placeholder="Choose a category" /></SelectTrigger><SelectContent>{['Lightbars', 'Sirens', 'Perimeter', 'Consoles', 'Push bumpers'].map((c) => <SelectItem key={c} value={c}>{c}</SelectItem>)}</SelectContent></Select></Field>
              <Field label="Internal notes"><Textarea placeholder="Shown to TFRS staff only" /></Field>
            </CardContent></Card>
            <Card><CardContent className="grid gap-5 pt-5">
              <div className="flex items-center gap-2"><Checkbox id="c1" defaultChecked /><Label htmlFor="c1">Publish to Shopify</Label></div>
              <div className="flex items-center gap-2"><Checkbox id="c2" checked="indeterminate" /><Label htmlFor="c2">Some variants selected</Label></div>
              <div className="flex items-center justify-between gap-4"><Label htmlFor="s1">Use vendor default markup (25%)</Label><Switch id="s1" defaultChecked /></div>
              <RadioGroup defaultValue="cost" aria-label="Price basis">
                {[['cost', 'Cost plus markup'], ['map', 'Vendor MAP'], ['manual', 'Manual override']].map(([v, l]) => <div key={v} className="flex items-center gap-2"><RadioGroupItem id={`r-${v}`} value={v} /><Label htmlFor={`r-${v}`}>{l}</Label></div>)}
              </RadioGroup>
              <FileDropzone files={[{ name: 'whelen-2026-11.xlsx', progress: 64 }, { name: 'fsg-q4-pricing.csv', progress: 100 }]} />
            </CardContent></Card>
          </div>
        </Section>

        <Section id="overlays" eyebrow="Components" title="Overlays and feedback">
          <div className="grid gap-4">
            <Demo title="Dialog, AlertDialog, Sheet, Popover, Tooltip, Menu, Toast">
              <Dialog><DialogTrigger asChild><Button variant="outline">Edit markup</Button></DialogTrigger>
                <DialogContent><DialogHeader><DialogTitle>Whelen markup</DialogTitle><DialogDescription>Applies to 412 SKUs. Manual overrides keep their price.</DialogDescription></DialogHeader>
                  <Field label="Markup %"><Input defaultValue="25" className="num" /></Field>
                  <DialogFooter><Button variant="outline">Cancel</Button><Button>Save markup</Button></DialogFooter></DialogContent></Dialog>
              <AlertDialog><AlertDialogTrigger asChild><Button variant="destructive-outline"><Archive />Archive SKUs</Button></AlertDialogTrigger>
                <AlertDialogContent><AlertDialogHeader><AlertDialogTitle>Archive 12 SKUs from Whelen?</AlertDialogTitle><AlertDialogDescription>They leave the catalog, CPQ and Shopify. Open quotes keep their lines. You can restore them from Archived.</AlertDialogDescription></AlertDialogHeader>
                  <AlertDialogFooter><AlertDialogCancel>Keep them</AlertDialogCancel><AlertDialogAction onClick={() => toast.success('Archived 12 SKUs')}>Archive 12 SKUs</AlertDialogAction></AlertDialogFooter></AlertDialogContent></AlertDialog>
              <Sheet><SheetTrigger asChild><Button variant="outline">Open detail sheet</Button></SheetTrigger>
                <SheetContent><SheetHeader><SheetTitle>WHE-LIBERTY2-48</SheetTitle><SheetDescription>Liberty II 48" LED lightbar</SheetDescription></SheetHeader>
                  <dl><DiffField label="Cost" from={2120} to={2184} format={money} /><DiffField label="Sell" from={2650} to={2730} format={money} /></dl>
                  <SheetFooter><Button>Approve</Button></SheetFooter></SheetContent></Sheet>
              <Popover><PopoverTrigger asChild><Button variant="outline">Margin math</Button></PopoverTrigger><PopoverContent className="text-sm"><p className="font-semibold">Sell = cost × (1 + markup)</p><p className="num mt-1 font-mono text-muted-foreground">$2,184.00 × 1.25 = $2,730.00</p></PopoverContent></Popover>
              <Tooltip><TooltipTrigger asChild><Button variant="ghost" size="icon" aria-label="Sync status"><ShieldCheck /></Button></TooltipTrigger><TooltipContent>Synced to Shopify 4 min ago</TooltipContent></Tooltip>
              <DropdownMenu><DropdownMenuTrigger asChild><Button variant="outline" size="icon" aria-label="Row actions"><MoreHorizontal /></Button></DropdownMenuTrigger>
                <DropdownMenuContent><DropdownMenuItem><Pencil />Edit</DropdownMenuItem><DropdownMenuItem><Upload />Push to Shopify</DropdownMenuItem><DropdownMenuSeparator /><DropdownMenuItem destructive><Archive />Archive</DropdownMenuItem></DropdownMenuContent></DropdownMenu>
              <Button variant="secondary" onClick={() => toast.success('Approved 14 price changes', { description: 'Whelen batch 2026-11-26' })}>Success toast</Button>
              <Button variant="secondary" onClick={() => toast.error('Sync to Shopify failed', { description: '3 SKUs missing an image. Fix them in Content.' })}>Error toast</Button>
            </Demo>
            <div className="grid gap-3 md:grid-cols-2">
              <Alert variant="info" title="New price file from Whelen">142 lines matched, 6 new SKUs, 2 unmatched.</Alert>
              <Alert variant="success" title="Batch approved">Sell prices updated on 140 SKUs.</Alert>
              <Alert variant="warning" title="MAP check needed">4 sell prices are below the vendor's minimum advertised price.</Alert>
              <Alert variant="danger" title="Shopify sync failed" action={<Button size="sm" variant="outline">Retry</Button>}>Token expired at 2:14 PM.</Alert>
            </div>
          </div>
        </Section>

        <Section id="structure" eyebrow="Components" title="Structure">
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            <Card><CardContent className="pt-5">
              <Tabs defaultValue="overview"><TabsList><TabsTrigger value="overview">Overview</TabsTrigger><TabsTrigger value="pricing">Pricing</TabsTrigger><TabsTrigger value="seo">Content / SEO</TabsTrigger><TabsTrigger value="history">History</TabsTrigger></TabsList>
                <TabsContent value="overview" className="text-sm text-muted-foreground">Underline tabs for record pages. The active tab gets the gold rule.</TabsContent>
                <TabsContent value="pricing" className="text-sm">Pricing tab</TabsContent><TabsContent value="seo">SEO</TabsContent><TabsContent value="history">History</TabsContent></Tabs>
              <Separator className="my-5" />
              <Tabs defaultValue="all" variant="pill"><TabsList><TabsTrigger value="all">All</TabsTrigger><TabsTrigger value="low">Low stock</TabsTrigger><TabsTrigger value="out">Out</TabsTrigger></TabsList><TabsContent value="all" className="text-2xs text-muted-foreground">Pill tabs for filters inside a card.</TabsContent><TabsContent value="low" /><TabsContent value="out" /></Tabs>
            </CardContent></Card>
            <Card><CardContent className="pt-2">
              <Accordion type="single" collapsible defaultValue="a">
                <AccordionItem value="a"><AccordionTrigger>What does the vendor see?</AccordionTrigger><AccordionContent className="text-muted-foreground">The intake report with each rejected line and its reason.</AccordionContent></AccordionItem>
                <AccordionItem value="b"><AccordionTrigger>When do prices go live?</AccordionTrigger><AccordionContent className="text-muted-foreground">On approval. Shopify syncs within five minutes.</AccordionContent></AccordionItem>
              </Accordion>
              <EmptyState size="sm" icon={<Inbox />} title="No unmatched lines" description="Every line in this file matched a SKU." />
            </CardContent></Card>
          </div>
        </Section>
      </main>
    </div>
  );
}

/* ---------------- Operations app (Hub) ---------------- */
const NAV = [
  { id: 'main', items: [
    { id: 'hub', label: 'Today', icon: LayoutDashboard },
    { id: 'catalog', label: 'SKUs', icon: Package },
    { id: 'review', label: 'Vendor intake', icon: Inbox, badge: 5 },
    { id: 'documents', label: 'Documents', icon: FolderOpen },
    { id: 'reports', label: 'Reports', icon: BarChart3 },
    { id: 'integrations', label: 'Integrations', icon: PlugZap, roles: ['admin'] },
  ] },
  { id: 'footer', items: [{ id: 'states', label: 'States and inputs', icon: Settings, roles: ['admin'] }] },
];
const HUB_WORKSPACES = [{ id: 'hub', name: 'Vendor and Catalog Hub', short: 'VC' }, { id: 'client', name: 'Client Hub', short: 'CH' }, { id: 'ops', name: 'Operations Hub', short: 'OP' }];
const HUB_VIEWS = ['vendor', 'hub', 'catalog', 'review', 'documents', 'reports', 'integrations', 'states'];
function HubApp({ view, go, actions }) {
  const [custom, setCustom] = React.useState({ pins: ['review'] });
  return (
    <AppShell workspaces={HUB_WORKSPACES} agency={{ short: 'AF', name: 'Acme Fleet' }} workspaceId="hub" nav={NAV} roles={['admin']} product="Fleet Database"
      activeId={view === 'record' || view === 'vendor' ? 'catalog' : view} onNavigate={(id) => HUB_VIEWS.includes(id) && go(id)} initialRecents={['catalog', 'documents']}
      customization={custom} onCustomizationChange={setCustom} onCustomizationReset={() => setCustom({})}
      user={{ name: 'Alex D.', initials: 'AD', role: 'Admin' }} actions={actions}>
      {view === 'hub' && <HubDashboard go={go} />}
      {view === 'catalog' && <Catalog go={go} />}
      {view === 'review' && <Review />}
      {view === 'record' && <RecordPage />}
      {view === 'documents' && <Documents go={go} />}
      {view === 'reports' && <Reports />}
      {view === 'integrations' && <Integrations />}
      {view === 'states' && <StatesView />}
      {view === 'batch1' && <Batch1View />}
      {view === 'vendor' && <VendorProfileView />}
    </AppShell>
  );
}
const QUEUE_TODAY = [
  { kind: 'Price file', item: 'whelen-2026-11.xlsx', detail: '142 lines · avg cost +3.1% · 9 below 20% margin', age: '1 d', to: 'review', act: 'Review' },
  { kind: 'Below MAP', item: 'FSG-PATHFINDER', detail: 'Sell $1,365.63 · MAP $1,399.00 · short $33.37', age: '4 h', to: 'record', act: 'Fix price' },
  { kind: 'Sync failed', item: 'C3-Z3-SRN', detail: 'Shopify 422: product needs at least one image', age: '38 m', to: 'integrations', act: 'Open log' },
  { kind: 'Price file', item: 'fsg-q4-pricing.csv', detail: '38 lines · avg cost +1.4% · 4 below MAP', age: '2 d', to: 'review', act: 'Review' },
  { kind: 'New SKUs', item: 'SoundOff Signal × 6', detail: 'Need category, Shopify title and SEO description', age: '3 d', to: 'catalog', act: 'Assign' },
];
const MARGIN_WATCH = [
  ['WHE-CORE', 'CenCom Core controller', 1532, 1915, 1410],
  ['WHE-LIBERTY2-48', 'Liberty II 48" lightbar', 2184, 2730, 2120],
  ['WHE-M4-RB', 'M4 linear, red/blue', 149.1, 182.5, 142],
  ['FSG-PATHFINDER', 'PathFinder controller', 1092.5, 1365.63, 1060],
];
function HubDashboard({ go }) {
  const today = new Date(2026, 10, 27).toLocaleDateString('en-US', { weekday: 'long', month: 'short', day: 'numeric' });
  return (<>
    <PageHeader crumbs="Fleet Database" title="Today" meta={`${today} · 5 items in the queue, 3 of them block Shopify`} actions={<><Button variant="outline"><Download />Export catalog</Button><Button onClick={() => go('review')}>Review Whelen file</Button></>} />
    <StatCardGroup className="mb-6">
      <StatCard label="Active SKUs" value={8412} delta={0.021} deltaLabel=" this month" trend={[8120, 8150, 8190, 8205, 8239, 8300, 8412]} />
      <StatCard label="Price changes waiting" value={148} delta={0.345} deltaLabel=" since Monday" goodDirection="down" trend={[60, 72, 85, 110, 96, 130, 148]} />
      <StatCard label="Blended margin" value={0.2012} format="percent" delta={-0.004} deltaLabel=" vs last file" trend={[20.9, 20.7, 20.5, 20.5, 20.3, 20.2, 20.1]} />
      <StatCard label="Below MAP" value={4} hint="Was 1 on Tuesday" />
      <StatCard label="Sync failures" value={3} delta={-0.5} deltaLabel=" vs last week" goodDirection="down" trend={[7, 6, 6, 5, 4, 4, 3]} />
    </StatCardGroup>
    <div className="grid grid-cols-1 gap-5 xl:grid-cols-[1fr_24rem]">
      <section aria-labelledby="queue-h" className="min-w-0">
        <div className="mb-2 flex items-baseline justify-between"><h2 id="queue-h" className="type-h3">Work queue</h2><span className="text-2xs text-muted-foreground">Oldest blocker first</span></div>
        <div className="overflow-x-auto rounded-xl bg-card shadow-card">
          <Table>
            <TableHeader><TableRow><TableHead className="w-28">Type</TableHead><TableHead>Item</TableHead><TableHead className="w-16 text-right">Age</TableHead><TableHead className="w-28"><span className="sr-only">Action</span></TableHead></TableRow></TableHeader>
            <TableBody>
              {QUEUE_TODAY.map((q) => (
                <TableRow key={q.item}>
                  <TableCell><StatusBadge status={q.kind === 'Sync failed' || q.kind === 'Below MAP' ? 'failed' : q.kind === 'Price file' ? 'pending' : 'draft'} label={q.kind} /></TableCell>
                  <TableCell><div className="type-sku font-medium">{q.item}</div><div className="text-2xs text-muted-foreground">{q.detail}</div></TableCell>
                  <TableCell className="num text-right text-muted-foreground">{q.age}</TableCell>
                  <TableCell className="text-right"><Button size="sm" variant="outline" onClick={() => go(q.to)}>{q.act}</Button></TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      </section>
      <section aria-labelledby="margin-h" className="min-w-0">
        <div className="mb-2 flex items-baseline justify-between"><h2 id="margin-h" className="type-h3">Margin watch</h2><span className="text-2xs text-muted-foreground">Cost moved in the Whelen file</span></div>
        <div className="rounded-xl bg-card shadow-card">
          <ul className="divide-y">
            {MARGIN_WATCH.map(([sku, name, cost, sell, old]) => {
              const m = (sell - cost) / sell;
              return (
                <li key={sku} className="grid grid-cols-[1fr_auto] gap-x-3 px-3 py-2.5">
                  <span className="type-sku font-medium">{sku}</span>
                  <span className={cn('num text-right text-sm font-semibold', m < 0.2 ? 'text-destructive-text' : 'text-foreground')}>{(m * 100).toFixed(1)}%</span>
                  <span className="truncate text-2xs text-muted-foreground">{name}</span>
                  <span className="num text-right text-2xs text-muted-foreground">cost {money(old)} → {money(cost)}</span>
                </li>
              );
            })}
          </ul>
          <p className="border-t px-3 py-2 text-2xs text-muted-foreground">Margin = (sell − cost) ÷ sell. Red is under the 20% floor.</p>
        </div>
      </section>
    </div>
  </>);
}
const SKU_FIELDS = [
  { id: 'vendor', label: 'Vendor', icon: Truck, operators: [{ value: 'is_any', label: 'is any of', multi: true }, { value: 'is_not', label: 'is not', multi: true }], options: [...new Set(SKUS.map((s) => s.vendor))].map((v) => ({ value: v, label: v })) },
  { id: 'category', label: 'Category', icon: Boxes, operators: [{ value: 'is_any', label: 'is any of', multi: true }, { value: 'is_not', label: 'is not', multi: true }], options: [...new Set(SKUS.map((s) => s.category))].map((v) => ({ value: v, label: v })) },
  { id: 'stock', label: 'Stock', icon: Tag, operators: [{ value: 'is', label: 'is' }, { value: 'is_not', label: 'is not' }], options: [['in_stock', 'In stock'], ['low_stock', 'Low stock'], ['out_of_stock', 'Out of stock']].map(([value, label]) => ({ value, label })) },
  { id: 'sync', label: 'Shopify', icon: RefreshCw, operators: [{ value: 'is', label: 'is' }, { value: 'is_not', label: 'is not' }], options: [['synced', 'Synced'], ['pending', 'Pending'], ['failed', 'Failed'], ['draft', 'Draft']].map(([value, label]) => ({ value, label })) },
];
function Catalog({ go }) {
  const [filters, setFilters] = React.useState([{ id: 'seed', field: 'vendor', operator: 'is_any', values: ['Whelen', 'Code 3'] }]);
  const rows = React.useMemo(() => applyFilters(SKUS, filters), [filters]);
  const columns = React.useMemo(() => [
    selectColumn(),
    { accessorKey: 'sku', meta: { label: 'SKU', mono: true }, header: ({ column }) => <SortHeader column={column}>SKU</SortHeader>, cell: ({ row }) => <button type="button" className="font-medium underline decoration-brand decoration-2 underline-offset-4 hover:decoration-foreground" onClick={() => go('record')}>{row.original.sku}</button> },
    { accessorKey: 'name', meta: { label: 'Name' }, header: 'Name', cell: ({ getValue }) => <span className="line-clamp-1 max-w-72">{getValue()}</span> },
    { accessorKey: 'vendor', meta: { label: 'Vendor' }, header: ({ column }) => <SortHeader column={column}>Vendor</SortHeader> },
    { accessorKey: 'cost', meta: { label: 'Cost', align: 'right' }, header: ({ column }) => <div className="text-right"><SortHeader column={column}>Cost</SortHeader></div>, cell: ({ getValue }) => <span className="font-mono">{money(getValue())}</span> },
    { accessorKey: 'sell', meta: { label: 'Sell', align: 'right' }, header: ({ column }) => <div className="text-right"><SortHeader column={column}>Sell</SortHeader></div>, cell: ({ getValue }) => <span className="font-mono font-medium">{money(getValue())}</span> },
    { accessorKey: 'stock', meta: { label: 'Stock' }, header: 'Stock', cell: ({ getValue }) => <StatusBadge status={getValue()} /> },
    { accessorKey: 'sync', meta: { label: 'Shopify' }, header: 'Shopify', cell: ({ getValue }) => <StatusBadge status={getValue()} /> },
  ], [go]);
  return (<>
    <PageHeader eyebrow="Catalog" title="SKUs" description="8,412 active SKUs across 14 vendors." actions={<Button><Plus />New SKU</Button>} />
    <FilterBar fields={SKU_FIELDS} value={filters} onChange={setFilters} label="SKU filters" className="mb-3" />
    <DataTable columns={columns} data={rows} getRowId={(r) => r.id} pageSize={8} searchPlaceholder="Search SKU, name, vendor"
      bulkActions={(rows, clear) => <><Button size="sm" variant="outline" onClick={() => { toast.success(`Queued ${rows.length} SKUs for Shopify`); clear(); }}>Push to Shopify</Button><Button size="sm" variant="destructive-outline">Archive</Button></>}
      emptyState={<EmptyState size="sm" icon={<Search />} title="No SKUs match" description="Try the part number without the vendor prefix." />} />
  </>);
}
function Review() {
  const [items, setItems] = React.useState(QUEUE);
  const [active, setActive] = React.useState('q1');
  const item = items.find((i) => i.id === active) ?? items[0];
  return (<>
    <PageHeader eyebrow="Vendor intake / Whelen" title="Price review" status={<StatusBadge status="pending" label={`${items.filter((i) => i.status === 'pending').length} pending`} />} description="Approve to update cost and sell price everywhere. Reject sends the reason back to the vendor." />
    <div className="grid grid-cols-1 gap-4 xl:grid-cols-[1.3fr_1fr]">
      <ApprovalQueue items={items} onChange={setItems} onSelectItem={setActive} />
      <Card className="h-fit"><CardHeader><p className="type-eyebrow">{item.vendor} · {item.batch}</p><CardTitle className="type-sku text-base">{item.sku}</CardTitle><CardDescription>{item.title}</CardDescription></CardHeader>
        <CardContent><dl>
          <DiffField label="Vendor cost" from={item.oldCost} to={item.newCost} format={money} mono />
          <DiffField label="Markup" from="25%" to="25%" />
          <DiffField label="Sell price" from={+(item.oldCost * 1.25).toFixed(2)} to={+(item.newCost * 1.25).toFixed(2)} format={money} mono />
          <DiffField label="Margin" from="$" to={money(item.newCost * 0.25)} mono />
        </dl></CardContent>
        <CardFooter className="justify-end"><Button variant="destructive-outline">Reject</Button><Button>Approve</Button></CardFooter>
      </Card>
    </div>
  </>);
}
function RecordPage() {
  return (<>
    <PageHeader eyebrow="Catalog / Whelen" title="WHE-LIBERTY2-48" status={<StatusBadge status="in_stock" />} description='Liberty II 48" LED lightbar, red/blue' actions={<><Button variant="outline">Duplicate</Button><Button>Save changes</Button></>} />
    <Tabs defaultValue="pricing">
      <TabsList><TabsTrigger value="overview">Overview</TabsTrigger><TabsTrigger value="pricing">Pricing</TabsTrigger><TabsTrigger value="images">Images</TabsTrigger><TabsTrigger value="seo">Content / SEO</TabsTrigger><TabsTrigger value="history">History</TabsTrigger></TabsList>
      <TabsContent value="pricing">
        <div className="grid gap-4 lg:grid-cols-[1fr_20rem]">
          <Card><CardHeader><CardTitle>Pricing</CardTitle><CardDescription>Sell price is derived. Override only when a contract requires it.</CardDescription></CardHeader>
            <CardContent className="grid gap-4 sm:grid-cols-2">
              <Field label="Vendor cost" required><Input defaultValue="2184.00" className="num font-mono" startIcon={<span className="text-sm">$</span>} /></Field>
              <Field label="Markup" hint="Whelen default is 25%."><Input defaultValue="25" className="num" endIcon={<span className="text-sm">%</span>} /></Field>
              <Field label="Sell price"><Input defaultValue="2730.00" readOnly className="num bg-muted font-mono" startIcon={<span className="text-sm">$</span>} /></Field>
              <Field label="MAP"><Input defaultValue="2699.00" className="num font-mono" startIcon={<span className="text-sm">$</span>} /></Field>
              <div className="flex items-center justify-between gap-4 rounded-md border p-3 sm:col-span-2"><div><Label htmlFor="ovr">Manual override</Label><p className="text-2xs text-muted-foreground">Locks sell price against future cost changes.</p></div><Switch id="ovr" /></div>
            </CardContent>
            <CardFooter className="justify-end"><Button variant="outline">Discard</Button><Button>Save pricing</Button></CardFooter></Card>
          <Card className="h-fit"><CardHeader><CardTitle>Where it's used</CardTitle></CardHeader><CardContent className="grid gap-2 text-sm">
            {[['Shopify', 'synced'], ['CPQ', 'active'], ['Configurator', 'active'], ['QuickBooks item', 'synced']].map(([k, s]) => <div key={k} className="flex items-center justify-between">{k}<StatusBadge status={s} /></div>)}
          </CardContent></Card>
        </div>
      </TabsContent>
      <TabsContent value="images"><RecordImages /></TabsContent>
      <TabsContent value="overview" /><TabsContent value="seo" /><TabsContent value="history" />
    </Tabs>
  </>);
}

/* ---------------- Brand layer: configurator ---------------- */
function BrandBar({ switcher, children }) {
  return (
    <header className="sticky top-0 z-30 border-b bg-background">
      <div className="flex h-14 items-center gap-3 px-4 md:px-8">
        <span aria-hidden className="grid size-8 place-items-center rounded-sm bg-destructive font-display text-sm font-bold text-destructive-foreground">TF</span>
        <span className="mr-4 hidden font-display text-sm font-bold uppercase tracking-[0.04em] sm:inline">Acme Fleet</span>
        {switcher}{children}
      </div>
    </header>
  );
}
function Configurator({ actions }) {
  const [step, setStep] = React.useState(1);
  const [bar, setBar] = React.useState('liberty');
  const [addons, setAddons] = React.useState(['takedown']);
  const bars = [
    { value: 'liberty', sku: 'WHE-LIBERTY2-48', title: 'Whelen Liberty II 48"', description: 'Red/blue · takedown + alley built in', price: 2730 },
    { value: 'mx7000', sku: 'C3-MX7000', title: 'Code 3 MX7000 52"', description: 'Red/white · cruise mode', price: 2480 },
    { value: 'legacy', sku: 'WHE-LEGACY-DUO-54', title: 'Whelen Legacy DUO 54"', description: 'Dual color red/blue + white', price: 3120 },
    { value: 'none', sku: null, title: 'No lightbar', description: 'Perimeter lighting only (step 4)', price: 0 },
  ];
  const adds = [
    { value: 'takedown', sku: null, title: 'Takedown lights', description: 'White, front facing', price: 0 },
    { value: 'alley', sku: 'WHE-ALLEY-PR', title: 'Alley lights', description: 'Driver and passenger side', price: 185 },
    { value: 'traffic', sku: 'WHE-TAL65', title: 'Traffic advisor', description: 'Rear amber arrow stick, 6 heads', price: 640 },
    { value: 'cruise', sku: null, title: 'Steady-burn cruise', description: 'Blue, low power', price: 95 },
  ];
  const chosenBar = bars.find((b) => b.value === bar);
  const lines = [chosenBar, ...adds.filter((a) => addons.includes(a.value))].filter((l) => l && l.price != null);
  const total = lines.reduce((t, l) => t + l.price, 0);
  return (
    <FamilyShell active="configurator" actions={actions}>
      <div className="mb-6 border-b pb-6">
        <div className="grid gap-4 lg:grid-cols-[1fr_auto] lg:items-end">
          <div>
            <p className="type-crumb">Configurator · Patrol</p>
            <h1 className="type-h1 mt-1">2025 Chevrolet Tahoe PPV</h1>
            <p className="mt-1 max-w-2xl text-sm text-muted-foreground">Equipment prices only. The shop quotes install after a walk-around of the unit.</p>
          </div>
          <dl className="grid grid-cols-3 gap-x-6 text-sm">
            <div><dt className="type-eyebrow">Build</dt><dd className="num font-mono">TX-26-0193</dd></div>
            <div><dt className="type-eyebrow">Units</dt><dd className="num font-mono">1</dd></div>
            <div><dt className="type-eyebrow">Saved</dt><dd>2 min ago</dd></div>
          </dl>
        </div>
      </div>
      <div className="grid max-w-6xl gap-8 lg:grid-cols-[1fr_21rem]">
        <div className="grid gap-8">
          <Stepper current={step} onStepClick={setStep} steps={[{ id: 'v', title: 'Vehicle', description: 'Tahoe PPV' }, { id: 'l', title: 'Lightbar' }, { id: 's', title: 'Siren' }, { id: 'i', title: 'Interior' }, { id: 'q', title: 'Quote' }]} />
          <div><h2 className="type-h2 mb-3">Lightbar</h2><ChoiceCardGroup type="single" options={bars} value={bar} onValueChange={setBar} aria-label="Lightbar" /></div>
          <div><h2 className="type-h2 mb-3">Lightbar add-ons</h2><ChoiceCardGroup type="multiple" options={adds} value={addons} onValueChange={setAddons} aria-label="Lightbar add-ons" /></div>
          <div className="flex justify-between border-t pt-5"><Button variant="outline" onClick={() => setStep((s) => Math.max(0, s - 1))}>Back</Button><Button variant="brand" onClick={() => setStep((s) => Math.min(4, s + 1))}>Next: siren</Button></div>
        </div>
        <aside aria-labelledby="build-h" className="h-fit rounded-xl bg-card shadow-card lg:sticky lg:top-20">
          <h2 id="build-h" className="border-b px-4 py-3 text-sm font-semibold">Build sheet</h2>
          <table className="w-full text-sm">
            <caption className="sr-only">Selected equipment</caption>
            <tbody className="divide-y">
              {lines.map((l) => (
                <tr key={l.value}><td className="px-4 py-2 align-top"><div>{l.title}</div>{l.sku && <div className="type-sku text-muted-foreground">{l.sku}</div>}</td><td className="num px-4 py-2 text-right align-top font-mono">{l.price ? money(l.price) : 'Incl.'}</td></tr>
              ))}
            </tbody>
            <tfoot><tr className="border-t"><th scope="row" className="px-4 py-3 text-left font-semibold">Equipment</th><td className="num px-4 py-3 text-right font-mono text-lg font-semibold">{money(total)}</td></tr></tfoot>
          </table>
          <div className="grid gap-2 border-t p-4">
            <Button variant="brand" className="w-full">Get an instant quote</Button>
            <p className="text-2xs text-muted-foreground">Hardware and mounting are included automatically. Co-op and contract pricing applied by sales where it fits.</p>
          </div>
        </aside>
      </div>
    </FamilyShell>
  );
}

/* ---------------- Public website (example.com, brand layer) ---------------- */
// Real content from example.com (Nov 27, 2026): services, partner brands, agencies served, contract and certifications.
const SERVICES = [
  { title: 'Patrol and tactical', description: 'Turnkey patrol upfits with ballistic protection, prisoner transport, and the warning and comms hardware your agency already runs.', includes: ['Federal Signal', 'Whelen', 'Angel Armor IIIA', 'Pro-Gard', 'Havis', 'Westin'] },
  { title: 'Wildland brush trucks', description: '4x4 diesel brush truck for pump-and-roll work, with a 500-gallon tank ready on delivery. F-550 or Ram 5500.', includes: ['500-gal tank', 'Rowe pump', 'Akron turret', '6.7L Cummins'] },
  { title: 'Fire command platforms', description: 'Incident command vehicles with scene lighting, lightbars and console integration, spec\'d and procured end to end.', includes: ['Federal Signal', 'Whelen', 'Havis console', '6,500 lm scene'] },
  { title: 'K9 units', description: 'Kennel, climate control and heat-alarm systems on whatever platform your department runs.', includes: ['American Aluminum kennel', 'Ace K9 Heat Alarm Pro', 'Hot N Pop door'] },
];
const AUTHORIZED = ['Whelen', 'Federal Signal', 'Havis', 'Westin', 'Pro-Gard', 'Plastix Plus', 'Angel Armor'];
const BRANDS = ['911 Circuits', 'A.R.E.', 'Ace K9', 'American Aluminum', 'Deerskin Mfg', 'Dodge', 'Estes', 'Ford', 'Getac', 'GM', 'Hammerhead Mfg', 'HighViz LED', 'Q Armor', 'Setina', 'Thunderstruck Mfg', 'Truck Vault', 'Tuffy Products'];
const AGENCIES_SERVED = ['U.S. Coast Guard', 'U.S. Marshals Service', 'FBI', 'DHS Air & Marine Operations', 'U.S. Customs & Border Protection', 'Texas DPS', 'TX Parks & Wildlife', 'Harris County SO', 'Galveston County Sheriff', 'Montgomery County SO', 'Dallas ISD Police', 'Klein ISD Police', 'Dickinson ISD Police', 'Port Arthur PD', 'League City PD', 'Kemah PD', 'Memorial Villages PD', 'Sealy PD', 'Melissa PD', 'Texas City Fire Dept.'];
const SAMPLE_BUILD = [['WHE-LIBERTY2-48', 'Liberty II 48" lightbar', 2730], ['FSG-PATHFINDER', 'PathFinder siren/controller', 1365.63], ['FSG-ES100C', 'ES100C 100 W speaker', 210], ['HAV-C-VS-1012', 'Console, Tahoe 2021+', 640], ['SO-MPOWER-4', 'mPower 4" fascia, ×6', 888], ['SET-PK0400', 'PK0400 push bumper', 581.25]];
function Website({ switcher }) {
  const total = SAMPLE_BUILD.reduce((t, r) => t + r[2], 0);
  return (
    <div className="min-h-screen bg-background text-base">
      <BrandBar switcher={switcher} />
      <main>
        <section className="border-b">
          <div className="mx-auto grid max-w-6xl gap-10 px-4 py-12 md:px-8 lg:grid-cols-[1.1fr_1fr] lg:items-start">
            <div>
              <h1 className="type-display">Emergency vehicle upfitting for Texas agencies</h1>
              <p className="mt-4 max-w-xl text-lg text-muted-foreground">SBA-certified upfitter in Dickinson, TX. Patrol, wildland, fire command and K9 builds on Ford, RAM and Chevrolet, with a 10-day build once parts are on hand and a lifetime workmanship warranty.</p>
              <div className="mt-6 flex flex-wrap gap-3"><Button variant="brand" size="lg" onClick={() => document.getElementById('quote')?.scrollIntoView()}>Request a quote</Button><Button variant="outline" size="lg">Price a patrol build</Button></div>
              <dl className="mt-8 grid grid-cols-2 gap-x-6 gap-y-3 border-t pt-5 text-sm sm:grid-cols-4">
                <div><dt className="type-eyebrow">Contract</dt><dd>State cooperative <span className="num font-mono">#000000</span></dd></div>
                <div><dt className="type-eyebrow">Certified</dt><dd>SDVOSB · WOSB · HUBZone</dd></div>
                <div><dt className="type-eyebrow">CAGE</dt><dd className="font-mono">9WTU3</dd></div>
                <div><dt className="type-eyebrow">NAICS</dt><dd className="num font-mono">811121</dd></div>
              </dl>
            </div>
            <figure className="rounded-md border bg-card">
              <figcaption className="flex items-baseline justify-between border-b px-4 py-3"><span className="text-sm font-semibold">Typical patrol build, Tahoe PPV</span><span className="text-2xs text-muted-foreground">Equipment only</span></figcaption>
              <table className="w-full text-sm">
                <caption className="sr-only">Sample equipment list</caption>
                <tbody className="divide-y">
                  {SAMPLE_BUILD.map(([sku, name, price]) => <tr key={sku}><td className="px-4 py-2"><div>{name}</div><div className="type-sku text-muted-foreground">{sku}</div></td><td className="num px-4 py-2 text-right font-mono">{money(price)}</td></tr>)}
                </tbody>
                <tfoot><tr className="border-t"><th scope="row" className="px-4 py-3 text-left font-semibold">Equipment total</th><td className="num px-4 py-3 text-right font-mono font-semibold">{money(total)}</td></tr></tfoot>
              </table>
            </figure>
          </div>
        </section>
        <div className="mx-auto grid max-w-6xl gap-14 px-4 py-12 md:px-8">
          <section aria-labelledby="brands-h" className="grid gap-4">
            <h2 id="brands-h" className="type-h1">Brands we install</h2>
            <LogoCloud label="Authorized installer" items={AUTHORIZED.map((name) => ({ name }))} />
            <LogoCloud label="Also installed" items={BRANDS.map((name) => ({ name }))} className="[&_li_span]:text-sm" />
          </section>
          <section aria-labelledby="svc" className="grid gap-4">
            <h2 id="svc" className="type-h1">What we build</h2>
            <FeatureGrid items={SERVICES} columns={4} />
          </section>
          <section aria-labelledby="ag-h" className="grid gap-3">
            <div className="flex flex-wrap items-baseline justify-between gap-2"><h2 id="ag-h" className="type-h1">Agencies served</h2><span className="text-sm text-muted-foreground">50+ across Texas: federal, county, municipal, ISD and fire/EMS</span></div>
            <ul className="grid grid-cols-1 gap-x-6 border-t text-sm sm:grid-cols-2 lg:grid-cols-4">
              {AGENCIES_SERVED.map((a) => <li key={a} className="border-b py-2">{a}</li>)}
            </ul>
          </section>
          <section id="quote" aria-label="Request a quote" className="scroll-mt-24">
            <QuoteRequest phone="(555) 010-0100" promises={[
              { title: '10-day build', text: 'Once all parts are on hand, so the unit is out of service as little as possible.' },
              { title: 'Lifetime workmanship warranty', text: 'On every installation we perform, for the life of the vehicle.' },
              { title: 'No-bid purchasing', text: 'Eligible agencies buy through State cooperative contract #000000.' },
            ]} onSubmit={() => new Promise((r) => setTimeout(r, 600)).then(() => toast.success('Request sent to sales@example.com.'))} />
          </section>
        </div>
      </main>
    </div>
  );
}

/* ---------------- Patterns from Travis's saved 21st apps (clean-room) ---------------- */
const DOCS = [
  { id: 'd1', title: 'Whelen dealer price file, November 2026', kind: 'xlsx', rows: 142, from: 'Whelen', date: '2026-11-26', tags: ['Price file'], status: 'pending' },
  { id: 'd2', title: 'Federal Signal Q4 pricing', kind: 'csv', rows: 38, from: 'Federal Signal', date: '2026-11-25', tags: ['Price file'], status: 'pending' },
  { id: 'd3', title: 'Liberty II install guide', kind: 'pdf', from: 'Whelen', date: '2026-11-20', pages: 24, tags: ['Spec sheet', 'Lightbars'] },
  { id: 'd4', title: 'PO 10482, Sample County Sheriff, 6 Tahoes', kind: 'pdf', from: 'Sample County Sheriff', date: '2026-11-19', pages: 3, tags: ['Purchase order'], status: 'approved' },
  { id: 'd5', title: 'Unit 2214 closeout photos', kind: 'image', from: 'Shop floor', date: '2026-11-18', tags: ['Job 2214', 'Closeout'] },
  { id: 'd6', title: 'SoundOff November price update', kind: 'xlsx', rows: 61, from: 'SoundOff Signal', date: '2026-11-14', tags: ['Price file'], status: 'approved' },
  { id: 'd7', title: 'Havis console fitment chart, 2021+ Tahoe', kind: 'pdf', from: 'Havis', date: '2026-11-10', pages: 8, tags: ['Spec sheet', 'Consoles'] },
  { id: 'd8', title: 'Code 3 MAP policy 2027', kind: 'pdf', from: 'Code 3', date: '2026-11-03', pages: 2, tags: ['Policy'], status: 'draft' },
];
const DOC_FIELDS = [
  { id: 'from', label: 'From', icon: Truck, operators: [{ value: 'is_any', label: 'is any of', multi: true }], options: [...new Set(DOCS.map((d) => d.from))].map((v) => ({ value: v, label: v })) },
  { id: 'tags', label: 'Tag', icon: Tag, operators: [{ value: 'is_any', label: 'is any of', multi: true }], options: [...new Set(DOCS.flatMap((d) => d.tags))].map((v) => ({ value: v, label: v })) },
];
function Documents({ go }) {
  const [filters, setFilters] = React.useState([]);
  const [sel, setSel] = React.useState(new Set());
  const rows = React.useMemo(() => applyFilters(DOCS, filters, (r, f) => f === 'tags' ? r.tags.find((t) => filters.find((x) => x.field === 'tags')?.values.includes(t)) : r[f]), [filters]);
  return (<>
    <PageHeader eyebrow="Catalog" title="Documents" description="Everything that lands in inventory@example.com, plus POs and job photos. Price files go to review." actions={<Button><Upload />Upload</Button>} />
    <div className="mb-3 flex min-h-control-sm flex-wrap items-center gap-2">
      {sel.size ? (<>
        <span className="text-sm font-medium num" aria-live="polite">{sel.size} selected</span>
        <Button size="sm" variant="outline" onClick={() => { toast.success(`Sent ${sel.size} files to price review`); setSel(new Set()); }}>Send to price review</Button>
        <Button size="sm" variant="outline">Add tag</Button>
        <Button size="sm" variant="ghost" onClick={() => setSel(new Set())}>Clear</Button>
      </>) : <FilterBar fields={DOC_FIELDS} value={filters} onChange={setFilters} label="Document filters" />}
    </div>
    {rows.length ? <DocumentGrid docs={rows} selected={sel} onSelectedChange={setSel} onOpen={(d) => d.tags.includes('Price file') ? go('review') : toast(`Opening ${d.title}`)} />
      : <EmptyState icon={<FolderOpen />} title="No documents match" description="Remove a filter to see more." />}
  </>);
}
const WEEK = [['Mon', 18400, 15200], ['Tue', 22950, 19800], ['Wed', 14100, 17650], ['Thu', 31200, 21400], ['Fri', 27600, 24100], ['Sat', 4200, 3900], ['Sun', 1800, 2600]].map(([label, value, previous]) => ({ label, value, previous }));
function Reports() {
  const [range, setRange] = React.useState('7d');
  return (<>
    <PageHeader eyebrow="Sales" title="Sales, last 7 days" description="Quotes, bookings and configurator leads, Nov 21 to Nov 27. Sample data until the CPQ is live." actions={
      <Field label="Period" className="w-44"><Select value={range} onValueChange={setRange}><SelectTrigger><SelectValue /></SelectTrigger><SelectContent><SelectItem value="7d">Last 7 days</SelectItem><SelectItem value="30d">Last 30 days</SelectItem><SelectItem value="q">This quarter</SelectItem></SelectContent></Select></Field>} />
    <MetricsBar className="mb-4" metrics={[
      { label: 'Quoted', value: 120250, previous: 104650, format: 'currency' },
      { label: 'Booked', value: 68400, previous: 71200, format: 'currency' },
      { label: 'Win rate', value: 0.42, previous: 0.38, format: 'percent' },
      { label: 'Configurator leads', value: 37, previous: 29 },
      { label: 'Avg days to quote', value: 2, previous: 3, goodDirection: 'down' },
    ]} />
    <div className="grid gap-4 xl:grid-cols-[2fr_1fr]">
      <Card><CardContent className="pt-6"><TrendChart label="Thursday carried the week: $31,200 quoted, mostly the Sample County Sheriff Tahoes" data={WEEK} format="currency" /></CardContent></Card>
      <Card><CardContent className="grid gap-6 pt-6">
        <BarList title="Quoted by agency" columnLabel="Quoted" format="currency" items={[{ label: 'Sample County Sheriff', value: 48200 }, { label: 'Example City PD', value: 31750 }, { label: 'Demo Fire Rescue', value: 17400 }, { label: 'County EMS District', value: 12900 }, { label: 'City Public Works', value: 10000 }]} />
      </CardContent></Card>
    </div>
    <div className="mt-4 grid gap-4 md:grid-cols-2">
      <Card><CardContent className="pt-6"><BarList title="Top SKUs" columnLabel="Units" items={[{ label: 'WHE-LIBERTY2-48', value: 14 }, { label: 'FSG-PATHFINDER', value: 11 }, { label: 'SO-MPOWER-4', value: 48 }, { label: 'HAV-C-VS-1012', value: 9 }, { label: 'SET-PK0400', value: 7 }]} /></CardContent></Card>
      <Card><CardContent className="pt-6"><BarList title="Lead source" columnLabel="Leads" items={[{ label: 'Configurator', value: 37 }, { label: 'Phone', value: 21 }, { label: 'Co-op bid', value: 9 }, { label: 'Referral', value: 6 }]} /></CardContent></Card>
    </div>
  </>);
}
const CALLS = [
  { id: 'c1', when: '18:02', target: 'Shopify', method: 'POST', url: 'https://demo-store.myshopify.com/admin/api/2026-10/graphql.json', status: 200, ms: 412, bytes: 2210, label: 'productSet WHE-LIBERTY2-48',
    request: { headers: { 'content-type': 'application/json', 'x-shopify-access-token': '••••••' }, body: { query: 'mutation productSet($input: ProductSetInput!) { … }', variables: { input: { handle: 'whe-liberty2-48', variants: [{ sku: 'WHE-LIBERTY2-48', price: '2730.00' }] } } } },
    response: { headers: { 'content-type': 'application/json', 'x-request-id': 'b1f0…' }, body: { data: { productSet: { product: { id: 'gid://shopify/Product/1', handle: 'whe-liberty2-48' }, userErrors: [] } } } } },
  { id: 'c2', when: '17:58', target: 'Shopify', method: 'POST', url: 'https://demo-store.myshopify.com/admin/api/2026-10/graphql.json', status: 422, ms: 288, bytes: 640, label: 'productSet C3-Z3-SRN',
    request: { headers: { 'content-type': 'application/json' }, body: { variables: { input: { handle: 'c3-z3-srn', files: [] } } } },
    response: { headers: { 'content-type': 'application/json' }, body: { data: { productSet: { userErrors: [{ field: ['files'], message: 'Product needs at least one image' }] } } } } },
  { id: 'c3', when: '17:40', target: 'QuickBooks', method: 'GET', url: 'https://quickbooks.api.intuit.com/v3/company/•••/item?minorversion=75', status: 200, ms: 655, bytes: 18432, label: 'Item sync',
    request: { headers: { accept: 'application/json' }, body: '' }, response: { headers: { 'content-type': 'application/json' }, body: { QueryResponse: { Item: [{ Name: 'WHE-LIBERTY2-48', UnitPrice: 2730 }], maxResults: 1 } } } },
];
function Integrations() {
  const [active, setActive] = React.useState('c2');
  const call = CALLS.find((c) => c.id === active);
  return (<>
    <PageHeader eyebrow="Admin" title="Integrations" description="Every call the Hub makes to Shopify, QuickBooks and Monday. Failed calls can be retried." />
    <div className="grid grid-cols-1 gap-4 xl:grid-cols-[20rem_1fr]">
      <Card className="h-fit"><CardHeader><CardTitle>Sync log</CardTitle></CardHeader><CardContent className="p-0">
        <ul className="divide-y" aria-label="Recent calls">
          {CALLS.map((c) => (
            <li key={c.id}><button type="button" aria-current={c.id === active || undefined} onClick={() => setActive(c.id)}
              className="flex w-full items-center gap-3 px-4 py-3 text-left hover:bg-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ring aria-[current]:bg-accent">
              <span className="min-w-0 flex-1"><span className="block truncate text-sm font-medium">{c.label}</span><span className="text-2xs text-muted-foreground">{c.target} · {c.when}</span></span>
              <Badge variant={c.status >= 400 ? 'danger' : 'success'} className="num">{c.status}</Badge>
            </button></li>
          ))}
        </ul>
      </CardContent></Card>
      <RequestInspector call={call} onRetry={call.status >= 400 ? () => toast.success('Retry queued') : undefined} />
    </div>
  </>);
}
const PHOTOS = [
  { label: 'Product images', items: ['Front, lit red/blue', 'Front, unlit', 'Side profile', 'Takedown lights on', 'Mounting feet', 'Controller'].map((alt, i) => ({ id: `p${i}`, alt, primary: i === 0 })) },
  { label: 'Install photos · Unit 2214 · Nov 18', items: ['Roof, installed', 'Console wiring', 'Siren amp, rear deck', 'Switch panel'].map((alt, i) => ({ id: `i${i}`, alt })) },
];
function RecordImages() {
  const [sel, setSel] = React.useState(new Set());
  return (<Card><CardHeader className="flex-row items-center justify-between gap-2"><div><CardTitle>Images</CardTitle><CardDescription>{sel.size ? `${sel.size} selected. Shift-click selects a range.` : 'The primary image is what Shopify and the configurator show.'}</CardDescription></div>
    {sel.size ? <div className="flex gap-2"><Button size="sm" variant="outline" onClick={() => setSel(new Set())}>Clear</Button><Button size="sm" variant="destructive-outline">Remove</Button></div> : <Button size="sm" variant="outline"><Upload />Add images</Button>}</CardHeader>
    <CardContent><MediaGrid groups={PHOTOS} selected={sel} onSelectedChange={setSel} /></CardContent></Card>);
}

/* ---------------- v1.1 polish: critique findings and before/after ---------------- */
const FINDINGS = [
  ['Same header on every screen', 'Uppercase tracked eyebrow, then a huge uppercase title, then a grey sentence. Ten screens, one template, so nothing feels designed for its job.', 'Breadcrumb in plain text, sentence-case 24px title, one line of facts (date, counts, owner). Display type only on the website hero.'],
  ['Type scale shouts', 'Archivo Narrow uppercase at 30px for "DASHBOARD" and "DOCUMENTS". Shopify admin, NetSuite and Fleetio all use quiet sentence-case titles; the data is the loud part.', 'Page titles are text-2xl semibold. Narrow uppercase kept for the logo and one brand headline per page.'],
  ['KPI cards with sparklines', 'Four equal cards, number on top, label above, a sparkline with no axis, arrow and %. The default generated dashboard.', 'One compact metric strip. The dashboard body is a work queue: type, item, detail, age, one action.'],
  ['Percent change on tiny counts', '"Below MAP 4 ▲300%" reads like a template computed it. Nobody in a shop says that.', 'Counts show the absolute change (+3), rates show points, money shows %.'],
  ['Coloured alert boxes for routine work', '"Needs attention" was three tinted boxes (red, yellow, blue). Everything shouts, so nothing does.', 'Routine items are rows in the queue. Alerts are kept for things that block work.'],
  ['Pill badges with dots everywhere', 'Status, tags, gate results and "Popular" all used the same rounded pill with a dot.', 'Square-cornered tags, no dot, semibold. Reads like a bin label. Dot is opt-in.'],
  ['Decorative icon tiles', 'Icon in a rounded square above every service and promise, an icon on the main CTA, a big file icon as a fake thumbnail.', 'Removed. Icons stay only in nav, buttons that need them, and the file-type strip.'],
  ['Purposeless gold glow', 'Radial gold gradient behind the configurator and website heroes; spotlight that follows the cursor on service cards.', 'Removed. Flat navy, hairline rules, gold only where it means "act here".'],
  ['Marketing slogans in software', '"One system. Every TFRS app." "Built for the call. Installed in Texas." Happy talk on screens people use to do work.', 'Plain statements of what the page does and what the numbers are.'],
  ['Hero with nothing in it', 'The configurator spent 60% of the first screen on a headline. The website hero was a slogan and two buttons.', 'Configurator opens on the vehicle and build number. Website hero shows a real patrol build sheet with part numbers and prices.'],
  ['Fake-looking data', '"Sample County Sheriff", a scrolling marquee of invented agencies, a "Popular" badge with no basis.', 'Static rows of the 24 brands and 20 agencies already shown on example.com, plus the real TIPS contract, CAGE code and certifications.'],
  ['Every group is the same rounded card', 'Same radius (8px), same padding, same grey gap on every screen, so density never changes.', 'Radius 6px. Lists and queues are tables and divided rows; cards only where a thing is a thing.'],
  ['Charts titled by type, not finding', '"Quoted value by day" with gold-tinted bar lists that looked like highlighted rows.', 'Chart title states the finding. Bar lists use a thin rule under the row so the number reads first.'],
];
const PAIRS = [['desktop-light-hub', 'Hub dashboard'], ['desktop-dark-website', 'example.com'], ['desktop-dark-configurator', 'Configurator'], ['desktop-light-reports', 'Reports'], ['desktop-dark-documents', 'Documents'], ['desktop-light-system', 'System page']];
function Polish({ switcher }) {
  const [pair, setPair] = React.useState(PAIRS[0][0]);
  return (
    <div className="min-h-screen bg-background">
      <header className="sticky top-0 z-30 flex h-14 items-center gap-3 border-b bg-card px-4 md:px-8">
        <span aria-hidden className="grid size-8 place-items-center rounded-sm bg-destructive font-display text-sm font-bold text-destructive-foreground">TF</span>
        <span className="mr-4 hidden text-sm font-semibold sm:inline">v1.1 polish</span>{switcher}
      </header>
      <main className="mx-auto max-w-6xl px-4 pb-24 md:px-8">
        <PageHeader className="mt-8" crumbs="Design system / v1.0 → v1.1" title="Why it read as generated, and what changed" meta="13 findings from a screen-by-screen critique against real operations software. Tell me which ones you disagree with." />
        <ol className="divide-y rounded-md border bg-card">
          {FINDINGS.map(([t, why, fix], i) => (
            <li key={t} className="grid gap-x-6 gap-y-1 p-4 md:grid-cols-[2rem_14rem_1fr_1fr]">
              <span className="num font-mono text-sm text-muted-foreground">{String(i + 1).padStart(2, '0')}</span>
              <span className="text-sm font-semibold">{t}</span>
              <p className="text-sm text-muted-foreground"><span className="sr-only">Problem: </span>{why}</p>
              <p className="text-sm"><span className="font-semibold">Fix: </span>{fix}</p>
            </li>
          ))}
        </ol>
        <section aria-labelledby="ba-h" className="mt-10">
          <div className="mb-3 flex flex-wrap items-center justify-between gap-3">
            <h2 id="ba-h" className="type-h2">Before and after</h2>
            <Tabs value={pair} onValueChange={setPair} variant="pill">
              <TabsList className="flex-wrap h-auto">{PAIRS.map(([k, l]) => <TabsTrigger key={k} value={k}>{l}</TabsTrigger>)}</TabsList>
              {PAIRS.map(([k]) => <TabsContent key={k} value={k} className="hidden" />)}
            </Tabs>
          </div>
          <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
            {['before', 'after'].map((t) => (
              <figure key={t} className="overflow-hidden rounded-md border bg-card">
                <figcaption className="border-b px-3 py-2 text-sm font-semibold">{t === 'before' ? 'v1.0 (before)' : 'v1.1 (after)'}</figcaption>
                <img src={SHOTS[`./review/${pair}-${t}.jpg`]} alt={`${PAIRS.find((p) => p[0] === pair)[1]}, ${t} the polish pass`} className="w-full" loading="lazy" />
              </figure>
            ))}
          </div>
        </section>
      </main>
    </div>
  );
}

/* ---------------- States, stress data and the v1.2 inputs ---------------- */
const STRESS = Array.from({ length: 500 }, (_, i) => ({
  id: `s${i}`, sku: `${['WHE', 'FSG', 'HAV', 'SO'][i % 4]}-STRESS-${String(i).padStart(4, '0')}`,
  name: i % 7 === 0 ? 'Vehicle-specific interior mounting bracket kit for 2025 Chevrolet Tahoe PPV with partition, left-hand drive, center console cutout and rear cargo organizer' : `Part ${i}`,
  vendor: ['Whelen', 'Federal Signal', 'Havis', 'SoundOff Signal'][i % 4], cost: 40 + (i * 7.3) % 900, sell: 50 + (i * 9.1) % 1100, stock: i % 5 ? 'in_stock' : 'low', sync: i % 9 ? 'synced' : 'failed',
}));
const VENDOR_OPTS = ['Whelen', 'Federal Signal', 'Havis', 'Code 3', 'SoundOff Signal', 'Setina', 'Go Rhino', 'Ricochet'].map((v) => ({ value: v, label: v }));
const MODES = [['loaded', 'Loaded'], ['loading', 'Loading'], ['empty', 'Empty'], ['error', 'Error'], ['stress', '500 rows, long names']];
function StatesView() {
  const [mode, setMode] = React.useState('loaded');
  const [vendors, setVendors] = React.useState(['Whelen', 'Havis', 'Code 3', 'Setina']);
  const [range, setRange] = React.useState(undefined);
  const [day, setDay] = React.useState(undefined);
  const [errKind, setErrKind] = React.useState('error');
  const columns = React.useMemo(() => [
    { accessorKey: 'sku', meta: { label: 'SKU', mono: true }, header: 'SKU' },
    { accessorKey: 'name', meta: { label: 'Name' }, header: 'Name', cell: ({ getValue }) => <span className="line-clamp-1 max-w-72" title={getValue()}>{getValue()}</span> },
    { accessorKey: 'vendor', meta: { label: 'Vendor' }, header: 'Vendor' },
    { accessorKey: 'sell', meta: { label: 'Sell', align: 'right' }, header: () => <div className="text-right">Sell</div>, cell: ({ getValue }) => <span className="font-mono font-medium">{money(getValue())}</span> },
    { accessorKey: 'sync', meta: { label: 'Shopify' }, header: 'Shopify', cell: ({ getValue }) => <StatusBadge status={getValue()} /> },
  ], []);
  const data = mode === 'stress' ? STRESS : mode === 'loaded' ? SKUS : [];
  return (<>
    <PageHeader eyebrow="System" title="States and inputs" description="Every data surface has four states: loading, empty, error and full. Stress data checks the full one." />
    <div role="group" aria-label="Table state" className="mb-3 flex flex-wrap gap-1">
      {MODES.map(([m, l]) => <Button key={m} size="sm" variant={mode === m ? 'secondary' : 'ghost'} aria-pressed={mode === m} onClick={() => setMode(m)}>{l}</Button>)}
    </div>
    <DataTable columns={columns} data={data} getRowId={(r) => r.id} pageSize={8} loading={mode === 'loading'}
      emptyState={<EmptyState size="sm" icon={<Search />} title="No SKUs yet" description="Import a vendor price file to fill the catalog." action={<Button size="sm">Import a price file</Button>} />}
      errorState={mode === 'error' ? <ErrorState size="sm" title="Could not load SKUs" description="The catalog request timed out. Nothing was changed." detail="GET /entities/Sku 504" onRetry={() => setMode('loaded')} /> : undefined} />
    <div className="mt-6 grid gap-4 lg:grid-cols-2">
      <Card><CardHeader><CardTitle>Inputs</CardTitle><CardDescription>Date, range and multi-select, all keyboard operable.</CardDescription></CardHeader>
        <CardContent className="grid gap-4">
          <Field label="Install date"><DatePicker value={day} onValueChange={setDay} /></Field>
          <Field label="Report range" hint="Presets cover the reports the Hub runs."><DateRangePicker value={range} onValueChange={setRange} /></Field>
          <Field label="Vendors" hint="Type to filter. Backspace removes the last chip."><MultiSelect options={VENDOR_OPTS} value={vendors} onValueChange={setVendors} placeholder="Any vendor" /></Field>
        </CardContent></Card>
      <Card><CardHeader><CardTitle>Error kinds</CardTitle><CardDescription>Error, offline and no access each say what to do next.</CardDescription></CardHeader>
        <CardContent>
          <div role="group" aria-label="Error kind" className="mb-2 flex gap-1">{[['error', 'Error'], ['offline', 'Offline'], ['forbidden', 'No access']].map(([k, l]) => <Button key={k} size="sm" variant={errKind === k ? 'secondary' : 'ghost'} aria-pressed={errKind === k} onClick={() => setErrKind(k)}>{l}</Button>)}</div>
          <ErrorState size="sm" kind={errKind} onRetry={() => toast('Retrying')} />
        </CardContent></Card>
    </div>
    <Card className="mt-4"><CardContent className="grid gap-6 pt-6 lg:grid-cols-2">
      <Chart title="Quoted vs. booked, last 7 days" kind="line" format="currency" config={{ quoted: { label: 'Quoted', color: 'chart-1' }, booked: { label: 'Booked', color: 'chart-2' } }}
        data={WEEK.map((d, i) => ({ label: d.label, quoted: d.value, booked: Math.round(d.value * [0.4, 0.7, 0.5, 0.3, 0.8, 0.6, 0.5][i % 7]) }))} />
      <Chart title="Margin by vendor" kind="bar" format="percent" config={{ margin: { label: 'Margin', color: 'chart-1' } }}
        data={[{ label: 'Whelen', margin: 0.27 }, { label: 'Fed Signal', margin: 0.24 }, { label: 'Havis', margin: 0.31 }, { label: 'Code 3', margin: 0.26 }, { label: 'SoundOff', margin: 0.22 }]} />
    </CardContent></Card>
    <Card className="mt-4"><CardHeader><CardTitle>Loading a dashboard</CardTitle><CardDescription>Skeletons keep the layout the page will have, so nothing jumps when data arrives.</CardDescription></CardHeader>
      <CardContent aria-busy="true"><span className="sr-only">Loading dashboard</span>
        <div aria-hidden className="grid grid-cols-2 gap-px overflow-hidden rounded-lg border bg-border sm:grid-cols-4">{[0, 1, 2, 3].map((i) => <div key={i} className="grid gap-2 bg-card p-4"><Skeleton className="h-3 w-16" /><Skeleton className="h-7 w-24" /></div>)}</div>
      </CardContent></Card>
  </>);
}

/* ---------------- Portal: logged-in website, same shell as the configurator ---------------- */
const PORTAL_QUOTES = [
  ['Sample estimate 1', 'Patrol upfit, 4 Tahoe PPV', 'Quote sent', 'sent'],
  ['Sample estimate 2', 'Command vehicle console', 'In review at TFRS', 'pending'],
  ['Saved build', '2025 Tahoe PPV, Liberty II', 'Not sent yet', 'draft'],
];
function PortalQuotes({ actions }) {
  return (
    <FamilyShell active="open" actions={actions}>
      <PageHeader crumbs="Quotes" title="Open quotes" meta="Placeholders below, not real customers." actions={<Button variant="brand">Start a new build</Button>} />
      <div className="max-w-4xl overflow-hidden rounded-xl bg-card shadow-card">
        <ul className="divide-y">
          {PORTAL_QUOTES.map(([k, title, note, st]) => (
            <li key={title} className="flex items-center gap-3 px-4 py-3.5">
              <div className="min-w-0 flex-1"><div className="text-sm font-medium">{title}</div><div className="text-2xs text-muted-foreground">{k} · {note}</div></div>
              <StatusBadge status={st} label={st === 'sent' ? 'Sent' : st === 'pending' ? 'In review' : 'Draft'} />
              <Button size="sm" variant="outline">Open</Button>
            </li>
          ))}
        </ul>
      </div>
    </FamilyShell>
  );
}

function Batch1View() {
  const [mode, setMode] = React.useState('full');
  const [items, setItems] = React.useState([
    { id: 1, title: 'Backorder: Whelen 9PDCDC', detail: 'Ship date moved to Dec 18', time: '10 min ago', unread: true, icon: Truck },
    { id: 2, title: 'Shipment from Havis', detail: 'Tracking added to PO 1042', time: '2 h ago', unread: true, icon: Truck },
    { id: 3, title: 'Price file approved', detail: 'Setina, 214 lines', time: 'Yesterday', unread: false, icon: Upload },
  ]);
  const [tags, setTags] = React.useState(['Law enforcement', 'Light bars']);
  const [sel, setSel] = React.useState('tx');
  const tree = [{ id: 'tx', label: 'Texas', count: 254, children: [{ id: 'tx-harris', label: 'Harris County', count: 41, children: [{ id: 'houston', label: 'Houston', count: 12, children: [{ id: 'hpd', label: 'Police department', count: 1 }, { id: 'hfd', label: 'Fire department', count: 1 }] }, { id: 'pasadena', label: 'Pasadena', count: 6 }] }, { id: 'tx-travis', label: 'Travis County', count: 23 }] }, { id: 'ok', label: 'Oklahoma', count: 18 }];
  const groups = [{ label: 'Today', events: [{ id: 'a', actor: 'Sample User', action: 'approved the price file for', target: 'Setina', time: '9:12 AM', icon: Check }, { id: 'b', actor: 'System', action: 'matched shipment to', target: 'PO 1042', time: '8:40 AM', icon: Truck }] }, { label: 'Yesterday', events: [{ id: 'c', actor: 'Sample User', action: 'changed vendor markup on', target: 'Havis', time: '4:05 PM', icon: Pencil }] }];
  return (<>
    <PageHeader eyebrow="System" title="Inbox, timeline, tags and tree" description="Four components sourced from 21st.dev picks and rebuilt on our parts. Each shows loading, empty, error and full." actions={<div role="group" aria-label="State to preview" className="flex gap-1">{['full', 'loading', 'empty', 'error'].map((m) => <Button key={m} size="sm" variant={mode === m ? 'default' : 'outline'} aria-pressed={mode === m} onClick={() => setMode(m)}>{m}</Button>)}</div>} />
    <div className="grid gap-4 lg:grid-cols-2">
      <Card><CardHeader><CardTitle>Notification inbox</CardTitle><CardDescription>Open the bell. Unread count, tabs, mark all read.</CardDescription></CardHeader>
        <CardContent className="flex justify-end"><NotificationInbox items={mode === 'empty' ? [] : items} state={mode === 'empty' ? 'full' : mode} onMarkAllRead={() => setItems(items.map((i) => ({ ...i, unread: false })))} onItemClick={(i) => setItems(items.map((x) => (x.id === i.id ? { ...x, unread: false } : x)))} onViewAll={() => {}} /></CardContent></Card>
      <Card><CardHeader><CardTitle>Activity timeline</CardTitle><CardDescription>Grouped by day, on a rail.</CardDescription></CardHeader>
        <CardContent><ActivityTimeline groups={mode === 'empty' ? [] : groups} state={mode === 'empty' ? 'full' : mode} /></CardContent></Card>
      <Card><CardHeader><CardTitle>Tag input</CardTitle><CardDescription>Enter or comma adds, Backspace removes, click a tag to edit.</CardDescription></CardHeader>
        <CardContent><TagInput value={mode === 'empty' ? [] : tags} onChange={setTags} max={6} label="Product tags" invalid={mode === 'error'} /></CardContent></Card>
      <Card><CardHeader><CardTitle>Tree browser</CardTitle><CardDescription>State, county, municipality, agency. Arrow keys, Home, End and typing a letter all work.</CardDescription></CardHeader>
        <CardContent><TreeBrowser nodes={mode === 'empty' ? [] : tree} state={mode === 'empty' ? 'full' : mode} selectedId={sel} onSelect={(n) => setSel(n.id)} defaultExpanded={['tx', 'tx-harris']} label="Clients by place" /></CardContent></Card>
    </div>
  </>);
}
