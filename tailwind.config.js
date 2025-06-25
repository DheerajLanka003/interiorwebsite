module.exports = {
  content: ["./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      colors: {
        customColor: "#061233",
      },
      spacing: {
        72: "18rem",
      },
      fontFamily: {
        sans: ["Roboto", "Arial", "sans-serif"],
        josefin: ['"Josefin Sans"', "sans-serif"],
        tangerine: ['"Tangerine"', "cursive"],
        customColor: "#1c1c1c",
        sans: ["Roboto", "Arial", "sans-serif"],
        megrim: ['"Megrim"', "cursive"],
        macondo: ['"Macondo Swash Caps"', "cursive"],
      },
      animation: {
        "slide-in": "slideIn 0.5s ease-out forwards",
        "fade-in": "fadeIn 1s ease-in forwards",
        fadeIn: "fadeIn 0.6s ease-out forwards",
      },
      keyframes: {
        slideIn: {
          "0%": { transform: "translateY(30px)", opacity: "0" },
          "100%": { transform: "translateY(0)", opacity: "1" },
        },
        fadeIn: {
          "0%": { opacity: "0" },
          "100%": { opacity: "1" },
        },
      },
    },
  },
  plugins: [],
};
