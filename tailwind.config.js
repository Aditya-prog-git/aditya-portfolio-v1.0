/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        ink: "#0b0d12",
        panel: "#11141c",
        line: "#252a36",
        muted: "#9ba3b4",
        accent: "#a78bfa",
        accentBlue: "#7c9cff",
      },
      fontFamily: {
        sans: ["Inter", "ui-sans-serif", "system-ui", "sans-serif"],
      },
      boxShadow: {
        glow: "0 0 40px rgba(167,139,250,.12)",
      },
    },
  },
  plugins: [],
};
