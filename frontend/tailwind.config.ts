import type { Config } from "tailwindcss";
import typography from "@tailwindcss/typography";

const config: Config = {
  darkMode: "class",
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        // Black and Blood-Red Palette
        crimson: {
          50:  "#fff1f2",
          100: "#ffe4e6",
          200: "#fecdd3",
          300: "#fda4af",
          400: "#fb7185",
          500: "#e5383b", // vibrant crimson
          600: "#c1121f", // primary blood red
          700: "#ba181b",
          800: "#780000",
          900: "#660708",
          950: "#370304",
        },
        // Brand alias pointing to crimson
        brand: {
          50:  "#fff1f2",
          100: "#ffe4e6",
          200: "#fecdd3",
          300: "#fda4af",
          400: "#fb7185",
          500: "#c1121f", // primary accent
          600: "#ba181b",
          700: "#780000",
          800: "#660708",
          900: "#370304",
          950: "#1a0203",
        },
        // Deep near-black surfaces
        surface: {
          DEFAULT: "#050505",
          50:  "#1c1c1f",
          100: "#17171a",
          200: "#121214",
          300: "#0f0f12",
          400: "#0c0c0e",
          500: "#09090b",
          600: "#08080a",
          700: "#070708",
          800: "#060607",
          900: "#050505",
          950: "#030303",
        },
      },
      fontFamily: {
        sans: ["var(--font-inter)", "system-ui", "-apple-system", "sans-serif"],
        mono: ["var(--font-jetbrains-mono)", "Fira Code", "Courier New", "monospace"],
        blackletter: ["Pirata One", "Grenze Gotisch", "UnifrakturMaguntia", "Cinzel Decorative", "serif"],
      },
      animation: {
        "fade-up":        "fadeUp 0.6s ease forwards",
        "fade-in":        "fadeIn 0.4s ease forwards",
        "glow-pulse":     "glowPulse 2s ease-in-out infinite",
        "float":          "float 3s ease-in-out infinite",
        "shimmer":         "shimmer 2s linear infinite",
        "heartbeat":      "heartbeat 1.8s ease-in-out infinite",
      },
      keyframes: {
        fadeUp: {
          "0%":   { opacity: "0", transform: "translateY(30px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        fadeIn: {
          "0%":   { opacity: "0" },
          "100%": { opacity: "1" },
        },
        glowPulse: {
          "0%, 100%": { boxShadow: "0 0 10px rgba(193,18,31,0.3)" },
          "50%":       { boxShadow: "0 0 30px rgba(229,56,59,0.8)" },
        },
        float: {
          "0%, 100%": { transform: "translateY(0)" },
          "50%":       { transform: "translateY(-8px)" },
        },
        shimmer: {
          "0%":   { backgroundPosition: "-200% center" },
          "100%": { backgroundPosition: "200% center" },
        },
        heartbeat: {
          "0%, 100%": { transform: "scale(1)", opacity: "0.8" },
          "15%":       { transform: "scale(1.06)", opacity: "1" },
          "30%":       { transform: "scale(1)", opacity: "0.8" },
          "45%":       { transform: "scale(1.03)", opacity: "0.9" },
        },
      },
      boxShadow: {
        "glow-crimson":    "0 0 20px rgba(193,18,31,0.5)",
        "glow-crimson-lg": "0 0 45px rgba(229,56,59,0.75)",
        "glow-blood":      "0 0 30px rgba(120,0,0,0.85), inset 0 0 15px rgba(193,18,31,0.4)",
        "card":            "0 4px 24px rgba(0,0,0,0.8), 0 1px 3px rgba(0,0,0,0.9)",
        "card-hover":      "0 20px 60px rgba(0,0,0,0.9), 0 0 25px rgba(193,18,31,0.3)",
      },
    },
  },
  plugins: [typography],
};

export default config;
