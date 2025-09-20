/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        background: "hsl(210 40% 4%)",
        foreground: "hsl(0 0% 95%)",
        card: "hsl(210 40% 8%)",
        "card-foreground": "hsl(0 0% 95%)",
        popover: "hsl(210 40% 8%)",
        "popover-foreground": "hsl(0 0% 95%)",
        primary: "hsl(14 94.2% 63.5%)",
        "primary-foreground": "hsl(0 0% 5%)",
        secondary: "hsl(210 40% 12%)",
        "secondary-foreground": "hsl(0 0% 95%)",
        muted: "hsl(210 40% 12%)",
        "muted-foreground": "hsl(210 40% 56.1%)",
        accent: "hsl(14 94.2% 63.5%)",
        "accent-foreground": "hsl(0 0% 5%)",
        destructive: "hsl(0 84.2% 60.2%)",
        "destructive-foreground": "hsl(0 0% 95%)",
        border: "hsl(210 40% 20%)",
        input: "hsl(210 40% 12%)",
        ring: "hsl(14 94.2% 63.5%)",
      },
      borderRadius: {
        lg: "16px",
        md: "10px",
        sm: "6px",
        xl: "24px",
      },
      boxShadow: {
        lg: "0 16px 40px hsla(210, 40%, 12%, 0.16)",
        sm: "0 1px 2px hsla(210, 40%, 12%, 0.06)",
        card: "0 8px 24px hsla(210, 40%, 12%, 0.12)",
      },
      animation: {
        "fade-in": "fadeIn 0.5s ease-in-out",
        "slide-up": "slideUp 0.3s ease-out",
      },
      keyframes: {
        fadeIn: {
          "0%": { opacity: "0" },
          "100%": { opacity: "1" },
        },
        slideUp: {
          "0%": { transform: "translateY(10px)", opacity: "0" },
          "100%": { transform: "translateY(0)", opacity: "1" },
        },
      },
    },
  },
  plugins: [],
}