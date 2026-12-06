import * as React from "react";
import { cn } from "@/lib/utils";

type Props = React.ButtonHTMLAttributes<HTMLButtonElement> & { variant?: "default" | "outline" | "ghost"; size?: "sm" | "md" };
export function Button({ className, variant = "default", size = "md", type = "button", ...p }: Props) {
  return (
    <button type={type}
      className={cn("inline-flex items-center justify-center gap-1.5 whitespace-nowrap rounded-lg text-sm font-medium outline-none transition-colors focus-visible:ring-2 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50",
        size === "sm" ? "h-8 px-3 text-xs" : "h-10 px-4",
        variant === "default" && "bg-primary text-primary-foreground hover:bg-primary/90",
        variant === "outline" && "border border-border bg-background hover:bg-foreground/5",
        variant === "ghost" && "hover:bg-foreground/5", className)} {...p} />
  );
}
