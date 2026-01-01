import { defineConfig } from '@tailwindcss/vite'

export default defineConfig({
  theme: {
    extend: {
      colors: {
        'pure-white': '#FFFFFF',
        'pure-black': '#050505',
        'grid-line': '#E5E5E5',
        'accent': '#FF3333',
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
        mono: ['Space Mono', 'monospace'],
      },
      letterSpacing: {
        tightest: '-0.05em',
      },
    },
  },
})
