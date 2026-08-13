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
        // Warm paper foundation
        paper: {
          DEFAULT: "#FAF9F6",
          cream: "#F7F4EF",
          linen: "#F4F1EC",
          shell: "#FBF8F3",
        },
        ink: {
          DEFAULT: "#292724",
          muted: "#77716B",
        },
        line: {
          DEFAULT: "rgba(70, 65, 60, 0.12)",
          inner: "rgba(255, 255, 255, 0.65)",
        },
        // Pastel accent family — colored daylight over paper, saturation kept very low
        peach: "#EFDCC9",
        blush: "#EFDADA",
        rose: "#E4CBC8",
        lavender: "#DEDAE9",
        lilac: "#E3DAEB",
        sand: "#F1EADA",
      },
      fontFamily: {
        sans: ["var(--font-manrope)", "system-ui", "sans-serif"],
      },
      fontSize: {
        "display-lg": ["clamp(3rem, 8vw, 7.5rem)", { lineHeight: "0.98", letterSpacing: "-0.02em" }],
        "display-md": ["clamp(2.25rem, 5vw, 4.5rem)", { lineHeight: "1.02", letterSpacing: "-0.015em" }],
        "display-sm": ["clamp(1.75rem, 3.2vw, 2.75rem)", { lineHeight: "1.08", letterSpacing: "-0.01em" }],
      },
      spacing: {
        "gutter-desktop": "9vw",
        "gutter-mobile": "22px",
      },
      borderRadius: {
        soft: "20px",
        softer: "24px",
        cushion: "28px",
        pillow: "32px",
      },
      boxShadow: {
        paper: "0 8px 30px rgba(40, 35, 30, 0.04)",
      },
      transitionTimingFunction: {
        soft: "cubic-bezier(0.22, 1, 0.36, 1)",
        editorial: "cubic-bezier(0.16, 1, 0.3, 1)",
      },
      transitionDuration: {
        slow: "900ms",
        medium: "600ms",
      },
      keyframes: {
        drift1: {
          "0%, 100%": { transform: "translate(-4%, -2%) scale(1)" },
          "50%": { transform: "translate(4%, 3%) scale(1.08)" },
        },
        drift2: {
          "0%, 100%": { transform: "translate(3%, 4%) scale(1.05)" },
          "50%": { transform: "translate(-3%, -3%) scale(1)" },
        },
        drift3: {
          "0%, 100%": { transform: "translate(-2%, 3%) scale(1)" },
          "50%": { transform: "translate(3%, -4%) scale(1.06)" },
        },
      },
      animation: {
        drift1: "drift1 32s ease-in-out infinite",
        drift2: "drift2 40s ease-in-out infinite",
        drift3: "drift3 26s ease-in-out infinite",
      },
    },
  },
  plugins: [],
};

export default config;
