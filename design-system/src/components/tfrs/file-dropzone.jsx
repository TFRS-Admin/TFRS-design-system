import * as React from 'react';
import { FileSpreadsheet, UploadCloud, X } from 'lucide-react';
import { cn } from '@/lib/utils';
import { Progress } from '@/components/ui/progress';

// Vendor price-file upload. Adapted from 21st.dev "File Dropzone" (amankaushik481): kept accept/reject drag
// states, type + size validation and the live region; simplified upload progress to a prop.
export function FileDropzone({ accept = '.xlsx,.csv', maxSizeMB = 10, onFiles, files = [], onRemove, label = 'Drop a vendor price file', hint, className }) {
  const [drag, setDrag] = React.useState(null);
  const [error, setError] = React.useState('');
  const input = React.useRef(null);
  const exts = accept.split(',').map((s) => s.trim().toLowerCase());
  const check = (list) => {
    const ok = [], bad = [];
    for (const f of list) (exts.some((x) => f.name.toLowerCase().endsWith(x)) && f.size <= maxSizeMB * 1e6 ? ok : bad).push(f);
    setError(bad.length ? `${bad.map((f) => f.name).join(', ')} not added. Use ${exts.join(' or ')} under ${maxSizeMB} MB.` : '');
    if (ok.length) onFiles?.(ok);
  };
  return (
    <div className={cn('grid gap-2', className)}>
      <button type="button" onClick={() => input.current?.click()}
        onDragOver={(e) => { e.preventDefault(); setDrag('over'); }} onDragLeave={() => setDrag(null)}
        onDrop={(e) => { e.preventDefault(); setDrag(null); check([...e.dataTransfer.files]); }}
        className={cn('flex flex-col items-center gap-2 rounded-lg border-2 border-dashed border-input bg-card px-6 py-8 text-center transition-colors hover:border-foreground/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring', drag && 'border-brand bg-accent')}>
        <span className="grid size-10 place-items-center rounded-full bg-muted text-muted-foreground"><UploadCloud className="size-5" aria-hidden /></span>
        <span className="text-sm font-semibold">{label}</span>
        <span className="text-2xs text-muted-foreground">{hint ?? `or click to browse. ${exts.join(', ')} up to ${maxSizeMB} MB.`}</span>
      </button>
      <input ref={input} type="file" accept={accept} multiple className="sr-only" tabIndex={-1} aria-hidden onChange={(e) => { check([...e.target.files]); e.target.value = ''; }} />
      <p aria-live="polite" className="text-2xs font-medium text-destructive-text">{error}</p>
      {files.length > 0 && (
        <ul className="grid gap-2">
          {files.map((f) => (
            <li key={f.name} className="flex items-center gap-3 rounded-md border bg-card px-3 py-2">
              <FileSpreadsheet className="size-4 shrink-0 text-success-text" aria-hidden />
              <span className="grid min-w-0 flex-1 gap-1"><span className="truncate text-sm">{f.name}</span>{f.progress != null && f.progress < 100 && <Progress value={f.progress} tone="brand" aria-label={`Uploading ${f.name}`} />}</span>
              <span className="num text-2xs text-muted-foreground">{f.status ?? (f.progress >= 100 ? 'Ready' : `${f.progress ?? 0}%`)}</span>
              {onRemove && <button type="button" onClick={() => onRemove(f)} className="grid size-7 place-items-center rounded-md text-muted-foreground hover:bg-muted hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring" aria-label={`Remove ${f.name}`}><X className="size-3.5" /></button>}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
