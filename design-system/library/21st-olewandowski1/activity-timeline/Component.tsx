/* Downloaded from 21st.dev (@olewandowski1/timeline-3). Helper parts Marker and IconPlaceholder were missing from the download; replaced with a plain separator and lucide icons. Sample data trimmed to generic names. See meta.json. */
import { GitMerge, Upload, MessageCircle, Check, UserPlus } from "lucide-react";
import type * as React from "react";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";

type Event = { actor: string; initials: string; action: string; target: string; time: string; icon: React.ComponentType<{ className?: string }> };

const groups: { label: string; events: Event[] }[] = [
  { label: "Today", events: [
    { actor: "Mara Ellis", initials: "ME", action: "approved quote", target: "Q-1042", time: "12 Min Ago", icon: GitMerge },
    { actor: "Leo Tanaka", initials: "LT", action: "imported price list", target: "Whelen 2026", time: "1 Hour Ago", icon: Upload },
    { actor: "Priya Nair", initials: "PN", action: "replied to", target: "County fleet RFP", time: "3 Hours Ago", icon: MessageCircle },
  ] },
  { label: "Yesterday", events: [
    { actor: "Sasha Kim", initials: "SK", action: "completed task", target: "Fix MAP flags", time: "Dec 5", icon: Check },
    { actor: "Owen Brooks", initials: "OB", action: "invited a new member", target: "install@example.com", time: "Dec 5", icon: UserPlus },
  ] },
];

export default function TimelineBlock() {
  return (
    <section className="flex w-full items-center justify-center bg-background px-6 py-16 text-foreground">
      <div className="mx-auto w-full max-w-xl">
        <div className="mb-8 flex items-center justify-between gap-4">
          <div>
            <h2 className="font-heading text-xl font-bold tracking-tight">Activity</h2>
            <p className="mt-1 text-sm text-muted-foreground">What your team has been working on lately.</p>
          </div>
          <span className="shrink-0 rounded-full bg-secondary px-2.5 py-0.5 text-xs font-semibold text-secondary-foreground">5 Updates</span>
        </div>
        <div className="flex flex-col gap-6">
          {groups.map((group) => (
            <div key={group.label} className="flex flex-col gap-4">
              <div className="flex items-center gap-3 text-xs font-medium uppercase tracking-wide text-muted-foreground"><span>{group.label}</span><span className="h-px flex-1 bg-border" /></div>
              <ol className="relative flex flex-col gap-5">
                <span className="absolute top-3 bottom-3 left-4 w-px bg-border" aria-hidden="true" />
                {group.events.map((event) => (
                  <li key={`${event.actor}-${event.target}`} className="relative flex items-center gap-3">
                    <span className="relative shrink-0">
                      <Avatar className="size-9 border border-border"><AvatarFallback>{event.initials}</AvatarFallback></Avatar>
                      <span className="absolute -right-1 -bottom-1 flex size-4 items-center justify-center rounded-full border border-border bg-card text-muted-foreground"><event.icon className="size-2.5" aria-hidden="true" /></span>
                    </span>
                    <p className="flex-1 text-sm text-muted-foreground">
                      <span className="font-medium text-foreground">{event.actor}</span> {event.action} <span className="font-medium text-foreground">{event.target}</span>
                    </p>
                    <span className="shrink-0 text-xs text-muted-foreground tabular-nums">{event.time}</span>
                  </li>
                ))}
              </ol>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
