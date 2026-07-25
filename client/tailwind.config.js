/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        ink: {
          DEFAULT: "#0B0F19",
          light: "#151B2C",
          lighter: "#1F2740",
        },
        signal: {
          DEFAULT: "#3DDC84",
          dark: "#22B36A",
        },
        indigo: {
          DEFAULT: "#4F46E5",
          light: "#6366F1",
          dark: "#3730A3",
        },
        amber: {
          DEFAULT: "#F59E0B",
        },
        paper: "#F7F7F5",
      },
      fontFamily: {
        display: ["'Space Grotesk'", "sans-serif"],
        body: ["'Inter'", "sans-serif"],
        mono: ["'JetBrains Mono'", "monospace"],
      },
      boxShadow: {
        card: "0 1px 2px rgba(11,15,25,0.04), 0 8px 24px -6px rgba(11,15,25,0.08)",
        glow: "0 0 0 1px rgba(61,220,132,0.25), 0 0 40px -8px rgba(61,220,132,0.35)",
      },
      keyframes: {
        pulseSignal: {
          "0%, 100%": { opacity: 1, transform: "scale(1)" },
          "50%": { opacity: 0.55, transform: "scale(1.15)" },
        },
        fadeUp: {
          "0%": { opacity: 0, transform: "translateY(12px)" },
          "100%": { opacity: 1, transform: "translateY(0)" },
        },
      },
      animation: {
        pulseSignal: "pulseSignal 2s ease-in-out infinite",
        fadeUp: "fadeUp 0.5s ease-out both",
      },
    },
  },
  plugins: [],
};
