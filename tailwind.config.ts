import type { Config } from 'tailwindcss';

export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        bg: '#0D1512',
        panel: '#16241E',
        panel2: '#1C2E27',
        border: '#2A3F35',
        borderLight: '#3A4F44',
        copper: '#C1793F',
        copperBright: '#E0975A',
        teal: '#4FB8A6',
        ink: '#EDE9DD',
        muted: '#7C8D83',
      },
      fontFamily: {
        mono: ['"IBM Plex Mono"', '"Courier New"', 'monospace'],
        sans: ['"IBM Plex Sans"', '"Segoe UI"', 'sans-serif'],
      },
    },
  },
  plugins: [],
} satisfies Config;