import * as React from 'react';
import { Phone, Mail, Clock, PhoneCall, Pencil, ShieldAlert, FileQuestion, Truck } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Alert } from '@/components/ui/alert';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { PageHeader } from '@/components/tfrs/page-header';
import { StatusBadge } from '@/components/tfrs/status-badge';

// Vendor profile. One job: "how do I get product from this company, and what is open with them?"
// Fields come from the "TFRS Vendor Profiles (from Gmail)" sheet, so every section answers something staff ask:
//   who do I contact, how do we order, what do we owe or wait on, what is unconfirmed, and (admins only) what do we pay.
// Price data (discounts, dealer pricing, quote and invoice amounts) shows to admins only. Everyone else sees the rest.
// Names, phones and emails are placeholders here; the Hub fills them from the vendor record.
const VENDORS = {
  gt: {
    name: 'GT Distributors', kind: 'Distributor', status: 'active', callForPrice: true, site: 'gtdist.com',
    meta: 'Public-safety distributor. We buy Whelen, Havis and Setina through GT, and every price is a phone or email quote.',
    facts: [['Customer number', 'Not on file', 'gap'], ['Terms', 'Pre-pay', 'gap'], ['Typical lead time', 'About 6 weeks'], ['Last contact', 'Nov 25, 2026'], ['Open items', '2']],
    brands: ['Whelen', 'Havis', 'Setina'],
    steps: [['Email the purchasing director for a quote', 'Ask for a QTE number. Pricing comes back on a GT quote form.'], ['Approve by reply', 'Reply "proceed" on the quote email. GT issues an ORD number against our PO.'], ['Send confirmations to purchasing', 'PO confirmations go to the purchasing mailbox and ship notices to the shipping mailbox.'], ['Watch the shipment', 'Order confirmation and ship notices land under Alerts. Match any that come in unmatched.']],
    contacts: [['Purchasing director', 'Main contact and account rep', 'Orders and quotes'], ['Scanner / copy-fax', 'Sends scanned quotes and drawings', 'Auto sender']],
    people: 'Four TFRS staff send quote requests: two on the sales side, two on purchasing.',
    open: [{ id: 'o1', icon: FileQuestion, title: 'Quote QTE0236958 pending', detail: 'Port Arthur 2027 Tahoes x10, no approval seen', age: 'Open' }, { id: 'o2', icon: FileQuestion, title: 'Quote QTE0236442 pending', detail: 'No approval seen', age: 'Open' }],
    gaps: ['No invoices, statements, terms or account number found in mail. Invoices may be paid by card.', 'Terms say pre-pay in our sheet, but no mail confirms it.'],
    warn: null,
    activity: [['Nov 25', 'Auto-reply', '', 'Dallas ISD Tahoes x7 patrol thread', ''], ['Nov 20', 'Promo', '', 'Legacy light bar promo in smoked lenses', ''], ['Oct 21', 'Shipment', '', 'Port Arthur PD PIU light bar package shipped, about 6 weeks after approval', ''], ['Sep 9', 'Approval', 'QTE', 'Port Arthur PD PIU light bar package approved', '$ amount']],
    pricing: 'Quotes on GT QTE forms. Manufacturer promos are passed through. Whelen is always "Quotes by Sales" because GT pricing varies with volume.',
  },
  ms: {
    name: 'MS Distribution', kind: 'Distributor', status: 'active', callForPrice: false, site: 'msdistribution.com',
    meta: 'Reseller-only distributor of Havis, Setina, Gamber-Johnson, Jotto, Troy and Feniex. Weekly in-stock list.',
    facts: [['Customer number', 'On file'], ['Terms', 'ACH, check or card'], ['Typical lead time', 'In stock ships in 24 h'], ['Last contact', 'Nov 13, 2026'], ['Open items', '2']],
    brands: ['Havis', 'Setina', 'Gamber-Johnson', 'Jotto', 'Troy', 'Feniex'],
    steps: [['Ask your account manager for a quote', 'They email it back. Quote numbers run in the 35000 to 42000 range.'], ['Sign the quote, send a PO or reply approving it', 'Any of the three works.'], ['Choose how to pay', 'ACH or check gets the better discount than card. Card has been used.'], ['Check the Monday in-stock list first', 'In-stock items ship within 24 hours.']],
    contacts: [['Dedicated account manager', 'Main contact', 'Quotes and orders'], ['Senior dedicated account manager', 'Also handles the account', 'Backup']],
    people: 'Orders come from purchasing. Invoices are copied to our bookkeeper.',
    open: [{ id: 'o1', icon: FileQuestion, title: 'Quote 42619 may still be pending', detail: 'Sent Nov 2', age: '32 d' }, { id: 'o2', icon: FileQuestion, title: 'Check whether invoice 39613 is paid', detail: 'Not verified', age: 'Open' }],
    gaps: ['Credit-terms approval status is unknown.'],
    warn: null,
    activity: [['Nov 13', 'Invoice', '39613', 'Invoice', '$ amount'], ['Nov 2', 'Quote', '42619', 'Quote', '$ amount'], ['Feb 11', 'Quote', '', 'Panasonic docking station quote', '$ amount']],
    pricing: 'Resellers only; our resale certificate is on file. 30% off list when paying by ACH, check or credit terms, 27.5% by card.',
  },
  metra: {
    name: 'Metra Electronics', kind: 'Manufacturer, direct', status: 'active', callForPrice: false, site: 'metra-autosound.com',
    meta: 'Install Bay wire, relays and electrical parts. We order direct from the account manager and prepay by card.',
    facts: [['Account number', 'Conflicts in mail', 'gap'], ['Terms', 'Prepaid by card'], ['Typical lead time', 'Ships UPS'], ['Last contact', 'Oct 29, 2026'], ['Open items', '1']],
    brands: ['Install Bay'],
    steps: [['Send the PO by email or phone to the rep', 'Use our PO reference, like the buyer initials and date.'], ['Wait for the order confirmation', 'Metra sends one back.'], ['Pay the invoice by card', 'Invoices come through the card portal.'], ['Confirm the card on file', 'Metra asked for a replacement card on Oct 27.']],
    contacts: [['South Central / South East account manager', 'Main contact', 'Orders'], ['Commercial accounts desk', 'Sales support', 'Backup'], ['Tech support', 'Technical line', 'Product questions']],
    people: 'Two buyers order. Invoices go to the shared inbox and billing.',
    open: [{ id: 'o1', icon: FileQuestion, title: 'Replacement card requested', detail: 'Card on file closed Oct 27. Unclear whether we sent a new one.', age: '38 d' }],
    gaps: ['Account number differs between mails (two versions).'],
    warn: 'Metra invoice emails say a new remittance address is effective immediately (seen Oct 29). Call the account manager to confirm before paying any invoice.',
    activity: [['Oct 29', 'Invoice', '6224597', 'Invoice with remittance address change notice', '$ amount'], ['Oct 27', 'Notice', '', 'Card on file closed, new card requested', '']],
    pricing: 'Upfitter "Install Bay Silver" price sheet. Price increase effective Jun 1, 2026.',
  },
};

function Facts({ v }) {
  return (
    <dl className="grid grid-cols-2 gap-x-6 gap-y-3 border-b pb-5 mb-5 sm:grid-cols-3 lg:grid-cols-5">
      {v.facts.map(([k, val, kind]) => (
        <div key={k} className="min-w-0"><dt className="text-xs text-muted-foreground">{k}</dt><dd className="flex flex-wrap items-center gap-1.5 text-sm font-medium">{val}{kind === 'gap' && <Badge variant="warning">To confirm</Badge>}</dd></div>
      ))}
    </dl>
  );
}

function HowWeOrder({ v }) {
  return (
    <section aria-labelledby="vp-how">
      <h2 id="vp-how" className="type-h2 mb-2">How we order</h2>
      <ol className="divide-y rounded-lg border bg-card">
        {v.steps.map(([t, d], i) => (
          <li key={t} className="flex gap-3 px-4 py-3">
            <span aria-hidden className="num mt-0.5 w-4 shrink-0 text-sm font-semibold text-muted-foreground">{i + 1}</span>
            <div className="min-w-0"><p className="text-sm font-medium">{t}</p><p className="text-sm text-muted-foreground">{d}</p></div>
          </li>
        ))}
      </ol>
    </section>
  );
}

function OpenItems({ v, title = 'Open with this vendor' }) {
  return (
    <section aria-labelledby="vp-open">
      <h2 id="vp-open" className="type-h2 mb-2">{title} <span className="num text-muted-foreground">({v.open.length})</span></h2>
      <ul className="divide-y rounded-lg border bg-card">
        {v.open.map(({ id, icon: Icon, title: t, detail, age }) => (
          <li key={id} className="flex flex-wrap items-center gap-x-3 gap-y-2 px-4 py-3">
            <Icon aria-hidden className="size-4 shrink-0 text-muted-foreground" />
            <div className="min-w-0 flex-1 basis-48"><p className="text-sm font-medium">{t}</p><p className="text-xs text-muted-foreground">{detail}</p></div>
            <span className="num text-xs text-muted-foreground">{age}</span>
            <Button size="sm" variant="outline">Resolve</Button>
          </li>
        ))}
      </ul>
    </section>
  );
}

function Contact({ v }) {
  const [role, note] = v.contacts[0];
  return (
    <Card>
      <CardHeader><CardTitle>Who to contact</CardTitle><CardDescription>Placeholder details until the Hub fills them in</CardDescription></CardHeader>
      <CardContent className="grid gap-3 text-sm">
        <div><p className="font-medium">{role}</p><p className="text-muted-foreground">{note}</p></div>
        <a href="#vp" className="flex items-center gap-2 font-medium text-primary underline underline-offset-2"><Phone aria-hidden className="size-4" /> (000) 000-0000</a>
        <a href="#vp" className="flex items-center gap-2 text-primary underline underline-offset-2"><Mail aria-hidden className="size-4" /> contact@example.com</a>
        <p className="flex items-center gap-2 text-muted-foreground"><Clock aria-hidden className="size-4" /> {v.facts[2][0]}: {v.facts[2][1]}</p>
      </CardContent>
    </Card>
  );
}

function Gaps({ v }) {
  return (
    <Card>
      <CardHeader><CardTitle>Still to confirm</CardTitle><CardDescription>Gaps found when the mail was read</CardDescription></CardHeader>
      <CardContent><ul className="grid gap-2 text-sm text-muted-foreground">{v.gaps.map((g) => <li key={g}>{g}</li>)}</ul></CardContent>
    </Card>
  );
}

export function VendorProfileView() {
  const [key, setKey] = React.useState('gt');
  const [role, setRole] = React.useState('admin');
  const v = VENDORS[key];
  const admin = role === 'admin';
  return (<>
    <div className="mb-4 flex flex-wrap items-center gap-x-6 gap-y-2 text-sm" role="group" aria-label="Preview options">
      <div className="flex flex-wrap items-center gap-1.5"><span className="text-muted-foreground">Vendor</span>{Object.entries(VENDORS).map(([k, x]) => <Button key={k} size="sm" variant={k === key ? 'default' : 'outline'} aria-pressed={k === key} onClick={() => setKey(k)}>{x.name}</Button>)}</div>
      <div className="flex flex-wrap items-center gap-1.5"><span className="text-muted-foreground">Viewing as</span>{['admin', 'staff'].map((r) => <Button key={r} size="sm" variant={r === role ? 'default' : 'outline'} aria-pressed={r === role} onClick={() => setRole(r)}>{r === 'admin' ? 'Admin' : 'Staff'}</Button>)}</div>
    </div>
    <PageHeader crumbs={`Vendors / ${v.name}`} title={v.name} status={<><StatusBadge status={v.status} /><Badge variant="neutral">{v.kind}</Badge>{v.callForPrice && <Badge variant="warning">Call for pricing</Badge>}</>}
      meta={v.meta}
      actions={<><Button variant="outline"><PhoneCall /> Log a quote request</Button><Button><Pencil /> Edit vendor</Button></>} />
    {v.warn && <Alert variant="warning" className="mb-5" title="Payment details may have changed"><ShieldAlert className="hidden" />{v.warn}</Alert>}
    <Facts v={v} />
    <Tabs defaultValue="overview" className="min-w-0" key={key + role}>
      <TabsList>
        <TabsTrigger value="overview">Overview</TabsTrigger><TabsTrigger value="contacts">Contacts</TabsTrigger><TabsTrigger value="activity">Activity</TabsTrigger>
        <TabsTrigger value="brands">Brands and parts</TabsTrigger>{admin && <TabsTrigger value="pricing">Pricing</TabsTrigger>}
      </TabsList>
      <TabsContent value="overview">
        <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_20rem]">
          <div className="grid min-w-0 gap-6"><HowWeOrder v={v} /><OpenItems v={v} /></div>
          <div className="grid h-fit gap-4"><Contact v={v} /><Card><CardHeader><CardTitle>Our people</CardTitle></CardHeader><CardContent className="text-sm text-muted-foreground">{v.people}</CardContent></Card><Gaps v={v} /></div>
        </div>
      </TabsContent>
      <TabsContent value="contacts">
        <Table><TableHeader><TableRow><TableHead>Role</TableHead><TableHead>What they do</TableHead><TableHead>Used for</TableHead><TableHead>Phone</TableHead><TableHead>Email</TableHead></TableRow></TableHeader>
          <TableBody>{v.contacts.map(([r, d, u]) => <TableRow key={r}><TableCell className="font-medium">{r}</TableCell><TableCell>{d}</TableCell><TableCell>{u}</TableCell><TableCell className="num">(000) 000-0000</TableCell><TableCell>contact@example.com</TableCell></TableRow>)}</TableBody></Table>
      </TabsContent>
      <TabsContent value="activity">
        <Table><TableHeader><TableRow><TableHead>Date</TableHead><TableHead>Type</TableHead><TableHead>Number</TableHead><TableHead>Summary</TableHead>{admin && <TableHead className="text-right">Amount</TableHead>}</TableRow></TableHeader>
          <TableBody>{v.activity.map(([d, t, n, s, a], i) => <TableRow key={i}><TableCell>{d}</TableCell><TableCell>{t}</TableCell><TableCell className="num">{n}</TableCell><TableCell>{s}</TableCell>{admin && <TableCell className="num text-right">{a && 'Admin sees it'}</TableCell>}</TableRow>)}</TableBody></Table>
      </TabsContent>
      <TabsContent value="brands">
        <p className="mb-3 text-sm text-muted-foreground">Brands we buy from {v.name}. Parts listed here link to the catalog.</p>
        <ul className="flex flex-wrap gap-2">{v.brands.map((b) => <li key={b}><Badge variant="neutral">{b}</Badge></li>)}</ul>
      </TabsContent>
      {admin && <TabsContent value="pricing"><Card className="max-w-2xl"><CardHeader><CardTitle>Pricing and dealer status</CardTitle><CardDescription>Admins only</CardDescription></CardHeader><CardContent className="text-sm">{v.pricing}</CardContent></Card></TabsContent>}
    </Tabs>
  </>);
}
