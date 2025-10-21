/* eslint-env node */
const defaultTheme = require('tailwindcss/defaultTheme');

/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', ...defaultTheme.fontFamily.sans],
        display: ['Poppins', ...defaultTheme.fontFamily.sans],
      },
      colors: {
        'brand-primary': '#E0BBE4' /* Lilás Pastel */,
        'brand-secondary': '#FFDFD3' /* Salmão Pastel */,
        'brand-accent-light': '#C1F0C1' /* Verde Pastel */,
        'brand-accent-dark': '#D4E4F7' /* Azul Pastel */,
        'brand-background': '#FDF8F5' /* Fundo Creme/Branco */,
        'brand-text': '#4A4A4A' /* Texto Principal */,
      },
      borderRadius: {
        xl: '1.0rem',
        '2xl': '1.5rem',
      },
    },
  },
  plugins: [],
};