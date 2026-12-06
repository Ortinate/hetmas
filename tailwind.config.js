/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        display: ['"Bricolage Grotesque"', 'sans-serif'],
        sans: ['Figtree', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'monospace'],
      },
      colors: {
        cobalt: {
          950: '#07183E',
          900: '#0A2254',
          800: '#0D2F7A',
          700: '#1552CE',
          600: '#1E63E9',
          500: '#3584F7',
          200: '#C2DCFF',
          100: '#DCEBFF',
          50: '#F2F7FF',
        },
        slateink: '#4A6185',
        glacier: '#5EEAD4',
      },
      transitionTimingFunction: {
        'out-expo': 'cubic-bezier(0.23, 1, 0.32, 1)',
        drawer: 'cubic-bezier(0.32, 0.72, 0, 1)',
      },
    },
  },
  plugins: [],
};
