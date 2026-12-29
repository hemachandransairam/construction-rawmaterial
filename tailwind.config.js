/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        brand: {
          blue: '#0B2D86',
          'blue-dark': '#071E5C',
          'blue-light': '#1849C6',
          navy: '#071A4B',
          red: '#E11D24',
          'red-dark': '#BE141A',
          yellow: '#FEBF03',
          'yellow-hover': '#E5AB00',
          sky: '#1EA1F2',
          'sky-soft': '#E3F4FF',
          surface: '#F7FAFF',
        },
      },
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', 'Inter', 'system-ui', 'sans-serif'],
        display: ['"Outfit"', '"Plus Jakarta Sans"', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        card: '0 4px 24px -4px rgba(7, 26, 75, 0.09)',
        'card-hover': '0 16px 40px -8px rgba(11, 45, 134, 0.18)',
        yellow: '0 8px 24px -4px rgba(254, 191, 3, 0.38)',
        red: '0 8px 24px -4px rgba(225, 29, 36, 0.30)',
      },
    },
  },
  plugins: [],
};
