import type { Config } from "tailwindcss";

export default {
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        powder: "#F4ECE6",
        cream: "#FAF6F2",
        nude: "#E8D6CA",
        blush: "#EBD4CF",
        lavender: { DEFAULT: "#A28EB8", soft: "#DCD0E8", deep: "#7A6690", mist: "#EEE8F3" },
        plum: { DEFAULT: "#3B2C3F", soft: "#6E5F70" },
        gold: { DEFAULT: "#B8976A", light: "#D9C5A0" },
      },
      fontFamily: {
        serif: ["var(--font-serif)", "Georgia", "serif"],
        sans: ["var(--font-sans)", "system-ui", "sans-serif"],
      },
      letterSpacing: { widest2: "0.32em" },
      transitionTimingFunction: { silk: "cubic-bezier(0.22, 1, 0.36, 1)" },
    },
  },
  plugins: [],
} satisfies Config;
