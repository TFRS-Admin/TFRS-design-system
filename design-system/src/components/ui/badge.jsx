import * as React from 'react';
import { cva } from 'class-variance-authority';
import { cn } from '@/lib/utils';

// Status tags: square-cornered tints, like a label on a parts bin. No dot by default; never solid fills
// (solid red is reserved for destructive buttons).
const badgeVariants = cva(
  'inline-flex h-5 items-center gap-1.5 rounded-sm border px-1.5 text-2xs font-semibold whitespace-nowrap',
  {
    variants: {
      variant: {
        neutral: 'border-transparent bg-muted text-muted-foreground',
        success: 'border-success/25 bg-success-subtle text-success-text',
        warning: 'border-warning/30 bg-warning-subtle text-warning-text',
        info: 'border-info/25 bg-info-subtle text-info-text',
        danger: 'border-destructive/25 bg-destructive-subtle text-destructive-text',
        brand: 'border-brand/40 bg-accent text-accent-foreground',
        outline: 'border-border bg-transparent text-foreground',
      },
    },
    defaultVariants: { variant: 'neutral' },
  },
);
const dotColor = { neutral: 'bg-muted-foreground', success: 'bg-success', warning: 'bg-warning', info: 'bg-info', danger: 'bg-destructive', brand: 'bg-brand', outline: 'bg-foreground' };

function Badge({ className, variant = 'neutral', dot = false, children, ...props }) {
  return (
    <span className={cn(badgeVariants({ variant }), className)} {...props}>
      {dot && <span aria-hidden className={cn('size-1.5 rounded-full', dotColor[variant])} />}
      {children}
    </span>
  );
}

export { Badge, badgeVariants };
