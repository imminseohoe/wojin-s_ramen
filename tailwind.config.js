/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'sue-pink': {
          400: '#FF69B4', // Hot Pink
          500: '#FF1493', // Deep Pink for borders
        },
        'sue-yellow': {
          100: '#FFFACD', // LemonChiffon
          300: '#FFD700', // Gold
        },
        'sue-red': {
          600: '#DC143C', // Crimson
        }
      },
    },
  },
  plugins: [],
}

