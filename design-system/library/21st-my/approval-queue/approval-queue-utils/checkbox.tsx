import * as React from "react";
import { Check, Minus } from "lucide-react";
import { cn } from "@/lib/utils";

type Props = Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, "onChange"> & {
  checked?: boolean; indeterminate?: boolean; onCheckedChange?: (c: boolean) => void; label?: React.ReactNode;
};
export function Checkbox({ checked = false, indeterminate = false, onCheckedChange, label, className, ...p }: Props) {
  const box = (
    <button type="button" role="checkbox" aria-checked={indeterminate ? "mixed" : checked}
      onClick={() => onCheckedChange?.(!checked)}
      className={cn("grid size-4 shrink-0 place-items-center rounded border border-border-strong bg-background text-primary-foreground outline-none transition-colors focus-visible:ring-2 focus-visible:ring-ring",
        (checked || indeterminate) && "border-primary bg-primary", label ? "" : className)} {...p}>
      {indeterminate ? <Minus className="size-3" /> : checked ? <Check className="size-3" /> : null}
    </button>
  );
  if (!label) return box;
  return <span className={cn("inline-flex items-center", className)}>{box}<span>{label}</span></span>;
}
