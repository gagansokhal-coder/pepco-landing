/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: '#007BFF',
        black: '#000000',
        white: '#FFFFFF',
        lightGray: '#f5f5f5',
      },
      boxShadow: {
        'brutal': '5px 5px 0 0 rgba(0, 0, 0, 1)',
        'brutal-lg': '8px 8px 0 0 rgba(0, 0, 0, 1)',
      },
      borderWidth: {
        '3': '3px',
      },
    },
  },
  plugins: [],
} 