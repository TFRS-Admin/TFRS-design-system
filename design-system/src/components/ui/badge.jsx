import * as React from 'react';
import { cva } from 'class-variance-authority';
import { cn } from '@/lib/utils';

// Status tags: soft pills, tinted, no outline. No dot by default; never solid fills
// (solid red is reserved for destructive buttons).
const badgeVariants = cva(
  'inline-flex h-5 items-center gap-1.5 rounded-full border border-transparent px-2 text-2xs font-medium whitespace-nowrap',
  {
    variants: {
      variant: {
        neutral: 'border-transparent bg-muted text-muted-foreground',
        success: 'bg-success-subtle text-success-text',
        warning: 'bg-warning-subtle text-warning-text',
        info: 'bg-info-subtle text-info-text',
        danger: 'bg-destructive-subtle text-destructive-text',
        brand: 'bg-accent text-accent-foreground',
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
