/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        'brand-green': '#83bd81',
        'brand-green-dark': '#6aab68',
        'brand-green-light': '#a8d4a6',
        'brand-green-pale': '#eef6ed',
        'brand-dark': '#404e5e',
        'brand-dark2': '#2e3a47',
        'brand-bg': '#f8faf7',
        'brand-bg2': '#eef4ed',
        'brand-text': '#1e2b38',
        'brand-text2': '#5a6b7a',
        'brand-border': '#d4e5d3',
      },
      fontFamily: {
        inter: ['var(--font-inter)', 'system-ui', 'sans-serif'],
      },
      animation: {
        'fade-in': 'fadeIn 0.6s ease-out forwards',
        'slide-up': 'slideUp 0.5s ease-out forwards',
        'pleat': 'pleat 3s ease-in-out infinite',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { opacity: '0', transform: 'translateY(20px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        pleat: {
          '0%, 100%': { transform: 'scaleY(1)' },
          '50%': { transform: 'scaleY(0.97)' },
        },
      },
    },
  },
  plugins: [],
}
