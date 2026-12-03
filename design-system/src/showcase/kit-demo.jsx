import * as React from 'react';
import { Board } from '@/components/tfrs/board';
import { SignInCard, MfaCard, ResetPasswordCard } from '@/components/tfrs/sign-in';
import { LineItemEditor, QuoteSummary, InstantQuote } from '@/components/tfrs/line-items';
import { StageViewer, OptionCard, CompactCheckRow, ChipModal, FlashPatternPreview } from '@/components/tfrs/configurator-kit';
import { PageHeader } from '@/components/tfrs/page-header';
import { Button } from '@/components/ui/button';

// v2.0.0 additions: board engine, sign-in and MFA, quote line-item editor and summary, configurator kit. Real SKUs and prices from the showcase data; no customers.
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

function Block({ title, lead, children }) { return <section className="border-t py-8 first:border-t-0"><h2 className="type-h1">{title}</h2><p className="mt-1 max-w-3xl text-sm text-muted-foreground">{lead}</p><div className="mt-5">{children}</div></section>; }

export function KitDemo({ switcher }) {
  const [groups, setGroups] = React.useState(GROUPS);
  const [lines, setLines] = React.useState([{ id: '1', sku: 'WHE-LIBERTY2-48', name: 'Liberty II 48" LED lightbar, red/blue', qty: 1, price: 2730 }, { id: '2', sku: 'CGX-CARGORAXX', name: 'CargoRaxx cargo system', qty: 1, price: null }]);
  const [sel, setSel] = React.useState('bar'); const [checked, setChecked] = React.useState(false); const [view, setView] = React.useState('front'); const [chip, setChip] = React.useState(false); const [pat, setPat] = React.useState('alt');
  const [qbo, setQbo] = React.useState('draft'); const [qboBusy, setQboBusy] = React.useState(false); const [sent, setSent] = React.useState(false); const [signErr, setSignErr] = React.useState(true);
  const change = (gid, id, col, val) => setGroups((gs) => gs.map((g) => (g.id !== gid ? g : { ...g, rows: g.rows.map((r) => (r.id === id ? { ...r, [col]: val } : r)) })));
  const add = (gid) => setGroups((gs) => gs.map((g) => (g.id !== gid ? g : { ...g, rows: [...g.rows, { id: String(Math.random()), name: 'New item', sku: '', qty: 0, sell: null, stock: 'in_stock' }] })));
  return (
    <div className="min-h-screen bg-background text-foreground">
      <header className="flex items-center gap-2 border-b bg-card px-4 py-2">{switcher}</header>
      <main id="main" className="mx-auto max-w-5xl px-4 py-8">
        <PageHeader title="Boards, quotes and sign-in" description="The pieces for the internal app, the portals and the configurator. Everything here uses tokens only." />
        <Block title="Board" lead="Colored groups by vendor, click a cell to edit, status menus, group totals. The job tracker uses the same board."><Board groups={groups} columns={COLUMNS} onCellChange={change} onAddRow={add} caption="Inventory by vendor" /></Block>
        <Block title="Quote lines" lead="Prices come from the catalog and freeze onto the line. A part with no price says Priced by sales. Hardware and mounting brackets are added to the quote automatically. The editor ends in Get an instant quote.">
          <div className="grid gap-4 lg:grid-cols-[1fr_20rem]"><LineItemEditor lines={lines} onChange={setLines} catalog={CATALOG} /><div className="grid content-start gap-4"><QuoteSummary lines={lines} autoLines={AUTO} /><InstantQuote status={qbo} quoteNo="1042" href="https://qbo.intuit.com" loading={qboBusy} onCreate={() => { setQboBusy(true); setTimeout(() => { setQboBusy(false); setQbo('created'); }, 700); }} /></div></div>
        </Block>
        <Block title="Sign-in, code check and reset" lead="One account for the internal app, the client portal and the configurator.">
          <div className="grid gap-6 md:grid-cols-3">
            <SignInCard error={signErr ? { title: 'We could not sign you in', body: 'Check your email and password, then try again.' } : undefined} onSubmit={() => setSignErr((e) => !e)} />
            <MfaCard onSubmit={() => {}} />
            <ResetPasswordCard sent={sent} onSubmit={() => setSent(true)} />
          </div>
        </Block>
      </main>
      <div className="dark bg-background text-foreground">
        <section aria-label="Configurator kit" className="mx-auto max-w-5xl px-4 py-10">
          <h2 className="type-h1">Configurator kit</h2><p className="mt-1 max-w-3xl text-sm text-muted-foreground">Dark chrome with a steel stage under the vehicle. Flash animation is off until you say on.</p>
          <div className="mt-5 grid gap-6 lg:grid-cols-2">
            <StageViewer views={[{ id: 'front', label: 'Front', alt: 'Front of the vehicle render' }, { id: 'rear', label: 'Rear', alt: 'Rear of the vehicle render' }]} view={view} onViewChange={setView} />
            <div className="grid content-start gap-4">
              <div role="radiogroup" aria-label="Lightbar" className="grid gap-3 sm:grid-cols-2">
                <OptionCard title='Liberty II 48" lightbar' description="Red and blue, roof mount" price={2730} selected={sel === 'bar'} onSelect={() => setSel('bar')} />
                <OptionCard title="CargoRaxx cargo system" description="Rear cargo area" price={null} selected={sel === 'cargo'} onSelect={() => setSel('cargo')} />
              </div>
              <div className="rounded-lg border bg-card px-3"><CompactCheckRow label="Gun lock, rear console" detail="Havis" price={null} checked={checked} onCheckedChange={setChecked} /><CompactCheckRow label="Camera mount" detail="Customer supplied" price={0} checked onCheckedChange={() => {}} /></div>
              <div className="rounded-lg border bg-card p-3"><p className="mb-2 text-sm font-semibold">Flash pattern: {pat === 'alt' ? 'Alternating' : 'Alternating'}</p><FlashPatternPreview pattern={PATTERN} lanes={LANES} /><Button className="mt-3" variant="outline" size="sm" onClick={() => setChip(true)}>Change pattern</Button></div>
            </div>
          </div>
          <ChipModal open={chip} onOpenChange={setChip} title="Flash pattern" description="Pick a pattern from the shared catalog." options={[{ id: 'alt', label: 'Alternating' }, { id: 'sim', label: 'Simultaneous' }]} value={pat} onSelect={setPat} />
        </section>
      </div>
    </div>
  );
}
