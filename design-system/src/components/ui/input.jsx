import * as React from 'react';
import { cn } from '@/lib/utils';
import { useFieldControl } from '@/components/ui/field';

const Input = React.forwardRef((allProps, ref) => {
  const { className, type, invalid, startIcon, endIcon, ...props } = useFieldControl(allProps);
  const input = (
    <input
      type={type}
      ref={ref}
      aria-invalid={invalid || undefined}
      className={cn(
        'flex h-control w-full rounded-lg border border-input bg-card px-3 text-sm text-foreground transition-colors file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-1 focus-visible:ring-offset-background disabled:cursor-not-allowed disabled:opacity-50 aria-[invalid=true]:border-destructive aria-[invalid=true]:focus-visible:ring-destructive',
        startIcon && 'pl-9', endIcon && 'pr-9', className,
      )}
      {...props}
    />
  );
  if (!startIcon && !endIcon) return input;
  return (
    <div className="relative">
      {startIcon && <span aria-hidden className="pointer-events-none absolute inset-y-0 left-3 flex items-center text-muted-foreground [&_svg]:size-4">{startIcon}</span>}
      {input}
      {endIcon && <span className="absolute inset-y-0 right-3 flex items-center text-muted-foreground [&_svg]:size-4">{endIcon}</span>}
    </div>
  );
});
Input.displayName = 'Input';

export { Input };
