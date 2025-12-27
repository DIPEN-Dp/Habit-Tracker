/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // Playful "Candy Shop" Palette
        primary: {
          DEFAULT: '#3b82f6', // Pop Blue
          50: '#eff6ff',
          100: '#dbeafe',
          200: '#bfdbfe',
          300: '#93c5fd',
          400: '#60a5fa',
          500: '#3b82f6',
          600: '#2563eb',
          700: '#1d4ed8',
          800: '#1e40af',
          900: '#1e3a8a',
        },
        candy: {
          pink: '#f472b6',
          yellow: '#fbbf24',
          mint: '#34d399',
          purple: '#a78bfa'
        },
        accent: {
          DEFAULT: '#0ea5e9', // sky-500
          500: '#0ea5e9',
        },
        // New Playful Dark Theme Colors - "Polished Midnight"
        dark: {
          bg: '#0B1120', // Deep Indigo/Slate Night - Cleaner
          surface: '#151b2e', // Lighter for cards
          border: '#2A3445', // Subtle border
        },
        neon: {
          pink: '#ff00ff',
          blue: '#00ffff',
          purple: '#bd00ff',
        }
      },
      fontFamily: {
        sans: ['Fredoka', 'sans-serif'],
      },
      animation: {
        'blob': 'blob 7s infinite',
      },
      keyframes: {
        blob: {
          '0%': { transform: 'translate(0px, 0px) scale(1)' },
          '33%': { transform: 'translate(30px, -50px) scale(1.1)' },
          '66%': { transform: 'translate(-20px, 20px) scale(0.9)' },
          '100%': { transform: 'translate(0px, 0px) scale(1)' },
        }
      }
    },
  },
  plugins: [],
}
