import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        background: "#06030D",
        foreground: "#F4F3FA",
        border: "rgba(255, 255, 255, 0.14)",
        muted: "rgba(255, 255, 255, 0.08)",
        "muted-foreground": "#A6A2BA",
        "atmosphere-flat": "rgba(10, 6, 21, 0.86)",
        "ns-neon": "#34D399",
        ring: "#FACC15",
        "theme-2": {
          DEFAULT: "#FACC15",
          light: "#FACC15",
          dark: "#CA9E0C",
        },
        "theme-3": {
          DEFAULT: "#FACC15",
          light: "#FACC15",
          dark: "#CA9E0C",
        },
        "theme-12": {
          DEFAULT: "#FACC15",
          light: "#FACC15",
          dark: "#CA9E0C",
        },
        midnight: {
          950: "#070412",
          900: "#090616",
          850: "#0E0B1E",
          800: "#130F2A",
          700: "#1C1638",
        },
        amber: {
          400: "#FACC15",
          500: "#EAB308",
        },
        electric: {
          500: "#8B5CF6",
          600: "#7C3AED",
          700: "#6D28D9",
        },
        neon: {
          cyan: "#38BDF8",
          pink: "#EC4899",
          magenta: "#F43F9E",
          purple: "#A855F7",
          emerald: "#34D399",
        },
      },
      fontFamily: {
        sans: ["var(--font-space-grotesk)", "system-ui", "sans-serif"],
        mono: ["var(--font-jetbrains-mono)", "ui-monospace", "monospace"],
      },
      animation: {
        "pulse-slow": "pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite",
        blink: "blink 1.1s step-end infinite",
        "neon-flicker-pink": "neonFlickerPink 7s infinite",
        "neon-flicker-cyan": "neonFlickerCyan 9s infinite",
        "window-twinkle": "windowTwinkle 3.6s ease-in-out infinite",
      },
      keyframes: {
        blink: {
          "0%, 49%": { opacity: "1" },
          "50%, 100%": { opacity: "0" },
        },
        neonFlickerPink: {
          "0%, 19%, 21%, 23%, 25%, 54%, 56%, 100%": {
            opacity: "1",
          },
          "20%, 24%, 55%": {
            opacity: "0.78",
          },
        },
        neonFlickerCyan: {
          "0%, 41%, 43%, 72%, 74%, 100%": {
            opacity: "1",
          },
          "42%, 73%": {
            opacity: "0.8",
          },
        },
        windowTwinkle: {
          "0%, 100%": { opacity: "0.95" },
          "50%": { opacity: "0.35" },
        },
      },
    },
  },
  plugins: [],
};

export default config;
