/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{html,ts}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
        display: ['Outfit', 'sans-serif'],
      },
      colors: {
        primary: {
          400: '#a78bfa', // violet-400
          500: '#8b5cf6', // violet-500
          600: '#7c3aed', // violet-600
        },
        accent: {
          300: '#67e8f9', // cyan-300
          400: '#22d3ee', // cyan-400
          500: '#06b6d4', // cyan-500
        }
      }
    },
  },
  plugins: [],
}
