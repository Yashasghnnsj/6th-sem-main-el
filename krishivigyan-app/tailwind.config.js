export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        primary: '#1B5E20',
        'primary-light': '#2E7D32',
        'primary-dark': '#0D3310',
        accent: '#84CC16',
        secondary: '#D4A017',
        background: '#FAF9F6',
        surface: 'rgba(255, 255, 255, 0.7)',
      },
      fontFamily: {
        serif: ['Georgia', 'Cambria', '"Times New Roman"', 'Times', 'serif'],
      },
      borderRadius: {
        '2xl': '1rem',
        '3xl': '1.5rem',
        '4xl': '2rem',
      },
    },
  },
  plugins: [],
};
