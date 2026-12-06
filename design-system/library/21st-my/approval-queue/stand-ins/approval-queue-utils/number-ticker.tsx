import { useEffect, useRef, useState } from "react";

// Stand-in: eases from the old number to the new one. The author's version rolls digits.
export function NumberTicker({ value, duration = 0.45 }: { value: number; startOnView?: boolean; duration?: number; stagger?: number }) {
  const [shown, setShown] = useState(value);
  const from = useRef(value);
  useEffect(() => {
    const start = performance.now(); const a = from.current; let raf = 0;
    const tick = (t: number) => {
      const k = Math.min(1, (t - start) / (duration * 1000));
      setShown(Math.round(a + (value - a) * k));
      if (k < 1) raf = requestAnimationFrame(tick); else from.current = value;
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [value, duration]);
  return <span>{shown}</span>;
}
