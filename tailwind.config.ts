import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./lib/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        navy: "#07111f",
        ink: "#0d1726",
        vendorBlue: "#1f7ae0",
        skySoft: "#dff1ff",
        signal: "#ffd447",
        field: "#16a34a",
      },
      boxShadow: {
        crisp: "0 16px 40px rgba(7, 17, 31, 0.12)",
      },
    },
  },
  plugins: [],
};

export default config;
