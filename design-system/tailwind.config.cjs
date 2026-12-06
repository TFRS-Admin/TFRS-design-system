/** TFRS Design System v1.0 - Tailwind 3.4 preset (Base44 / shadcn new-york). */
const c = (v) => `hsl(var(--${v}) / <alpha-value>)`;
const pair = (n) => ({ DEFAULT: c(n), foreground: c(`${n}-foreground`) });
const status = (n) => ({ DEFAULT: c(n), subtle: c(`${n}-subtle`), text: c(`${n}-text`) });
const compat = require('./library-compat.cjs');
module.exports = {
  darkMode: ['class'],
  content: ['./index.html', './viewer.html', './src/**/*.{js,jsx,ts,tsx}', './library/**/*.{js,jsx,ts,tsx}', './node_modules/flowbite-react/dist/components/**/*.js'],
  theme: {
    container: { center: true, padding: '1.5rem', screens: { '2xl': '1400px' } },
    extend: {
      colors: {
        ...compat.colors,
        border: c('border'), input: c('input'), ring: c('ring'),
        background: c('background'), foreground: c('foreground'),
        primary: { ...pair('primary'), ...compat.primaryScale }, secondary: pair('secondary'), muted: pair('muted'),
        accent: pair('accent'), popover: pair('popover'), card: pair('card'), brand: pair('brand'),
        destructive: { ...pair('destructive'), subtle: c('destructive-subtle'), text: c('destructive-text') },
        success: status('success'), warning: status('warning'), info: status('info'),
        sidebar: {
          DEFAULT: c('sidebar'), foreground: c('sidebar-foreground'), primary: c('sidebar-primary'),
          'primary-foreground': c('sidebar-primary-foreground'), accent: c('sidebar-accent'),
          'accent-foreground': c('sidebar-accent-foreground'), border: c('sidebar-border'), ring: c('sidebar-ring'),
        },
        stage: { ...pair('stage'), border: c('stage-border') },
        chart: { 1: c('chart-1'), 2: c('chart-2'), 3: c('chart-3'), 4: c('chart-4'), 5: c('chart-5') },
      },
      borderRadius: { lg: 'calc(var(--radius) + 2px)', md: 'var(--radius)', sm: 'calc(var(--radius) - 2px)' },
      height: { control: 'var(--control-height)', 'control-sm': 'var(--control-height-sm)', row: 'var(--row-height)', 'row-compact': 'var(--row-height-compact)' },
      fontFamily: {
        ...compat.fontFamily,
        sans: ['Archivo', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        display: ['"Archivo Narrow"', 'Archivo', 'ui-sans-serif', 'sans-serif'],
        serif: ['Vollkorn', 'Georgia', 'serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'monospace'],
      },
      spacing: { ...compat.spacing },
      maxWidth: { ...compat.maxWidth },
      fontSize: { '2xs': ['0.75rem', '1rem'], cell: ['0.8125rem', '1.25rem'] },
      boxShadow: {
        ...compat.boxShadow,
        card: '0 0 0 1px hsl(var(--tfrs-navy-950) / 0.06), 0 1px 2px hsl(var(--tfrs-navy-950) / 0.06), 0 8px 22px -10px hsl(var(--tfrs-navy-950) / 0.16)',
        raised: '0 0 0 1px hsl(var(--tfrs-navy-950) / 0.07), 0 2px 4px hsl(var(--tfrs-navy-950) / 0.06), 0 16px 32px -16px hsl(var(--tfrs-navy-950) / 0.18)',
        pop: '0 2px 6px -1px hsl(var(--tfrs-navy-950) / 0.08), 0 8px 24px -6px hsl(var(--tfrs-navy-950) / 0.14)' },
      keyframes: {
        ...compat.keyframes,
        'accordion-down': { from: { height: '0' }, to: { height: 'var(--radix-accordion-content-height)' } },
        'accordion-up': { from: { height: 'var(--radix-accordion-content-height)' }, to: { height: '0' } },
        marquee: { from: { transform: 'translateX(0)' }, to: { transform: 'translateX(-50%)' } },
      },
      animation: { ...compat.animation, 'accordion-down': 'accordion-down 0.2s ease-out', 'accordion-up': 'accordion-up 0.2s ease-out', marquee: 'marquee var(--marquee-duration, 40s) linear infinite' },
    },
  },
  plugins: [require('tailwindcss-animate'), require('@tailwindcss/container-queries')],
};
