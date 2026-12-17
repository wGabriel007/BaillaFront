/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        display: ['"Anton"', '"Bebas Neue"', 'sans-serif'],
        sans: ['"Inter"', 'sans-serif'],
      },
      colors: {
        bailla: {
          bg: 'var(--bailla-bg, #0A0101)',
          surface: 'var(--bailla-surface, #140202)',
          accent: 'var(--bailla-accent, #E10600)',
        },
      },
    },
  },
  plugins: [],
};
