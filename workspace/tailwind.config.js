/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      fontFamily: {
        display: ['Syne', 'sans-serif'],
        body: ['DM Sans', 'sans-serif'],
        mono: ['JetBrains Mono', 'monospace'],
      },
      colors: {
        brand: {
          50:  '#eef9ff',
          100: '#d8f1ff',
          200: '#b9e7ff',
          300: '#88d8ff',
          400: '#50bfff',
          500: '#289dff',
          600: '#107cf5',
          700: '#0d65e0',
          800: '#1251b5',
          900: '#14478e',
          950: '#112b57',
        },
        ink: {
          950: '#07090f',
          900: '#0e1219',
          800: '#161b27',
          700: '#1e2535',
          600: '#2b3347',
          500: '#3d4a61',
          400: '#5c6b84',
          300: '#8796ad',
          200: '#b4bfce',
          100: '#dde2ea',
          50:  '#f2f4f7',
        },
        status: {
          pending:    '#f59e0b',
          progress:   '#3b82f6',
          done:       '#10b981',
        }
      },
      backgroundImage: {
        'noise': "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)' opacity='0.04'/%3E%3C/svg%3E\")",
      },
      animation: {
        'fade-in':    'fadeIn 0.4s ease forwards',
        'slide-up':   'slideUp 0.4s cubic-bezier(0.16,1,0.3,1) forwards',
        'spin-slow':  'spin 1.5s linear infinite',
        'pulse-dot':  'pulseDot 1.4s ease-in-out infinite',
        'skeleton':   'skeleton 1.6s ease-in-out infinite',
      },
      keyframes: {
        fadeIn:    { from: { opacity: '0' },               to: { opacity: '1' } },
        slideUp:   { from: { opacity: '0', transform: 'translateY(20px)' }, to: { opacity: '1', transform: 'translateY(0)' } },
        pulseDot:  { '0%,80%,100%': { transform: 'scale(0)' }, '40%': { transform: 'scale(1)' } },
        skeleton:  { '0%': { backgroundPosition: '200% 0' }, '100%': { backgroundPosition: '-200% 0' } },
      },
      boxShadow: {
        'card':   '0 1px 3px 0 rgb(0 0 0 / 0.15), 0 1px 2px -1px rgb(0 0 0 / 0.15)',
        'card-hover': '0 8px 24px -4px rgb(0 0 0 / 0.25), 0 2px 8px -2px rgb(0 0 0 / 0.2)',
        'glow':   '0 0 24px 2px rgb(40 157 255 / 0.25)',
      }
    },
  },
  plugins: [],
}
