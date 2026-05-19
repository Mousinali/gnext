/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./**/*.{html,js}"],
  theme: {
    extend: {
      colors: {
        primary: '#FA1917',
        secondary: '#353294',
      },
      screens: {
        'lg': '992px',
      }
    },
  },
  plugins: [],
}
