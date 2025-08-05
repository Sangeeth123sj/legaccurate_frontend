// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: '2024-11-01',
  devtools: { enabled: true },
  modules: [
    '@nuxtjs/tailwindcss',
    '@pinia/nuxt',
  ],

  runtimeConfig: {
    public: {
      apiBaseUrl: process.env.API_BASE_URL || 'https://auralis.everifyme.com/api'
    }
  },

  app: {
    head: {
      title: 'Auralis',
      link: [
        { rel: 'icon', type: 'image/webp', href: '' }
      ],
    }
  },
})
