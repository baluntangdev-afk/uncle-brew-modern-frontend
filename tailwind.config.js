/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './index.html',
    './src/**/*.{js,ts,jsx,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          black: '#111111',
          purple: '#6d50a8',
          cream: '#faf8f5',
          wood: '#f3ece3',
          muted: '#5c534a',
        },
      },
    },
  },
  plugins: [],
};
