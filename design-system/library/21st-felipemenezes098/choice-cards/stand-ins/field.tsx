// Stand-in for the shadcn "field" part that the download imports but does not include.
// Plain markup, same part names and props the download uses. Not part of the saved download.
import * as React from "react";
import { cn } from "@/lib/utils";

export function FieldGroup({ className, ...p }: React.ComponentProps<"div">) {
  return <div data-slot="field-group" className={cn("flex w-full flex-col gap-7", className)} {...p} />;
}
export function Field({ className, orientation = "vertical", ...p }: React.ComponentProps<"div"> & { orientation?: "vertical" | "horizontal" }) {
  return (
    <div role="group" data-slot="field" data-orientation={orientation}
      className={cn("flex w-full gap-3", orientation === "horizontal" ? "flex-row items-center" : "flex-col", className)} {...p} />
  );
}
export function FieldContent({ className, ...p }: React.ComponentProps<"div">) {
  return <div data-slot="field-content" className={cn("flex flex-1 flex-col gap-1.5 leading-snug", className)} {...p} />;
}
export function FieldLabel({ className, ...p }: React.ComponentProps<"label">) {
  return (
    <label data-slot="field-label"
      className={cn("flex w-full cursor-pointer gap-2 text-sm font-medium leading-snug",
        "has-[>[data-slot=field]]:rounded-md has-[>[data-slot=field]]:border has-[>[data-slot=field]]:p-4",
        "has-[[data-state=checked]]:border-primary has-[[data-state=checked]]:bg-primary/5", className)} {...p} />
  );
}
export function FieldTitle({ className, ...p }: React.ComponentProps<"div">) {
  return <div data-slot="field-title" className={cn("flex w-fit items-center gap-2 text-sm font-medium leading-snug", className)} {...p} />;
}
export function FieldDescription({ className, ...p }: React.ComponentProps<"p">) {
  return <p data-slot="field-description" className={cn("text-sm font-normal leading-normal text-muted-foreground", className)} {...p} />;
}
