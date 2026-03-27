import type { Config } from "tailwindcss";

export default {
  darkMode: ["class"],
  content: [
    "./pages/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./app/**/*.{ts,tsx}",
    "./features/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        border: "hsl(214 20% 88%)",
        input: "hsl(214 20% 88%)",
        ring: "hsl(156 52% 26%)",
        background: "hsl(0 0% 98%)",
        foreground: "hsl(222 47% 11%)",
        primary: {
          DEFAULT: "hsl(156 52% 26%)",
          foreground: "hsl(0 0% 100%)",
        },
        secondary: {
          DEFAULT: "hsl(42 73% 94%)",
          foreground: "hsl(156 52% 18%)",
        },
        muted: {
          DEFAULT: "hsl(210 40% 96%)",
          foreground: "hsl(215 16% 40%)",
        },
        accent: {
          DEFAULT: "hsl(40 87% 94%)",
          foreground: "hsl(156 52% 20%)",
        },
      },
    },
  },
  plugins: [],
} satisfies Config;
