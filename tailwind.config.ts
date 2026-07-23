import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        background: "#050508",
        foreground: "#f4f4f5",
        muted: "#a1a1aa",
        pixel: {
          dark: "#050508",
          navy: "#0a0a12",
          surface: "rgba(15, 13, 25, 0.75)",
          border: "rgba(167, 139, 250, 0.2)",
          "border-bright": "rgba(192, 132, 252, 0.4)",
          purple: "#7c3aed",
          lavender: "#a78bfa",
          pink: "#c084fc",
          magenta: "#e879f9",
          cyan: "#38bdf8",
        },
      },
      fontFamily: {
        sans: ["var(--font-inter)", "sans-serif"],
        mono: ["var(--font-jetbrains)", "monospace"],
      },
      backgroundImage: {
        "hero-gradient": "radial-gradient(circle at 50% 30%, rgba(124, 58, 237, 0.25), rgba(10, 10, 18, 0) 70%)",
        "purple-glow": "radial-gradient(circle at center, rgba(167, 139, 250, 0.15) 0%, transparent 70%)",
        "glass-gradient": "linear-gradient(135deg, rgba(255, 255, 255, 0.05) 0%, rgba(255, 255, 255, 0.01) 100%)",
      },
      boxShadow: {
        "purple-glow": "0 0 40px -10px rgba(124, 58, 237, 0.5)",
        "magenta-glow": "0 0 40px -10px rgba(232, 121, 249, 0.4)",
        "glass": "0 8px 32px 0 rgba(0, 0, 0, 0.37)",
      },
      animation: {
        "marquee": "marquee 35s linear infinite",
        "pulse-slow": "pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite",
        "float": "float 6s ease-in-out infinite",
        "scanline": "scanline 8s linear infinite",
      },
      keyframes: {
        marquee: {
          "0%": { transform: "translateX(0%)" },
          "100%": { transform: "translateX(-50%)" },
        },
        float: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-12px)" },
        },
        scanline: {
          "0%": { transform: "translateY(-100%)" },
          "100%": { transform: "translateY(1000%)" },
        },
      },
    },
  },
  plugins: [],
};
export default config;
