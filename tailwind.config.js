/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{vue,js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        script: ["Great Vibes", "cursive"],
      },
      keyframes: {
        "fade-bounce": {
          "0%": { opacity: "0", transform: "translateY(-6px)" },
          "50%": { opacity: "1", transform: "translateY(6px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
      },
      animation: {
        "fade-bounce": "fade-bounce 0.6s ease-in-out",
      },
    },
  },
  plugins: [],
}
