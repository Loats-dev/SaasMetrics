import type { Config } from 'tailwindcss'

export default {
  content: ['./client/src/**/*.{js,ts,jsx,tsx}', './client/index.html'],
  theme: {
    extend: {
      colors: {
        bg: '#0f1117',
        card: '#1a1d27',
        primary: '#7c3aed',
        secondary: '#06b6d4',
        border: '#2a2d3a',
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
        heading: ['Outfit', 'sans-serif'],
      },
    },
  },
  plugins: [],
} satisfies Config
