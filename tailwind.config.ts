import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        'n7': {
          dark: '#000d12',
          'dark-2': '#021520',
          light: '#e9f4f9',
          blue: '#00b4fd',
          navy: '#003ace',
          deep: '#081e69',
          purple: '#9280fd',
          'deep-navy': '#1738ad',
        },
      },
      fontFamily: {
        archivo: ['Archivo', 'sans-serif'],
        chivo: ['Chivo Mono', 'monospace'],
        inter: ['Inter', 'sans-serif'],
      },
      backgroundImage: {
        'gradient-btn': 'linear-gradient(141.82deg, #00b4fd 5.68%, #003ace 86.97%)',
      },
    },
  },
  plugins: [],
};

export default config;
