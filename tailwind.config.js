/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./index.html"],
  theme: {
    extend: {
      colors: {
        brand: { 500: "#3b5de7", 600: "#2d4fd7", 700: "#2441b8", 900: "#16358f" },
        ink: "#1e4d5a",
      },
      fontFamily: {
        // Fontes do sistema: funcionam offline na máquina do professor
        mono: ["ui-monospace", "SFMono-Regular", "Menlo", "Consolas", "monospace"],
      },
    },
  },
  plugins: [],
};
