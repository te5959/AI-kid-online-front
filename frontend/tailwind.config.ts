import type { Config } from 'tailwindcss';

export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        sky: {
          50: '#f2f8ff',
          100: '#dcecff',
          200: '#b6d6ff',
          300: '#8dc0ff',
          400: '#64a9ff',
          500: '#3b93ff',
          600: '#1f73d9',
          700: '#175ab0',
          800: '#104187',
          900: '#0a2a5f'
        },
        sunshine: {
          50: '#fff9e6',
          100: '#fff1bf',
          200: '#ffe48a',
          300: '#ffd155',
          400: '#ffbe20',
          500: '#f5a400',
          600: '#cc8200',
          700: '#a36100',
          800: '#7a4700',
          900: '#522f00'
        }
      },
      fontFamily: {
        sans: ['"Nunito"', 'system-ui', 'sans-serif']
      },
      boxShadow: {
        glow: '0 0 0 3px rgba(59, 147, 255, 0.3)'
      }
    }
  },
  plugins: []
} satisfies Config;
