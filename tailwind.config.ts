import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/app/**/*.{ts,tsx}",
    "./src/components/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // Base — deep blue-charcoal, never pure black
        base: {
          DEFAULT: "#0A0C12",
          900: "#0A0C12",
          800: "#0E111A",
          700: "#141926",
          600: "#1B2130",
        },
        line: "rgba(255,255,255,0.08)",
        // Brand chrome — indigo/violet (kept separate from score semantics)
        brand: {
          DEFAULT: "#7C6CF6",
          50: "#EEEBFF",
          200: "#C9C0FF",
          400: "#9A8BFA",
          500: "#7C6CF6",
          600: "#6B5AE8",
          700: "#5847C9",
        },
        signal: "#22D3EE", // cyan "live" highlight, used sparingly
        // Score semantics — only ever used to express a verdict
        verdict: {
          strong: "#34D399",
          good: "#A3E635",
          mid: "#FBBF24",
          weak: "#FB7185",
          avoid: "#F43F5E",
        },
        ink: {
          DEFAULT: "#ECEEF5",
          muted: "#9AA3B6",
          faint: "#646E84",
        },
      },
      fontFamily: {
        display: ["var(--font-display)", "ui-sans-serif", "system-ui", "sans-serif"],
        sans: ["var(--font-body)", "ui-sans-serif", "system-ui", "sans-serif"],
        mono: ["var(--font-mono)", "ui-monospace", "SFMono-Regular", "monospace"],
      },
      borderRadius: {
        xl: "0.9rem",
        "2xl": "1.25rem",
      },
      boxShadow: {
        glass: "inset 0 1px 0 0 rgba(255,255,255,0.06), 0 1px 2px 0 rgba(0,0,0,0.4)",
        glow: "0 0 0 1px rgba(124,108,246,0.4), 0 8px 30px -8px rgba(124,108,246,0.6)",
        lift: "0 24px 60px -20px rgba(0,0,0,0.7)",
      },
      keyframes: {
        sweep: {
          "0%": { transform: "translateX(-100%)" },
          "100%": { transform: "translateX(100%)" },
        },
        pulseDot: {
          "0%,100%": { opacity: "1", transform: "scale(1)" },
          "50%": { opacity: "0.35", transform: "scale(0.7)" },
        },
        rise: {
          "0%": { opacity: "0", transform: "translateY(10px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        gaugeIn: {
          "0%": { strokeDashoffset: "var(--dash-full)" },
          "100%": { strokeDashoffset: "var(--dash-target)" },
        },
      },
      animation: {
        sweep: "sweep 2.6s ease-in-out infinite",
        pulseDot: "pulseDot 1.8s ease-in-out infinite",
        rise: "rise 0.5s cubic-bezier(0.22,1,0.36,1) both",
        gaugeIn: "gaugeIn 1s cubic-bezier(0.22,1,0.36,1) both",
      },
    },
  },
  plugins: [],
};

export default config;
