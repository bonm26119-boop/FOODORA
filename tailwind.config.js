/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        forest: {
          DEFAULT: '#173D32',
          50: '#EEF5F2',
          100: '#D4E6DF',
          200: '#A9CDC0',
          300: '#78B09D',
          400: '#498E77',
          500: '#2A6D57',
          600: '#1F5544',
          700: '#173D32',
          800: '#112E25',
          900: '#0B1F19',
        },
        spice: {
          DEFAULT: '#E98236',
          50: '#FDF4EC',
          100: '#FAE4D1',
          200: '#F5C7A2',
          300: '#F0A46C',
          400: '#E98236',
          500: '#D96B1E',
          600: '#B55314',
          700: '#8F3F12',
          800: '#6E3112',
          900: '#532610',
        },
        injera: {
          DEFAULT: '#F7F1E5',
          50: '#FDFBF7',
          100: '#F7F1E5',
          200: '#EDE2CB',
          300: '#DFCEA9',
          400: '#CEB482',
        },
        charcoal: {
          DEFAULT: '#292923',
          50: '#F5F5F3',
          100: '#E6E6E1',
          200: '#C9C9C0',
          300: '#A3A396',
          400: '#7C7C6E',
          500: '#59594D',
          600: '#424239',
          700: '#292923',
          800: '#1D1D18',
          900: '#12120F',
        },
      },
      fontFamily: {
        display: ['"Outfit"', 'system-ui', 'sans-serif'],
        sans: ['"Plus Jakarta Sans"', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        soft: '0 10px 30px -10px rgba(23, 61, 50, 0.12)',
        elevated: '0 20px 50px -15px rgba(23, 61, 50, 0.22)',
        spice: '0 12px 28px -8px rgba(233, 130, 54, 0.35)',
      },
      keyframes: {
        floatSlow: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-6px)' },
        },
        fadeUp: {
          '0%': { opacity: '0', transform: 'translateY(14px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
      },
      animation: {
        'float-slow': 'floatSlow 5s ease-in-out infinite',
        'fade-up': 'fadeUp 0.6s ease-out forwards',
      },
    },
  },
  plugins: [],
};
