import * as React from "react";
export function useScrollFade() {
  const [progress, setProgress] = React.useState(0);
  const onScroll = React.useCallback((e: React.UIEvent<HTMLElement>) => setProgress(Math.min(1, e.currentTarget.scrollTop / 24)), []);
  return { progress, onScroll };
}
export function ScrollFade({ progress, surfaceClassName }: { progress: number; surfaceClassName?: string }) {
  return <div aria-hidden className={`pointer-events-none absolute inset-x-0 top-0 h-6 bg-gradient-to-b to-transparent ${surfaceClassName ?? ""}`} style={{ opacity: progress }} />;
}
