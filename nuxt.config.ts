import tailwindcss from '@tailwindcss/vite'

export default defineNuxtConfig({
  compatibilityDate: '2026-10-01',
  ssr: true,
  modules: ['@nuxt/eslint'],
  css: ['~/assets/css/main.css'],
  vite: {
    plugins: [tailwindcss()],
  },
  nitro: {
    prerender: {
      // 未移植ページへのリンクを辿ると 404 で generate が失敗するため、リンクは辿らない。
      // 存在するページは modules/prerender-pages.ts が routes に追加する
      crawlLinks: false,
      routes: ['/'],
    },
  },
  app: {
    head: {
      title: 'roudainet',
      htmlAttrs: { lang: 'ja' },
      meta: [
        { charset: 'utf-8' },
        { name: 'viewport', content: 'width=device-width, initial-scale=1' },
        { name: 'description', content: 'roudai.net' },
        { name: 'format-detection', content: 'telephone=no' },
      ],
      link: [{ rel: 'icon', type: 'image/x-icon', href: '/favicon.ico' }],
      script: [
        // アクセス解析(Cloudflare Web Analytics)。Cookie を使わない。トークンは HTML に出る公開の値
        {
          src: 'https://static.cloudflareinsights.com/beacon.min.js',
          defer: true,
          'data-cf-beacon': '{"token": "1053310c9ec24adea878c0b840a20465"}',
        },
      ],
    },
  },
})
