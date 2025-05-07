module.exports = {
  content: ["./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      colors: {
        customColor: "#1c1c1c", // Example of custom color
      },
      spacing: {
        72: "18rem", // Example of custom spacing
      },
      fontFamily: {
        sans: ["Roboto", "Arial", "sans-serif"],
        megrim: ['"Megrim"', "cursive"],
        macondo: ['"Macondo Swash Caps"', "cursive"],
      },
    },
  },
  plugins: [],
};
