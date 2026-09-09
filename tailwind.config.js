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
        cyber: {
          // Editorial Monochromatic Foundations
          void:         '#0C0C0C',
          charcoal:     '#121212',
          surface:      '#161616',
          panel:        '#181818',
          'panel-hover':'#222220',
          dark:         '#0C0C0C',
          navy:         '#111111',
          slate:        '#1A1A18',
          border:       '#262624',
          card:         '#141414',
          subtle:       '#161615',

          // Typography Tones
          light: '#F2F0EA',
          warm:  '#E8E6DF',
          muted: '#9A9A95',
          dim:   '#666662',

          // High Contrast Editorial Light Inversion
          bone:  '#F2F0EA',
          paper: '#EAE8E1',
          ink:   '#0C0C0C',

          // Tactile Security Accents
          accent: '#FF5500', // Signal Orange / Main Security Accent
          amber:  '#FFB800', // Warning / Suspicious
          lime:   '#CCFF00', // Active Protocol / Electric Lime
          green:  '#22C55E', // Secure / Verified
          red:    '#FF3B30', // Threat / Blocked
          blue:   '#FF5500', // Replaced blue with signal security accent
          cyan:   '#CCFF00', // Replaced cyan with electric lime
          purple: '#A855F7',
        },
        sec: {
          navy:     '#0C0C0C',
          surface:  '#141414',
          elevated: '#1A1A18',
          card:     '#141414',
          border:   '#262624',
          primary:  '#F2F0EA',
          secondary:'#9A9A95',
          muted:    '#666662',
          green:    '#22C55E',
          amber:    '#FFB800',
          red:      '#FF3B30',
          blue:     '#FF5500', // Signal Security Accent
          cyan:     '#CCFF00', // Electric Lime Accent
          purple:   '#A855F7',
          accent:   '#FF5500',
        }
      },
      fontFamily: {
        sans:    ['"Inter"', '"Manrope"', '-apple-system', 'BlinkMacSystemFont', 'sans-serif'],
        display: ['"Outfit"', '"Syne"', '"Inter"', 'sans-serif'],
        mono:    ['"JetBrains Mono"', 'monospace'],
      },
      boxShadow: {
        // Matte Studio Depth system
        'depth-1':    '0 2px 8px rgba(0,0,0,0.6)',
        'depth-2':    '0 8px 24px rgba(0,0,0,0.7)',
        'depth-3':    '0 16px 48px rgba(0,0,0,0.85)',
        'studio':     '0 24px 64px -12px rgba(0,0,0,0.9), 0 0 0 1px rgba(255,255,255,0.06)',
        'studio-light': '0 24px 64px -12px rgba(0,0,0,0.1), 0 0 0 1px rgba(0,0,0,0.08)',
        'tactile':    '0 2px 0 rgba(255,255,255,0.05) inset, 0 4px 12px rgba(0,0,0,0.4)',
        'accent-glow':'0 0 24px rgba(255,85,0,0.25)',
        'lime-glow':  '0 0 24px rgba(204,255,0,0.2)',
      },
      letterSpacing: {
        tightest: '-0.05em',
        tighter:  '-0.035em',
        tight:    '-0.02em',
        wide:     '0.05em',
        widest:   '0.15em',
      },
      animation: {
        'pulse-subtle':   'pulseSubtle 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'float':          'float 5s ease-in-out infinite',
        'float-slow':     'floatSlow 8s ease-in-out infinite',
        'scan':           'scanBeam 2.5s ease-in-out infinite',
        'threat-pulse':   'threatPulse 2s ease-out infinite',
        'reveal-up':      'revealUp 0.7s cubic-bezier(0.16, 1, 0.3, 1) forwards',
        'marquee':        'marquee 28s linear infinite',
        'marquee-reverse':'marqueeReverse 28s linear infinite',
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
        floatSlow: {
          '0%, 100%': { transform: 'translateY(0px) rotate(0deg)' },
          '50%':      { transform: 'translateY(-4px) rotate(0.3deg)' },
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
      },
      transitionTimingFunction: {
        'ease-out-expo': 'cubic-bezier(0.16, 1, 0.3, 1)',
      },
    },
  },
  plugins: [],
}
