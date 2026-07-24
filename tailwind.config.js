/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{html,ts}"],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: "#0e668f",
          light: "#8cc9ef",
        },
      },
      fontSize: {
        "2xs": "10px",
      },
      screens: {
        "2xs": "340px",
        xs: "480px",
        "x2l": "1440px",
        "3xl": "1920px",
      },
    },
  },
  plugins: [],
};
