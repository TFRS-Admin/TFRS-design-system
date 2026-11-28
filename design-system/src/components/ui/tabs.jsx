import * as React from 'react';
import * as TabsPrimitive from '@radix-ui/react-tabs';
import { cn } from '@/lib/utils';

// Two looks: "underline" (record pages, the default) and "pill" (compact filters inside cards).
const TabsCtx = React.createContext('underline');
const Tabs = React.forwardRef(({ variant = 'underline', ...props }, ref) => (
  <TabsCtx.Provider value={variant}><TabsPrimitive.Root ref={ref} {...props} /></TabsCtx.Provider>
));
Tabs.displayName = 'Tabs';
const TabsList = React.forwardRef(({ className, ...props }, ref) => {
  const v = React.useContext(TabsCtx);
  return <TabsPrimitive.List ref={ref} className={cn(v === 'pill' ? 'inline-flex h-9 items-center gap-1 rounded-md bg-muted p-1 text-muted-foreground' : 'flex h-10 items-end gap-4 overflow-x-auto overflow-y-hidden border-b text-muted-foreground', className)} {...props} />;
});
TabsList.displayName = TabsPrimitive.List.displayName;
const TabsTrigger = React.forwardRef(({ className, ...props }, ref) => {
  const v = React.useContext(TabsCtx);
  return (
    <TabsPrimitive.Trigger ref={ref}
      className={cn('inline-flex items-center gap-1.5 whitespace-nowrap text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50 hover:text-foreground',
        v === 'pill' ? 'h-7 rounded-sm px-3 data-[state=active]:bg-card data-[state=active]:text-foreground data-[state=active]:shadow-sm' : '-mb-px h-10 border-b-2 border-transparent px-0.5 data-[state=active]:border-brand data-[state=active]:text-foreground', className)}
      {...props} />
  );
});
TabsTrigger.displayName = TabsPrimitive.Trigger.displayName;
const TabsContent = React.forwardRef(({ className, ...props }, ref) => (
  <TabsPrimitive.Content ref={ref} className={cn('mt-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring', className)} {...props} />
));
TabsContent.displayName = TabsPrimitive.Content.displayName;

export { Tabs, TabsList, TabsTrigger, TabsContent };
