/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ["Inter", "sans-serif"],
        display: ["Outfit", "sans-serif"],
      },
      colors: {
        primary: {
          DEFAULT: "#8b5cf6",
          dark: "#7c3aed",
        },
        secondary: "#06b6d4",
      },
    },
  },
  plugins: [],
}
