import * as React from 'react';
import { FileSpreadsheet, FileText, FileImage, File as FileIcon } from 'lucide-react';
import { Checkbox } from '@/components/ui/checkbox';
import { Badge } from '@/components/ui/badge';
import { StatusBadge } from '@/components/tfrs/status-badge';
import { cn } from '@/lib/utils';

// Document inbox cards for vendor price files, spec sheets, POs and install photos.
// Pattern modelled on paperless-ngx (GPL-3.0), which Travis saved on 21st.dev: card grid with a file preview,
// correspondent, date, tag chips and multi-select for bulk actions. Clean-room rebuild; no paperless code used.
//
// docs: [{ id, title, kind: 'xlsx'|'csv'|'pdf'|'image', from, date, pages?, tags: [], status? }]
// selected: Set of ids; onSelectedChange(nextSet); onOpen(doc)

const KIND = { xlsx: [FileSpreadsheet, 'Spreadsheet'], csv: [FileSpreadsheet, 'CSV'], pdf: [FileText, 'PDF'], image: [FileImage, 'Image'] };
const date = (d) => new Date(d + 'T12:00:00').toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });

export function DocumentGrid({ docs, selected = new Set(), onSelectedChange, onOpen, className }) {
  const toggle = (id, on) => { const n = new Set(selected); on ? n.add(id) : n.delete(id); onSelectedChange?.(n); };
  return (
    <ul className={cn('grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-4', className)}>
      {docs.map((d) => {
        const [Icon, kindLabel] = KIND[d.kind] ?? [FileIcon, 'File'];
        const on = selected.has(d.id);
        return (
          <li key={d.id} className={cn('group relative flex flex-col overflow-hidden rounded-xl border bg-card transition-colors hover:border-foreground/30', on && 'border-brand ring-1 ring-brand')}>
            {/* v1.1: no fake thumbnail. A file strip says what the file is (type, size in rows or pages). */}
            <div className="relative flex h-9 items-center gap-2 border-b bg-muted/60 pl-9 pr-3 text-2xs text-muted-foreground">
              <Icon aria-hidden className="size-3.5" />
              <span className="font-mono font-semibold uppercase">{d.kind}</span>
              {(d.pages || d.rows) && <span className="num ml-auto font-mono">{d.rows ? `${d.rows} rows` : `${d.pages} pp`}</span>}
              <Checkbox checked={on} onCheckedChange={(v) => toggle(d.id, !!v)} aria-label={`Select ${d.title}`}
                className={cn('absolute left-2.5 top-2.5 z-10 bg-card opacity-0 transition-opacity focus-visible:opacity-100 group-hover:opacity-100', (on || selected.size > 0) && 'opacity-100')} />
            </div>
            <div className="grid flex-1 content-start gap-2 p-3">
              <h3 className="text-sm font-semibold leading-tight">
                {/* The title button stretches over the card so the whole card opens the document. */}
                <button type="button" onClick={() => onOpen?.(d)} className="text-left after:absolute after:inset-0 after:content-[''] focus-visible:outline-none focus-visible:after:rounded-md focus-visible:after:ring-2 focus-visible:after:ring-ring">
                  <span className="line-clamp-2">{d.title}</span>
                </button>
              </h3>
              <p className="text-2xs text-muted-foreground"><span className="sr-only">{kindLabel} from </span>{d.from} · {date(d.date)}</p>
              {(d.tags?.length > 0 || d.status) && (
                <div className="mt-auto flex flex-wrap items-center gap-1 pt-1">
                  {d.status && <StatusBadge status={d.status} />}
                  {d.tags?.map((t) => <Badge key={t} variant="outline" dot={false}>{t}</Badge>)}
                </div>
              )}
            </div>
          </li>
        );
      })}
    </ul>
  );
}
