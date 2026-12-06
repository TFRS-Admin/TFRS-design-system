// Stand-in for the helper file the download imports but does not include (app-block-kit).
// Written to match how the part uses it; the colour names are guesses at the author's look. Not part of the saved download.
import * as React from "react";
import { cn } from "@/lib/utils";

export type AppBlockTheme = "light" | "dark" | "auto";

const LIGHT: Record<string, string> = {
  "--bjork-bg": "#f7f7f5", "--bjork-panel": "#ffffff", "--bjork-surface": "#ffffff", "--bjork-menu": "#ffffff",
  "--bjork-field": "#f1f1ee", "--bjork-field-inset": "inset 0 1px 0 rgba(0,0,0,.04)",
  "--bjork-surface-hover": "#f1f1ee", "--bjork-surface-active": "#e8e8e4",
  "--bjork-border": "#e4e4df", "--bjork-border-strong": "#d0d0c9",
  "--bjork-text": "#141416", "--bjork-text-medium": "#3a3a3f", "--bjork-text-soft": "#5c5c63", "--bjork-text-muted": "#76767b", "--bjork-text-faint": "#a1a1a8",
  "--bjork-accent": "#2f5bea", "--bjork-accent-soft": "rgba(47,91,234,.12)",
  "--bjork-shadow-surface": "0 1px 2px rgba(0,0,0,.05)", "--bjork-shadow-soft": "0 8px 24px -12px rgba(0,0,0,.18)",
  "--bjork-shadow-menu": "0 12px 32px -8px rgba(0,0,0,.25)", "--bjork-shadow-inset": "inset 0 1px 0 rgba(255,255,255,.6)",
};
const DARK: Record<string, string> = {
  "--bjork-bg": "#0e0e10", "--bjork-panel": "#151518", "--bjork-surface": "#17171a", "--bjork-menu": "#1c1c20",
  "--bjork-field": "#1c1c20", "--bjork-field-inset": "inset 0 1px 0 rgba(255,255,255,.04)",
  "--bjork-surface-hover": "#1f1f24", "--bjork-surface-active": "#28282e",
  "--bjork-border": "#26262b", "--bjork-border-strong": "#35353c",
  "--bjork-text": "#f2f2f3", "--bjork-text-medium": "#d0d0d4", "--bjork-text-soft": "#a8a8b0", "--bjork-text-muted": "#8a8a93", "--bjork-text-faint": "#5e5e66",
  "--bjork-accent": "#7b9bff", "--bjork-accent-soft": "rgba(123,155,255,.16)",
  "--bjork-shadow-surface": "0 1px 2px rgba(0,0,0,.4)", "--bjork-shadow-soft": "0 8px 24px -12px rgba(0,0,0,.6)",
  "--bjork-shadow-menu": "0 12px 32px -8px rgba(0,0,0,.7)", "--bjork-shadow-inset": "inset 0 1px 0 rgba(255,255,255,.05)",
};

export function useAppBlockTheme(theme: AppBlockTheme = "auto") {
  const [dark, setDark] = React.useState(() => theme === "dark" || (theme === "auto" && typeof matchMedia !== "undefined" && matchMedia("(prefers-color-scheme: dark)").matches));
  React.useEffect(() => {
    if (theme !== "auto") { setDark(theme === "dark"); return; }
    const mq = matchMedia("(prefers-color-scheme: dark)");
    const on = () => setDark(mq.matches); on();
    mq.addEventListener("change", on); return () => mq.removeEventListener("change", on);
  }, [theme]);
  return { style: (dark ? DARK : LIGHT) as React.CSSProperties, dark };
}

export const blockRoot = "@container relative flex w-full overflow-hidden bg-[var(--bjork-bg)] text-[color:var(--bjork-text)] antialiased";
export const focusRing = "outline-none focus-visible:ring-2 focus-visible:ring-[var(--bjork-accent)] focus-visible:ring-offset-0";

export function useBlockReducedMotion() {
  const [r, setR] = React.useState(() => typeof matchMedia !== "undefined" && matchMedia("(prefers-reduced-motion: reduce)").matches);
  React.useEffect(() => { const mq = matchMedia("(prefers-reduced-motion: reduce)"); const on = () => setR(mq.matches); mq.addEventListener("change", on); return () => mq.removeEventListener("change", on); }, []);
  return r;
}

export function useElementWidth(ref: React.RefObject<HTMLElement | null>) {
  const [w, setW] = React.useState(0);
  React.useEffect(() => {
    const el = ref.current; if (!el) return;
    const ro = new ResizeObserver(([e]) => setW(Math.round(e.contentRect.width)));
    ro.observe(el); setW(Math.round(el.getBoundingClientRect().width));
    return () => ro.disconnect();
  }, [ref]);
  return w;
}

export function useAnnouncer() {
  const [msg, setMsg] = React.useState("");
  const announce = React.useCallback((m: string) => { setMsg(""); window.setTimeout(() => setMsg(m), 30); }, []);
  const region = <div role="status" aria-live="polite" className="sr-only">{msg}</div>;
  return { announce, region };
}

export function IconButton({ label, size = "md", pressed, className, children, ...p }: Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, "children"> & { label: string; size?: "sm" | "md"; pressed?: boolean; children: React.ReactNode }) {
  return (
    <button type="button" aria-label={label} title={label} aria-pressed={pressed}
      className={cn("inline-flex shrink-0 items-center justify-center rounded-lg text-[color:var(--bjork-text-soft)] transition-colors hover:bg-[var(--bjork-surface-hover)] hover:text-[color:var(--bjork-text)] [&_svg]:size-4",
        size === "sm" ? "size-7" : "size-9", focusRing, className)} {...p}>{children}</button>
  );
}

export function BlockButton({ variant = "primary", size = "md", className, ...p }: React.ButtonHTMLAttributes<HTMLButtonElement> & { variant?: "primary" | "secondary" | "ghost"; size?: "sm" | "md" }) {
  return (
    <button type="button"
      className={cn("inline-flex items-center justify-center gap-1.5 whitespace-nowrap rounded-lg text-[13px] font-medium transition-colors [&_svg]:size-3.5",
        size === "sm" ? "h-8 px-3" : "h-9 px-4",
        variant === "primary" && "bg-[var(--bjork-accent)] text-white hover:opacity-90",
        variant === "secondary" && "border border-[color:var(--bjork-border)] bg-[var(--bjork-surface)] text-[color:var(--bjork-text)] hover:bg-[var(--bjork-surface-hover)]",
        variant === "ghost" && "text-[color:var(--bjork-text-soft)] hover:bg-[var(--bjork-surface-hover)]", focusRing, className)} {...p} />
  );
}

export function Kbd({ className, ...p }: React.ComponentProps<"kbd">) {
  return <kbd className={cn("inline-flex min-w-5 items-center justify-center rounded border border-[color:var(--bjork-border)] bg-[var(--bjork-surface)] px-1 font-mono text-[10px] text-[color:var(--bjork-text-muted)]", className)} {...p} />;
}

export function InitialsAvatar({ name, size = 28 }: { name: string; size?: number }) {
  const ini = name.split(/\s+/).filter(Boolean).slice(0, 2).map((s) => s[0]!.toUpperCase()).join("");
  return <span aria-hidden="true" style={{ width: size, height: size, fontSize: size * 0.4 }} className="inline-grid shrink-0 place-items-center rounded-full bg-[var(--bjork-accent-soft)] font-semibold text-[color:var(--bjork-accent)]">{ini}</span>;
}

export function BlockDrawer({ open, onClose, label, children }: { open: boolean; onClose: () => void; label: string; children: React.ReactNode }) {
  React.useEffect(() => {
    if (!open) return; const on = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    document.addEventListener("keydown", on); return () => document.removeEventListener("keydown", on);
  }, [open, onClose]);
  if (!open) return null;
  return (
    <div className="absolute inset-0 z-40">
      <div className="absolute inset-0 bg-black/40" onClick={onClose} aria-hidden="true" />
      <aside role="dialog" aria-modal="true" aria-label={label} className="absolute inset-y-0 left-0 w-72 max-w-[85%] border-r border-[color:var(--bjork-border)] bg-[var(--bjork-panel)] shadow-[var(--bjork-shadow-menu)]">{children}</aside>
    </div>
  );
}
