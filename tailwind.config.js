/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{html,ts}"],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: '#11668f',
          light: '#8cc9ef'
        },
      },
    },
  },
  plugins: [],
};
