import type { Config } from 'tailwindcss';

// Les couleurs viennent de variables CSS (voir globals.css) : thème sombre par défaut,
// et thème clair (classe .theme-light) pour les pages publiques des boutiques.
const v = (name: string) => `rgb(var(--${name}) / <alpha-value>)`;

export default {
  content: ['./src/**/*.{ts,tsx}'],
  theme: { extend: {
    colors: {
      bg: v('bg'), card: v('card'), line: v('line'), tx: v('tx'), mu: v('mu'),
      accent: v('accent'),
      brand: { DEFAULT: v('brand'), 700: v('brand-700'), 50: v('brand-50'), 300: v('brand-300'), 400: v('brand-400') },
      navy: '#101A30',
      snap: '#FFE14D',
      mint: '#34D399',
    },
    backgroundImage: {
      surface: 'linear-gradient(160deg, rgb(var(--sf) / .92), rgb(var(--st) / .92))',
      'cta': 'linear-gradient(90deg, #0E8F82, #2563EB)',
      spectrum: 'linear-gradient(90deg, #22D3EE, #34D399, #FACC15, #FB923C, #EC4899, #8B5CF6)',
    },
    fontFamily: { sans: ['"Public Sans Variable"', '"Public Sans"', '"Segoe UI"', 'system-ui', '-apple-system', 'Roboto', 'Arial', 'sans-serif'] },
    boxShadow: {
      card: '0 1px 2px rgba(0,0,0,.25), 0 14px 34px -16px rgba(0,0,0,.55)',
      lift: '0 18px 40px -14px rgba(59,130,246,.42)',
      cta: '0 10px 28px -10px rgba(37,99,235,.7)',
      mint: '0 10px 28px -10px rgba(52,211,153,.7)',
    },
    keyframes: {
      'fade-up': { from: { opacity: '0', transform: 'translateY(14px)' }, to: { opacity: '1', transform: 'translateY(0)' } },
      pop: { from: { opacity: '0', transform: 'scale(.94)' }, to: { opacity: '1', transform: 'scale(1)' } },
      grow: { from: { transform: 'scaleY(0)' }, to: { transform: 'scaleY(1)' } },
      'width-in': { from: { width: '0' } },
      float: { '0%,100%': { transform: 'translate3d(0,0,0)' }, '50%': { transform: 'translate3d(0,-22px,0)' } },
      shimmer: { from: { backgroundPosition: '200% 0' }, to: { backgroundPosition: '-200% 0' } },
      twinkle: { '0%,100%': { opacity: '.35' }, '50%': { opacity: '1' } },
    },
    animation: {
      'fade-up': 'fade-up .55s cubic-bezier(.22,1,.36,1) backwards',
      pop: 'pop .4s cubic-bezier(.22,1,.36,1) backwards',
      grow: 'grow .8s cubic-bezier(.22,1,.36,1) backwards',
      'width-in': 'width-in .6s .25s cubic-bezier(.22,1,.36,1) backwards',
      'float-slow': 'float 9s ease-in-out infinite',
      'float-slower': 'float 13s ease-in-out infinite reverse',
      shimmer: 'shimmer 1.8s linear infinite',
      twinkle: 'twinkle 4s ease-in-out infinite',
    },
  } },
  plugins: [],
} satisfies Config;
