/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        arabic: ['Cairo', 'Tajawal', 'sans-serif'],
      },
      colors: {
        cream: '#FDF8F0',
        roseGold: '#B76E79',
        warmGold: '#D4A843',
        softPink: '#F8BBD9',
        deepRose: '#C2185B',
      },
    },
  },
  plugins: [],
}
