import EmptyState, { EmptyStateIllustration } from './Component';
import { Inbox } from 'lucide-react';
const vars = { '--foreground': '#111c2a', '--background': '#f8f8f7', '--muted-foreground': '#5b6675', '--border': '#d9dbde', '--primitive-radius-surface': '16px', '--primitive-radius-control': '8px' };
export default function Preview() {
  return (
    <div className="flex w-full items-center justify-center rounded-xl p-8" style={{ ...vars, background: 'var(--background)' }}>
      <EmptyState
        icon={<EmptyStateIllustration><Inbox className="size-7" /></EmptyStateIllustration>}
        title="No quotes yet"
        description="When a customer requests a quote it will show up here."
        action={<button className="inline-flex h-9 items-center rounded-[var(--primitive-radius-control)] bg-[var(--foreground)] px-4 text-[13px] font-medium text-[var(--background)] hover:opacity-90">New quote</button>}
      />
    </div>
  );
}
