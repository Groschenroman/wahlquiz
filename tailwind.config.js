/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{html,ts}"],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: '#0e668f',
          light: '#8cc9ef'
        },
      },
    },
    screens: {
      'xs': '480px',
    }
  },
  plugins: [],
};
