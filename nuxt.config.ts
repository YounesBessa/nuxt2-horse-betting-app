// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: '2026-12-01',

  modules: ['@pinia/nuxt', '@nuxt/eslint'],

  // Everything lives in the browser (localStorage), so the app is a client-side
  // SPA: `nuxt generate` outputs a static site ready for Cloudflare Pages.
  ssr: false,

  css: ['~/assets/css/main.css'],

  nitro: {
    prerender: {
      routes: [
        '/',
        '/poney',
        '/poney/add',
        '/pari/add',
        '/pari/list',
        '/course',
      ],
    },
  },

  app: {
    head: {
      title: 'Paris Poneys',
      htmlAttrs: {
        lang: 'fr',
      },
      meta: [
        { charset: 'utf-8' },
        { name: 'viewport', content: 'width=device-width, initial-scale=1' },
        {
          name: 'description',
          content:
            'Paris hippiques fictifs sur des poneys : cotes, mises, courses et solde.',
        },
        { name: 'format-detection', content: 'telephone=no' },
      ],
      link: [{ rel: 'icon', type: 'image/x-icon', href: '/favicon.ico' }],
    },
  },

  typescript: {
    strict: true,
  },
})
