import * as React from "react";
import { cn } from "@/lib/utils";
const mk = <T extends HTMLElement>(Tag: any, base: string) => React.forwardRef<T, React.HTMLAttributes<T>>(({ className, ...p }, ref) => <Tag ref={ref} className={cn(base, className)} {...p} />);
export const Table = React.forwardRef<HTMLTableElement, React.HTMLAttributes<HTMLTableElement>>(({ className, ...p }, ref) => (
  <div className="relative w-full overflow-auto"><table ref={ref} className={cn("w-full caption-bottom text-sm", className)} {...p} /></div>
));
export const TableHeader = mk<HTMLTableSectionElement>("thead", "[&_tr]:border-b");
export const TableBody = mk<HTMLTableSectionElement>("tbody", "[&_tr:last-child]:border-0");
export const TableRow = mk<HTMLTableRowElement>("tr", "border-b transition-colors hover:bg-muted/50 data-[state=selected]:bg-muted");
export const TableHead = mk<HTMLTableCellElement>("th", "h-10 px-4 text-left align-middle font-medium text-muted-foreground [&:has([role=checkbox])]:pr-0");
export const TableCell = mk<HTMLTableCellElement>("td", "p-3 px-4 align-middle [&:has([role=checkbox])]:pr-0");
