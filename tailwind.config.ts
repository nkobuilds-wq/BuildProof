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
        primary: {
          DEFAULT: "#0B1F33",
          slate: "#1F2933",
          navy: "#0B1F33",
        },
        background: "#F8FAF7",
        surface: "#FFFFFF",
        accent: {
          gold: "#C8A96A",
        },
        success: "#16845B",
        warning: "#D97706",
        danger: "#C2410C",
        muted: "#6B7280",
        line: "#E5E7EB",
        ink: "#111827",
      },
      borderRadius: {
        sm: "8px",
        md: "12px",
        lg: "18px",
        xl: "24px",
        card: "20px",
      },
      boxShadow: {
        card: "0 14px 40px rgba(15, 23, 42, 0.08)",
        subtle: "0 6px 18px rgba(15, 23, 42, 0.06)",
      },
      fontFamily: {
        heading: ["Inter", "Manrope", "Montserrat", "system-ui", "sans-serif"],
        body: ["Inter", "Open Sans", "system-ui", "sans-serif"],
        mono: ["ui-monospace", "SFMono-Regular", "Menlo", "monospace"],
      },
    },
  },
  plugins: [],
};

export default config;
