import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/lib/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        // Base UI colors (required by shadcn/ui)
        border: "#d1d5db", // Light gray border
        input: "#d1d5db", // Light gray input border
        ring: "#007a3e", // Green focus ring
        background: "#f9fbf5", // Light cream background
        foreground: "#007a3e", // Dark green text

        // Main brand colors
        brand: {
          // Primary greens
          green: "#007A3E", // Main brand green
          "green-dark": "#446824", // Dark green variant
          "green-darker": "#004A25", // Darker green variant

          // Backgrounds
          "bg-main": "#f9fbf5", // Main app background (cream)
          "bg-card": "#e6f3ec", // Card backgrounds (light green)
          "bg-accent": "#E6F3EC", // Accent/highlight backgrounds
          "bg-white": "#ffffff", // Pure white backgrounds

          // Text colors
          "text-primary": "#007A3E", // Main text color
          "text-light": "#5C5C5C", // Secondary/muted text
          "text-muted": "#00000099", // Very muted text (semi-transparent)
          "text-white": "#ffffff", // White text for dark backgrounds
        },

        system: {
          success: "#007A3E",
          "success-light": "#e6f3ec",

          error: "#dc2626",
          "error-light": "#fee2e2",

          warning: "#f59e0b",
          "warning-light": "#fef3c7",

          info: "#3b82f6",
          "info-light": "#dbeafe",
        },

        // Shadcn/ui required color objects
        primary: {
          DEFAULT: "#007a3e", // Dark green
          foreground: "#ffffff", // White text on green
        },
        secondary: {
          DEFAULT: "#e6f3ec", // Light green background
          foreground: "#007a3e", // Dark green text on light green
        },
        destructive: {
          DEFAULT: "#dc2626", // Red for errors/delete buttons
          foreground: "#ffffff", // White text on red
        },
        muted: {
          DEFAULT: "#e6f3ec", // Light green muted background
          foreground: "#5c5c5c", // Gray muted text
        },
        accent: {
          DEFAULT: "#e6f3ec", // Light green accent
          foreground: "#007a3e", // Dark green text on accent
        },
        popover: {
          DEFAULT: "#ffffff", // White popover background
          foreground: "#007a3e", // Dark green popover text
        },
        card: {
          DEFAULT: "#e6f3ec", // Light green card background
          foreground: "#007a3e", // Dark green card text
        },
      },
      fontFamily: {
        sans: ["var(--font-inter)", "system-ui", "-apple-system", "sans-serif"],
      },
      fontSize: {
        xs: "0.75rem",
        sm: "0.875rem",
        md: "1rem",
        lg: "1.125rem",
        xl: "1.25rem",
        "2xl": "1.5rem",
        "3xl": "1.875rem",
        "4xl": "2.25rem",
        "5xl": "2.5rem",
        "6xl": "3rem",
        "7xl": "3.75rem",
        "8xl": "6rem",
        "9xl": "8rem",
      },
      spacing: {
        xs: "0.5rem",
        sm: "0.75rem",
        md: "1rem",
        lg: "1.25rem",
        xl: "1.5rem",
        "2xl": "2rem",
        "3xl": "3rem",
        "4xl": "4rem",
        "5xl": "5rem",
        "6xl": "6rem",
      },
      borderRadius: {
        lg: "0.5rem", // 8px
        md: "0.375rem", // 6px
        sm: "0.25rem", // 4px
      },
    },
  },
  plugins: [require("@tailwindcss/typography")],
};

export default config;
