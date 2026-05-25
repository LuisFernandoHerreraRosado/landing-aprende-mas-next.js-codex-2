/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        ink: '#112331',
        ocean: '#087f8c',
        mint: '#13b8a6',
        coral: '#ff6b57',
        sun: '#f7bf2f',
        paper: '#f8fbfb',
      },
      fontFamily: {
        sans: ['Inter', 'ui-sans-serif', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        soft: '0 18px 60px rgba(17, 35, 49, 0.12)',
      },
    },
  },
  plugins: [],
};
