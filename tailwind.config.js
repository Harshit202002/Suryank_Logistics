/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        teal: {
          DEFAULT: '#0F172A',
          400: '#334155',
          500: '#1E293B',
          600: '#0F172A',
        },
        primary: {
          DEFAULT: '#0F172A',
          50: '#F8FAFC',
          100: '#F1F5F9',
          400: '#64748B',
          500: '#334155',
          600: '#1E293B',
          700: '#0F172A',
          800: '#020617',
        },
        accent: {
          DEFAULT: '#E5252A',
          600: '#E5252A',
          700: '#B91C1C',
        },
        orange: {
          DEFAULT: '#0F172A',
          400: '#334155',
          700: '#020617',
        },
        ember: '#0F172A',
        ink: '#0F172A',
        muted: '#64748B',
        line: '#E2E8F0',
        canvas: '#FFFFFF',
        mist: '#94A3B8',
        frost: '#CBD5E1',
      },
      fontFamily: {
        sans: ['var(--font-inter)', 'system-ui', '-apple-system', 'BlinkMacSystemFont', 'Segoe UI', 'Roboto', 'sans-serif'],
        display: ['var(--font-inter)', 'system-ui', '-apple-system', 'BlinkMacSystemFont', 'Segoe UI', 'Roboto', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
