/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      fontFamily: {
        display: ['"Cormorant Garamond"', 'Georgia', 'serif'],
        body: ['"DM Sans"', '"Helvetica Neue"', 'sans-serif'],
      },
      colors: {
        gold: '#C9A96E',
        'gold-dim': '#8B6F42',
        bg: '#0A0A0B',
        bg2: '#111113',
        bg3: '#1A1A1E',
        border1: '#2A2825',
        border2: '#3A3630',
      },
    },
  },
  plugins: [],
}
