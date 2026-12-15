import type { Config } from 'tailwindcss';
export default {
  content: ['./src/**/*.{ts,tsx}'],
  theme: { extend: {
    colors: {
      bg: '#F8F7FC', card: '#FFFFFF', line: '#E7E5EF', tx: '#17182B', mu: '#626276',
      brand: { DEFAULT: '#5935F5', 700: '#4526D8', 50: '#F0EDFF', 300: '#927BFF', 400: '#7B5CFF' },
      navy: '#171D50',
      snap: '#FFE14D',
    },
    fontFamily: { sans: ['"Public Sans Variable"', '"Public Sans"', '"Segoe UI"', 'system-ui', '-apple-system', 'Roboto', 'Arial', 'sans-serif'] },
    boxShadow: {
      card: '0 1px 2px rgba(23,29,80,.04), 0 8px 24px -12px rgba(89,53,245,.18)',
      lift: '0 14px 34px -12px rgba(89,53,245,.35)',
    },
    keyframes: {
      'fade-up': { from: { opacity: '0', transform: 'translateY(14px)' }, to: { opacity: '1', transform: 'translateY(0)' } },
      pop: { from: { opacity: '0', transform: 'scale(.94)' }, to: { opacity: '1', transform: 'scale(1)' } },
      grow: { from: { transform: 'scaleY(0)' }, to: { transform: 'scaleY(1)' } },
      'width-in': { from: { width: '0' } },
      float: { '0%,100%': { transform: 'translate3d(0,0,0)' }, '50%': { transform: 'translate3d(0,-22px,0)' } },
      shimmer: { from: { backgroundPosition: '200% 0' }, to: { backgroundPosition: '-200% 0' } },
    },
    animation: {
      // "backwards" : l'état final redevient normal après l'animation (pas de transform résiduel).
      'fade-up': 'fade-up .55s cubic-bezier(.22,1,.36,1) backwards',
      pop: 'pop .4s cubic-bezier(.22,1,.36,1) backwards',
      grow: 'grow .8s cubic-bezier(.22,1,.36,1) backwards',
      'width-in': 'width-in .6s .25s cubic-bezier(.22,1,.36,1) backwards',
      'float-slow': 'float 9s ease-in-out infinite',
      'float-slower': 'float 13s ease-in-out infinite reverse',
      shimmer: 'shimmer 1.8s linear infinite',
    },
  } },
  plugins: [],
} satisfies Config;
