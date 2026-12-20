/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        coral: { DEFAULT: '#F6A6A1', deep: '#E8766E', orange: '#F08A4B' },
        butter: '#F6CD72',
        sage: { DEFAULT: '#A8C9A5', deep: '#6FA06B' },
        lavender: { DEFAULT: '#B9A8E8', deep: '#7B62C9' },
        sky: { DEFAULT: '#91C9D5', deep: '#3F8FB5' },
        cream: '#F5EBDD',
        charcoal: '#30352F',
      },
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', 'system-ui', 'sans-serif'],
        display: ['"Fraunces"', 'Georgia', 'serif'],
      },
      boxShadow: {
        soft: '0 10px 30px -12px rgba(48,53,47,0.25)',
        pop: '0 16px 0 -8px rgba(48,53,47,0.12), 0 20px 40px -16px rgba(48,53,47,0.25)',
      },
      keyframes: {
        float: {
          '0%,100%': { transform: 'translateY(0) rotate(0deg)' },
          '50%': { transform: 'translateY(-14px) rotate(3deg)' },
        },
        floatSlow: {
          '0%,100%': { transform: 'translateY(0) translateX(0)' },
          '50%': { transform: 'translateY(10px) translateX(8px)' },
        },
        slideIn: {
          '0%': { opacity: '0', transform: 'translateX(24px)' },
          '100%': { opacity: '1', transform: 'translateX(0)' },
        },
        slideInBack: {
          '0%': { opacity: '0', transform: 'translateX(-24px)' },
          '100%': { opacity: '1', transform: 'translateX(0)' },
        },
        pop: {
          '0%': { opacity: '0', transform: 'scale(.92)' },
          '100%': { opacity: '1', transform: 'scale(1)' },
        },
        fadeUp: {
          '0%': { opacity: '0', transform: 'translateY(16px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
      },
      animation: {
        float: 'float 6s ease-in-out infinite',
        floatSlow: 'floatSlow 9s ease-in-out infinite',
        slideIn: 'slideIn .35s ease-out both',
        slideInBack: 'slideInBack .35s ease-out both',
        pop: 'pop .3s ease-out both',
        fadeUp: 'fadeUp .6s ease-out both',
      },
    },
  },
  plugins: [],
};
