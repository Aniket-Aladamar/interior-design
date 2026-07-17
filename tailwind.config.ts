import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        onyx: "#0B0A08",
        coal: "#14120E",
        charcoal: "#1D1A15",
        ivory: "#F4EFE6",
        bone: "#E9E2D4",
        champagne: "#C9A876",
        gold: "#B08D57",
        stone: "#8A7C66",
        mist: "#A79E8E"
      },
      fontFamily: {
        sans: ["var(--font-inter)", "system-ui", "sans-serif"],
        serif: ["var(--font-cormorant)", "Georgia", "serif"]
      },
      letterSpacing: { luxe: "0.28em" },
      transitionTimingFunction: {
        luxe: "cubic-bezier(0.22, 1, 0.36, 1)"
      }
    }
  },
  plugins: []
};
export default config;
