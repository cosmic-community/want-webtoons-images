/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './app/**/*.{js,ts,jsx,tsx}',
    './components/**/*.{js,ts,jsx,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        ink: {
          50: '#f6f6f7',
          100: '#e2e3e6',
          200: '#c4c6cc',
          300: '#9ea1ab',
          400: '#797d8a',
          500: '#5f636f',
          600: '#4b4e58',
          700: '#3d3f47',
          800: '#33343a',
          900: '#1a1b1f',
          950: '#0e0f12',
        },
        accent: {
          DEFAULT: '#7c5cff',
          hover: '#6a48f0',
          light: '#a48fff',
        },
      },
      fontFamily: {
        sans: ['Inter', 'ui-sans-serif', 'system-ui', '-apple-system', 'BlinkMacSystemFont', 'sans-serif'],
      },
    },
  },
  plugins: [],
}