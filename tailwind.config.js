/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        espresso: "#211610",
        walnut: "#33241A",
        bark: "#4A3524",
        oak: "#6B4A2E",
        caramel: "#B0865A",
        brass: {
          DEFAULT: "#C39A4E",
          dark: "#A67E34",
          soft: "#DBB877",
        },
        cream: "#F5EEE2",
        parchment: "#EADFCB",
        ink: "#211610",
      },
      fontFamily: {
        display: ['"Fraunces"', "Georgia", "serif"],
        sans: ['"Plus Jakarta Sans"', "system-ui", "sans-serif"],
        hand: ['"Caveat"', "cursive"],
      },
      boxShadow: {
        card: "0 6px 30px -12px rgb(33 22 16 / 0.35)",
        lift: "0 30px 60px -24px rgb(33 22 16 / 0.55)",
        brass: "0 14px 34px -12px rgb(195 154 78 / 0.55)",
      },
    },
  },
  plugins: [],
};
