/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        ink: {
          900: '#140d09',
          800: '#1c1410',
          700: '#271a13',
          600: '#332217',
        },
        gold: {
          400: '#fbbf24',
          500: '#f59e0b',
          600: '#d97706',
        },
        ember: {
          400: '#fb7185',
          500: '#f43f5e',
          600: '#e11d48',
        },
        flame: {
          400: '#fb923c',
          500: '#f97316',
          600: '#ea580c',
        },
        jade: {
          400: '#34d399',
          500: '#10b981',
        },
      },
      fontFamily: {
        script: ['"Dancing Script"', 'cursive'],
        display: ['"Bebas Neue"', 'sans-serif'],
        body: ['"Outfit"', 'sans-serif'],
      },
      letterSpacing: {
        widest2: '0.2em',
      },
    },
  },
  plugins: [],
};
