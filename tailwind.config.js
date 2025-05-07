module.exports = {
  content: [
    './src/**/*.{js,jsx,ts,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        customColor: '#1c1c1c', 
      },
      spacing: {
        72: '18rem',
      },
      fontFamily: {
        sans: ['Roboto', 'Arial', 'sans-serif'],
        josefin: ['"Josefin Sans"', 'sans-serif'],
        tangerine: ['"Tangerine"', 'cursive'],
      },
    },
  },
  plugins: [],
};
