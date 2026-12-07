// Small helpers for the one-project viewer: read a theme.css, work out contrast, and decide how wide each kind of part should be drawn.

// theme.css holds plain `:root { --name: H S% L%; }` and `.dark { ... }` blocks (shadcn form). Returns { light: {name: 'H S% L%'}, dark: {...} }.
export function parseTheme(css = '') {
  const clean = css.replace(/\/\*[\s\S]*?\*\//g, '');
  const grab = (re) => { const m = clean.match(re); const out = {}; if (m) for (const x of m[1].matchAll(/--([\w-]+)\s*:\s*([^;]+);/g)) out[x[1]] = x[2].trim(); return out; };
  const light = grab(/:root\s*\{([^}]*)\}/);
  const dark = { ...grab(/\.dark\s*\{([^}]*)\}/) };
  return { light, dark: Object.keys(dark).length ? { ...light, ...dark } : null };
}

export function hslToRgb(str) {
  const m = String(str).match(/(-?[\d.]+)\s+([\d.]+)%\s+([\d.]+)%/);
  if (!m) return null;
  const h = ((+m[1] % 360) + 360) % 360, s = +m[2] / 100, l = +m[3] / 100;
  const k = (n) => (n + h / 30) % 12, a = s * Math.min(l, 1 - l);
  const f = (n) => l - a * Math.max(-1, Math.min(k(n) - 3, Math.min(9 - k(n), 1)));
  return [Math.round(255 * f(0)), Math.round(255 * f(8)), Math.round(255 * f(4))];
}
export const toHex = (rgb) => rgb ? '#' + rgb.map((v) => v.toString(16).padStart(2, '0')).join('') : '';
const lum = (rgb) => { const [r, g, b] = rgb.map((v) => { v /= 255; return v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4; }); return 0.2126 * r + 0.7152 * g + 0.0722 * b; };
export function contrast(a, b) { const A = hslToRgb(a), B = hslToRgb(b); if (!A || !B) return null; const x = lum(A), y = lum(B); return (Math.max(x, y) + 0.05) / (Math.min(x, y) + 0.05); }

// Where each kind of part (catalog slot) is shown on the board, and how wide it is drawn there.
const ZONES = [
  ['Navigation', /nav|sidebar|menu|breadcrumb|tabs|footer|header|dock|pagination|stepper/],
  ['Page sections', /hero|pricing|feature|testimonial|cta|faq|contact|logo|banner|gallery|footer|about|team|stats-section|background|scroll|marquee|carousel/],
  ['Data and dashboards', /table|list|kanban|gantt|chart|stat|timeline|dashboard|calendar|tree|grid|metric/],
  ['Forms and inputs', /form|input|select|date|upload|dropzone|search|checkbox|switch|slider|otp|editor|field|button|toggle|command/],
  ['Overlays and feedback', /dialog|modal|toast|alert|badge|empty|tooltip|popover|sheet|drawer|loading|skeleton|progress|notification|status/],
];
export const zoneOf = (slot = '') => (ZONES.find(([, re]) => re.test(slot)) || ['Other parts'])[0];
export const ZONE_ORDER = [...ZONES.map(([z]) => z), 'Other parts'];
const WIDE = /hero|navbar|footer|header|table|dashboard|kanban|gantt|pricing|feature|banner|gallery|chart|timeline|calendar|background|testimonial|cta|faq|contact/;
const NARROW = /badge|button|toggle|switch|toast|tooltip|checkbox|status|progress|slider/;
export const naturalWidth = (slot = '') => (/sidebar/.test(slot) ? 420 : WIDE.test(slot) ? 1080 : NARROW.test(slot) ? 360 : 640);

export const DEVICES = [['desktop', 'Desktop', null], ['tablet', 'Tablet', 820], ['phone', 'Phone', 390]];
export const label = (id = '') => id.split('/').pop().replace(/[-_]+/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase());
