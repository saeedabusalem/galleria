/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./pages/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}", "./app/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        brand: {
          DEFAULT: "#23b7d9",
          dark: "#1390ad",
          brown: "#6d4c41"
        }
      }
    }
  },
  plugins: []
}
