import type { Config } from 'tailwindcss';

export default {
  content: ['./src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}'],
  theme: {
    extend: {
      colors: {
        // Palette officielle YK Groupe
        rouge: {
          DEFAULT: '#B2353B',
          sombre: '#8b1a1e',
          clair: '#e06070',
        },
        noir: {
          DEFAULT: '#282828',
          111: '#111111',
          '1a': '#1a1a1a',
          '1f': '#1f1f1f',
          '0a': '#0a0a0a',
          '16': '#161616',
        },
      },
      fontFamily: {
        sans: ['"Montserrat Variable"', 'system-ui', 'sans-serif'],
      },
      fontSize: {
        'hero-sm': ['32px', { lineHeight: '1.1', letterSpacing: '-0.5px' }],
        'hero-md': ['56px', { lineHeight: '1.05', letterSpacing: '-1.5px' }],
        'hero-lg': ['72px', { lineHeight: '1.05', letterSpacing: '-2px' }],
      },
      spacing: {
        18: '4.5rem',
        22: '5.5rem',
      },
      maxWidth: {
        prose: '820px',
        content: '1200px',
      },
      animation: {
        'pulse-slow': 'pulse 3s ease-in-out infinite',
      },
      boxShadow: {
        'btn-rouge': '0 8px 32px rgba(178,53,59,0.4)',
        'btn-rouge-hover': '0 12px 40px rgba(178,53,59,0.55)',
        card: '0 20px 60px rgba(0,0,0,0.4)',
        'card-hover': '0 40px 80px rgba(0,0,0,0.6)',
      },
    },
  },
  plugins: [],
} satisfies Config;
