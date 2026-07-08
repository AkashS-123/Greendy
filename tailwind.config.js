/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        brand: {
          50: '#eefdf5',
          100: '#d7f8e4',
          200: '#b1efc9',
          300: '#7ee2a8',
          400: '#45cd80',
          500: '#1fb865',
          600: '#149652',
          700: '#127743',
          800: '#125e38',
          900: '#104e2f',
        },
        ink: {
          900: '#0c1310',
          800: '#111b16',
          700: '#16211b',
        },
      },
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        display: ['"Plus Jakarta Sans"', 'ui-sans-serif', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        soft: '0 20px 45px -20px rgba(16, 78, 47, 0.25)',
        card: '0 10px 30px -12px rgba(15, 23, 22, 0.12)',
      },
      borderRadius: {
        xl2: '1.25rem',
      },
      backgroundImage: {
        'grid-light':
          'radial-gradient(circle at 1px 1px, rgba(15,23,22,0.06) 1px, transparent 0)',
        'grid-dark':
          'radial-gradient(circle at 1px 1px, rgba(255,255,255,0.06) 1px, transparent 0)',
      },
    },
  },
  plugins: [],
}
