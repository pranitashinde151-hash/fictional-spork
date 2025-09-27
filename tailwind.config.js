/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'primary-green': '#B9FF66',
        'dark': '#191A23',
        'grey': '#F3F3F3',
      },
      fontFamily: {
        'space': ['Space Grotesk', 'sans-serif'],
      },
      boxShadow: {
        'custom': '0px 5px 0px 0px rgba(25, 26, 35, 1)',
      },
      spacing: {
        '25': '6.25rem', // 100px
        '38': '9.5rem',  // 152px
      },
    },
  },
  plugins: [],
}