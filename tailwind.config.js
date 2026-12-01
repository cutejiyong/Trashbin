/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./index.html'],
  theme: {
    extend: {
      colors: {
        bg: '#0E0B09',
        card: '#17120F',
        muted: '#221B16',
        line: '#3A2E26',
        cream: '#F5EDE3',
        sand: '#BFAF9F',
        ember: { DEFAULT: '#E0954A', deep: '#B4632A', ink: '#1A0F07' },
      },
      fontFamily: {
        display: ['"Playfair Display"', '"Noto Serif KR"', 'serif'],
        serifkr: ['"Noto Serif KR"', 'serif'],
        sans: ['Karla', '"Noto Sans KR"', 'system-ui', 'sans-serif'],
      },
    },
  },
};
