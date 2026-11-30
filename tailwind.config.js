/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          50: '#f4fbe9',
          100: '#e5f6cd',
          200: '#cbedaa',
          300: '#aae17e',
          400: '#8bd258',
          500: '#7cc242', // Logo Green
          600: '#5ca22d',
          700: '#467d24',
          800: '#386320',
          900: '#30521e',
          950: '#182d0d',
        },
        navy: {
          50: '#F2F4F7', // Light Grey
          100: '#e6e9f0',
          200: '#cdd3e1',
          300: '#b4bdd2',
          400: '#7D8794', // Steel Grey
          500: '#64728b',
          600: '#4b5569',
          700: '#323946',
          800: '#191c23',
          900: '#0B1D36', // Deep Navy
          950: '#050e1b',
        },
        accent: {
          400: '#8ed155',
          500: '#7CC242', // Energy Green
          600: '#6ab031',
        },
        teal: {
          500: '#0096A6', // Industrial Teal
        },
        // Corporate blue (from logo #1E4FA1) - primary for light, industrial UI
        primary: {
          50: '#eef3fb',
          100: '#d8e4f6',
          200: '#b3c9ec',
          300: '#82a6de',
          400: '#4f7fca',
          500: '#2c63b6',
          600: '#1E4FA1',
          700: '#183f82',
          800: '#153468',
          900: '#0f2649',
        },
        // Neutral text + surface scale for light pages
        ink: {
          900: '#0f1b2d',
          700: '#2e3a4d',
          500: '#566275',
          400: '#7a8597',
        },
        surface: {
          DEFAULT: '#ffffff',
          muted: '#f4f6f9',
          line: '#e3e8ef',
        },
      },
      // One easing curve for every transition (no browser-default ease)
      transitionTimingFunction: {
        DEFAULT: 'cubic-bezier(0.22, 1, 0.36, 1)',
      },
      transitionDuration: {
        DEFAULT: '200ms',
      },
      boxShadow: {
        card: '0 1px 2px rgba(15,27,45,0.04), 0 4px 16px rgba(15,27,45,0.06)',
        'card-hover': '0 2px 4px rgba(15,27,45,0.06), 0 12px 32px rgba(15,27,45,0.12)',
      },
      fontFamily: {
        sans: ['Satoshi', 'system-ui', 'sans-serif'],
        heading: ['Satoshi', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
