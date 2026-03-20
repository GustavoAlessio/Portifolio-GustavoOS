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
        "os-bg": "#0F172A",
        "os-surface": "#1E293B",
        "os-border": "#334155",
        "os-cyan": "#00F5FF",
        "os-purple": "#7B61FF",
        "os-green": "#22C55E",
        "os-red": "#EF4444",
        "os-yellow": "#F59E0B",
        "os-text": "#E2E8F0",
        "os-muted": "#64748B",
      },
      fontFamily: {
        mono: ["'JetBrains Mono'", "'Fira Code'", "monospace"],
        display: ["'Orbitron'", "monospace"],
        body: ["'Share Tech Mono'", "monospace"],
      },
      animation: {
        "scan-line": "scanLine 3s linear infinite",
        "pulse-glow": "pulseGlow 2s ease-in-out infinite",
        "matrix-drop": "matrixDrop 1s linear infinite",
        "blink": "blink 1s step-end infinite",
        "boot-progress": "bootProgress 0.5s ease-out forwards",
        "glitch": "glitch 0.3s ease infinite",
        "float": "float 6s ease-in-out infinite",
      },
      keyframes: {
        scanLine: {
          "0%": { transform: "translateY(-100%)" },
          "100%": { transform: "translateY(100vh)" },
        },
        pulseGlow: {
          "0%, 100%": { boxShadow: "0 0 5px #00F5FF, 0 0 10px #00F5FF" },
          "50%": { boxShadow: "0 0 20px #00F5FF, 0 0 40px #00F5FF, 0 0 80px #00F5FF" },
        },
        blink: {
          "0%, 100%": { opacity: "1" },
          "50%": { opacity: "0" },
        },
        bootProgress: {
          "0%": { width: "0%" },
          "100%": { width: "100%" },
        },
        glitch: {
          "0%, 100%": { transform: "translate(0)" },
          "25%": { transform: "translate(-2px, 2px)" },
          "75%": { transform: "translate(2px, -2px)" },
        },
        float: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-10px)" },
        },
      },
      backdropBlur: {
        xs: "2px",
      },
    },
  },
  plugins: [],
};

export default config;
