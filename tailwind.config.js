/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        'display': ['Hammersmith One', 'sans-serif'],  //títulos
        'sans': ['Montserrat', 'sans-serif'],          //texto normal
      },
    },
  },
  plugins: [],
}