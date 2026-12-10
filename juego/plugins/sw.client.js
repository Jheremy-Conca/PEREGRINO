// Registra el service worker (lo genera @vite-pwa/nuxt en /sw.js) para que el juego
// funcione sin conexión. Se hace a mano porque el registro automático del módulo
// no se activaba en modo SPA.
export default defineNuxtPlugin(() => {
  if (import.meta.dev || !('serviceWorker' in navigator)) return
  const base = useRuntimeConfig().app.baseURL
  const registrar = () => navigator.serviceWorker.register(base + 'sw.js', { scope: base }).catch((e) => console.warn('SW no registrado', e))
  if (document.readyState === 'complete') registrar()
  else window.addEventListener('load', registrar)
})
