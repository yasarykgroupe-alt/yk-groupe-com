import type { Config } from 'tailwindcss';

export default {
  content: ['./src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}'],
  theme: {
    extend: {
      colors: {
        // Palette YK Groupe — Direction "Nuit" (Charte Graphique 2025)
        rouge: {
          DEFAULT: '#00E0FF',  // Primaire : cyan électrique
          sombre:  '#00B8D4',  // Primaire foncé
          clair:   '#7FEEFF',  // Primaire clair
        },
        accent: {
          DEFAULT: '#A78BFA',  // Violet lavande
          amber:   '#FBBF24',  // Ambre
        },
        noir: {
          DEFAULT: '#07080D',  // Fond quasi-noir
          111:     '#101119',  // Surface principale
          '1a':    '#181A26',  // Surface secondaire
          '1f':    '#1D1F2E',
          '0a':    '#07080D',
          '16':    '#0D0E18',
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
        'btn-rouge':       '0 8px 32px rgba(0,224,255,0.30)',
        'btn-rouge-hover': '0 12px 40px rgba(0,224,255,0.45)',
        card:              '0 20px 60px rgba(0,0,0,0.5)',
        'card-hover':      '0 40px 80px rgba(0,0,0,0.65)',
      },
    },
  },
  plugins: [],
} satisfies Config;
