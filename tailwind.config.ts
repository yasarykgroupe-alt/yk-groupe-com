import type { Config } from 'tailwindcss';

export default {
  content: ['./src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}'],
  theme: {
    extend: {
      colors: {
        // Palette YK Groupe — Direction "Électrique" (Charte Graphique 2025)
        rouge: {
          DEFAULT: '#0047FF',  // Primaire : bleu laba électrique
          sombre:  '#0036CC',  // Primaire foncé
          clair:   '#4D74FF',  // Primaire clair
        },
        accent: {
          DEFAULT: '#00D4FF',  // Cyan tech
          violet:  '#7C3AED',  // Violet créatif
        },
        ink: {
          DEFAULT: '#0A0E27',  // Texte principal
          2:       '#3B4168',  // Texte secondaire
          muted:   '#6B7390',  // Texte atténué
        },
        noir: {
          DEFAULT: '#0A0E27',  // Foncé (hero, footer)
          111:     '#FFFFFF',  // Surface principale (blanche)
          '1a':    '#F0F2F8',  // Surface secondaire (gris-bleu clair)
          '1f':    '#E9EBF4',  // Surface tertiaire
          '0a':    '#F6F7FB',  // Fond global off-white
          '16':    '#F8F9FC',  // Fond très clair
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
        'btn-rouge':       '0 8px 32px rgba(0,71,255,0.28)',
        'btn-rouge-hover': '0 12px 40px rgba(0,71,255,0.42)',
        card:              '0 4px 24px rgba(10,14,39,0.07)',
        'card-hover':      '0 8px 40px rgba(10,14,39,0.13)',
        dropdown:          '0 16px 48px rgba(10,14,39,0.12), 0 2px 8px rgba(10,14,39,0.06)',
      },
    },
  },
  plugins: [],
} satisfies Config;
