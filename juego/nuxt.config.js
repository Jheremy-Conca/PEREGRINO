// Nuxt 3 en modo SPA (sin servidor): el juego corre en el navegador con Phaser 3.
// Para GitHub Pages el sitio vive en /PEREGRINO/ (se cambia con NUXT_APP_BASE_URL).
const base = process.env.NUXT_APP_BASE_URL || '/'

export default defineNuxtConfig({
  compatibilityDate: '2025-01-01',
  ssr: false,
  devtools: { enabled: false },
  modules: ['@vite-pwa/nuxt'],
  css: ['@fontsource/press-start-2p/index.css', '~/assets/css/estilo.css'],
  app: {
    baseURL: base,
    head: {
      htmlAttrs: { lang: 'es' },
      title: 'El Peregrino · Las 28 creencias en un juego',
      meta: [
        { name: 'viewport', content: 'width=device-width, initial-scale=1, viewport-fit=cover' },
        { name: 'description', content: 'Juego pixel art para aprender las 28 creencias fundamentales y otros libros con la Biblia: lee el pergamino, responde y vence a los jefes. Versión beta.' },
        { name: 'theme-color', content: '#1b1630' },
        { property: 'og:type', content: 'website' },
        { property: 'og:title', content: 'El Peregrino · Las 28 creencias en un juego' },
        { property: 'og:description', content: 'Lee el pergamino, responde y vence a los jefes. Juego pixel art para aprender con la Biblia. Versión beta.' },
        { property: 'og:url', content: 'https://jheremy-conca.github.io/PEREGRINO/' },
        { property: 'og:image', content: 'https://jheremy-conca.github.io/PEREGRINO/img/portada.png' },
        { property: 'og:image:width', content: '1200' },
        { property: 'og:image:height', content: '630' },
        { name: 'twitter:card', content: 'summary_large_image' },
        { name: 'mobile-web-app-capable', content: 'yes' },
        { name: 'apple-mobile-web-app-capable', content: 'yes' },
        { name: 'apple-mobile-web-app-status-bar-style', content: 'black-translucent' }
      ],
      link: [
        { rel: 'icon', type: 'image/png', href: base + 'img/icono.png' },
        { rel: 'apple-touch-icon', href: base + 'img/icono-192.png' }
      ]
    }
  },
  nitro: { preset: 'static', prerender: { routes: ['/'] } },
  // Phaser y el contenido de cada libro van en archivos propios: uno solo pasaba de 2 MiB y el service worker no lo precargaba
  vite: { build: { rollupOptions: { output: { manualChunks: id => {
    if (id.includes('node_modules/phaser')) return 'phaser'
    const m = id.match(/game\/libros\/([a-z]+)\/unidad-/)
    return m ? 'libro-' + m[1] : undefined
  } } } } },
  // PWA: instalable y con el juego guardado para jugar sin conexión.
  pwa: {
    registerType: 'autoUpdate',
    manifest: {
      name: 'El Peregrino',
      short_name: 'Peregrino',
      description: 'Aprende con la Biblia: pergaminos, retos y jefes en pixel art.',
      lang: 'es',
      theme_color: '#1b1630',
      background_color: '#1b1630',
      display: 'standalone',
      orientation: 'portrait',
      start_url: base,
      scope: base,
      icons: [
        { src: 'img/icono-192.png', sizes: '192x192', type: 'image/png' },
        { src: 'img/icono-512.png', sizes: '512x512', type: 'image/png' },
        { src: 'img/icono-maskable-512.png', sizes: '512x512', type: 'image/png', purpose: 'maskable' }
      ]
    },
    workbox: {
      navigateFallback: base,
      globPatterns: ['**/*.{js,css,html,png,woff2,woff,ico,svg}'],
      globIgnores: ['**/200.html', '**/404.html'],
      cleanupOutdatedCaches: true,
      maximumFileSizeToCacheInBytes: 6 * 1024 * 1024
    },
    client: { installPrompt: true },
    devOptions: { enabled: false }
  }
})
