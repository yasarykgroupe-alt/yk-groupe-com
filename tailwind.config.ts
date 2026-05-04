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
        // Fonction (et non string) car la variable CSS --yk-accent-rgb est en
        // format virgules ("0, 71, 255"). Tailwind 3.4 génère par défaut la
        // syntaxe slash `rgb(R G B / A)` qui produirait `rgb(0, 71, 255 / 1)`
        // — invalide → bouton sans fond. La fonction force le format rgba(…, A)
        // compatible avec la variable existante (et les classes /opacity).
        // Cast nécessaire : Tailwind 3 supporte les fonctions à runtime mais
        // son type RecursiveKeyValuePair n'autorise que string en TS.
        'yk-accent': (({ opacityValue = '1' }: { opacityValue?: string }) =>
          `rgba(var(--yk-accent-rgb), ${opacityValue})`) as unknown as string,
        'yk-error':         'var(--yk-error)',
        'yk-error-bg':      'var(--yk-error-bg)',
        'yk-error-border':  'var(--yk-error-border)',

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
        'hero-sm': ['28px', { lineHeight: '1.05', letterSpacing: '-0.5px' }],
        'hero-xl': ['36px', { lineHeight: '1.04', letterSpacing: '-0.8px' }],
        'hero-md': ['42px', { lineHeight: '1.02', letterSpacing: '-1.2px' }],
        'hero-lg': ['52px', { lineHeight: '1.02', letterSpacing: '-1.8px' }],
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
        /* Bleu Électrique — CTA et badges en mode light */
        'btn-blue':        '0 8px 32px rgba(0,71,255,0.28)',
        'btn-blue-hover':  '0 12px 40px rgba(0,71,255,0.42)',
        /* Cyan Nuit — CTA et badges en mode dark */
        'btn-cyan':        '0 8px 32px rgba(0,224,255,0.28)',
        'btn-cyan-hover':  '0 12px 40px rgba(0,224,255,0.42)',
        /* Cartes et dropdowns */
        card:              '0 4px 16px -2px rgba(10,14,39,0.08), 0 2px 4px rgba(10,14,39,0.04)',
        'card-hover':      '0 12px 32px -4px rgba(10,14,39,0.14), 0 4px 8px rgba(10,14,39,0.06)',
        dropdown:          '0 16px 48px rgba(10,14,39,0.18), 0 2px 8px rgba(10,14,39,0.08)',
        /* Dark mode overrides */
        'card-dark':       '0 12px 32px -8px rgba(0,0,0,0.55), 0 0 0 1px rgba(255,255,255,0.04)',
        'dropdown-dark':   '0 16px 48px rgba(0,0,0,0.6), 0 2px 8px rgba(0,0,0,0.3)',
      },
    },
  },
  plugins: [],
} satisfies Config;
