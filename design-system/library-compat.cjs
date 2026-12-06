// Compatibility names so components downloaded from other libraries render in TFRS colors in the viewer.
// Only adds extra names. Nothing here changes an existing TFRS color, so the apps are unaffected.
const c = (v) => `hsl(var(--${v}) / <alpha-value>)`;
module.exports = {
  colors: { surface: c('card'), sunken: c('muted'), raised: c('card'), bg: c('background'), fg: c('foreground'), 'fg-muted': c('muted-foreground'), 'fg-subtle': c('muted-foreground'),
    'border-strong': c('input'), 'accent-soft': c('accent'), 'on-accent': c('primary-foreground'), danger: c('destructive') },
  boxShadow: { key: '0 1px 1px hsl(var(--tfrs-navy-950) / 0.08)', ink: '0 4px 10px -4px hsl(var(--tfrs-navy-950) / 0.35)' },
  keyframes: { 'dash-march': { to: { strokeDashoffset: '-22' } }, 'rise-in': { from: { opacity: '0', transform: 'translateY(6px)' } }, 'pop-in': { from: { opacity: '0', transform: 'scale(0.6)' } } },
};
