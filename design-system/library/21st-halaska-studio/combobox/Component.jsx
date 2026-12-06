"use client";
/* Downloaded from 21st.dev (@halaska-studio/combobox). Trimmed to what the Combobox uses (unused tokens and helpers removed). See meta.json. */
import { useState, useRef, useEffect } from "react";

const tokens = {
  radius: { sm: 8, md: 16 },
  type: { sm: { fontSize: 12, lineHeight: 1.55, letterSpacing: "0.01em" }, base: { fontSize: 13, lineHeight: 1.6, letterSpacing: "0.01em" } },
  font: { sans: "var(--halaska-sans, 'Geist'), -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif" },
  weight: { medium: 500 },
  light: { bgSubtle: "#f3f3f3", bgInput: "#f0f0f0", borderSubtle: "#eeeeee", borderFocus: "#444444", text: "#3d3d3d", textSecondary: "#888888", textTertiary: "#aaaaaa", shadowLg: "rgba(0,0,0,0.1)", accent: "#8b5cf6" },
};
const motion = { fast: "0.15s", normal: "0.25s", easeInOut: "cubic-bezier(0.4, 0, 0.2, 1)" };
const pal = tokens.light;
const interactiveBase = { fontFamily: tokens.font.sans, cursor: "pointer", border: "none", outline: "none", transition: `all ${motion.normal} ${motion.easeInOut}` };

let uidCount = 0;
function useUid(prefix = "hk") {
  const ref = useRef(null);
  if (!ref.current) ref.current = `${prefix}-${++uidCount}`;
  return ref.current;
}
const labelText = (label) => (typeof label === "string" ? label : undefined);

function Label({ children }) {
  return (
    <label style={{ ...tokens.type.sm, fontWeight: tokens.weight.medium, fontFamily: tokens.font.sans, color: pal.textSecondary, display: "flex", alignItems: "center", gap: 4 }}>{children}</label>
  );
}

function ChevronIcon({ size = 12, direction = "right" }) {
  const rot = { right: 0, down: 90, left: 180, up: -90 }[direction] ?? 0;
  return (
    <svg width={size} height={size} viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.25" strokeLinecap="round" strokeLinejoin="round" style={{ display: "inline-block", flexShrink: 0, transform: `rotate(${rot}deg)`, transition: `transform ${motion.normal} ${motion.easeInOut}` }}>
      <polyline points="6,3 11,8 6,13" />
    </svg>
  );
}

export function Combobox({ options = [], value, onChange, placeholder = "Select…", label }) {
  const [open, setOpen] = useState(false);
  const [hover, setHover] = useState(false);
  const [query, setQuery] = useState("");
  const [idx, setIdx] = useState(0);
  const ref = useRef(null);
  const uid = useUid("combo");
  const filtered = options.filter((o) => o.label.toLowerCase().includes(query.toLowerCase()));
  const selected = options.find((o) => o.value === value);
  const closeAndReturn = () => {
    setOpen(false);
    ref.current?.querySelector("[data-combobox-trigger]")?.focus();
  };
  useEffect(() => {
    const h = (e) => { if (ref.current && !ref.current.contains(e.target)) setOpen(false); };
    document.addEventListener("mousedown", h);
    return () => document.removeEventListener("mousedown", h);
  }, []);
  return (
    <div ref={ref} style={{ position: "relative", display: "flex", flexDirection: "column", gap: 4, minWidth: 220 }}>
      {label && <Label>{label}</Label>}
      <button
        type="button" data-combobox-trigger role="combobox" aria-haspopup="listbox" aria-expanded={open} aria-label={labelText(label)}
        onClick={() => setOpen((o) => !o)}
        onKeyDown={(e) => { if (e.key === "ArrowDown" && !open) { e.preventDefault(); setOpen(true); } }}
        onMouseEnter={() => setHover(true)} onMouseLeave={() => setHover(false)}
        style={{ ...interactiveBase, display: "flex", alignItems: "center", justifyContent: "space-between", height: 38, padding: "0 16px", background: pal.bgInput, borderRadius: tokens.radius.md,
          border: open ? `1.5px solid ${pal.borderFocus}` : hover ? `1.5px solid ${pal.borderSubtle}` : "1.5px solid transparent",
          color: selected ? pal.text : pal.textTertiary, ...tokens.type.base, fontFamily: tokens.font.sans, transition: `border-color ${motion.normal} ${motion.easeInOut}` }}
      >
        <span>{selected ? selected.label : placeholder}</span>
        <span style={{ color: pal.textTertiary, display: "inline-flex" }}><ChevronIcon size={12} direction={open ? "up" : "down"} /></span>
      </button>
      {open && (
        <div style={{ position: "absolute", top: "calc(100% + 4px)", left: 0, right: 0, zIndex: 100, background: "rgba(255,255,255,0.95)", backdropFilter: "blur(16px)", WebkitBackdropFilter: "blur(16px)", border: `1px solid ${pal.borderSubtle}`, borderRadius: tokens.radius.md, boxShadow: `0 8px 24px ${pal.shadowLg}`, overflow: "hidden" }}>
          <input
            autoFocus value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Filter…" aria-label="Filter options" aria-controls={`${uid}-list`}
            aria-activedescendant={filtered[idx] ? `${uid}-opt-${idx}` : undefined}
            onKeyDown={(e) => {
              if (e.key === "ArrowDown") { e.preventDefault(); setIdx((i) => Math.min(i + 1, filtered.length - 1)); }
              else if (e.key === "ArrowUp") { e.preventDefault(); setIdx((i) => Math.max(i - 1, 0)); }
              else if (e.key === "Enter") { e.preventDefault(); if (filtered[idx]) { onChange?.(filtered[idx].value); closeAndReturn(); } }
              else if (e.key === "Escape") { e.stopPropagation(); closeAndReturn(); }
            }}
            style={{ width: "100%", padding: "10px 16px", background: "transparent", border: "none", outline: "none", borderBottom: `1px solid ${pal.borderSubtle}`, color: pal.text, fontFamily: tokens.font.sans, ...tokens.type.sm, boxSizing: "border-box" }}
          />
          <div id={`${uid}-list`} role="listbox" style={{ maxHeight: 200, overflowY: "auto", padding: 4 }}>
            {filtered.length === 0 ? (
              <div style={{ padding: 12, textAlign: "center", color: pal.textTertiary, ...tokens.type.sm }}>No results</div>
            ) : (
              filtered.map((o, i) => (
                <button key={o.value} id={`${uid}-opt-${i}`} type="button" role="option" aria-selected={o.value === value} tabIndex={-1}
                  onClick={() => { onChange?.(o.value); closeAndReturn(); }} onMouseEnter={() => setIdx(i)}
                  style={{ ...interactiveBase, width: "100%", padding: "8px 12px", borderRadius: tokens.radius.sm, display: "flex", justifyContent: "space-between", alignItems: "center", background: idx === i ? pal.bgSubtle : "transparent", color: pal.text, ...tokens.type.sm, textAlign: "left", fontFamily: tokens.font.sans, transition: `background ${motion.fast} ${motion.easeInOut}` }}>
                  <span>{o.label}</span>
                  {o.value === value && <span style={{ color: pal.accent, fontSize: 12 }}>✓</span>}
                </button>
              ))
            )}
          </div>
        </div>
      )}
    </div>
  );
}

export default Combobox;
