import type { Config } from 'tailwindcss';
import animate from 'tailwindcss-animate';

const config: Config = {
  darkMode: 'class',
  content: [
    './pages/**/*.{ts,tsx}',
    './components/**/*.{ts,tsx}',
    './app/**/*.{ts,tsx}',
    './lib/**/*.{ts,tsx}'
  ],
  theme: {
    extend: {
      colors: {
        background: '#06070A',
        foreground: '#F8F9FC',
        accent: '#E50914',
        muted: '#1F2128'
      }
    }
  },
  plugins: [animate]
};

export default config;
