import { cn } from '@/lib/utils';
import { PageHeader } from '@/components/tfrs/page-header';

// Page templates for the internal app and portals (layout only; no data). Inside page shell the breadcrumb bar already shows the path,
// so do not pass `crumbs` here. Every page has one h1 and one <main> (the shell provides it).
/** List page: header, optional filter bar, then a table or board that uses the full width. */
export function ListPage({ title, description, status, actions, filters, children, className }) {
  return (
    <div className={cn('mx-auto w-full max-w-7xl', className)}>
      <PageHeader title={title} description={description} status={status} actions={actions} />
      {filters && <div className="mb-4">{filters}</div>}
      <div className="min-w-0">{children}</div>
    </div>
  );
}

/** Record page: header with status and actions, then content and an optional side column (facts, links, history). */
export function RecordPage({ title, description, status, actions, aside, children, className }) {
  return (
    <div className={cn('mx-auto w-full max-w-7xl', className)}>
      <PageHeader title={title} description={description} status={status} actions={actions} />
      <div className={cn('grid gap-6', aside && 'lg:grid-cols-[minmax(0,1fr)_20rem]')}>
        <div className="min-w-0">{children}</div>
        {aside && <aside aria-label="Details" className="grid content-start gap-4">{aside}</aside>}
      </div>
    </div>
  );
}

/** Board page: header, a slim toolbar row, then the board at full width (scrolls sideways inside itself, never the page). */
export function BoardPage({ title, description, actions, toolbar, children, className }) {
  return (
    <div className={cn('w-full', className)}>
      <PageHeader title={title} description={description} actions={actions} />
      {toolbar && <div className="mb-3 flex flex-wrap items-center gap-2">{toolbar}</div>}
      <div className="min-w-0">{children}</div>
    </div>
  );
}
