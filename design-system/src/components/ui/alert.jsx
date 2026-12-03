import * as React from 'react';
import { cva } from 'class-variance-authority';
import { AlertTriangle, CheckCircle2, Info, OctagonAlert } from 'lucide-react';
import { cn } from '@/lib/utils';

const alertVariants = cva('relative flex gap-3 rounded-lg border p-3 text-sm [&>svg]:mt-0.5 [&>svg]:size-4 [&>svg]:shrink-0', {
  variants: {
    variant: {
      info: 'border-info/30 bg-info-subtle text-foreground [&>svg]:text-info-text',
      success: 'border-success/30 bg-success-subtle text-foreground [&>svg]:text-success-text',
      warning: 'border-warning/40 bg-warning-subtle text-foreground [&>svg]:text-warning-text',
      danger: 'border-destructive/30 bg-destructive-subtle text-foreground [&>svg]:text-destructive-text',
    },
  },
  defaultVariants: { variant: 'info' },
});
const icons = { info: Info, success: CheckCircle2, warning: AlertTriangle, danger: OctagonAlert };

const Alert = React.forwardRef(({ className, variant = 'info', title, children, action, ...props }, ref) => {
  const Icon = icons[variant];
  return (
    <div ref={ref} role={variant === 'danger' || variant === 'warning' ? 'alert' : 'status'} className={cn(alertVariants({ variant }), className)} {...props}>
      <Icon aria-hidden />
      <div className="grid flex-1 gap-0.5">
        {title && <p className="font-semibold leading-tight">{title}</p>}
        {children && <div className="text-muted-foreground [&_strong]:text-foreground">{children}</div>}
      </div>
      {action}
    </div>
  );
});
Alert.displayName = 'Alert';

export { Alert, alertVariants };
