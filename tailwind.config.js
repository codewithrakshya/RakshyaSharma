/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      colors: {
        // Baby-pink surfaces and muted rose/plum accents, shared with the Virtual Lab.
        blush: {
          50: "#fff8fb", 100: "#fbe9f3", 200: "#f4d5e6",
          300: "#e7b1ce", 400: "#d28fb2", 500: "#b76d96",
          600: "#a25d85", 700: "#8b4d72", 800: "#74405e",
          900: "#63374f", 950: "#47283d",
        },
        ink: {
          50: "#fbf5f8", 100: "#f5ebf1", 200: "#eddde6",
          300: "#ddc6d4", 400: "#b49baa", 500: "#806978",
          600: "#705665", 700: "#604858", 800: "#503a4a",
          900: "#452f40", 950: "#30202c",
        },
      },
      fontFamily: {
        poppins: ["Inter", "sans-serif"],
      },
    },
  },
  plugins: [require("@tailwindcss/typography")],
};
