/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        gold: {
          50: '#FDFBF0',
          100: '#F7EECE',
          200: '#EEDD9D',
          300: '#E8D28A',
          400: '#DEBD59',
          500: '#D4AF37',
          600: '#C5A059',
          700: '#B8860B',
          800: '#8C6507',
          900: '#5C4204'
        },
        beige: {
          50: '#FDFBF7',
          100: '#F5EFE6',
          200: '#E8DFD8',
          300: '#D6C8BC',
          400: '#BDB0A3'
        },
        luxury: {
          dark: '#1A1A1A',
          brown: '#2C1810',
          deepBrown: '#3A2312',
          cream: '#FFFDF9',
          goldDark: '#997A15'
        }
      },
      fontFamily: {
        heading: ['"Playfair Display"', 'serif'],
        sans: ['Poppins', 'sans-serif'],
      },
      boxShadow: {
        'luxury': '0 10px 30px -5px rgba(212, 175, 55, 0.15)',
        'luxury-lg': '0 20px 40px -10px rgba(44, 24, 16, 0.25)',
        'glass': '0 8px 32px 0 rgba(31, 38, 135, 0.07)'
      }
    },
  },
  plugins: [],
}
