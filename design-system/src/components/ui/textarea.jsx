import * as React from 'react';
import { cn } from '@/lib/utils';
import { useFieldControl } from '@/components/ui/field';

const Textarea = React.forwardRef((allProps, ref) => {
  const { className, invalid, ...props } = useFieldControl(allProps);
  return (
  <textarea
    ref={ref}
    aria-invalid={invalid || undefined}
    className={cn('flex min-h-20 w-full rounded-md border border-input bg-card px-3 py-2 text-sm placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-1 focus-visible:ring-offset-background disabled:cursor-not-allowed disabled:opacity-50 aria-[invalid=true]:border-destructive', className)}
    {...props}
  />
  );
});
Textarea.displayName = 'Textarea';

export { Textarea };
