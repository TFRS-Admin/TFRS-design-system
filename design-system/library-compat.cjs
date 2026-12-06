// Compatibility names so components downloaded from other libraries render in TFRS colors in the viewer.
// Only adds extra names. Nothing here changes an existing TFRS color, so the apps are unaffected.
const c = (v) => `hsl(var(--${v}) / <alpha-value>)`;
module.exports = {
  colors: { surface: c('card'), sunken: c('muted'), raised: c('card'), bg: c('background'), fg: c('foreground'), 'fg-muted': c('muted-foreground'), 'fg-subtle': c('muted-foreground'),
    'border-strong': c('input'), 'accent-soft': c('accent'), 'on-accent': c('primary-foreground'), danger: c('destructive'),
    ink: c('foreground'), 'ink-dark': c('foreground'), 'ink-muted': c('muted-foreground'), 'ink-light': c('muted-foreground'), panel: c('card'),
    'border-input': c('input'), 'border-hover': c('muted-foreground'), 'primary-solid': c('primary'), 'primary-bright': c('ring'),
    'destructive-solid': c('destructive'), 'success-solid': 'hsl(142 55% 38% / <alpha-value>)' },
  spacing: { 'space-xs': '0.5rem', 'space-lg': '1.5rem', 'space-xl': '2rem' },
  boxShadow: { key: '0 1px 1px hsl(var(--tfrs-navy-950) / 0.08)', ink: '0 4px 10px -4px hsl(var(--tfrs-navy-950) / 0.35)' },
  keyframes: { 'dash-march': { to: { strokeDashoffset: '-22' } }, 'rise-in': { from: { opacity: '0', transform: 'translateY(6px)' } }, 'pop-in': { from: { opacity: '0', transform: 'scale(0.6)' } } },
};
