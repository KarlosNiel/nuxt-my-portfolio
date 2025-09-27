/** @type {import('tailwindcss').Config} */
export default {
  content: [
    './app.vue',
    './app/components/**/*.{vue,js,ts}',
    './layouts/**/*.vue',
    './pages/**/*.vue',
    './plugins/**/*.{js,ts}',
    './composables/**/*.{js,ts}',
    './utils/**/*.{js,ts}',
  ],
  theme: {
    extend: {
      colors: {
        primary: '#2B0F17',

      }
    },
  },
  plugins: [],
}
