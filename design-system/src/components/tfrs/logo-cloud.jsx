import * as React from 'react';
import { Pause, Play } from 'lucide-react';
import { cn } from '@/lib/utils';

// "Agencies we equip" strip for tx1rs.com. Adapted from 21st.dev "Logo Cloud Marquee" (logo-cloud-3): kept the
// edge-faded marquee, dropped @remixicon and the inline keyframes for the preset's `animate-marquee`.
// Pauses on hover and has a pause button (WCAG 2.2.2); with reduced motion it becomes a static wrapped list.
// The duplicate track is aria-hidden so screen readers hear each name once.
//
// items: [{ name, logo?: ReactNode | src string }]

function Mark({ item }) {
  if (typeof item.logo === 'string') return <img src={item.logo} alt={item.name} className="h-8 w-auto opacity-80 grayscale transition hover:opacity-100 hover:grayscale-0 dark:invert" />;
  if (item.logo) return item.logo;
  return <span className="whitespace-nowrap font-display text-base font-bold uppercase tracking-[0.03em] text-muted-foreground">{item.name}</span>;
}

// v1.1: static row by default. A scrolling marquee is opt-in (scroll) because it reads as template filler.
export function LogoCloud({ items, label = 'Agencies we equip', speed = 40, scroll = false, className }) {
  const [paused, setPaused] = React.useState(false);
  if (!scroll) return (
    <section aria-label={label} className={cn('grid gap-3 sm:grid-cols-[10rem_1fr] sm:items-baseline', className)}>
      <h2 className="type-eyebrow">{label}</h2>
      <ul className="flex flex-wrap gap-x-8 gap-y-2">{items.map((it) => <li key={it.name}><Mark item={it} /></li>)}</ul>
    </section>
  );
  const track = (hidden) => (
    <ul aria-hidden={hidden || undefined} className="flex shrink-0 items-center gap-12 pr-12 motion-reduce:w-full motion-reduce:shrink motion-reduce:flex-wrap motion-reduce:justify-center motion-reduce:gap-x-10 motion-reduce:gap-y-4 motion-reduce:pr-0">
      {items.map((it) => <li key={it.name}><Mark item={it} /></li>)}
    </ul>
  );
  return (
    <section aria-label={label} className={cn('grid gap-4', className)}>
      <div className="flex items-center justify-center gap-2">
        <p className="type-eyebrow">{label}</p>
        <button type="button" onClick={() => setPaused((p) => !p)} aria-pressed={paused} aria-label="Pause scrolling"
          className="grid size-6 place-items-center rounded-sm text-muted-foreground hover:bg-accent hover:text-foreground motion-reduce:hidden">
          {paused ? <Play className="size-3.5" /> : <Pause className="size-3.5" />}
        </button>
      </div>
      <div className="group relative overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_12%,black_88%,transparent)] motion-reduce:[mask-image:none]">
        <div style={{ '--marquee-duration': `${speed}s` }} className={cn('flex w-max animate-marquee group-hover:[animation-play-state:paused] motion-reduce:w-full motion-reduce:animate-none', paused && '[animation-play-state:paused]')}>
          {track(false)}
          <div className="contents motion-reduce:hidden">{track(true)}</div>
        </div>
      </div>
    </section>
  );
}
