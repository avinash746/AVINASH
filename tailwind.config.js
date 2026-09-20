/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,jsx}",
    "./components/**/*.{js,jsx}",
  ],
  theme: {
    extend: {
      colors: {
        base: {
          bg: "#060912",
          panel: "#0b1120",
          panel2: "#0d1526",
          border: "#1c2740",
          text: "#e6ebf5",
          muted: "#8b96ac",
        },
      },
      fontFamily: {
        display: ["var(--font-display)", "sans-serif"],
        body: ["var(--font-body)", "sans-serif"],
      },
      boxShadow: {
        glow: "0 0 40px -10px var(--accent-glow)",
      },
      backgroundImage: {
        "grid-fade":
          "radial-gradient(circle at 20% 0%, rgba(99,102,241,0.12), transparent 45%), radial-gradient(circle at 80% 10%, rgba(56,189,248,0.10), transparent 40%)",
      },
    },
  },
  plugins: [],
};
