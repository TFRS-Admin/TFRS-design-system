import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";
export const buttonVariants = cva(
  "inline-flex shrink-0 items-center justify-center gap-1.5 whitespace-nowrap rounded-lg text-sm font-medium outline-none transition-colors focus-visible:ring-2 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50 [&_svg]:size-4",
  { variants: {
      variant: { default: "bg-primary text-primary-foreground hover:bg-primary/90", outline: "border border-input bg-background hover:bg-muted", ghost: "hover:bg-muted", secondary: "bg-secondary text-secondary-foreground hover:bg-secondary/80" },
      size: { default: "h-9 px-3", sm: "h-8 px-2.5", icon: "size-9" } },
    defaultVariants: { variant: "default", size: "default" } },
);
export const Button = React.forwardRef<HTMLButtonElement, React.ButtonHTMLAttributes<HTMLButtonElement> & VariantProps<typeof buttonVariants>>(
  ({ className, variant, size, ...p }, ref) => <button ref={ref} type="button" className={cn(buttonVariants({ variant, size }), className)} {...p} />,
);
Button.displayName = "Button";
