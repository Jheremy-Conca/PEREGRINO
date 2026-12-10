# El Peregrino — juego (Nuxt 3 + Phaser 3 + PWA)

```bash
cd juego
npm install
npm run dev        # desarrollo en http://localhost:3000
npm run generate   # sitio estático en .output/public
NUXT_APP_BASE_URL=/PEREGRINO/ npm run generate   # como en GitHub Pages
```

- `pages/index.vue` monta Phaser en un `div`; `game/main.js` crea el juego.
- `game/` = código del juego (módulos ES): `base.js`, `escenas/`, `libros/` (generado).
- Contenido: `../contenido/`. Para regenerar las unidades: `python3 ../herramientas/generar_unidades.py [libro] [N]` (escribe en `game/libros/`).
- PWA: `@vite-pwa/nuxt` (manifest + service worker, instalable y offline). Iconos en `public/img/`.
- `../prototipo/` es el prototipo antiguo, congelado; se publica en `/prototipo/` como respaldo.
