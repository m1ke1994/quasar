/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './index.html',
    './src/**/*.{vue,js,ts,jsx,tsx}',
    // если есть файлы в /src-pwa, /src-ssr и т.п., добавь их тоже
  ],
  theme: {
    extend: {},
  },
  darkMode: 'class', // будем управлять тёмной темой через класс
  plugins: [],
}
