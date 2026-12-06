import * as React from "react";

export function EmptyState({ icon, title, description }: { icon?: React.ReactNode; title: React.ReactNode; description?: React.ReactNode; size?: string }) {
  return (
    <div className="flex h-full flex-col items-center justify-center gap-1.5 py-8 text-center">
      {icon ? <span className="grid size-10 place-items-center rounded-full bg-foreground/5 text-muted-foreground">{icon}</span> : null}
      <p className="text-sm font-medium">{title}</p>
      {description ? <p className="text-xs text-muted-foreground">{description}</p> : null}
    </div>
  );
}
