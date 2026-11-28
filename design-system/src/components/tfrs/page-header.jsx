import { cn } from '@/lib/utils';

// Record and list page header. crumbs is a plain path ("Catalog / Whelen"), not an uppercase eyebrow.
// Title is sentence case. meta is one line of facts (counts, dates, owner), not a marketing sentence.
export function PageHeader({ eyebrow, crumbs = eyebrow, title, status, description, meta = description, actions, className }) {
  return (
    <header className={cn('flex flex-wrap items-end justify-between gap-x-6 gap-y-3 border-b pb-4 mb-5', className)}>
      <div className="grid min-w-0 gap-1">
        {crumbs && <nav aria-label="Breadcrumb" className="type-crumb">{crumbs}</nav>}
        <div className="flex flex-wrap items-center gap-2.5"><h1 className="type-h1">{title}</h1>{status}</div>
        {meta && <p className="max-w-3xl text-sm text-muted-foreground">{meta}</p>}
      </div>
      {actions && <div className="flex flex-wrap gap-2">{actions}</div>}
    </header>
  );
}
