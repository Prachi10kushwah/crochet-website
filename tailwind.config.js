/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}"
  ],
  theme: {
    extend: {
      colors: {
        bloom: {
          bg: "#FDECE2",
          dark: "#11231e",
          cream: "#FFF8F3",
          beige: "#F5DFD2",
          brown: "#6F4E37",
          peach: "#D99B82",
          muted: "#5C6B66",
          border: "#E8CFC0",
        },
      },
      fontFamily: {
        serif: ['"Cormorant Garamond"', "Georgia", "serif"],
        sans: ["Poppins", "system-ui", "sans-serif"],
      },
    },
  },
  plugins: [],
};
