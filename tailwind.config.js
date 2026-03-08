/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,jsx}",
    "./components/**/*.{js,jsx}",
    "./lib/**/*.{js,jsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: "#00FFCC",
        dark: "#080808",
        surface: "#0F0F0F",
        surface2: "#141414",
        surface3: "#1C1C1C",
        surface4: "#242424",
        textMain: "#F2F2F2",
        textSub: "#7A7A7A",
        textMid: "#BBBBBB",
        fiverr: "#1DBF73",
        purple: "#7B61FF",
        blue: "#61DAFB",
      },
      fontFamily: {
        heading: ["Clash Display", "sans-serif"],
        body: ["Satoshi", "sans-serif"],
      },
      animation: {
        "float": "float 6s ease infinite",
        "float-delayed": "float 6s ease infinite 2s",
        "float-slow": "float 9s ease infinite",
        "float-reverse": "float-reverse 7s ease infinite",
        "marquee": "marquee 28s linear infinite",
        "marquee-slow": "marquee 40s linear infinite",
        "shimmer": "shimmer 2s linear infinite",
        "glow-pulse": "glow-pulse 2s ease infinite",
        "spin-slow": "spin 12s linear infinite",
        "border-glow": "border-spin 3s ease infinite",
      },
      boxShadow: {
        "glow-primary": "0 0 40px rgba(0,255,204,0.18)",
        "glow-sm": "0 0 20px rgba(0,255,204,0.1)",
        "glow-lg": "0 0 80px rgba(0,255,204,0.12)",
        "glow-purple": "0 0 40px rgba(123,97,255,0.18)",
        "glow-fiverr": "0 0 32px rgba(29,191,115,0.28)",
        "card": "0 24px 48px rgba(0,0,0,0.6)",
        "card-hover": "0 32px 64px rgba(0,0,0,0.7)",
      },
    },
  },
  plugins: [],
};
