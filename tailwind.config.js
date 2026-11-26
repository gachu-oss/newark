/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        display: ['"Plus Jakarta Sans"', 'Inter', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        inter: ['Inter', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        montserrat: ['Montserrat', 'sans-serif'],
        caveat: ['Caveat', 'cursive'],
      },
      // Brand palette
      colors: {
        gold: '#d2b41e',
        primary: {
          50: '#f4f6fa',
          100: '#e9edf5',
          200: '#c8d1e4',
          300: '#a6b5d3',
          400: '#4d5c7d',
          500: '#0a1d3f',
          600: '#08183a',
          700: '#061334',
          800: '#040e29',
          900: '#02091d',
        },
        secondary: {
          50: '#fdfae7',
          100: '#fbf4c2',
          200: '#f7e77a',
          300: '#f3da32',
          400: '#e6c900',
          500: '#d2b41e',
          600: '#b99f00',
          700: '#968000',
          800: '#746200',
          900: '#4e4200',
        },
      },
      borderRadius: {
        '4xl': '2rem',
      },
      boxShadow: {
        soft: '0 1px 2px rgba(2,9,29,0.04), 0 8px 24px -12px rgba(2,9,29,0.12)',
        lift: '0 2px 4px rgba(2,9,29,0.04), 0 28px 56px -24px rgba(2,9,29,0.28)',
        glow: '0 0 0 1px rgba(210,180,30,0.25), 0 14px 40px -12px rgba(210,180,30,0.55)',
        'inner-line': 'inset 0 1px 0 0 rgba(255,255,255,0.08)',
      },
      keyframes: {
        'fade-up': {
          '0%': { opacity: '0', transform: 'translateY(16px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        'fade-in': {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        'modal-in': {
          '0%': { opacity: '0', transform: 'translateY(12px) scale(0.97)' },
          '100%': { opacity: '1', transform: 'translateY(0) scale(1)' },
        },
        'dropdown-in': {
          '0%': { opacity: '0', transform: 'translateY(-6px) scale(0.98)' },
          '100%': { opacity: '1', transform: 'translateY(0) scale(1)' },
        },
        'slide-in-right': {
          '0%': { transform: 'translateX(100%)' },
          '100%': { transform: 'translateX(0)' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-10px)' },
        },
        progress: {
          '0%': { transform: 'scaleX(0)' },
          '100%': { transform: 'scaleX(1)' },
        },
        'ping-slow': {
          '75%, 100%': { transform: 'scale(1.7)', opacity: '0' },
        },
        'ken-burns': {
          '0%': { transform: 'scale(1.12)' },
          '100%': { transform: 'scale(1)' },
        },
      },
      animation: {
        'fade-up': 'fade-up 0.7s cubic-bezier(0.16,1,0.3,1) both',
        'fade-in': 'fade-in 0.3s ease-out both',
        'modal-in': 'modal-in 0.4s cubic-bezier(0.16,1,0.3,1) both',
        'dropdown-in': 'dropdown-in 0.2s cubic-bezier(0.16,1,0.3,1) both',
        'slide-in-right': 'slide-in-right 0.45s cubic-bezier(0.16,1,0.3,1) both',
        float: 'float 6s ease-in-out infinite',
        'float-slow': 'float 9s ease-in-out infinite',
        progress: 'progress 6s linear forwards',
        'ping-slow': 'ping-slow 2.4s cubic-bezier(0,0,0.2,1) infinite',
        'ken-burns': 'ken-burns 7s ease-out forwards',
      },
    },
  },
  plugins: [],
};
