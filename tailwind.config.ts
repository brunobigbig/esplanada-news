import type { Config } from 'tailwindcss';
import typography from '@tailwindcss/typography';

const config: Config = {
  content: [
    './app/**/*.{ts,tsx}',
    './components/**/*.{ts,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        'esplanada-bg': '#080808',
        'esplanada-card': '#0f0f0f',
        'esplanada-border': '#1a1a1a',
        'esplanada-muted': '#A0A0A0',
      },
    },
  },
  plugins: [typography],
};

export default config;