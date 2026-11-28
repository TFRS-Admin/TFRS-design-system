import * as React from 'react';
import { Copy, RotateCw } from 'lucide-react';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { toast } from '@/components/ui/sonner';
import { cn } from '@/lib/utils';

// Sync-log inspector for Shopify, QuickBooks and Monday calls made by the Hub.
// Pattern modelled on Hoppscotch (MIT, Vue), which Travis saved on 21st.dev: method + URL bar, status / time /
// size line, and Body / Headers tabs for request and response. Rebuilt in React on kit primitives.
//
// call: { method, url, status, ms, bytes, request: { headers, body }, response: { headers, body } }
// onRetry?: () => void

const METHOD = { GET: 'info', POST: 'success', PUT: 'warning', PATCH: 'warning', DELETE: 'danger' };
const tone = (s) => (s >= 400 ? 'danger' : s >= 300 ? 'warning' : 'success');
const pretty = (b) => (typeof b === 'string' ? b : JSON.stringify(b, null, 2));
const size = (n) => (n > 1024 ? `${(n / 1024).toFixed(1)} KB` : `${n} B`);

function Code({ value, label }) {
  const text = pretty(value ?? '');
  return (
    <div className="relative">
      <Button variant="ghost" size="icon-sm" className="absolute right-2 top-2 z-10" aria-label={`Copy ${label}`}
        onClick={() => { navigator.clipboard?.writeText(text); toast.success(`Copied ${label}`); }}><Copy /></Button>
      <pre tabIndex={0} aria-label={label} className="h-64 overflow-auto whitespace-pre-wrap break-words rounded-md border bg-muted/50 p-3 font-mono text-cell leading-5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ring"><code>{text}</code></pre>
    </div>
  );
}
function Headers({ headers = {} }) {
  return (
    <dl className="grid grid-cols-[minmax(8rem,auto)_1fr] gap-x-4 gap-y-1 rounded-md border p-3 font-mono text-cell">
      {Object.entries(headers).map(([k, v]) => <React.Fragment key={k}><dt className="text-muted-foreground">{k}</dt><dd className="break-all">{v}</dd></React.Fragment>)}
    </dl>
  );
}
function Pane({ title, part, id }) {
  return (
    <section aria-label={title} className="grid min-w-0 grid-cols-1 content-start gap-2">
      <Tabs defaultValue="body">
        <div className="flex items-center justify-between gap-2"><h3 className="type-h3">{title}</h3>
          <TabsList><TabsTrigger value="body">Body</TabsTrigger><TabsTrigger value="headers">Headers</TabsTrigger></TabsList></div>
        <TabsContent value="body"><Code value={part.body} label={`${title} body`} /></TabsContent>
        <TabsContent value="headers"><Headers headers={part.headers} /></TabsContent>
      </Tabs>
    </section>
  );
}

export function RequestInspector({ call, onRetry, className }) {
  return (
    <div className={cn('grid min-w-0 grid-cols-1 gap-4', className)}>
      <div className="flex flex-wrap items-center gap-2 rounded-md border bg-card p-2">
        <Badge variant={METHOD[call.method] ?? 'neutral'} dot={false} className="font-mono">{call.method}</Badge>
        <code className="min-w-0 flex-1 truncate font-mono text-cell" title={call.url}>{call.url}</code>
        {onRetry && <Button size="sm" variant="outline" onClick={onRetry}><RotateCw />Retry</Button>}
      </div>
      <p className="flex flex-wrap gap-x-4 gap-y-1 text-2xs text-muted-foreground">
        <span>Status <Badge variant={tone(call.status)} className="num ml-1">{call.status}</Badge></span>
        <span>Time <span className="num font-medium text-foreground">{call.ms} ms</span></span>
        <span>Size <span className="num font-medium text-foreground">{size(call.bytes)}</span></span>
      </p>
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
        <Pane title="Request" part={call.request} />
        <Pane title="Response" part={call.response} />
      </div>
    </div>
  );
}
