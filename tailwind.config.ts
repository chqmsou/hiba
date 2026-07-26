import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./lib/**/*.{ts,tsx}",
    "./hooks/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        void: "#050505",
        card: "#120a0d",
        bloodrose: "#8B0000",
        brokenrose: "#5C1A2B",
        heartred: "#FF1744",
        softpink: "#FF69B4",
        bone: "#FFFFFF",
        ash: "#6b6b6b",
      },
      fontFamily: {
        terminal: ["var(--font-terminal)", "monospace"],
        display: ["var(--font-display)", "serif"],
      },
      keyframes: {
        flicker: {
          "0%, 19%, 21%, 23%, 25%, 54%, 56%, 100%": { opacity: "1" },
          "20%, 24%, 55%": { opacity: "0.4" },
        },
        heartbeat: {
          "0%, 100%": { transform: "scale(1)" },
          "14%": { transform: "scale(1.08)" },
          "28%": { transform: "scale(1)" },
          "42%": { transform: "scale(1.06)" },
          "70%": { transform: "scale(1)" },
        },
        grainshift: {
          "0%": { transform: "translate(0,0)" },
          "10%": { transform: "translate(-2%,-3%)" },
          "20%": { transform: "translate(-4%,2%)" },
          "30%": { transform: "translate(2%,-4%)" },
          "40%": { transform: "translate(-2%,5%)" },
          "50%": { transform: "translate(-4%,3%)" },
          "60%": { transform: "translate(3%,0)" },
          "70%": { transform: "translate(0,3%)" },
          "80%": { transform: "translate(-3%,0)" },
          "90%": { transform: "translate(2%,2%)" },
          "100%": { transform: "translate(0,0)" },
        },
        scandrift: {
          "0%": { backgroundPosition: "0 0" },
          "100%": { backgroundPosition: "0 100%" },
        },
      },
      animation: {
        flicker: "flicker 6s infinite",
        heartbeat: "heartbeat 1.8s ease-in-out infinite",
        grainshift: "grainshift 0.7s steps(6) infinite",
        scandrift: "scandrift 8s linear infinite",
      },
    },
  },
  plugins: [],
};

export default config;
