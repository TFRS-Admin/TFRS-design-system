import * as React from 'react';
import { Badge } from '@/components/ui/badge';
import { TextEffect } from '../../../library/oss-motion-primitives/text-effect/Component';
import { AnimatedBackground } from '../../../library/oss-motion-primitives/animated-background/Component';
import { Gallery } from './Gallery';
import { Pages } from './Pages';
import { Board } from './Board';
import { DesignSystem } from './Brand';

/* One project's viewer. saved: [{ source, folder, meta, Preview }]; slots/pages from picks.json; systems: [{ id, system, css, brand }] */
const Pills = ({ value, onChange, items, big }) => (
  <div className={`inline-flex rounded-full border bg-muted/60 p-1 ${big ? '' : 'text-xs'}`}>
    <AnimatedBackground defaultValue={value} onValueChange={(v) => v && onChange(v)} className="rounded-full bg-background shadow-sm ring-1 ring-border" transition={{ type: 'spring', bounce: 0.15, duration: 0.45 }}>
      {items.map(([id, text]) => <button key={id} data-id={id} type="button" aria-pressed={value === id} className={`${big ? 'h-9 px-4 text-sm' : 'h-7 px-3 text-xs'} rounded-full font-medium transition-colors ${value === id ? 'text-foreground' : 'text-muted-foreground hover:text-foreground'}`}>{text}</button>)}
    </AnimatedBackground>
  </div>
);

export function ProjectView({ project, saved, slots, pages, systems, activeSystem, onSystem, actions }) {
  const [tab, setTab] = React.useState('parts'); const [sub, setSub] = React.useState('components');
  const entries = React.useMemo(() => Object.fromEntries(saved.map((c) => [`${c.source}/${c.folder}`, {
    id: `${c.source}/${c.folder}`, name: c.meta.name || c.folder, path: `library/${c.source}/${c.folder}/`, blurb: c.meta.notes || 'No notes yet.', Preview: c.Preview,
    badges: <>{c.meta.source && <Badge variant="neutral">{c.meta.source}</Badge>}{c.meta.license && <Badge variant={/paid|commercial/i.test(c.meta.license) ? 'warning' : 'success'}>{c.meta.license}</Badge>}</>,
  }])), [saved]);
  const roleCount = slots.length; const partCount = Object.keys(entries).length;
  const allPages = pages.length ? pages : [{ id: 'all', name: 'Every job on one page', for: 'All chosen jobs stacked top to bottom.', sections: slots.map((s) => s.role) }];
  return (
    <div className="min-h-screen bg-background text-foreground">
      <header className="sticky top-0 z-30 border-b bg-background/90 backdrop-blur-xl">
        <div className="mx-auto flex max-w-[88rem] flex-wrap items-center gap-x-6 gap-y-2 px-4 py-3 md:px-8">
          <div className="min-w-0"><p className="font-mono text-2xs uppercase tracking-[0.2em] text-muted-foreground">Project design</p><TextEffect as="h1" per="char" preset="fade-in-blur" speedReveal={2.2} className="truncate text-2xl font-semibold tracking-tight">{project.name}</TextEffect></div>
          <Pills big value={tab} onChange={setTab} items={[['parts', `Chosen parts · ${roleCount}`], ['board', `All parts · ${partCount}`], ['system', 'Design system']]} />
          <div className="ml-auto flex items-center gap-2">{actions}</div>
        </div>
        {tab === 'parts' && <div className="mx-auto max-w-[88rem] px-4 pb-3 md:px-8"><Pills value={sub} onChange={setSub} items={[['components', 'Components, one at a time'], ['pages', 'Full pages']]} /></div>}
      </header>
      <main className="mx-auto max-w-[88rem] px-4 py-6 md:px-8">
        {slots.length === 0 && tab !== 'system' ? <div className="grid place-items-center rounded-2xl border border-dashed p-16 text-center"><div><p className="text-lg font-medium">No parts chosen yet</p><p className="text-sm text-muted-foreground">Add slots to picks.json and rebuild this page.</p></div></div> : <>
          {tab === 'parts' && sub === 'components' && <Gallery slots={slots} entries={entries} />}
          {tab === 'parts' && sub === 'pages' && <Pages pages={allPages} slots={slots} entries={entries} />}
          {tab === 'board' && <Board slots={slots} entries={entries} />}
        </>}
        {tab === 'system' && <DesignSystem systems={systems} activeId={activeSystem} onActive={onSystem} roleCount={roleCount} partCount={partCount} />}
      </main>
    </div>
  );
}
