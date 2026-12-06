import * as React from "react";
import * as T from "@radix-ui/react-tabs";
import { cn } from "@/lib/utils";

export function Tabs({ variant, ...p }: React.ComponentProps<typeof T.Root> & { variant?: "underline" | "pill" }) {
  return <T.Root {...p} />;
}
export const TabsList = ({ className, ...p }: React.ComponentProps<typeof T.List>) => <T.List className={cn("inline-flex items-center gap-1", className)} {...p} />;
export const TabsTrigger = ({ className, ...p }: React.ComponentProps<typeof T.Trigger>) => (
  <T.Trigger className={cn("inline-flex items-center justify-center whitespace-nowrap border-b-2 border-transparent font-medium text-muted-foreground outline-none transition-colors focus-visible:ring-2 focus-visible:ring-ring data-[state=active]:border-foreground data-[state=active]:text-foreground", className)} {...p} />
);
