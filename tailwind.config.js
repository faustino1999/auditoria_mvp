/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        navy: "#0f2a4a",
        gold: "#b8914b",
        ink: "#1d2b3a",
        mist: "#f4f6f8"
      },
      fontFamily: {
        sans: ["Inter", "ui-sans-serif", "system-ui", "sans-serif"],
        display: ["Manrope", "Inter", "ui-sans-serif", "sans-serif"]
      },
      boxShadow: {
        card: "0 16px 48px rgba(15, 42, 74, 0.08)"
      }
    }
  },
  plugins: []
};
