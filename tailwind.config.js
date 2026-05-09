/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        ink: "#0a0a0b",
        panel: "#111114",
        line: "#1f1f24",
        muted: "#9aa0a6",
        accent: "#ffcc00",
        red: "#dc1f26",
        gold: "#f6c026",
        e5: "#f6c026",
        diesel: "#22c1c3",
        good: "#22c55e",
        bad: "#ef4444",
      },
      fontFamily: {
        sans: ["Inter", "system-ui", "sans-serif"],
        display: ["Inter", "system-ui", "sans-serif"],
        mono: ["JetBrains Mono", "ui-monospace", "monospace"],
      },
      boxShadow: {
        glow: "0 0 60px rgba(246, 192, 38, 0.15)",
      },
    },
  },
  plugins: [],
};
