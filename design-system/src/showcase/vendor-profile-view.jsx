import * as React from 'react';
import { Phone, Mail, Truck, FileText, Clock, PhoneCall, Pencil, ExternalLink } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { PageHeader } from '@/components/tfrs/page-header';
import { StatusBadge } from '@/components/tfrs/status-badge';
import { ActivityTimeline } from '@/components/tfrs/activity-timeline';
import { SKUS } from './data';

// Supplier profile. One job: "how do I get product from this company?" The page is about the people and the process
// we deal with, so the distributor (GT Distributors) is the profile, and the brand it carries (Whelen) hangs under it.
// Order of the page: who to call and how to order, what is waiting on them, then the reference detail behind tabs.
// Phone numbers and names below are placeholders until the real contact is entered in the Hub.
const FACTS = [
  ['Account number', 'Placeholder', 'mono'],
  ['Terms', 'Net 30'],
  ['Brands through GT', 'Whelen'],
  ['Last order', 'Nov 18, 2026'],
  ['Open POs', '3'],
  ['Waiting on GT', '2'],
];
const STEPS = [
  ['Call GT for the price', 'Pricing is by phone only. Do not use the old list price or the Hub sell price in a quote until GT confirms.'],
  ['Get it in writing', 'Ask for a quote number and the price good-through date by email, and log the call under Price requests.'],
  ['Place the PO', 'Order against the quote number so GT can match it. Volume changes the price, so order the quantity you quoted.'],
  ['Watch for the confirmation', 'Order confirmation, ship notice and backorder emails land under Alerts. Match any that come in unmatched.'],
];
const WAITING = [
  { id: 'a1', icon: PhoneCall, title: 'Price request, no answer yet', detail: '6 lightbars for a Harris County quote, called Dec 1', age: '3 d', to: 'Log the reply' },
  { id: 'a2', icon: Truck, title: 'Backorder on WHE-CORE', detail: 'PO 4471, ship date moved from Dec 2 to Dec 16', age: '1 d', to: 'View alert' },
  { id: 'a3', icon: Mail, title: 'Unmatched email', detail: 'Shipping notice with no matching PO', age: '3 h', to: 'Match to PO' },
];
const REQUESTS = [
  { id: 'r1', date: 'Dec 1', who: 'Travis D.', items: '6 x WHE-LIBERTY2-48', quote: 'Waiting', price: 'Waiting', good: 'n/a' },
  { id: 'r2', date: 'Nov 14', who: 'Travis D.', items: '2 x WHE-CORE, 4 x WHE-ION-TS', quote: 'Placeholder', price: 'Entered on PO 4471', good: '30 days' },
];
const GROUPS = [
  { label: 'Today', events: [{ id: 'e1', actor: 'Inbox', action: 'matched a ship notice to', target: 'PO 4468', time: '9:12 AM', icon: Truck }] },
  { label: 'Dec 1', events: [{ id: 'e2', actor: 'Travis D.', action: 'logged a price request for', target: '6 x WHE-LIBERTY2-48', time: '2:40 PM', icon: PhoneCall }] },
];

function Facts() {
  return (
    <dl className="grid grid-cols-2 gap-x-6 gap-y-3 border-b pb-5 mb-5 sm:grid-cols-3 lg:grid-cols-6">
      {FACTS.map(([k, v, kind]) => (
        <div key={k} className="min-w-0"><dt className="text-xs text-muted-foreground">{k}</dt><dd className={kind === 'mono' ? 'num font-mono text-sm' : 'num text-sm font-medium'}>{v}</dd></div>
      ))}
    </dl>
  );
}

function HowToOrder() {
  return (
    <section aria-labelledby="vp-how">
      <h2 id="vp-how" className="type-h2 mb-2">How to order from GT</h2>
      <ol className="divide-y rounded-lg border bg-card">
        {STEPS.map(([t, d], i) => (
          <li key={t} className="flex gap-3 px-4 py-3">
            <span aria-hidden className="num mt-0.5 w-4 shrink-0 text-sm font-semibold text-muted-foreground">{i + 1}</span>
            <div className="min-w-0"><p className="text-sm font-medium">{t}</p><p className="text-sm text-muted-foreground">{d}</p></div>
          </li>
        ))}
      </ol>
    </section>
  );
}

function Waiting({ title = 'Waiting on GT' }) {
  return (
    <section aria-labelledby="vp-wait">
      <h2 id="vp-wait" className="type-h2 mb-2">{title} <span className="num text-muted-foreground">({WAITING.length})</span></h2>
      <ul className="divide-y rounded-lg border bg-card">
        {WAITING.map(({ id, icon: Icon, title: t, detail, age, to }) => (
          <li key={id} className="flex flex-wrap items-center gap-x-3 gap-y-2 px-4 py-3">
            <Icon aria-hidden className="size-4 shrink-0 text-muted-foreground" />
            <div className="min-w-0 flex-1 basis-48"><p className="text-sm font-medium">{t}</p><p className="text-xs text-muted-foreground">{detail}</p></div>
            <span className="num hidden text-xs text-muted-foreground sm:inline">{age}</span>
            <Button size="sm" variant="outline">{to}</Button>
          </li>
        ))}
      </ul>
    </section>
  );
}

function Contact() {
  return (
    <Card>
      <CardHeader><CardTitle>Who to call</CardTitle><CardDescription>Placeholder until the real rep is entered</CardDescription></CardHeader>
      <CardContent className="grid gap-3 text-sm">
        <div><p className="font-medium">Sales representative</p><p className="text-muted-foreground">Handles Whelen pricing and orders</p></div>
        <a href="#vp" className="flex items-center gap-2 font-medium text-primary underline underline-offset-2"><Phone aria-hidden className="size-4" /> (000) 000-0000</a>
        <a href="#vp" className="flex items-center gap-2 text-primary underline underline-offset-2"><Mail aria-hidden className="size-4" /> rep@example.com</a>
        <p className="flex items-center gap-2 text-muted-foreground"><Clock aria-hidden className="size-4" /> Hours: placeholder</p>
        <Button size="sm" variant="outline" className="justify-self-start">All contacts</Button>
      </CardContent>
    </Card>
  );
}

function SideCards() {
  return (
    <div className="grid h-fit gap-4">
      <Contact />
      <Card><CardHeader><CardTitle>Portals</CardTitle></CardHeader>
        <CardContent className="grid gap-1 text-sm">
          {['GT order portal', 'Order tracking'].map((p) => <a key={p} href="#vp" className="flex items-center justify-between rounded-md px-2 py-1.5 hover:bg-muted">{p}<ExternalLink aria-hidden className="size-3.5 text-muted-foreground" /></a>)}
        </CardContent></Card>
      <Card><CardHeader><CardTitle>Notes</CardTitle></CardHeader><CardContent className="text-sm text-muted-foreground">Whelen is always quoted by Sales. GT price varies with volume, so never show a Whelen price to a customer until GT confirms.</CardContent></Card>
    </div>
  );
}

export function VendorProfileView() {
  const rows = SKUS.filter((s) => s.vendor === 'Whelen');
  return (<>
    <PageHeader crumbs="Vendors / GT Distributors" title="GT Distributors" status={<><StatusBadge status="active" /><Badge variant="warning">Call for pricing</Badge></>}
      meta="Distributor · we buy Whelen through GT and must call for every price"
      actions={<><Button variant="outline"><PhoneCall /> Log a price request</Button><Button><Pencil /> Edit vendor</Button></>} />
    <Facts />
    <Tabs defaultValue="overview" className="min-w-0">
      <TabsList>
        <TabsTrigger value="overview">Overview</TabsTrigger><TabsTrigger value="requests">Price requests</TabsTrigger><TabsTrigger value="brands">Brands and parts</TabsTrigger>
        <TabsTrigger value="contacts">Contacts</TabsTrigger><TabsTrigger value="alerts">Alerts</TabsTrigger><TabsTrigger value="activity">Activity</TabsTrigger>
      </TabsList>
      <TabsContent value="overview">
        <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_20rem]">
          <div className="grid min-w-0 gap-6"><HowToOrder /><Waiting /></div>
          <SideCards />
        </div>
      </TabsContent>
      <TabsContent value="requests">
        <Table><TableHeader><TableRow><TableHead>Called</TableHead><TableHead>By</TableHead><TableHead>What we asked for</TableHead><TableHead>Quote number</TableHead><TableHead>Price</TableHead><TableHead>Good for</TableHead></TableRow></TableHeader>
          <TableBody>{REQUESTS.map((r) => <TableRow key={r.id}><TableCell>{r.date}</TableCell><TableCell>{r.who}</TableCell><TableCell>{r.items}</TableCell><TableCell>{r.quote === 'Waiting' ? <Badge variant="warning">Waiting</Badge> : r.quote}</TableCell><TableCell>{r.price}</TableCell><TableCell>{r.good}</TableCell></TableRow>)}</TableBody></Table>
      </TabsContent>
      <TabsContent value="brands">
        <p className="mb-3 text-sm text-muted-foreground">Whelen, bought through GT. Sell prices stay blank until a quote is logged.</p>
        <Table><TableHeader><TableRow><TableHead>SKU</TableHead><TableHead>Name</TableHead><TableHead>Category</TableHead><TableHead>Price</TableHead></TableRow></TableHeader>
          <TableBody>{rows.map((s) => <TableRow key={s.id}><TableCell className="type-sku">{s.sku}</TableCell><TableCell>{s.name}</TableCell><TableCell>{s.category}</TableCell><TableCell><Badge variant="neutral">Quotes by Sales</Badge></TableCell></TableRow>)}</TableBody></Table>
      </TabsContent>
      <TabsContent value="contacts">
        <Table><TableHeader><TableRow><TableHead>Name</TableHead><TableHead>Role</TableHead><TableHead>Phone</TableHead><TableHead>Email</TableHead></TableRow></TableHeader>
          <TableBody><TableRow><TableCell>Placeholder contact</TableCell><TableCell>Sales representative</TableCell><TableCell className="num">(000) 000-0000</TableCell><TableCell>rep@example.com</TableCell></TableRow></TableBody></Table>
      </TabsContent>
      <TabsContent value="alerts"><div className="max-w-3xl"><Waiting title="Open alerts" /></div></TabsContent>
      <TabsContent value="activity"><div className="max-w-2xl"><ActivityTimeline groups={GROUPS} /></div></TabsContent>
    </Tabs>
  </>);
}
