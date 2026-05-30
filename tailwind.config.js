/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        sage: {
          400: '#60a060',
          500: '#3d823d',
          600: '#2d6a4f',
          700: '#235438',
          800: '#1a3d2b',
          900: '#0f2318',
        },
        mint: '#52B788',
        gold: '#F0B429',
      },
    },
  },
  plugins: [],
}

