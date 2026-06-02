import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./lib/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        // Trust blue (water / professional)
        brand: {
          50: "#eef6ff",
          100: "#d9eaff",
          200: "#bcd9ff",
          300: "#8ec1ff",
          400: "#599dff",
          500: "#2e7dee",
          600: "#1763d6",
          700: "#134fb0",
          800: "#16438c",
          900: "#173b72",
          950: "#0e244a",
        },
        // Flame orange (gas / heat)
        flame: {
          50: "#fff5ed",
          100: "#ffe8d4",
          200: "#ffcda8",
          300: "#ffaa70",
          400: "#ff7a36",
          500: "#ff5a14",
          600: "#f03d06",
          700: "#c72c08",
          800: "#9e240f",
          900: "#7f2110",
        },
        ink: {
          DEFAULT: "#0b1b2b",
          soft: "#16293c",
          muted: "#5b6b7b",
        },
      },
      fontFamily: {
        sans: ["var(--font-jakarta)", "system-ui", "sans-serif"],
        display: ["var(--font-jakarta)", "system-ui", "sans-serif"],
      },
      boxShadow: {
        soft: "0 1px 2px rgba(11,27,43,0.04), 0 12px 32px -12px rgba(11,27,43,0.18)",
        glow: "0 20px 60px -20px rgba(255,90,20,0.45)",
        glowblue: "0 20px 60px -20px rgba(23,99,214,0.45)",
      },
      borderRadius: {
        "4xl": "2rem",
      },
      keyframes: {
        marquee: {
          "0%": { transform: "translateX(0)" },
          "100%": { transform: "translateX(-50%)" },
        },
        float: {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-10px)" },
        },
        flicker: {
          "0%, 100%": { opacity: "1", transform: "scaleY(1)" },
          "50%": { opacity: "0.85", transform: "scaleY(1.06)" },
        },
      },
      animation: {
        marquee: "marquee 28s linear infinite",
        float: "float 6s ease-in-out infinite",
        flicker: "flicker 2.2s ease-in-out infinite",
      },
    },
  },
  plugins: [],
};

export default config;
