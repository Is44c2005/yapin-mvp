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
        bg: "#FFFFFF",
        "bg-muted": "#ECEDF1",
        "bg-subtle": "#F5F5F7",
        "surface-card": "#FFFFFF",
        "text-primary": "#132038",
        "text-secondary": "#6B7280",
        "text-muted": "#9AA1AC",
        "border-default": "#DADCE2",
        "border-subtle": "#ECECEF",
        "teal-bg": "#E1F5EE",
        "teal-text": "#085041",
        "teal-solid": "#1D9E75",
        /* Identidad propia de Yapín — cálida (amarillo/naranja/dorado), solo dentro del ecosistema Yapín. Nunca como fondo de toda la app. */
        "yapin-bg": "#FCEFD3",
        "yapin-border": "#F0C169",
        "yapin-text": "#8A4F0C",
        "yapin-solid": "#E8821A",
        "yapin-solid-dark": "#C06B12",
        "danger-bg": "#FAECE7",
        "danger-text": "#993C1D",
        "danger-solid": "#D85A30",
        "disabled-bg": "#E7E7EC",
        "disabled-text": "#9AA1AC",
        /* Réplica visual de Blu (app real) — independiente de la paleta de Yapín. No reutilizar fuera de components/blu y app/blu. */
        "blu-bg": "#F5F5F7",
        "blu-navy": "#132038",
        "blu-link": "#2153B0",
        "blu-gray": "#6B7280",
        "blu-gray-light": "#9AA1AC",
        "blu-border": "#E7E7EC",
        "blu-segment": "#59678B",
        "blu-dot-lavender": "#A6ACD9",
        "blu-deuna": "#6E2FBF",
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
