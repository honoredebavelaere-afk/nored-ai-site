import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          dark: "#08091A",
          primary: "#2040C0",
          accent: "#4B72E8",
          light: "#EEF1F9",
          surface: "#111540",
          "surface-alt": "#0D1135",
          muted: "#98A0C0",
          body: "#B8BFD8",
          card: "#111540",
        },
        // Keep old colors for pages that still use them
        bg: {
          DEFAULT: "#FAFAFA",
          surface: "#F0F1F3",
          "surface-hover": "#E4E5E9",
          dark: "#111318",
        },
        border: {
          DEFAULT: "#CDCED3",
          light: "#E0E1E6",
        },
        text: {
          primary: "#111318",
          secondary: "#3B3D44",
          tertiary: "#5C5E66",
        },
        accent: {
          DEFAULT: "#0062CC",
          hover: "#0070E8",
          muted: "rgba(0, 98, 204, 0.07)",
        },
      },
      fontFamily: {
        sans: ["var(--font-inter)", "system-ui", "sans-serif"],
        display: ["var(--font-barlow)", "Impact", "sans-serif"],
        editorial: ["var(--font-playfair)", "Georgia", "serif"],
        body: ["var(--font-inter)", "system-ui", "sans-serif"],
        mono: ["var(--font-geist-mono)", "monospace"],
      },
      animation: {
        "pulse-slow": "pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite",
        "float": "float 6s ease-in-out infinite",
        "glow": "glow 2s ease-in-out infinite alternate",
      },
      keyframes: {
        float: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-8px)" },
        },
        glow: {
          "0%": { boxShadow: "0 0 20px rgba(75, 114, 232, 0.1)" },
          "100%": { boxShadow: "0 0 40px rgba(75, 114, 232, 0.2)" },
        },
      },
    },
  },
  plugins: [],
};
export default config;
