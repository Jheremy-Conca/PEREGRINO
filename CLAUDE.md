# Reglas del repositorio

Proyecto «El Peregrino»: juego pixel-art en Phaser 3 + Nuxt 3. Lee `CONTEXTO.md` y `README.md` antes de empezar.
Autor: Jheremy (junior; usa Vue 3/Nuxt, Node+Express, Supabase; no usa TypeScript ni Angular). Responder en español y directo.

## Commits y ramas
- Antes de commitear: `git config user.name "Jheremy William"` y `git config user.email "concajheremy@gmail.com"`.
- Los commits van a nombre del autor. No añadir líneas `Co-Authored-By`, `*-Session` ni ninguna otra de atribución a una IA.
- Trabajar y subir directamente a `main` (`git push origin HEAD:main`). No crear ramas nuevas (ni las que sugiera el entorno).
- No crear pull requests salvo petición expresa. No añadir pies de «generado con…» en PR ni comentarios.
- No nombrar a la herramienta de IA ni a su empresa en archivos, comentarios, README ni documentación.
  Antes de commitear, buscar esos dos nombres (sin distinguir mayúsculas) en `README.md`, `CONTEXTO.md`, `docs`, `contenido`, `herramientas`, `juego/game` y `.github`; no debe haber resultados.

## Contenido
- Público adulto adventista: no minimizar ni omitir doctrinas. El libro de doctrinas ya pasó filtros; no preguntar si se debe decidir.
- No copiar texto de E. G. de White al repositorio: preguntas y pergaminos son paráfrasis propia con `referencia`. Biblia en RV1909.
- Nunca commitear PDFs de libros (`*.pdf` está en `.gitignore`).

## Flujo
- Contenido: `contenido/libros/<libro>/unidades.json` → `python3 herramientas/generar_unidades.py <libro>` → `python3 herramientas/revisar_unidad.py <libro>`.
- Comprobar: `cd juego && npx eslint game` y `NUXT_APP_BASE_URL=/PEREGRINO/ npx nuxt generate`.
- Tras ejecutar `herramientas/jefes_unicos.py`, restaurar `contenido/libros/creencias/unidades.json` con `git checkout` (reescribe dos jefes).
- El despliegue (`.github/workflows/publicar.yml`) corre al subir a `main`; si `deploy-pages` falla, relanzar el workflow.
- Nunca poner la clave `service_role` de Supabase en el juego; solo la `anon` (ver `docs/nube-supabase.md`).
