import type { Config } from 'tailwindcss';

export default {
  content: ['./src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}'],
  theme: {
    extend: {
      colors: {
        // Palette YK Groupe — Direction "Nuit" (Charte Graphique 2025)
        rouge: {
          DEFAULT: '#00E0FF',  // Cyan primaire
          sombre:  '#00B8D4',  // Cyan foncé
          clair:   '#4DECFF',  // Cyan clair
        },
        accent: {
          DEFAULT: '#A78BFA',  // Violet doux
          violet:  '#A78BFA',
          amber:   '#FBBF24',  // Ambre
        },
        ink: {
          DEFAULT: '#F4F5FA',  // Texte principal (clair sur fond sombre)
          2:       '#C9CCE0',  // Texte secondaire
          muted:   '#8A8FAA',  // Texte atténué
        },
        noir: {
          DEFAULT: '#07080D',  // Fond principal (quasi-noir)
          111:     '#101119',  // Surface (dark)
          '1a':    '#181A26',  // Surface secondaire
          '1f':    '#1F2035',  // Surface tertiaire
          '0a':    '#0A0E1A',  // Fond foncé (footer, hero)
          '16':    '#101119',  // Idem surface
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
