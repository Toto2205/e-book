import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx}",
    "./components/**/*.{js,ts,jsx,tsx}",
    "./lib/**/*.{js,ts,jsx,tsx}"
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          primary: "#1D375A",
          secondary: "#F59E0B",
          accent: "#0EA5E9"
        }
      },
      boxShadow: {
        soft: "0 15px 35px rgba(15, 23, 42, 0.1)"
      }
    }
  },
  plugins: []
};

export default config;

