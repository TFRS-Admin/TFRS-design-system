import * as React from "react";
import { Menu } from "@base-ui/react/menu";
import { CheckIcon } from "lucide-react";
import { cn } from "@/lib/utils";
export const DropdownMenu = Menu.Root;
export const DropdownMenuTrigger = Menu.Trigger;
export const DropdownMenuGroup = Menu.Group;
export function DropdownMenuContent({ className, align = "start", sideOffset = 4, children, ...p }: Menu.Popup.Props & { align?: "start" | "center" | "end"; sideOffset?: number }) {
  return (
    <Menu.Portal>
      <Menu.Positioner align={align} sideOffset={sideOffset} className="z-50">
        <Menu.Popup className={cn("min-w-36 rounded-lg bg-popover p-1 text-popover-foreground shadow-md ring-1 ring-foreground/10 outline-none", className)} {...p}>{children}</Menu.Popup>
      </Menu.Positioner>
    </Menu.Portal>
  );
}
const item = "relative flex w-full cursor-default select-none items-center gap-1.5 rounded-md px-2 py-1.5 text-sm outline-none data-[highlighted]:bg-accent data-[highlighted]:text-accent-foreground data-[disabled]:opacity-50";
export function DropdownMenuItem({ className, variant, ...p }: Menu.Item.Props & { variant?: "destructive" }) {
  return <Menu.Item className={cn(item, variant === "destructive" && "text-destructive data-[highlighted]:bg-destructive/10 data-[highlighted]:text-destructive", className)} {...p} />;
}
export function DropdownMenuCheckboxItem({ className, children, ...p }: Menu.CheckboxItem.Props) {
  return (
    <Menu.CheckboxItem className={cn(item, "pl-7", className)} {...p}>
      <span className="absolute left-2 flex size-4 items-center justify-center"><Menu.CheckboxItemIndicator><CheckIcon className="size-4" /></Menu.CheckboxItemIndicator></span>
      {children}
    </Menu.CheckboxItem>
  );
}
export function DropdownMenuLabel({ className, ...p }: React.HTMLAttributes<HTMLDivElement>) { return <div className={cn("px-2 py-1.5 text-xs font-medium text-muted-foreground", className)} {...p} />; }
export function DropdownMenuSeparator({ className }: { className?: string }) { return <Menu.Separator className={cn("-mx-1 my-1 h-px bg-border", className)} />; }
