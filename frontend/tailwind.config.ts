import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        brand: {
          50: "#eef7ff",
          100: "#d9edff",
          500: "#1982ff",
          700: "#075ec0",
          900: "#063167"
        }
      }
    }
  },
  plugins: []
};

export default config;

