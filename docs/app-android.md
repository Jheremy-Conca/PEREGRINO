# App Android (Capacitor)

El juego se empaqueta como app nativa con Capacitor. La carpeta `juego/android/` es el proyecto de Android Studio; el contenido web sale de `nuxt generate`.

## Flujo
1. `cd juego && npm install`
2. `npm run app:sync` — genera el sitio con base `/` (no `/PEREGRINO/`) y lo copia a `android/app/src/main/assets/public`.
3. `npm run app:abrir` — abre el proyecto en Android Studio (necesita Android Studio y el SDK; no se puede en la nube).
4. En Android Studio: conectar el celular con depuración USB y pulsar Run. Para publicar: Build → Generate Signed Bundle.

## Datos
- `appId`: `com.elperegrino.app` (se cambia en `capacitor.config.json` **antes** de publicar en Play Store; después ya no).
- Ícono y pantalla de carga: reemplazar los de `android/app/src/main/res/` (o usar `@capacitor/assets`).
- Cada vez que cambie el juego, repetir `npm run app:sync`.

## Pendiente
- Probar en un celular real (rendimiento, audio, tamaño de pantalla).
- Firmar y subir a Play Store; versión iOS requiere Mac (`@capacitor/ios`).
