import type { Config } from 'tailwindcss'

const config: Config = {
  content: ['./app/**/*.{ts,tsx}', './components/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        'bb-accent': 'var(--bb-accent)',
        'bb-void': 'var(--bb-void)',
        'bb-terminal': 'var(--bb-terminal)',
        'bb-surface': 'var(--bb-surface)',
        'bb-olive': 'var(--bb-olive)',
        'bb-cream': 'var(--bb-cream)',
        'bb-cream-alt': 'var(--bb-cream-alt)',
        'bb-warm-white': 'var(--bb-warm-white)',
        'bb-signal': 'var(--bb-signal)',
        'bb-flare': 'var(--bb-flare)',
      },
      fontFamily: {
        display: ['var(--bb-font-display)'],
        body: ['var(--bb-font-body)'],
        mono: ['var(--bb-font-mono)'],
      },
      maxWidth: { bb: '1400px' },
      keyframes: {
        ticker: {
          '0%': { transform: 'translateX(0)' },
          '100%': { transform: 'translateX(-50%)' },
        },
        'ticker-reverse': {
          '0%': { transform: 'translateX(-50%)' },
          '100%': { transform: 'translateX(0)' },
        },
      },
      animation: {
        ticker: 'ticker 30s linear infinite',
        'ticker-reverse': 'ticker-reverse 35s linear infinite',
      },
    },
  },
  plugins: [],
}

export default config
