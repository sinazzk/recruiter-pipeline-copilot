import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{js,ts,jsx,tsx}", "./components/**/*.{js,ts,jsx,tsx}", "./pages/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        brand: {
          50: "#E6F4F1",
          100: "#C0E6DD",
          500: "#1B9C85",
          600: "#17866F"
        }
      }
    }
  },
  plugins: []
};

export default config;
