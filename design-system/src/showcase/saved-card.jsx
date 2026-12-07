import * as React from 'react';
import { Boxes } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Alert } from '@/components/ui/alert';
import { Skeleton } from '@/components/ui/skeleton';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { EmptyState } from '@/components/tfrs/empty-state';
import { cn } from '@/lib/utils';

// Cards shared by the full library viewer (library.jsx) and the one-project viewer (project-view.jsx).
// Kept in their own file so the one-project viewer does not pull in every built-in TFRS part.
export class Guard extends React.Component {
  state = { err: null };
  static getDerivedStateFromError(err) { return { err }; }
  componentDidCatch(err) { console.error('PARTERR', err && err.stack); }
  render() {
    if (this.state.err) return <Alert variant="danger" title="This component could not be shown">{String(this.state.err.message || this.state.err)}. Usually a package it needs is not installed yet; ask Claude to run the library check.</Alert>;
    return this.props.children;
  }
}

const BACKDROPS = [['light', 'Light', 'bg-background text-foreground'], ['gray', 'Gray', 'bg-muted text-foreground'], ['dark', 'Dark', 'dark bg-background text-foreground']];

export function SavedCard({ e, layout, onOpen }) {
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

export function FullScreen({ e, onClose }) {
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

export function SystemCards({ systems }) {
  return systems.length === 0 ? <EmptyState icon={<Boxes />} title="No design systems listed" description="Add systems/<name>/system.json." /> : <>{systems.map((sys) => (
          <Card key={sys.id}>
            <CardHeader><div className="flex flex-wrap items-center gap-2"><CardTitle as="h2">{sys.name}</CardTitle>{sys.status && <Badge variant="neutral">{sys.status}</Badge>}</div><CardDescription>{sys.description}</CardDescription><code className="w-fit rounded bg-muted px-1.5 py-0.5 font-mono text-2xs text-muted-foreground">{sys.path}</code></CardHeader>
            <CardContent className="grid gap-4">
              {sys.colors?.length > 0 && <div><p className="mb-2 text-sm font-medium">Colors</p><ul className="flex flex-wrap gap-3">{sys.colors.map((c) => <li key={c.name} className="w-24 text-xs"><div className="h-12 rounded-md border" style={{ background: c.value }} /><p className="mt-1 font-medium">{c.name}</p><p className="font-mono text-muted-foreground">{c.value}</p></li>)}</ul></div>}
              {sys.fonts?.length > 0 && <div><p className="mb-1 text-sm font-medium">Type</p><p className="text-sm text-muted-foreground">{sys.fonts.join(' · ')}</p></div>}
              {sys.uses?.length > 0 && <div><p className="mb-1 text-sm font-medium">Used by</p><p className="text-sm text-muted-foreground">{sys.uses.join(' · ')}</p></div>}
            </CardContent>
          </Card>
        ))}</>;
}
