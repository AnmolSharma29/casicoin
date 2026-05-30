/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      fontFamily: {
        display: ['"Bebas Neue"', "sans-serif"],
        body: ['"Manrope"', "sans-serif"],
        mono: ['"JetBrains Mono"', "monospace"],
      },
      colors: {
        ink: {
          900: "#050507",
          800: "#0a0a0f",
          700: "#101018",
          600: "#16161f",
          500: "#1d1d28",
        },
        gold: {
          50: "#fff8e1",
          100: "#ffeeb3",
          200: "#ffe080",
          300: "#ffd24a",
          400: "#ffc01f",
          500: "#ffb400",
          600: "#f59e00",
          700: "#d97e00",
          800: "#a85e00",
        },
      },
      boxShadow: {
        glow: "0 0 40px -8px rgba(255,180,0,0.45)",
        "glow-lg": "0 0 80px -10px rgba(255,180,0,0.55)",
        "inset-gold": "inset 0 1px 0 0 rgba(255,210,74,0.15)",
      },
      backgroundImage: {
        "gold-gradient": "linear-gradient(135deg,#ffd24a 0%,#ffb400 45%,#f59e00 100%)",
        "gold-text": "linear-gradient(180deg,#ffe080 0%,#ffb400 60%,#d97e00 100%)",
        "grid-faint":
          "linear-gradient(rgba(255,255,255,0.035) 1px,transparent 1px),linear-gradient(90deg,rgba(255,255,255,0.035) 1px,transparent 1px)",
      },
      keyframes: {
        float: {
          "0%,100%": { transform: "translateY(0) rotate(0deg)" },
          "50%": { transform: "translateY(-18px) rotate(3deg)" },
        },
        spinslow: {
          to: { transform: "rotate(360deg)" },
        },
        pulseglow: {
          "0%,100%": { opacity: "0.5", transform: "scale(1)" },
          "50%": { opacity: "0.85", transform: "scale(1.08)" },
        },
        marquee: {
          from: { transform: "translateX(0)" },
          to: { transform: "translateX(-50%)" },
        },
        rise: {
          from: { opacity: "0", transform: "translateY(24px)" },
          to: { opacity: "1", transform: "translateY(0)" },
        },
        shimmer: {
          "100%": { transform: "translateX(100%)" },
        },
      },
      animation: {
        float: "float 7s ease-in-out infinite",
        spinslow: "spinslow 26s linear infinite",
        pulseglow: "pulseglow 5s ease-in-out infinite",
        marquee: "marquee 32s linear infinite",
        rise: "rise 0.7s cubic-bezier(0.22,1,0.36,1) both",
        shimmer: "shimmer 2.5s infinite",
      },
    },
  },
  plugins: [],
};
