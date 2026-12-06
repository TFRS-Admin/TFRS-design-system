import * as React from "react";
import { cx } from "./cx";
type Props = React.ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: "primary" | "secondary" | "danger";
  leadingIcon?: React.ComponentType<{ className?: string }>;
};
export const Button = React.forwardRef<HTMLButtonElement, Props>(({ variant = "primary", leadingIcon: Icon, className, children, ...p }, ref) => (
  <button
    ref={ref}
    type="button"
    {...p}
    className={cx(
      "inline-flex h-9 items-center justify-center gap-1.5 rounded-lg px-3 text-sm font-medium outline-none transition-colors focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50",
      variant === "primary" && "bg-primary text-primary-foreground hover:bg-primary/90",
      variant === "secondary" && "border border-input bg-background text-foreground hover:bg-muted",
      variant === "danger" && "bg-destructive text-destructive-foreground hover:bg-destructive/90",
      className,
    )}
  >
    {Icon ? <Icon className="size-4" /> : null}
    {children}
  </button>
));
Button.displayName = "Button";
