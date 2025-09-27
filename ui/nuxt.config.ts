// https://nuxt.com/docs/api/configuration/nuxt-config
import tailwindcss from '@tailwindcss/vite'

export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  devtools: { enabled: true },
  modules: ['@nuxt/ui', '@nuxtjs/i18n'],
  css: ['@/assets/css/main.css'],
  vite: {
    plugins: [
      tailwindcss(),
    ]
  },
  i18n: {
    locales: [
      { code: 'en', language: 'en-US' },
      { code: 'pt-br', language: 'pt-BR'}
    ],
    defaultLocale: 'en'
  }
})