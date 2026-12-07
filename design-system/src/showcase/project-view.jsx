import * as React from 'react';
import { Search, Boxes } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Card, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { EmptyState } from '@/components/tfrs/empty-state';
import { cn } from '@/lib/utils';
import { SavedCard, FullScreen, SystemCards } from './saved-card';

/* One project's view: its chosen parts grouped by where they are used (with the alternates kept), a plain gallery of all of them,
   and its design systems. saved: [{ source, folder, meta, Preview }]; slots: picks.json "slots"; systems: [{ id, ...system.json }] */
export function ProjectView({ project, saved, slots, systems, actions }) {
  const [tab, setTab] = React.useState('roles');
  const [q, setQ] = React.useState('');
  const [open, setOpen] = React.useState(null);
  const entries = Object.fromEntries(saved.map((c) => [`${c.source}/${c.folder}`, {
    id: `saved-${c.source}-${c.folder}`, name: c.meta.name || c.folder, path: `library/${c.source}/${c.folder}/`, dark: c.meta.bg === 'dark',
    blurb: c.meta.notes || 'No notes yet.', source: c.source, wide: !!c.meta.wide,
    badges: <>{c.meta.source && <Badge variant="neutral">{c.meta.source}</Badge>}{c.meta.license && <Badge variant={/paid|commercial/i.test(c.meta.license) ? 'warning' : 'success'}>{c.meta.license}</Badge>}</>,
    demo: () => <c.Preview />,
  }]));
  const match = (e) => !q || `${e.name} ${e.blurb} ${e.path}`.toLowerCase().includes(q.toLowerCase());
  const roleList = slots.filter((sl) => !q || sl.role.toLowerCase().includes(q.toLowerCase()) || [sl.pick, ...(sl.alternates || [])].some((id) => entries[id] && match(entries[id])));
  const all = Object.values(entries).filter(match);
  const tabs = [['roles', `Chosen parts (${slots.length})`], ['gallery', `All parts as a gallery (${Object.keys(entries).length})`], ['systems', `Design systems (${systems.length})`]];
  return (
    <div className="min-h-screen bg-background">
      <header className="sticky top-0 z-30 border-b bg-background/95 backdrop-blur">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center gap-3 px-4 py-3 md:px-8">
          <div className="mr-2"><p className="type-eyebrow">Project design: chosen parts and design systems</p><h1 className="text-lg font-semibold">{project.name}</h1></div>
          {tab !== 'systems' && <div className="relative ml-auto w-full sm:w-64"><Search className="pointer-events-none absolute left-2.5 top-2.5 size-4 text-muted-foreground" aria-hidden /><Input aria-label="Search chosen parts" className="pl-8" placeholder="Search chosen parts" value={q} onChange={(ev) => setQ(ev.target.value)} /></div>}
          <div className={cn('flex items-center gap-2', tab === 'systems' && 'ml-auto')}>{actions}</div>
        </div>
        <nav aria-label="Project sections" className="mx-auto flex max-w-6xl gap-1 overflow-x-auto px-4 pb-2 md:px-8">
          {tabs.map(([id, label]) => <Button key={id} size="sm" variant={tab === id ? 'default' : 'outline'} aria-pressed={tab === id} onClick={() => setTab(id)}>{label}</Button>)}
        </nav>
      </header>
      <main className="mx-auto grid max-w-6xl gap-6 px-4 py-6 md:px-8">
        {tab === 'roles' && (
          <>
            <p className="text-sm text-muted-foreground">{project.for ? `${project.for} ` : ''}Parts are grouped by where they are used. The first is the default; any others kept for the same job are listed under it as "Also kept". Use the Colors switch to see them in each of this project's design systems.</p>
            {slots.length === 0 ? <EmptyState icon={<Boxes />} title="No parts chosen yet" description="Add slots to picks.json, then rebuild this page." /> : roleList.length === 0 ? <EmptyState icon={<Search />} title="Nothing matches" description="Clear the search." /> : (
              <div className="grid gap-6 md:grid-cols-2">
                {roleList.map((sl) => {
                  const e = sl.pick && entries[sl.pick];
                  return (
                    <div key={sl.role} className={cn('grid content-start gap-2', e?.wide && 'md:col-span-2')}>
                      <p className="text-sm font-medium">{sl.role}{sl.alternates?.length ? <span className="font-normal text-muted-foreground">{` · ${sl.alternates.length} alternate${sl.alternates.length > 1 ? 's' : ''}`}</span> : null}</p>
                      {sl.note && <p className="text-xs text-muted-foreground">{sl.note}</p>}
                      {e ? <SavedCard e={e} layout="stacked" onOpen={setOpen} /> : <Card><CardHeader><CardTitle as="h3" className="text-base">Nothing chosen for this yet</CardTitle><CardDescription>{sl.gap || 'No pick.'}</CardDescription></CardHeader></Card>}
                      {(sl.alternates || []).map((id) => entries[id] && <div key={id} className="grid gap-1"><p className="text-xs font-medium text-muted-foreground">Also kept</p><SavedCard e={entries[id]} layout="stacked" onOpen={setOpen} /></div>)}
                    </div>
                  );
                })}
              </div>
            )}
          </>
        )}
        {tab === 'gallery' && (all.length === 0 ? <EmptyState icon={<Boxes />} title="Nothing to show" description="No chosen parts match." /> : <div className="grid gap-4 md:grid-cols-2">{all.map((e) => <SavedCard key={e.id} e={e} layout="grid" onOpen={setOpen} />)}</div>)}
        {tab === 'systems' && <SystemCards systems={systems} />}
        {open && <FullScreen e={open} onClose={() => setOpen(null)} />}
      </main>
    </div>
  );
}
