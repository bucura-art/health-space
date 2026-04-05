import type { Config } from 'tailwindcss';

export default {
  content: [
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        'brand-blue': '#005aff',
        'brand-hover': '#0044cc',
      },
    },
  },
  plugins: [],
} satisfies Config;
