import type { Config } from 'tailwindcss'

// Colors and font sizes REPLACE Tailwind's defaults on purpose:
// only the tokens below exist, so off-system values cannot creep in.
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    screens: {
      md: '768px',
      lg: '1024px',
      xl: '1280px',
    },
    colors: {
      transparent: 'transparent',
      current: 'currentColor',
      bg: '#0A0A0A',
      surface: '#141414',
      line: '#262626',
      fg: '#F5F5F5',
      muted: '#A3A3A3',
      accent: '#4ADE80',
      'accent-ink': '#0A0A0A',
    },
    fontFamily: {
      sans: ['"Plus Jakarta Sans"', 'system-ui', 'sans-serif'],
      mono: ['"JetBrains Mono"', 'ui-monospace', 'monospace'],
    },
    fontSize: {
      label: ['12px', { lineHeight: '1.5' }],
      small: ['14px', { lineHeight: '1.5' }],
      body: ['16px', { lineHeight: '1.6' }],
      lead: ['20px', { lineHeight: '1.5' }],
      h3: ['28px', { lineHeight: '1.25', letterSpacing: '-0.02em' }],
      h2: ['40px', { lineHeight: '1.1', letterSpacing: '-0.03em' }],
      display: ['72px', { lineHeight: '1', letterSpacing: '-0.03em' }],
    },
    fontWeight: {
      normal: '400',
      medium: '500',
      bold: '700',
      extrabold: '800',
    },
    letterSpacing: {
      display: '-0.03em',
      normal: '0',
      label: '0.08em',
    },
    borderRadius: {
      none: '0',
      card: '16px',
      full: '9999px',
    },
    extend: {
      spacing: {
        gutter: '24px',
        'page-sm': '24px',
        page: '64px',
        'section-sm': '80px',
        section: '128px',
        nav: '72px',
        sticky: '96px',
        touch: '44px',
      },
      maxWidth: {
        content: '1200px',
      },
      aspectRatio: {
        portrait: '4 / 5',
        map: '4 / 3',
        card: '16 / 10',
      },
      transitionDuration: {
        fast: '200ms',
        base: '300ms',
        slow: '400ms',
      },
    },
  },
  plugins: [],
} satisfies Config
