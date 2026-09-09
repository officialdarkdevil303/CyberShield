/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        // Theme-reactive colors using CSS variables
        cs: {
          bg:              'var(--cs-bg)',
          surface:         'var(--cs-surface)',
          'surface-el':    'var(--cs-surface-elevated)',
          'surface-card':  'var(--cs-surface-card)',
          'surface-hover': 'var(--cs-surface-hover)',
          'surface-modal': 'var(--cs-surface-modal)',

          'text-primary':   'var(--cs-text-primary)',
          'text-secondary': 'var(--cs-text-secondary)',
          'text-muted':     'var(--cs-text-muted)',
          'text-dim':       'var(--cs-text-dim)',
          'text-inverse':   'var(--cs-text-inverse)',

          border:        'var(--cs-border)',
          'border-hover': 'var(--cs-border-hover)',
          'border-active':'var(--cs-border-active)',

          primary:        'var(--cs-primary)',
          'primary-hover':'var(--cs-primary-hover)',
          'primary-text': 'var(--cs-primary-text)',
          accent:         'var(--cs-accent)',

          success:  'var(--cs-success)',
          warning:  'var(--cs-warning)',
          danger:   'var(--cs-danger)',
          info:     'var(--cs-info)',
        },

        // Legacy color aliases (backwards compat for components not yet updated)
        cyber: {
          void:     'var(--cs-bg)',
          charcoal: 'var(--cs-surface)',
          surface:  'var(--cs-surface)',
          panel:    'var(--cs-surface-card)',
          dark:     'var(--cs-bg)',
          border:   'var(--cs-border)',
          card:     'var(--cs-surface-card)',
          light:    'var(--cs-text-primary)',
          warm:     'var(--cs-text-primary)',
          muted:    'var(--cs-text-secondary)',
          dim:      'var(--cs-text-muted)',
          accent:   'var(--cs-primary)',
          amber:    'var(--cs-warning)',
          lime:     '#22D3EE',
          green:    'var(--cs-success)',
          red:      'var(--cs-danger)',
          blue:     'var(--cs-primary)',
          cyan:     'var(--cs-info)',
          purple:   'var(--cs-accent)',
        },
        sec: {
          navy:      'var(--cs-bg)',
          surface:   'var(--cs-surface-card)',
          elevated:  'var(--cs-surface-elevated)',
          card:      'var(--cs-surface-card)',
          border:    'var(--cs-border)',
          primary:   'var(--cs-text-primary)',
          secondary: 'var(--cs-text-secondary)',
          muted:     'var(--cs-text-muted)',
          green:     'var(--cs-success)',
          amber:     'var(--cs-warning)',
          red:       'var(--cs-danger)',
          blue:      'var(--cs-primary)',
          cyan:      'var(--cs-info)',
          purple:    'var(--cs-accent)',
          accent:    'var(--cs-primary)',
        }
      },
      fontFamily: {
        sans:    ['"Inter"', 'system-ui', '-apple-system', 'BlinkMacSystemFont', 'sans-serif'],
        display: ['"Inter"', 'system-ui', 'sans-serif'],
        serif:   ['"Instrument Serif"', 'Georgia', '"Times New Roman"', 'serif'],
        mono:    ['"JetBrains Mono"', '"Fira Code"', 'monospace'],
      },
      boxShadow: {
        'depth-1':      'var(--cs-shadow-sm)',
        'depth-2':      'var(--cs-shadow-md)',
        'depth-3':      'var(--cs-shadow-lg)',
        'studio':       'var(--cs-shadow-xl)',
        'studio-light': 'var(--cs-shadow-lg)',
        'tactile':      'var(--cs-shadow-sm)',
        'accent-glow':  'var(--cs-shadow-glow)',
        'lime-glow':    'var(--cs-shadow-accent-glow)',
      },
      letterSpacing: {
        tightest: '-0.05em',
        tighter:  '-0.035em',
        tight:    '-0.02em',
        wide:     '0.05em',
        widest:   '0.15em',
      },
      animation: {
        'pulse-subtle':    'pulseSubtle 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'float':           'float 5s ease-in-out infinite',
        'float-slow':      'float 8s ease-in-out infinite',
        'scan':            'scanBeam 2.5s ease-in-out infinite',
        'threat-pulse':    'threatPulse 2s ease-out infinite',
        'reveal-up':       'revealUp 0.7s cubic-bezier(0.16, 1, 0.3, 1) forwards',
        'marquee':         'marquee 28s linear infinite',
        'marquee-reverse': 'marqueeReverse 28s linear infinite',
        'fadeIn':          'fadeIn 0.3s ease forwards',
        'fadeInUp':        'fadeInUp 0.5s cubic-bezier(0.16, 1, 0.3, 1) forwards',
        'slideDown':       'slideDown 0.2s ease forwards',
        'cinematic':       'cinematicReveal 1s cubic-bezier(0.16, 1, 0.3, 1) forwards',
        'subtle-float':    'subtleFloat 6s ease-in-out infinite',
      },
      keyframes: {
        pulseSubtle: {
          '0%, 100%': { opacity: '0.95' },
          '50%':      { opacity: '0.6' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%':      { transform: 'translateY(-6px)' },
        },
        scanBeam: {
          '0%':   { transform: 'translateX(-100%)', opacity: '0' },
          '15%':  { opacity: '1' },
          '85%':  { opacity: '1' },
          '100%': { transform: 'translateX(300%)', opacity: '0' },
        },
        threatPulse: {
          '0%':   { transform: 'scale(0.9)', opacity: '0.8' },
          '100%': { transform: 'scale(1.8)', opacity: '0' },
        },
        revealUp: {
          from: { opacity: '0', transform: 'translateY(24px)' },
          to:   { opacity: '1', transform: 'translateY(0)' },
        },
        marquee: {
          '0%': { transform: 'translateX(0%)' },
          '100%': { transform: 'translateX(-50%)' },
        },
        marqueeReverse: {
          '0%': { transform: 'translateX(-50%)' },
          '100%': { transform: 'translateX(0%)' },
        },
        fadeIn: {
          from: { opacity: '0' },
          to: { opacity: '1' },
        },
        fadeInUp: {
          from: { opacity: '0', transform: 'translateY(20px)' },
          to: { opacity: '1', transform: 'translateY(0)' },
        },
        slideDown: {
          from: { opacity: '0', transform: 'translateY(-8px)' },
          to: { opacity: '1', transform: 'translateY(0)' },
        },
        cinematicReveal: {
          from: { opacity: '0', transform: 'translateY(60px) scale(0.97)' },
          to: { opacity: '1', transform: 'translateY(0) scale(1)' },
        },
        subtleFloat: {
          '0%, 100%': { transform: 'translateY(0) rotate(0deg)' },
          '33%': { transform: 'translateY(-4px) rotate(0.3deg)' },
          '66%': { transform: 'translateY(2px) rotate(-0.2deg)' },
        },
      },
      transitionTimingFunction: {
        'ease-out-expo': 'cubic-bezier(0.16, 1, 0.3, 1)',
      },
    },
  },
  plugins: [],
}
