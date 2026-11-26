/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        coffee: {
          50: '#fbf8f5',
          100: '#f6f0ea',
          200: '#eadccf',
          300: '#dbc0ad',
          400: '#c59d83',
          500: '#b17d5e',
          600: '#9b6348',
          700: '#7e4c38',
          800: '#673e30',
          900: '#40241b',
          950: '#1e0e09',
        },
        espresso: {
          base: '#0c0a09',
          card: '#161311',
          surface: '#1f1b18',
          border: '#2e2621',
          gold: '#d4af37',
          amber: '#e59866'
        }
      },
      fontFamily: {
        serif: ['"Playfair Display"', 'Georgia', 'serif'],
        sans: ['"Plus Jakarta Sans"', 'Inter', 'sans-serif'],
      }
    },
  },
  plugins: [],
}
