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
        bg: "#F3F0E7",
        "bg-muted": "#EAE6DA",
        "bg-subtle": "#EFEBDD",
        "surface-card": "#FAF8F2",
        "text-primary": "#132038",
        "text-secondary": "#5B5747",
        "text-muted": "#8A8676",
        "border-default": "#DDD7C7",
        "border-subtle": "#E5E0D2",
        "teal-bg": "#E1F5EE",
        "teal-text": "#085041",
        "teal-solid": "#1D9E75",
        "danger-bg": "#FAECE7",
        "danger-text": "#993C1D",
        "danger-solid": "#D85A30",
        "disabled-bg": "#DDD7C7",
        "disabled-text": "#8A8676",
      },
      borderRadius: {
        sm: "12px",
        md: "16px",
        lg: "20px",
        pill: "9999px",
        sheet: "24px",
      },
      fontFamily: {
        sans: ["Inter", "-apple-system", "BlinkMacSystemFont", "Segoe UI", "system-ui", "sans-serif"],
      },
      maxWidth: {
        mobile: "430px",
      },
    },
  },
  plugins: [],
};
export default config;
