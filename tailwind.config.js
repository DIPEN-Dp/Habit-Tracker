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
        // We can just use standard Tailwind colors 'emerald' and 'amber' in utility classes,
        // but extending 'primary' and 'accent' makes semantic naming easier if we change it later.
        primary: {
           DEFAULT: '#10b981', // emerald-500
           50: '#ecfdf5',
           100: '#d1fae5',
           200: '#a7f3d0',
           300: '#6ee7b7',
           400: '#34d399',
           500: '#10b981',
           600: '#059669',
           700: '#047857',
           800: '#065f46',
           900: '#064e3b',
        },
        accent: {
           DEFAULT: '#f59e0b', // amber-500
           500: '#f59e0b',
        }
      }
    },
  },
  plugins: [],
}
