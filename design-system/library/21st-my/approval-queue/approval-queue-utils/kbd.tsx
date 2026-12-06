import * as React from "react";
import { cn } from "@/lib/utils";

export function Kbd({ className, size, ...p }: React.ComponentProps<"kbd"> & { size?: "sm" | "md" }) {
  return <kbd className={cn("inline-flex min-w-4 items-center justify-center rounded border border-border bg-foreground/5 px-1 font-mono text-[10px] text-muted-foreground", className)} {...p} />;
}
