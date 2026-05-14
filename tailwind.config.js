
/** @type {import('tailwindcss').Config} */
export default {
  content: [
  './index.html',
  './src/**/*.{js,ts,jsx,tsx}'
],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
        display: ['Plus Jakarta Sans', 'sans-serif'],
        mono: ['JetBrains Mono', 'monospace'],
      },
      colors: {
        navy: {
          800: '#0B1437',
          900: '#0A1535',
        },
        teal: {
          400: '#2DD4BF',
          500: '#14B8B0',
          600: '#0D9488',
        },
        surface: {
          white: '#FFFFFF',
          50: '#F8FAFC',
          100: '#F1F5F9',
        },
        tier: {
          bronze: '#B45309',
          silver: '#94A3B8',
          gold: '#F59E0B',
        }
      },
      boxShadow: {
        'soft': '0 4px 20px -2px rgba(15, 23, 42, 0.05)',
        'glow': '0 0 20px rgba(20, 184, 176, 0.3)',
      },
      backgroundImage: {
        'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
        'tier-platinum': 'linear-gradient(135deg, #94A3B8 0%, #14B8B0 100%)',
        'navy-gradient': 'linear-gradient(180deg, #0A1535 0%, #0B1437 100%)',
      }
    },
  },
  plugins: [],
}
