import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: "class",
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        bg: {
          DEFAULT: "#f8fafc",
          dark: "#080808",
        },
        surface: {
          DEFAULT: "#ffffff",
          dark: "#0D0D0D",
        },
        surface2: {
          DEFAULT: "#f1f5f9",
          dark: "#141414",
        },
        elevated: {
          DEFAULT: "#e2e8f0",
          dark: "#202020",
        },
        border: {
          DEFAULT: "#e2e8f0",
          dark: "#292929",
        },
        ink: {
          DEFAULT: "#0f172a",
          dark: "#FFFFFF",
        },
        muted: {
          DEFAULT: "#526174",
          dark: "#BDBDBD",
        },
        subtle: {
          DEFAULT: "#64748b",
          dark: "#858585",
        },
        accent: {
          DEFAULT: "#1d4ed8",
          dark: "#FFFFFF",
        },
        cyan: { DEFAULT: "#BDBDBD" },
      },
      fontFamily: {
        sans: ["var(--font-inter)", "system-ui", "sans-serif"],
        display: ["var(--font-sora)", "system-ui", "sans-serif"],
        mono: ["var(--font-mono)", "ui-monospace", "monospace"],
      },
      maxWidth: {
        content: "1100px",
      },
    },
  },
  plugins: [],
};

export default config;
