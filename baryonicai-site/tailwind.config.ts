import type { Config } from "tailwindcss";
const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}", "./styles/**/*.{css}"],
  theme: {
    extend: {
      colors: {
        baryonic: {
          50: "#f2f7ff",
          100: "#e6effe",
          200: "#c2d9fd",
          300: "#99befb",
          400: "#6aa2f8",
          500: "#3c86f5",
          600: "#1f6ae1",
          700: "#1852b4",
          800: "#123c86",
          900: "#0b295d"
        }
      }
    }
  },
  plugins: [],
};
export default config;
