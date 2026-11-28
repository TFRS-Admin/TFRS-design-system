import * as React from 'react';
import { DayPicker } from 'react-day-picker';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { cn } from '@/lib/utils';

// Wraps react-day-picker v9 (MIT), the engine behind the 21st.dev originui and coss.com calendars, restyled to TFRS tokens.
// Selected days use bg-primary; ranges use bg-accent so the span reads as one band. Keyboard: arrows, PageUp/Down, Home/End.
function Calendar({ className, classNames, showOutsideDays = true, ...props }) {
  return (
    <DayPicker
      showOutsideDays={showOutsideDays}
      className={cn('p-3', className)}
      classNames={{
        months: 'relative flex flex-col gap-4 sm:flex-row',
        month: 'grid gap-3',
        month_caption: 'flex h-8 items-center justify-center text-sm font-semibold',
        caption_label: 'text-sm font-semibold',
        nav: 'absolute inset-x-0 top-0 flex items-center justify-between',
        button_previous: 'grid size-8 place-items-center rounded-md border border-input bg-card hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring',
        button_next: 'grid size-8 place-items-center rounded-md border border-input bg-card hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring',
        month_grid: 'w-full border-collapse',
        weekdays: 'flex',
        weekday: 'w-9 text-center text-2xs font-semibold uppercase tracking-[0.06em] text-muted-foreground',
        week: 'mt-1 flex',
        day: 'relative size-9 p-0 text-center text-sm [&:has([aria-selected].range-middle)]:bg-accent',
        day_button: 'num size-9 rounded-md hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring aria-selected:hover:bg-primary',
        selected: 'bg-primary text-primary-foreground rounded-md',
        today: 'font-bold underline decoration-brand decoration-2 underline-offset-4',
        outside: 'text-muted-foreground opacity-50',
        disabled: 'text-muted-foreground opacity-40',
        range_start: 'range-start rounded-l-md bg-accent',
        range_end: 'range-end rounded-r-md bg-accent',
        range_middle: 'range-middle bg-accent text-accent-foreground [&>button]:bg-transparent [&>button]:text-accent-foreground',
        hidden: 'invisible',
        ...classNames,
      }}
      components={{ Chevron: ({ orientation }) => (orientation === 'left' ? <ChevronLeft className="size-4" aria-hidden /> : <ChevronRight className="size-4" aria-hidden />) }}
      {...props}
    />
  );
}

export { Calendar };
