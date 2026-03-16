import type { Config } from "tailwindcss";
import tailwindcssAnimate from "tailwindcss-animate";

export default {
  darkMode: ["class"],
  content: ["./pages/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}", "./app/**/*.{ts,tsx}", "./src/**/*.{ts,tsx}"],
  prefix: "",
  theme: {
    container: {
      center: true,
      padding: "2rem",
      screens: {
        "2xl": "1400px",
      },
    },
    extend: {
      fontFamily: {
        serif: ["Rekalgera", "serif"],
        "serif-body": ["Raleway", "sans-serif"],
        elegant: ["Rekalgera", "serif"],
        sans: ["Raleway", "sans-serif"],
        display: ["Raleway", "sans-serif"],
      },
      colors: {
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
        destructive: {
          DEFAULT: "hsl(var(--destructive))",
          foreground: "hsl(var(--destructive-foreground))",
        },
        muted: {
          DEFAULT: "hsl(var(--muted))",
          foreground: "hsl(var(--muted-foreground))",
        },
        accent: {
          DEFAULT: "hsl(var(--accent))",
          foreground: "hsl(var(--accent-foreground))",
        },
        popover: {
          DEFAULT: "hsl(var(--popover))",
          foreground: "hsl(var(--popover-foreground))",
        },
        card: {
          DEFAULT: "hsl(var(--card))",
          foreground: "hsl(var(--card-foreground))",
        },
        gold: {
          DEFAULT: "hsl(var(--gold))",
          light: "hsl(var(--gold-light))",
          dark: "hsl(var(--gold-dark))",
        },
        "gold-rich": "hsl(var(--gold-rich))",
        ivory: "hsl(var(--ivory))",
        charcoal: "hsl(var(--charcoal))",
        "charcoal-light": "hsl(var(--charcoal-light))",
        platinum: "hsl(var(--platinum))",
        noir: "hsl(var(--noir))",
        sidebar: {
          DEFAULT: "hsl(var(--sidebar-background))",
          foreground: "hsl(var(--sidebar-foreground))",
          primary: "hsl(var(--sidebar-primary))",
          "primary-foreground": "hsl(var(--sidebar-primary-foreground))",
          accent: "hsl(var(--sidebar-accent))",
          "accent-foreground": "hsl(var(--sidebar-accent-foreground))",
          border: "hsl(var(--sidebar-border))",
          ring: "hsl(var(--sidebar-ring))",
        },
      },
      borderRadius: {
        lg: "var(--radius)",
        md: "calc(var(--radius) - 2px)",
        sm: "calc(var(--radius) - 4px)",
      },
      letterSpacing: {
        'luxury': '0.25em',
        'wide-luxury': '0.35em',
        'ultra': '0.32em',
      },
      keyframes: {
        "accordion-down": {
          from: { height: "0" },
          to: { height: "var(--radix-accordion-content-height)" },
        },
        "accordion-up": {
          from: { height: "var(--radix-accordion-content-height)" },
          to: { height: "0" },
        },
        "fade-in": {
          "0%": { opacity: "0", transform: "translateY(20px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        "fade-in-slow": {
          "0%": { opacity: "0" },
          "100%": { opacity: "1" },
        },
        "shimmer": {
          "0%": { backgroundPosition: "-200% 0" },
          "100%": { backgroundPosition: "200% 0" },
        },
        "hero-pan": {
          "0%": { transform: "scale(1.02) translate3d(0%, 0%, 0)" },
          "50%": { transform: "scale(1.08) translate3d(-1.5%, -1%, 0)" },
          "100%": { transform: "scale(1.04) translate3d(1.5%, 1%, 0)" },
        },
        "float-slow": {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-18px)" },
        },
        "hero-shimmer": {
          "0%": { backgroundPosition: "-160% 0" },
          "100%": { backgroundPosition: "160% 0" },
        },
        "cta-pulse": {
          "0%, 100%": { boxShadow: "0 0 0 0 rgba(212, 170, 60, 0.15)" },
          "50%": { boxShadow: "0 0 0 12px rgba(212, 170, 60, 0)" },
        },
        "scroll-drift": {
          "0%": { transform: "translateY(-10px)", opacity: "0" },
          "35%": { opacity: "1" },
          "100%": { transform: "translateY(64px)", opacity: "0" },
        },
      },
      animation: {
        "accordion-down": "accordion-down 0.2s ease-out",
        "accordion-up": "accordion-up 0.2s ease-out",
        "fade-in": "fade-in 0.8s ease-out forwards",
        "fade-in-slow": "fade-in-slow 1.5s ease-out forwards",
        "shimmer": "shimmer 3s ease-in-out infinite",
        "hero-pan": "hero-pan 20s ease-in-out infinite alternate",
        "float-slow": "float-slow 7s ease-in-out infinite",
        "hero-shimmer": "hero-shimmer 8s linear infinite",
        "cta-pulse": "cta-pulse 2.8s ease-in-out infinite",
        "scroll-drift": "scroll-drift 2.1s ease-in-out infinite",
      },
    },
  },
  plugins: [tailwindcssAnimate],
} satisfies Config;
