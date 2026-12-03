import * as React from 'react';
import { cn } from '@/lib/utils';

// Services list for tx1rs.com. Started from 21st.dev "Feature Grid Spotlight" (feature-08); the pointer spotlight
// and icon tiles were removed in the v1.1 polish because they read as template filler. What's left is the
// hairline grid and real content: what the service is and what a typical build includes.
//
// items: [{ title, description, includes?: string[], href? }]

export function FeatureGrid({ items, className, columns = 3 }) {
  return (
    <ul className={cn('grid grid-cols-1 gap-px overflow-hidden rounded-xl border bg-border sm:grid-cols-2', columns === 3 && 'lg:grid-cols-3', columns === 4 && 'lg:grid-cols-4', className)}>
      {items.map(({ title, description, includes, href }) => {
        const Tag = href ? 'a' : 'div';
        return (
          <li key={title} className="bg-card">
            <Tag href={href} className={cn('flex h-full flex-col gap-2 p-5 outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ring', href && 'transition-colors hover:bg-accent')}>
              <h3 className="text-base font-semibold">{title}</h3>
              <p className="text-sm text-muted-foreground">{description}</p>
              {includes?.length > 0 && <p className="mt-auto pt-2 font-mono text-2xs text-muted-foreground">{includes.join(' · ')}</p>}
            </Tag>
          </li>
        );
      })}
    </ul>
  );
}
