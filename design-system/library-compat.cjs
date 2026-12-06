// Compatibility names so components downloaded from other libraries render in TFRS colors in the viewer.
// Only adds extra names. Nothing here changes an existing TFRS color, so the apps are unaffected.
const c = (v) => `hsl(var(--${v}) / <alpha-value>)`;
module.exports = {
  // Flowbite React's own primary scale (from its Tailwind plugin), so its numbered primary-700 etc. names exist.
  primaryScale: { 50: '#EBF5FF', 100: '#E1EFFE', 200: '#C3DDFD', 300: '#A4CAFE', 400: '#76A9FA', 500: '#3F83F8', 600: '#1C64F2', 700: '#1A56DB', 800: '#1E429F', 900: '#233876' },
  colors: { surface: c('card'), sunken: c('muted'), raised: c('card'), bg: c('background'), fg: c('foreground'), 'fg-muted': c('muted-foreground'), 'fg-subtle': c('muted-foreground'),
    'border-strong': c('input'), 'accent-soft': c('accent'), 'on-accent': c('primary-foreground'), danger: c('destructive'),
    ink: c('foreground'), 'ink-dark': c('foreground'), 'ink-muted': c('muted-foreground'), 'ink-light': c('muted-foreground'), panel: c('card'),
    'border-input': c('input'), 'border-hover': c('muted-foreground'), 'primary-solid': c('primary'), 'primary-bright': c('ring'),
    'destructive-solid': c('destructive'), 'background-full': c('background'), 'separator-border': c('border'), 'background-tertiary-default': c('muted'), 'foreground-icon-secondary': c('muted-foreground'), 'notification-error-background': c('destructive'), 'notification-error-foreground': c('destructive-foreground'), 'text-primary': c('foreground'), 'text-secondary': c('muted-foreground'), 'text-white': 'hsl(0 0% 100% / <alpha-value>)', 'button-danger': c('destructive'), 'border-focus-ring': c('ring'), 'success-solid': 'hsl(142 55% 38% / <alpha-value>)' },
  fontFamily: { 'bjork-display': ['"Archivo Narrow"', 'Archivo', 'ui-sans-serif', 'sans-serif'] },
  spacing: { 'space-xs': '0.5rem', 'space-lg': '1.5rem', 'space-xl': '2rem' },
  boxShadow: { key: '0 1px 1px hsl(var(--tfrs-navy-950) / 0.08)', ink: '0 4px 10px -4px hsl(var(--tfrs-navy-950) / 0.35)' },
  maxWidth: { container: '80rem' },
  animation: { appear: 'appear 0.5s ease-out forwards', 'appear-zoom': 'appear-zoom 0.5s ease-out forwards' },
  keyframes: { appear: { '0%': { opacity: '0', transform: 'translateY(10px)' }, '100%': { opacity: '1', transform: 'translateY(0)' } }, 'appear-zoom': { '0%': { opacity: '0', transform: 'scale(0.95)' }, '100%': { opacity: '1', transform: 'scale(1)' } }, 'dash-march': { to: { strokeDashoffset: '-22' } }, 'rise-in': { from: { opacity: '0', transform: 'translateY(6px)' } }, 'pop-in': { from: { opacity: '0', transform: 'scale(0.6)' } } },
};
