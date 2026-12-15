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
          dark: "#0a090e",
        },
        surface: {
          DEFAULT: "#ffffff",
          dark: "#17151c",
        },
        surface2: {
          DEFAULT: "#f1f5f9",
          dark: "#24212a",
        },
        border: {
          DEFAULT: "#e2e8f0",
          dark: "rgba(148,163,184,0.14)",
        },
        ink: {
          DEFAULT: "#0f172a",
          dark: "#f2eff2",
        },
        muted: {
          DEFAULT: "#526174",
          dark: "#aaa5ae",
        },
        accent: {
          DEFAULT: "#1d4ed8",
          dark: "#e5dfe8",
        },
        cyan: { DEFAULT: "#d4cbd6" },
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
