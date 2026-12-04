import * as React from 'react';
import { X } from 'lucide-react';
import { cn } from '@/lib/utils';

// Free-text tags: type and press Enter or comma to add, Backspace on empty removes the last, click a tag to edit it.
// Pattern from 21st.dev "Tags Input" (uilayout.contact, id 18100). Rebuilt clean: semantic tokens only, labelled remove buttons,
// duplicate and max-count feedback read out to screen readers. For picking from a fixed list use MultiSelect instead.
export function TagInput({ value, onChange, placeholder = 'Add a tag', max, label = 'Tags', invalid, className, id }) {
  const [draft, setDraft] = React.useState('');
  const [editing, setEditing] = React.useState(null);
  const [note, setNote] = React.useState('');
  const inputRef = React.useRef(null);
  const commit = () => {
    const t = draft.trim().replace(/,$/, '');
    if (!t) return;
    if (editing !== null) { onChange(value.map((v, i) => (i === editing ? t : v))); setEditing(null); setDraft(''); setNote(''); return; }
    if (value.some((v) => v.toLowerCase() === t.toLowerCase())) { setNote(`${t} is already added`); return; }
    if (max && value.length >= max) { setNote(`Limit is ${max} tags`); return; }
    onChange([...value, t]); setDraft(''); setNote('');
  };
  const onKeyDown = (e) => {
    if (e.key === 'Enter' || e.key === ',') { e.preventDefault(); commit(); }
    else if (e.key === 'Backspace' && !draft && value.length && editing === null) onChange(value.slice(0, -1));
    else if (e.key === 'Escape' && editing !== null) { setEditing(null); setDraft(''); }
  };
  return (
    <div>
      <div role="group" aria-label={label} onClick={() => inputRef.current?.focus()}
        className={cn('flex min-h-10 flex-wrap items-center gap-1.5 rounded-md border bg-background px-2 py-1.5 focus-within:ring-2 focus-within:ring-ring', invalid && 'border-destructive', className)}>
        {value.map((t, i) => (
          <span key={t} className="inline-flex items-center gap-1 rounded bg-muted py-0.5 pl-2 pr-0.5 text-sm">
            <button type="button" onClick={(e) => { e.stopPropagation(); setEditing(i); setDraft(t); inputRef.current?.focus(); }} className="rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring" aria-label={`Edit ${t}`}>{t}</button>
            <button type="button" onClick={(e) => { e.stopPropagation(); onChange(value.filter((_, j) => j !== i)); }} aria-label={`Remove ${t}`} className="grid size-5 place-items-center rounded text-muted-foreground hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"><X className="size-3" aria-hidden /></button>
          </span>
        ))}
        <input ref={inputRef} id={id} value={draft} onChange={(e) => { setDraft(e.target.value); setNote(''); }} onKeyDown={onKeyDown} onBlur={commit}
          placeholder={value.length ? '' : placeholder} aria-label={editing !== null ? `Edit ${value[editing]}` : label} aria-invalid={invalid || undefined}
          className="min-w-24 flex-1 bg-transparent text-sm outline-none placeholder:text-muted-foreground" />
      </div>
      <p role="status" className={cn('mt-1 min-h-4 text-xs', note ? 'text-destructive-text' : 'sr-only')}>{note}</p>
    </div>
  );
}
