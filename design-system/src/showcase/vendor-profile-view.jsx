import * as React from 'react';
import { ShieldCheck, ExternalLink, Upload, Pencil, AlertTriangle, Truck, FileText, Mail } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { PageHeader } from '@/components/tfrs/page-header';
import { StatusBadge } from '@/components/tfrs/status-badge';
import { ActivityTimeline } from '@/components/tfrs/activity-timeline';
import { money } from '@/components/tfrs/price-delta';
import { SKUS } from './data';

// Vendor profile. One job: answer "where do we stand with this vendor right now, and what do I do next?"
// Order of the page is the order of the question: who they are (header + facts), what needs me (attention),
// then the reference detail behind tabs. Admin-only data (markup, contacts, sender emails) is marked and hidden for staff.
const FACTS = [
  ['Account number', 'TX-1RS-0412', 'mono'],
  ['Terms', 'Net 30'],
  ['Markup', '25%', 'admin'],
  ['Price list', 'Nov 26, 2026'],
  ['Open POs', '3'],
  ['Open alerts', '3'],
];
const ATTENTION = [
  { id: 'a1', icon: Truck, title: 'Backorder on WHE-CORE', detail: 'PO 4471, ship date moved from Dec 2 to Dec 16', age: '1 d', to: 'View alert' },
  { id: 'a2', icon: FileText, title: 'Price file waiting for review', detail: 'whelen-2026-11.xlsx · 142 lines · 9 below 20% margin', age: '1 d', to: 'Review prices' },
  { id: 'a3', icon: Mail, title: 'Unmatched email', detail: 'Shipping notice with no matching PO', age: '3 h', to: 'Match to PO' },
];
const TERMS = [
  ['Payment terms', 'Net 30'], ['Ships from', 'Placeholder city, ST'], ['Freight', 'Prepaid and added'], ['Sell price rule', 'Cost plus markup, manual override allowed'],
  ['Quote handling', 'Quotes by Sales (pricing varies with volume, bought through GT Distributors)'],
];
const FILES = [
  { id: 'f1', name: 'whelen-2026-11.xlsx', date: 'Nov 26, 2026', lines: 142, status: 'pending' },
  { id: 'f2', name: 'whelen-2026-08.xlsx', date: 'Aug 14, 2026', lines: 138, status: 'approved' },
  { id: 'f3', name: 'whelen-2026-04.xlsx', date: 'Apr 3, 2026', lines: 131, status: 'approved' },
];
const GROUPS = [
  { label: 'Today', events: [{ id: 'e1', actor: 'Inbox', action: 'matched a shipping notice to', target: 'PO 4468', time: '9:12 AM', icon: Truck }] },
  { label: 'Nov 26', events: [{ id: 'e2', actor: 'Travis D.', action: 'uploaded', target: 'whelen-2026-11.xlsx', time: '2:40 PM', icon: Upload }, { id: 'e3', actor: 'Hub', action: 'flagged 9 lines below 20% margin', time: '2:41 PM', icon: AlertTriangle }] },
];

function Facts({ role }) {
  return (
    <dl className="grid grid-cols-2 gap-x-6 gap-y-3 border-b pb-5 mb-5 sm:grid-cols-3 lg:grid-cols-6">
      {FACTS.filter(([, , kind]) => kind !== 'admin' || role === 'admin').map(([k, v, kind]) => (
        <div key={k} className="min-w-0"><dt className="text-xs text-muted-foreground">{k}</dt><dd className={kind === 'mono' ? 'num font-mono text-sm' : 'num text-sm font-medium'}>{v}</dd></div>
      ))}
    </dl>
  );
}

function Attention() {
  return (
    <section aria-labelledby="vp-att">
      <h2 id="vp-att" className="type-h2 mb-2">Needs attention <span className="num text-muted-foreground">({ATTENTION.length})</span></h2>
      <ul className="divide-y rounded-lg border bg-card">
        {ATTENTION.map(({ id, icon: Icon, title, detail, age, to }) => (
          <li key={id} className="flex flex-wrap items-center gap-x-3 gap-y-2 px-4 py-3">
            <Icon aria-hidden className="size-4 shrink-0 text-muted-foreground" />
            <div className="min-w-0 flex-1 basis-48"><p className="text-sm font-medium">{title}</p><p className="text-xs text-muted-foreground">{detail}</p></div>
            <span className="num hidden text-xs text-muted-foreground sm:inline">{age}</span>
            <Button size="sm" variant="outline">{to}</Button>
          </li>
        ))}
      </ul>
    </section>
  );
}

function Terms() {
  return (
    <section aria-labelledby="vp-terms">
      <div className="mb-2 flex items-center justify-between"><h2 id="vp-terms" className="type-h2">Terms and pricing</h2><Button size="sm" variant="ghost"><Pencil /> Edit</Button></div>
      <dl className="divide-y rounded-lg border bg-card text-sm">
        {TERMS.map(([k, v]) => <div key={k} className="grid gap-1 px-4 py-2.5 sm:grid-cols-[11rem_1fr]"><dt className="text-muted-foreground">{k}</dt><dd>{v}</dd></div>)}
      </dl>
    </section>
  );
}

function SideCards({ role }) {
  return (
    <div className="grid h-fit gap-4">
      {role === 'admin' && <Card><CardHeader><CardTitle>Primary contact</CardTitle><CardDescription>Admin only</CardDescription></CardHeader>
        <CardContent className="grid gap-1 text-sm"><p className="font-medium">Placeholder contact</p><p className="text-muted-foreground">Sales representative</p><a className="text-primary underline underline-offset-2" href="#vp">rep@example.com</a></CardContent></Card>}
      <Card><CardHeader><CardTitle>Portals and accounts</CardTitle></CardHeader>
        <CardContent className="grid gap-2 text-sm">
          {['Dealer portal', 'Order tracking', 'Price list downloads'].map((p) => <a key={p} href="#vp" className="flex items-center justify-between rounded-md px-2 py-1.5 hover:bg-muted">{p}<ExternalLink aria-hidden className="size-3.5 text-muted-foreground" /></a>)}
        </CardContent></Card>
      <Card><CardHeader><CardTitle>Notes</CardTitle></CardHeader><CardContent className="text-sm text-muted-foreground">Whelen pricing is always quoted by Sales. Do not show list prices to customers.</CardContent></Card>
    </div>
  );
}

export function VendorProfileView({ role = 'admin' }) {
  const rows = SKUS.filter((s) => s.vendor === 'Whelen');
  return (<>
    <PageHeader crumbs="Vendors / Whelen" title="Whelen" status={<><StatusBadge status="active" /><Badge variant="success"><ShieldCheck aria-hidden className="size-3" /> Verified</Badge></>}
      meta="Manufacturer · lightbars, perimeter, controllers · bought through GT Distributors"
      actions={<><Button variant="outline"><Upload /> Upload price list</Button><Button>Edit vendor</Button></>} />
    <Facts role={role} />
    <Tabs defaultValue="overview" className="min-w-0">
      <TabsList>
        <TabsTrigger value="overview">Overview</TabsTrigger><TabsTrigger value="catalog">Catalog</TabsTrigger><TabsTrigger value="files">Price files</TabsTrigger>
        {role === 'admin' && <TabsTrigger value="contacts">Contacts</TabsTrigger>}<TabsTrigger value="alerts">Alerts</TabsTrigger><TabsTrigger value="activity">Activity</TabsTrigger>
      </TabsList>
      <TabsContent value="overview">
        <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_20rem]">
          <div className="grid min-w-0 gap-6"><Attention /><Terms /></div>
          <SideCards role={role} />
        </div>
      </TabsContent>
      <TabsContent value="catalog">
        <Table><TableHeader><TableRow><TableHead>SKU</TableHead><TableHead>Name</TableHead><TableHead>Category</TableHead><TableHead className="text-right">Cost</TableHead><TableHead className="text-right">Sell</TableHead></TableRow></TableHeader>
          <TableBody>{rows.map((s) => <TableRow key={s.id}><TableCell className="type-sku">{s.sku}</TableCell><TableCell>{s.name}</TableCell><TableCell>{s.category}</TableCell><TableCell className="num text-right font-mono">{money(s.cost)}</TableCell><TableCell className="num text-right font-mono">{money(s.sell)}</TableCell></TableRow>)}</TableBody></Table>
      </TabsContent>
      <TabsContent value="files">
        <Table><TableHeader><TableRow><TableHead>File</TableHead><TableHead>Received</TableHead><TableHead className="text-right">Lines</TableHead><TableHead>Status</TableHead></TableRow></TableHeader>
          <TableBody>{FILES.map((f) => <TableRow key={f.id}><TableCell className="font-medium">{f.name}</TableCell><TableCell>{f.date}</TableCell><TableCell className="num text-right">{f.lines}</TableCell><TableCell><StatusBadge status={f.status} /></TableCell></TableRow>)}</TableBody></Table>
      </TabsContent>
      <TabsContent value="contacts">
        <Table><TableHeader><TableRow><TableHead>Name</TableHead><TableHead>Role</TableHead><TableHead>Email</TableHead></TableRow></TableHeader>
          <TableBody><TableRow><TableCell>Placeholder contact</TableCell><TableCell>Sales representative</TableCell><TableCell>rep@example.com</TableCell></TableRow></TableBody></Table>
      </TabsContent>
      <TabsContent value="alerts"><div className="max-w-3xl"><Attention /></div></TabsContent>
      <TabsContent value="activity"><div className="max-w-2xl"><ActivityTimeline groups={GROUPS} /></div></TabsContent>
    </Tabs>
  </>);
}
