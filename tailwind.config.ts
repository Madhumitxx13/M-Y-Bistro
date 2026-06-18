import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: ["class"],
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./lib/**/*.{ts,tsx}",
  ],
  theme: {
    container: {
      center: true,
      padding: "1.5rem",
      screens: {
        "2xl": "1280px",
      },
    },
    extend: {
      colors: {
        // Luxury palette (M&Y Bistro) — deep burgundy, wine, charcoal, ivory, antique gold
        ivory: "#F6EEE1", // Warm ivory — page background
        cream: "#FCF8F1", // Lighter ivory — secondary cards
        champagne: "#ECDCC4", // Soft champagne — section background
        gold: "#C2A15A", // Antique gold — primary CTA
        goldDeep: "#A07C36", // Deep antique gold — gradients/dividers
        wine: "#7C2433", // Wine red — hover / interactive
        burgundy: "#4E1623", // Deep burgundy — headings / dark accents
        charcoal: "#241F1E", // Charcoal black — text / dark sections
        taupe: "#8C7B6B", // Muted taupe — secondary text / borders

        // Back-compat aliases mapped to luxury roles
        sand: "#F6EEE1", // -> ivory (page background)
        sage: "#ECDCC4", // -> champagne (light section background)
        teal: "#4E1623", // -> burgundy (accent decorations)
        clay: "#8C7B6B", // -> taupe (muted text / borders)
        cocoa: "#241F1E", // -> charcoal (text / dark sections)

        border: "hsl(var(--border))",
        input: "hsl(var(--input))",
        ring: "hsl(var(--ring))",
        background: "hsl(var(--background))",
        foreground: "hsl(var(--foreground))",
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
      },
      fontFamily: {
        display: ["var(--font-playfair)", "serif"],
        body: ["var(--font-inter)", "sans-serif"],
      },
      borderRadius: {
        lg: "var(--radius)",
        md: "calc(var(--radius) - 2px)",
        sm: "calc(var(--radius) - 4px)",
        "3xl": "2rem",
      },
      boxShadow: {
        luxe: "0 24px 60px -20px rgba(36, 31, 30, 0.4)",
        glass: "0 8px 32px rgba(36, 31, 30, 0.16)",
        lift: "0 36px 80px -28px rgba(78, 22, 35, 0.5)",
      },
      keyframes: {
        "fade-up": {
          from: { opacity: "0", transform: "translateY(24px)" },
          to: { opacity: "1", transform: "translateY(0)" },
        },
        shimmer: {
          "100%": { transform: "translateX(100%)" },
        },
        float: {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-12px)" },
        },
        "spin-slow": {
          to: { transform: "rotate(360deg)" },
        },
        "ken-burns": {
          "0%": { transform: "scale(1) translate(0, 0)" },
          "100%": { transform: "scale(1.12) translate(-1.5%, -1.5%)" },
        },
      },
      animation: {
        "fade-up": "fade-up 0.7s cubic-bezier(0.22, 1, 0.36, 1) forwards",
        shimmer: "shimmer 2.5s infinite",
        float: "float 6s ease-in-out infinite",
        "spin-slow": "spin-slow 26s linear infinite",
        "ken-burns": "ken-burns 8s ease-out forwards",
      },
    },
  },
  plugins: [require("tailwindcss-animate")],
};

export default config;
