import * as React from "react";
import { cx } from "./cx";
export const CloseButton = React.forwardRef<HTMLButtonElement, React.ButtonHTMLAttributes<HTMLButtonElement> & { size?: "sm" | "md" }>(({ size = "md", className, ...p }, ref) => (
  <button ref={ref} type="button" {...p} className={cx("inline-flex items-center justify-center rounded-full text-muted-foreground outline-none hover:bg-muted hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring", size === "sm" ? "size-8" : "size-10", className)}>
    <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden><path d="M3 3l8 8M11 3l-8 8" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" /></svg>
  </button>
));
CloseButton.displayName = "CloseButton";
