import type { Config } from 'tailwindcss';

const config: Config = {
  content: ['./src/**/*.{ts,tsx,mdx}'],
  theme: {
    extend: {
      colors: {
        forest: {
          DEFAULT: '#203B35',
          50: '#F2F5F3',
          100: '#DFE7E3',
          200: '#BCCCC5',
          300: '#90ABA1',
          400: '#5C7F74',
          500: '#3A5D53',
          600: '#2A4A42',
          700: '#203B35',
          800: '#182C28',
          900: '#101E1B',
        },
        ink: '#0B291B',
        cream: '#F6F5EF',
        sage: '#E5EAE1',
        amber: {
          DEFAULT: '#E5A45C',
          soft: '#F3D9BB',
          deep: '#C98437',
        },
        graphite: '#303432',
      },
      fontFamily: {
        sans: ['var(--font-sans)', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        display: ['var(--font-display)', 'Georgia', 'serif'],
      },
      borderRadius: {
        card: '10px',
      },
      boxShadow: {
        card: '0 1px 2px rgba(32, 59, 53, 0.04), 0 8px 24px -16px rgba(32, 59, 53, 0.18)',
        lift: '0 2px 4px rgba(32, 59, 53, 0.05), 0 18px 40px -22px rgba(32, 59, 53, 0.28)',
      },
      maxWidth: {
        container: '1200px',
      },
      transitionTimingFunction: {
        soft: 'cubic-bezier(0.22, 1, 0.36, 1)',
      },
      keyframes: {
        'fade-up': {
          from: { opacity: '0', transform: 'translateY(8px)' },
          to: { opacity: '1', transform: 'translateY(0)' },
        },
        shimmer: {
          '100%': { transform: 'translateX(100%)' },
        },
      },
      animation: {
        'fade-up': 'fade-up 0.5s cubic-bezier(0.22, 1, 0.36, 1) both',
      },
    },
  },
  plugins: [],
};

export default config;
