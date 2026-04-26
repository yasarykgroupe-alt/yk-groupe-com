import type { Config } from 'tailwindcss';

export default {
  content: ['./src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}'],
  theme: {
    extend: {
      colors: {
        // ── Tokens sémantiques adaptatifs (Light / Dark via CSS variables) ──
        'yk-bg':        'var(--yk-bg)',
        'yk-surface':   'var(--yk-surface)',
        'yk-surface-2': 'var(--yk-surface-2)',
        'yk-surface-3': 'var(--yk-surface-3)',
        'yk-border':    'var(--yk-border)',
        'yk-border-2':  'var(--yk-border-2)',
        'yk-text':      'var(--yk-text)',
        'yk-text-2':    'var(--yk-text-2)',
        'yk-text-muted':'var(--yk-text-muted)',
        'yk-text-dim':  'var(--yk-text-dim)',
        'yk-accent':    'var(--yk-accent)',

        // ── Couleurs fixes (ne changent pas selon le thème) ──
        rouge: {
          DEFAULT: '#B2353B',
          sombre:  '#8B1A1E',
          clair:   '#E06070',
        },
        cyan: {
          DEFAULT: '#00E0FF',
          sombre:  '#00B8D4',
          clair:   '#4DECFF',
        },
        accent: {
          DEFAULT: '#A78BFA',
          violet:  '#A78BFA',
          amber:   '#FBBF24',
        },

        // ── Alias legacy (compatibilité) ──
        ink: {
          DEFAULT: 'var(--yk-text)',
          2:       'var(--yk-text-2)',
          muted:   'var(--yk-text-muted)',
        },
        noir: {
          DEFAULT: 'var(--yk-bg)',
          111:     'var(--yk-surface)',
          '1a':    'var(--yk-surface-2)',
        },
      },
      fontFamily: {
        sans: ['"Montserrat Variable"', 'system-ui', 'sans-serif'],
      },
      fontSize: {
        'hero-sm': ['32px', { lineHeight: '1.05', letterSpacing: '-0.5px' }],
        'hero-md': ['56px', { lineHeight: '1.02', letterSpacing: '-1.5px' }],
        'hero-lg': ['72px', { lineHeight: '1.02', letterSpacing: '-2px' }],
      },
      spacing: {
        18: '4.5rem',
        22: '5.5rem',
      },
      maxWidth: {
        prose:   '820px',
        content: '1200px',
      },
      animation: {
        'pulse-slow': 'pulse 3s ease-in-out infinite',
      },
      boxShadow: {
        'btn-rouge':       '0 8px 32px rgba(0,224,255,0.28)',
        'btn-rouge-hover': '0 12px 40px rgba(0,224,255,0.42)',
        card:              '0 12px 32px -8px rgba(0,0,0,0.55), 0 0 0 1px rgba(255,255,255,0.04)',
        'card-hover':      '0 20px 48px -8px rgba(0,0,0,0.7), 0 0 0 1px rgba(255,255,255,0.08)',
        dropdown:          '0 16px 48px rgba(0,0,0,0.6), 0 2px 8px rgba(0,0,0,0.3)',
      },
    },
  },
  plugins: [],
} satisfies Config;
