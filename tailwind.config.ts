import type { Config } from "tailwindcss";
import tailwindcssAnimate from "tailwindcss-animate";

/**
 * DoggoDex design system.
 *
 * The look is "premium collectible toy": a warm cream paper, ink-black hairlines
 * that are deliberately THICK, hard offset shadows (no soft blur), and a small,
 * confident palette. Everything keys off CSS variables defined in globals.css so
 * the whole product can be re-themed from one place.
 */
const config: Config = {
  darkMode: ["class"],
  content: ["./src/**/*.{ts,tsx,mdx}"],
  theme: {
    container: {
      center: true,
      padding: "1.25rem",
      screens: { "2xl": "1240px" },
    },
    extend: {
      colors: {
        // Brand tokens (raw)
        cream: "#F8F4EA",
        ink: "#1E1E1E",
        outline: "#222222",
        amber: {
          DEFAULT: "#E89F3D",
          soft: "#F2C078",
          deep: "#C97F22",
        },
        sky: {
          DEFAULT: "#5B8DEF",
          soft: "#A9C4FB",
          deep: "#3E6BD0",
        },
        // Rarity ramp
        rarity: {
          common: "#7FA77A",
          uncommon: "#4FB286",
          rare: "#5B8DEF",
          epic: "#A56BE0",
          legendary: "#E89F3D",
          mystery: "#6C5CE7",
        },
        // shadcn semantic tokens (driven by CSS vars)
        background: "hsl(var(--background))",
        foreground: "hsl(var(--foreground))",
        border: "hsl(var(--border))",
        input: "hsl(var(--input))",
        ring: "hsl(var(--ring))",
        primary: {
          DEFAULT: "hsl(var(--primary))",
          foreground: "hsl(var(--primary-foreground))",
        },
        secondary: {
          DEFAULT: "hsl(var(--secondary))",
          foreground: "hsl(var(--secondary-foreground))",
        },
        muted: {
          DEFAULT: "hsl(var(--muted))",
          foreground: "hsl(var(--muted-foreground))",
        },
        accent: {
          DEFAULT: "hsl(var(--accent))",
          foreground: "hsl(var(--accent-foreground))",
        },
        card: {
          DEFAULT: "hsl(var(--card))",
          foreground: "hsl(var(--card-foreground))",
        },
        popover: {
          DEFAULT: "hsl(var(--popover))",
          foreground: "hsl(var(--popover-foreground))",
        },
        destructive: {
          DEFAULT: "hsl(var(--destructive))",
          foreground: "hsl(var(--destructive-foreground))",
        },
      },
      fontFamily: {
        display: ["var(--font-display)", "system-ui", "sans-serif"],
        sans: ["var(--font-body)", "system-ui", "sans-serif"],
        pixel: ["var(--font-pixel)", "monospace"],
      },
      borderRadius: {
        lg: "var(--radius)",
        md: "calc(var(--radius) - 4px)",
        sm: "calc(var(--radius) - 8px)",
        toy: "1.4rem",
      },
      borderWidth: {
        3: "3px",
        5: "5px",
      },
      boxShadow: {
        // Hard offset shadows — the signature of the whole UI.
        toy: "4px 4px 0 0 var(--shadow-ink)",
        "toy-sm": "3px 3px 0 0 var(--shadow-ink)",
        "toy-lg": "7px 7px 0 0 var(--shadow-ink)",
        "toy-xl": "10px 10px 0 0 var(--shadow-ink)",
        "toy-amber": "5px 5px 0 0 #C97F22",
        "toy-sky": "5px 5px 0 0 #3E6BD0",
        "inset-soft": "inset 0 2px 0 0 rgba(255,255,255,0.5)",
      },
      backgroundImage: {
        "amber-card": "linear-gradient(160deg, #F2C078 0%, #E89F3D 55%, #C97F22 100%)",
        holo: "linear-gradient(115deg, transparent 20%, rgba(255,255,255,0.55) 38%, rgba(255,255,255,0.12) 46%, transparent 60%)",
        shiny:
          "linear-gradient(125deg, #ff9a9e 0%, #fecfef 18%, #a1c4fd 38%, #c2e9fb 56%, #fbc2eb 74%, #fda085 100%)",
      },
      keyframes: {
        "float-y": {
          "0%, 100%": { transform: "translateY(0) rotate(var(--tw-rotate, 0deg))" },
          "50%": { transform: "translateY(-14px) rotate(var(--tw-rotate, 0deg))" },
        },
        "float-y-slow": {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-22px)" },
        },
        wiggle: {
          "0%, 100%": { transform: "rotate(-2.5deg)" },
          "50%": { transform: "rotate(2.5deg)" },
        },
        "shine-sweep": {
          "0%": { transform: "translateX(-120%) rotate(8deg)" },
          "100%": { transform: "translateX(220%) rotate(8deg)" },
        },
        "scan-line": {
          "0%": { transform: "translateY(-10%)" },
          "100%": { transform: "translateY(560%)" },
        },
        "pop-in": {
          "0%": { transform: "scale(0.6)", opacity: "0" },
          "70%": { transform: "scale(1.06)", opacity: "1" },
          "100%": { transform: "scale(1)", opacity: "1" },
        },
        "shimmer-text": {
          "0%": { backgroundPosition: "0% 50%" },
          "100%": { backgroundPosition: "200% 50%" },
        },
        "bob-tilt": {
          "0%, 100%": { transform: "translateY(0) rotate(-1deg)" },
          "50%": { transform: "translateY(-6px) rotate(1deg)" },
        },
        "dash-fly": {
          "0%": { transform: "translateX(0)" },
          "100%": { transform: "translateX(8px)" },
        },
      },
      animation: {
        "float-y": "float-y 6s ease-in-out infinite",
        "float-y-slow": "float-y-slow 9s ease-in-out infinite",
        wiggle: "wiggle 2.4s ease-in-out infinite",
        "shine-sweep": "shine-sweep 2.6s ease-in-out infinite",
        "scan-line": "scan-line 1.4s linear infinite",
        "pop-in": "pop-in 0.45s cubic-bezier(0.34, 1.56, 0.64, 1) both",
        "shimmer-text": "shimmer-text 3s linear infinite",
        "bob-tilt": "bob-tilt 4s ease-in-out infinite",
      },
    },
  },
  plugins: [tailwindcssAnimate],
};

export default config;
