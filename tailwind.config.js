/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        burgundy: {
          DEFAULT: '#56151D',
          dark: '#3D0B12',
          deep: '#29060B',
          light: '#6F1C25',
          soft: '#F4EBEB',
          muted: '#8D3B45'
        },
        beige: {
          DEFAULT: '#F3EEDC',
          light: '#FAF7EE',
          dark: '#E5DCBE'
        },
        offwhite: '#FAF8F1',
        brandDark: '#30201F',
        brandCharcoal: '#1E1716',
        brandMuted: '#685A59'
      },
      fontFamily: {
        serif: ['"Playfair Display"', 'Cormorant Garamond', 'Georgia', 'serif'],
        display: ['"Cinzel"', '"Playfair Display"', 'serif'],
        sans: ['"Montserrat"', '"Plus Jakarta Sans"', 'system-ui', '-apple-system', 'sans-serif'],
      },
      letterSpacing: {
        widest: '.2em',
        ultra: '.28em'
      }
    },
  },
  plugins: [],
}
