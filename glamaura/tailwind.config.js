/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
 theme: {
  extend: {
    colors: {
      'glam-gold': '#FACC15',
      'glam-gold-light': '#FEF3C7',
    },
  },
},
  plugins: [],
}
