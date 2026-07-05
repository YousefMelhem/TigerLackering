export default defineNuxtConfig({
  compatibilityDate: '2024-11-01',
  devtools: { enabled: true },
  modules: ['@nuxtjs/tailwindcss', '@pinia/nuxt'],
  css: ['~/assets/css/main.css'],
  runtimeConfig: {
    trafikverketApiKey: process.env.TRAFIKVERKET_API_KEY,
    trafikverketApiBaseUrl: process.env.TRAFIKVERKET_API_BASE_URL || 'https://api.trafikinfo.trafikverket.se/v2/data.json'
  },
  app: {
    head: {
      title: 'Precision Lackcenter',
      htmlAttrs: { lang: 'sv' },
      link: [
        { rel: 'preconnect', href: 'https://fonts.googleapis.com' },
        { rel: 'preconnect', href: 'https://fonts.gstatic.com', crossorigin: '' },
        {
          rel: 'stylesheet',
          href: 'https://fonts.googleapis.com/css2?family=Hanken+Grotesk:wght@400;500;600;700;800&family=Share+Tech+Mono&display=swap'
        }
      ]
    }
  }
})
