import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./data/**/*.{js,ts,jsx,tsx,mdx}",
    "./lib/**/*.{js,ts,jsx,tsx,mdx}"
  ],
  theme: {
    container: {
      center: true,
      padding: {
        DEFAULT: "1.25rem",
        sm: "1.5rem",
        lg: "2rem",
        xl: "3rem"
      }
    },
    extend: {
      colors: {
        obsidian: "#090607",
        espresso: "#130f0f",
        truffle: "#201715",
        mink: "#8f6a5f",
        blush: "#ba8a7b",
        sand: "#d5af93",
        champagne: "#f4e7dc",
        pearl: "#fbf7f3"
      },
      fontFamily: {
        display: [
          "\"Iowan Old Style\"",
          "\"Palatino Linotype\"",
          "\"Book Antiqua\"",
          "Palatino",
          "\"Times New Roman\"",
          "serif"
        ],
        sans: [
          "Inter",
          "ui-sans-serif",
          "system-ui",
          "-apple-system",
          "BlinkMacSystemFont",
          "\"Segoe UI\"",
          "sans-serif"
        ]
      },
      boxShadow: {
        luxury: "0 30px 80px rgba(0, 0, 0, 0.35)",
        glow: "0 0 0 1px rgba(244, 231, 220, 0.08), 0 24px 50px rgba(0, 0, 0, 0.2)"
      },
      backgroundImage: {
        "radial-luxury":
          "radial-gradient(circle at top, rgba(213, 175, 147, 0.18), transparent 32%), radial-gradient(circle at 80% 0%, rgba(186, 138, 123, 0.12), transparent 28%)"
      },
      animation: {
        float: "float 10s ease-in-out infinite",
        shimmer: "shimmer 3s ease-in-out infinite",
        marquee: "marquee 42s linear infinite"
      },
      keyframes: {
        float: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-12px)" }
        },
        shimmer: {
          "0%, 100%": { opacity: "0.45" },
          "50%": { opacity: "0.9" }
        },
        marquee: {
          "0%": { transform: "translateX(0%)" },
          "100%": { transform: "translateX(-50%)" }
        }
      }
    }
  },
  plugins: []
};

export default config;
