import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./lib/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        navy: {
          950: "#05070d",
          900: "#0a0e1a",
          850: "#0d1220",
          800: "#111827",
          700: "#1a2236",
          600: "#232d45",
        },
        steel: {
          800: "#1f2937",
          700: "#2e3949",
          600: "#3f4c5e",
          500: "#5b6b80",
          400: "#8695a8",
          300: "#aab6c5",
          200: "#ccd4de",
          100: "#e6eaef",
          50: "#f4f6f8",
        },
        canvas: {
          DEFAULT: "#eef1f6",
          muted: "#f5f7fa",
        },
        accent: {
          teal: "#14b8a6",
          tealSoft: "#0f9c8d",
          blue: "#3b82f6",
          cyan: "#0891b2",
          sky: "#0369a1",
          amber: "#b45309",
          glow: "#5eead4",
        },
      },
      fontFamily: {
        sans: [
          "Inter",
          "-apple-system",
          "BlinkMacSystemFont",
          "Segoe UI",
          "sans-serif",
        ],
      },
      boxShadow: {
        card: "0 1px 2px rgba(8,12,20,0.04), 0 8px 24px -8px rgba(8,12,20,0.12)",
        "card-hover":
          "0 2px 8px rgba(8,12,20,0.08), 0 16px 40px -12px rgba(8,12,20,0.18)",
        glow: "0 0 0 1px rgba(20,184,166,0.18), 0 6px 20px -4px rgba(20,184,166,0.20)",
        "nav-active": "inset 0 -2px 0 0 rgba(20,184,166,0.9)",
      },
      keyframes: {
        "fade-in": {
          "0%": { opacity: "0", transform: "translateY(6px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        "pulse-dot": {
          "0%, 100%": { opacity: "1" },
          "50%": { opacity: "0.35" },
        },
        "route-dash": {
          to: { strokeDashoffset: "-200" },
        },
        shimmer: {
          "0%": { backgroundPosition: "-200% 0" },
          "100%": { backgroundPosition: "200% 0" },
        },
      },
      animation: {
        "fade-in": "fade-in 0.4s ease-out both",
        "pulse-dot": "pulse-dot 1.6s ease-in-out infinite",
        "route-dash": "route-dash 6s linear infinite",
        shimmer: "shimmer 2.2s linear infinite",
      },
    },
  },
  plugins: [],
};
export default config;
