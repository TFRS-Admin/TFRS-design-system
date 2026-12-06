// Stand-in: the download names a Glow part but did not include it. A soft radial glow in the brand colour.
import * as React from "react";

type GlowProps = React.HTMLAttributes<HTMLDivElement> & { variant?: "top" | "above" | "bottom" | "below" | "center" };

export function Glow({ variant = "top", className = "", style, ...props }: GlowProps) {
  const position = variant === "bottom" || variant === "below" ? { bottom: 0 } : variant === "center" ? { top: "30%" } : { top: 0 };
  return (
    <div
      aria-hidden
      className={`absolute left-1/2 w-full max-w-[1000px] -translate-x-1/2 pointer-events-none ${className}`}
      style={{
        height: 320,
        ...position,
        background: "radial-gradient(ellipse at 50% 0%, hsl(var(--brand) / 0.45) 0%, hsl(var(--brand) / 0.15) 40%, transparent 70%)",
        ...style,
      }}
      {...props}
    />
  );
}
