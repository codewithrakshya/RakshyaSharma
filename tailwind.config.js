/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      colors: {
        // Muted dusty-rose surfaces with warm plum typography and accents.
        blush: {
          50: "#faf0f1", 100: "#f1dde0", 200: "#e5c9ce",
          300: "#d6acb5", 400: "#c0919c", 500: "#a97683",
          600: "#995f70", 700: "#824c5d", 800: "#6e4050",
          900: "#58323f", 950: "#402530",
        },
        ink: {
          50: "#f9f3f3", 100: "#f2e8e9", 200: "#e7d8db",
          300: "#d3bcc1", 400: "#b39ba1", 500: "#81616c",
          600: "#795260", 700: "#704b58", 800: "#6e4050",
          900: "#58323f", 950: "#402530",
        },
      },
      fontFamily: {
        poppins: ["Inter", "sans-serif"],
      },
    },
  },
  plugins: [require("@tailwindcss/typography")],
};
