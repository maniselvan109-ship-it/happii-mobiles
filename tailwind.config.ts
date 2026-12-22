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
        brand: {
          950: "rgb(var(--theme-brand-950) / <alpha-value>)",
          900: "rgb(var(--theme-brand-900) / <alpha-value>)",
          850: "rgb(var(--theme-brand-850) / <alpha-value>)",
          800: "rgb(var(--theme-brand-800) / <alpha-value>)",
          700: "rgb(var(--theme-brand-700) / <alpha-value>)",
          600: "rgb(var(--theme-brand-600) / <alpha-value>)",
          500: "rgb(var(--theme-brand-500) / <alpha-value>)",
          400: "rgb(var(--theme-brand-400) / <alpha-value>)",
          300: "rgb(var(--theme-brand-300) / <alpha-value>)",
        },
        festive: {
          magenta: "rgb(var(--theme-festive-magenta) / <alpha-value>)",
          rose: "rgb(var(--theme-festive-rose) / <alpha-value>)",
          gold: "rgb(var(--theme-festive-gold) / <alpha-value>)",
          amber: "rgb(var(--theme-festive-amber) / <alpha-value>)",
          yellow: "rgb(var(--theme-festive-yellow) / <alpha-value>)",
          orange: "rgb(var(--theme-festive-orange) / <alpha-value>)",
        },
        amber: {
          50: "rgb(var(--theme-accent-50) / <alpha-value>)",
          100: "rgb(var(--theme-accent-100) / <alpha-value>)",
          200: "rgb(var(--theme-accent-200) / <alpha-value>)",
          300: "rgb(var(--theme-accent-300) / <alpha-value>)",
          400: "rgb(var(--theme-accent-400) / <alpha-value>)",
          500: "rgb(var(--theme-accent-500) / <alpha-value>)",
          600: "rgb(var(--theme-accent-600) / <alpha-value>)",
          700: "rgb(var(--theme-accent-700) / <alpha-value>)",
          800: "rgb(var(--theme-accent-800) / <alpha-value>)",
          900: "rgb(var(--theme-accent-900) / <alpha-value>)",
          950: "rgb(var(--theme-accent-950) / <alpha-value>)",
        },
      },
      fontFamily: {
        sans: ["Inter", "-apple-system", "BlinkMacSystemFont", "Segoe UI", "Roboto", "sans-serif"],
        tamil: ["Noto Sans Tamil", "Latha", "Mukta Malar", "sans-serif"],
      },
      backgroundImage: {
        "gradient-radial": "radial-gradient(var(--tw-gradient-stops))",
        "gradient-conic": "conic-gradient(from 180deg at 50% 50%, var(--tw-gradient-stops))",
        "brand-glow": "linear-gradient(135deg, rgb(var(--theme-brand-800)) 0%, rgb(var(--theme-brand-950)) 50%, rgb(var(--theme-brand-700)) 100%)",
        "festive-offer": "linear-gradient(135deg, rgb(var(--theme-festive-magenta)) 0%, rgb(var(--theme-festive-orange)) 50%, rgb(var(--theme-festive-gold)) 100%)",
      },
      animation: {
        "pulse-slow": "pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite",
        "float": "float 3s ease-in-out infinite",
      },
      keyframes: {
        float: {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-6px)" },
        },
      },
    },
  },
  plugins: [],
};

export default config;
