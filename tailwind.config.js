/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{vue,js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        bodyColor: '#181a1b',
        bannerColor: '#323944',
        containerColor: '#1f2223',
        firstColor: '#ffae00',
        titleColor: '#fff',
        txtColor: '#ddd'
      },
      fontFamily: {
        sans: ['Mulish', 'sans-serif'],
      }
    },
  },
  plugins: [],
}
