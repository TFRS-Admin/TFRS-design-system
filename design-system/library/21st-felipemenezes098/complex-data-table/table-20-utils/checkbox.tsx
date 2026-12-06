import { Checkbox as C } from "@base-ui/react/checkbox";
import { CheckIcon, MinusIcon } from "lucide-react";
import { cn } from "@/lib/utils";
export function Checkbox({ className, ...p }: C.Root.Props) {
  return (
    <C.Root className={cn("relative flex size-4 shrink-0 items-center justify-center rounded-[4px] border border-input outline-none focus-visible:ring-2 focus-visible:ring-ring data-[checked]:border-primary data-[checked]:bg-primary data-[checked]:text-primary-foreground data-[indeterminate]:border-primary data-[indeterminate]:bg-primary data-[indeterminate]:text-primary-foreground", className)} {...p}>
      <C.Indicator className="grid place-content-center text-current">{p.indeterminate ? <MinusIcon className="size-3.5" /> : <CheckIcon className="size-3.5" />}</C.Indicator>
    </C.Root>
  );
}
