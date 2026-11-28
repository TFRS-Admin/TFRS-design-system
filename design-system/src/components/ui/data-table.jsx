import * as React from 'react';
import { flexRender, getCoreRowModel, getFilteredRowModel, getPaginationRowModel, getSortedRowModel, useReactTable } from '@tanstack/react-table';
import { ArrowDown, ArrowUp, ArrowUpDown, ChevronLeft, ChevronRight, Columns3, Search } from 'lucide-react';
import { cn } from '@/lib/utils';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Skeleton } from '@/components/ui/skeleton';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Checkbox } from '@/components/ui/checkbox';
import { DropdownMenu, DropdownMenuCheckboxItem, DropdownMenuContent, DropdownMenuLabel, DropdownMenuTrigger } from '@/components/ui/dropdown-menu';

// TanStack data table. Adapted from 21st.dev "Complex Data Table" (felipemenezes098) and "Data Table" (wensity).
// Column meta: { align: 'right', mono: true, label: 'Sell price' }.
export function selectColumn() {
  return {
    id: 'select', enableSorting: false, enableHiding: false,
    header: ({ table }) => <Checkbox aria-label="Select all rows" checked={table.getIsAllPageRowsSelected() ? true : table.getIsSomePageRowsSelected() ? 'indeterminate' : false} onCheckedChange={(v) => table.toggleAllPageRowsSelected(!!v)} />,
    cell: ({ row }) => <Checkbox aria-label={`Select row ${row.index + 1}`} checked={row.getIsSelected()} onCheckedChange={(v) => row.toggleSelected(!!v)} />,
  };
}

export function SortHeader({ column, children }) {
  const s = column.getIsSorted();
  const Icon = s === 'asc' ? ArrowUp : s === 'desc' ? ArrowDown : ArrowUpDown;
  return (
    <button type="button" onClick={() => column.toggleSorting(s === 'asc')} className="-mx-1 inline-flex items-center gap-1 rounded px-1 uppercase hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">
      {children}<Icon className={cn('size-3', !s && 'opacity-40')} aria-hidden />
      <span className="sr-only">{s ? `sorted ${s === 'asc' ? 'ascending' : 'descending'}` : 'sortable'}</span>
    </button>
  );
}

export function DataTable({ columns, data, searchPlaceholder = 'Search…', toolbar, bulkActions, pageSize = 10, emptyState, errorState, loading, getRowId, onRowClick, className, compact }) {
  const [sorting, setSorting] = React.useState([]);
  const [globalFilter, setGlobalFilter] = React.useState('');
  const [rowSelection, setRowSelection] = React.useState({});
  const [columnVisibility, setColumnVisibility] = React.useState({});
  const table = useReactTable({
    data, columns, getRowId,
    state: { sorting, globalFilter, rowSelection, columnVisibility },
    onSortingChange: setSorting, onGlobalFilterChange: setGlobalFilter, onRowSelectionChange: setRowSelection, onColumnVisibilityChange: setColumnVisibility,
    getCoreRowModel: getCoreRowModel(), getSortedRowModel: getSortedRowModel(), getFilteredRowModel: getFilteredRowModel(), getPaginationRowModel: getPaginationRowModel(),
    initialState: { pagination: { pageSize } },
  });
  const selected = table.getSelectedRowModel().rows;
  const total = table.getFilteredRowModel().rows.length;
  const { pageIndex } = table.getState().pagination;
  const from = total ? pageIndex * pageSize + 1 : 0;
  const to = Math.min(total, (pageIndex + 1) * pageSize);

  return (
    <div className={cn('overflow-hidden rounded-lg border bg-card', className)}>
      <div className="flex flex-wrap items-center gap-2 border-b p-2">
        <div className="w-full max-w-xs">
          <Input aria-label="Search table" placeholder={searchPlaceholder} value={globalFilter} onChange={(e) => setGlobalFilter(e.target.value)} startIcon={<Search />} className="h-control-sm" />
        </div>
        {toolbar}
        {selected.length > 0 && bulkActions && (
          <div className="flex items-center gap-2 rounded-md bg-accent px-2 py-1 text-2xs font-medium text-accent-foreground" aria-live="polite">
            <span className="num">{selected.length} selected</span>{bulkActions(selected.map((r) => r.original), () => setRowSelection({}))}
          </div>
        )}
        <DropdownMenu>
          <DropdownMenuTrigger asChild><Button variant="outline" size="sm" className="ml-auto"><Columns3 />Columns</Button></DropdownMenuTrigger>
          <DropdownMenuContent align="end">
            <DropdownMenuLabel>Show columns</DropdownMenuLabel>
            {table.getAllColumns().filter((c) => c.getCanHide()).map((c) => (
              <DropdownMenuCheckboxItem key={c.id} checked={c.getIsVisible()} onCheckedChange={(v) => c.toggleVisibility(!!v)} onSelect={(e) => e.preventDefault()}>{c.columnDef.meta?.label ?? c.id}</DropdownMenuCheckboxItem>
            ))}
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
      <Table aria-busy={loading || undefined}>
        <TableHeader>
          {table.getHeaderGroups().map((hg) => (
            <TableRow key={hg.id} className="hover:bg-transparent">
              {hg.headers.map((h) => (
                <TableHead key={h.id} aria-sort={h.column.getIsSorted() ? (h.column.getIsSorted() === 'asc' ? 'ascending' : 'descending') : undefined} className={cn(h.column.columnDef.meta?.align === 'right' && 'text-right')}>
                  {h.isPlaceholder ? null : flexRender(h.column.columnDef.header, h.getContext())}
                </TableHead>
              ))}
            </TableRow>
          ))}
        </TableHeader>
        <TableBody>
          {errorState ? (
            <TableRow className="hover:bg-transparent"><TableCell colSpan={columns.length} className="h-40 text-center">{errorState}</TableCell></TableRow>
          ) : loading ? Array.from({ length: Math.min(pageSize, 6) }, (_, i) => (
            <TableRow key={i} className="hover:bg-transparent" aria-hidden>
              {columns.map((c, j) => <TableCell key={j}><Skeleton className={cn('h-4', j === 0 ? 'w-28' : 'w-16')} /></TableCell>)}
            </TableRow>
          )) : table.getRowModel().rows.length ? table.getRowModel().rows.map((row) => (
            <TableRow key={row.id} data-state={row.getIsSelected() ? 'selected' : undefined} className={cn(compact && 'h-row-compact', onRowClick && 'cursor-pointer')} onClick={onRowClick ? (e) => { if (!e.target.closest('button,[role=checkbox],a,input')) onRowClick(row.original); } : undefined}>
              {row.getVisibleCells().map((cell) => {
                const m = cell.column.columnDef.meta || {};
                return <TableCell key={cell.id} className={cn(m.align === 'right' && 'num text-right', m.mono && 'type-sku')}>{flexRender(cell.column.columnDef.cell, cell.getContext())}</TableCell>;
              })}
            </TableRow>
          )) : (
            <TableRow className="hover:bg-transparent"><TableCell colSpan={columns.length} className="h-40 text-center">{emptyState ?? <span className="text-muted-foreground">No results.</span>}</TableCell></TableRow>
          )}
        </TableBody>
      </Table>
      <div className="flex items-center justify-between gap-2 border-t px-3 py-2 text-2xs text-muted-foreground">
        <span className="num">{from}–{to} of {total}</span>
        <div className="flex gap-1">
          <Button variant="outline" size="icon-sm" onClick={() => table.previousPage()} disabled={!table.getCanPreviousPage()} aria-label="Previous page"><ChevronLeft /></Button>
          <Button variant="outline" size="icon-sm" onClick={() => table.nextPage()} disabled={!table.getCanNextPage()} aria-label="Next page"><ChevronRight /></Button>
        </div>
      </div>
    </div>
  );
}
