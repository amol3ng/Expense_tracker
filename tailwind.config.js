/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        emerald: {
          deep: "#0B5E45",
          DEFAULT: "#0F8A5F",
          mid: "#16A876",
          light: "#34C98E",
          mist: "#E7F5EE",
        },
        ink: {
          DEFAULT: "#15211C",
          soft: "#4B5C54",
          faint: "#8A988F",
        },
        surface: {
          DEFAULT: "#FFFFFF",
          soft: "#F6F8F6",
          sunk: "#EFF3F0",
        },
        line: "#E2E8E3",
        amber: {
          DEFAULT: "#C48A2F",
          mist: "#FBF2E2",
        },
        rose: {
          DEFAULT: "#C04D4D",
          mist: "#FBEBEB",
        },
      },
      fontFamily: {
        display: ["'Space Grotesk'", "sans-serif"],
        body: ["'Inter'", "sans-serif"],
      },
      boxShadow: {
        soft: "0 1px 2px rgba(21,33,28,0.04), 0 8px 24px -12px rgba(21,33,28,0.10)",
        card: "0 1px 3px rgba(21,33,28,0.05), 0 12px 32px -16px rgba(15,138,95,0.16)",
      },
      borderRadius: {
        xl2: "1.25rem",
      },
      keyframes: {
        flow: {
          "0%": { strokeDashoffset: "240" },
          "100%": { strokeDashoffset: "0" },
        },
        fadeUp: {
          "0%": { opacity: "0", transform: "translateY(8px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
      },
      animation: {
        flow: "flow 2.4s ease-out forwards",
        fadeUp: "fadeUp 0.5s ease-out forwards",
      },
    },
  },
  plugins: [],
};
