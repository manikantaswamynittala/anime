/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        display: ['"Bebas Neue"', "Impact", "sans-serif"],
        comic: ['"Anton"', "Impact", "sans-serif"],
        sans: ['"Inter"', "system-ui", "sans-serif"],
      },
      colors: {
        otakuRed: "#B91C22",
        otakuGold: "#F7B519",
        otakuOrange: "#E86F1C",
        otakuPurple: "#6E358B",
        otakuBlue: "#6C9BD2",
        otakuDark: "#141414",
      },
    },
  },
  plugins: [],
};
