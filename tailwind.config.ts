import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}'
  ],
  theme: {
    screens: {
      sm: '640px',
      md: '768px',
      lg: '900px',
      xl: '1280px',
      '2xl': '1536px'
    },
    extend: {
      colors: {
        // O-Max brand palette (from omaxstaffing.com)
        navy: {
          950: '#004C75',
          900: '#003D61',
          800: '#0A5C8C',
          700: '#2B5672'
        },
        brand: {
          50: '#EEF6FA',
          100: '#D8EBF4',
          500: '#0B6A9E',
          600: '#005C8D',
          700: '#004C75'
        },
        amber: {
          50: '#FFF8ED',
          100: '#FFEFD6',
          200: '#FBE0BC',
          300: '#FFD08A',
          400: '#FFBD59',
          500: '#F2A43C',
          600: '#D98A22'
        },
        coral: {
          50: '#FFF2F0',
          100: '#FFE3DF',
          400: '#FF7A7A',
          500: '#FF5757',
          600: '#C93E3E'
        },
        mist: {
          50: '#F3F8FB',
          100: '#E8F1F6',
          200: '#D2E3EC',
          300: '#98B1C3'
        },
        ink: '#121F36'
      },
      fontFamily: {
        sans: ['var(--font-inter)', 'system-ui', 'sans-serif'],
        display: ['var(--font-display)', 'var(--font-inter)', 'system-ui', 'sans-serif']
      },
      boxShadow: {
        card: '0 14px 40px rgba(0,76,117,0.12)',
        soft: '0 6px 22px rgba(0,76,117,0.07)',
        hero: '0 20px 60px rgba(0,40,64,0.28)'
      }
    }
  },
  plugins: []
};

export default config;
