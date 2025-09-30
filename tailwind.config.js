/** @type {import('tailwindcss').Config} */
export default {
  content: [
    './index.html',
    './src/**/*.{js,jsx,ts,tsx}',
  ],
  theme: {
    container: {
      center: true,
      padding: {
        DEFAULT: '1rem',
        sm: '1.25rem',
        lg: '2rem',
        xl: '2rem',
        '2xl': '2.5rem',
      }
    },
    extend: {
      fontFamily: {
        sans: ['Inter', 'ui-sans-serif', 'system-ui'],
        display: ['Outfit', 'Inter', 'ui-sans-serif'],
        mono: ['JetBrains Mono', 'ui-monospace', 'monospace'],
      },
      colors: {
        brand: {
          50: '#ecfeff',
          100: '#cffafe',
          200: '#a5f3fc',
          300: '#67e8f9',
          400: '#22d3ee',
          500: '#06b6d4',
          600: '#0891b2',
          700: '#0e7490',
          800: '#155e75',
          900: '#164e63',
        },
        indigo: { 500: '#6366f1' },
        violet: { 500: '#8b5cf6' },
        fuchsia: { 500: '#d946ef' },
      },
      backgroundImage: {
        'hero-gradient': 'radial-gradient(1200px 600px at 50% -10%, rgba(34,211,238,0.25), rgba(34,211,238,0) 60%), radial-gradient(800px 400px at 90% 10%, rgba(59,130,246,0.2), rgba(59,130,246,0) 60%)',
      },
      boxShadow: {
        soft: '0 10px 30px -5px rgba(0,0,0,0.35)',
        glow: '0 0 0 4px rgba(59,176,255,0.25)',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: 0, transform: 'translateY(8px)' },
          '100%': { opacity: 1, transform: 'translateY(0)' },
        },
        gradientShift: {
          '0%, 100%': { backgroundPosition: '0% 50%' },
          '50%': { backgroundPosition: '100% 50%' },
        },
      },
      animation: {
        fadeIn: 'fadeIn 600ms ease-out both',
        gradientShift: 'gradientShift 3s ease infinite',
      },
    },
  },
  plugins: [],
}