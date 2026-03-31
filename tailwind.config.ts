import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        charcoal: "#1F2937",
        "charcoal-light": "#374151",
        gold: "#C9A84C",
        "gold-light": "#F5EDD6",
        "off-white": "#F9F9F9",
        white: "#FFFFFF",
      },
    },
  },
  plugins: [],
};
export default config;
