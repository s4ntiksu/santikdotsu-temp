/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './src/**/*.{astro,html,js,jsx,ts,tsx,svelte,vue}', // Укажите пути к вашим файлам
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'sans-serif'], // Добавьте Inter в sans
      },
    },
  },
  plugins: [
    require('tailwindcss-font-inter'), // Добавьте плагин `tailwindcss-font-inter`
  ],
}