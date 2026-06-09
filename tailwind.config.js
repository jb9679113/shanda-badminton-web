/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'shanda-blue': '#1e40af',
        'shanda-blue-light': '#3b82f6',
        'shanqing-green': '#10b981',
        'shanqing-green-light': '#34d399',
      },
    },
  },
  plugins: [],
}
