import forms from '@tailwindcss/forms';
import typography from '@tailwindcss/typography';

/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class', // use <html class="dark"> to enable dark mode
  content: [
    './index.html',
    './src/**/*.{js,jsx,ts,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        primary: '#1E40AF',   // example custom color
        secondary: '#FBBF24', // example custom color
      },
      fontFamily: {
        sans: ['Roboto', 'Arial', 'sans-serif'], // custom font
      },
    },
  },
  plugins: [forms, typography],
};
