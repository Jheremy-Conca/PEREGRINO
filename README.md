# El Peregrino

Juego de aventura en pixel art, hecho con Phaser 3, para estudiar a fondo la doctrina adventista y los libros de Elena G. de White. No es un cuestionario: cada nivel pide leer, razonar y defender lo leído frente a un jefe que representa una mentira.

**Jugar:** https://jheremy-conca.github.io/PEREGRINO/ (se instala como app desde el navegador del móvil y funciona sin conexión).

<p align="center">
  <img src="docs/img/inicio.png" width="190" alt="Pantalla de inicio">
  <img src="docs/img/biblioteca.png" width="190" alt="Biblioteca de libros">
  <img src="docs/img/batalla.png" width="190" alt="Batalla contra un jefe">
  <img src="docs/img/sion.png" width="190" alt="Ciudad de Sion">
</p>

## Idea

- **Esfuerzo, no adivinar.** Las preguntas dependen de un detalle del pasaje. Si se resuelve descartando opciones, está mal escrita.
- **Sin monedas por responder.** Se gana **Luz** leyendo el pergamino antes de contestar y completando niveles. La Luz se gasta en pistas.
- **Dificultad progresiva.** Cada unidad tiene 4 niveles: Básico, Intermedio, Profundo y Maestro (este último pide defender la creencia frente a objeciones).
- **Pensado para adultos.** El contenido no se suaviza: los jefes son mentiras, falsos dioses y antagonistas bíblicos reales.

## Cómo se juega

Biblioteca → Libro → Unidad → Nivel → 5 retos y un jefe.

1. Eliges un libro en la **Biblioteca** (se muestra de a 4 libros por página, con botones `<` y `>`) y una unidad (creencia o capítulo).
2. Eliges un **personaje**. Cada uno tiene una habilidad que usa una vez por nivel (pista, golpe fuerte, escudo, +2 vidas, +15 de Luz…).
3. En el **mapa** de la unidad tocas un nivel y caminas hasta él. Entre niveles hay un **camino** con un evento (un caminante, una bifurcación con riesgo o una carrera).
4. En la **batalla** contestas 5 retos. Cada acierto hiere al jefe y cada error cuesta una vida. Tras responder se muestra la referencia bíblica y una explicación.
5. Al vencer al jefe, ganas de 1 a 5 estrellas, avanzas y puedes **desbloquear un personaje** nuevo.

<p align="center">
  <img src="docs/img/unidades.png" width="190" alt="Las 28 creencias">
  <img src="docs/img/personajes.png" width="190" alt="Selección de personaje">
  <img src="docs/img/camino.png" width="190" alt="El camino se divide">
  <img src="docs/img/explicacion.png" width="190" alt="Explicación tras responder">
</p>

### Variedad de retos

Opción múltiple, **ordenar** los pasos de un argumento, **unir pares** (4 elementos con su significado), **completar** un versículo, **¿quién lo dijo?** y el **relámpago** (una afirmación, SÍ o NO en 9 segundos). Los jefes embisten a mitad del combate y hay que esquivarlos. Todo esto se puede desactivar en Ajustes.

### Ciudad de Sion y defensa

Cada unidad completada levanta una pieza en tu **Ciudad de Sion**, organizada en barrios por libro. Con 3 piezas o más se abre **Defender Sion**: oleadas de mentiras avanzan hacia la muralla y colocas tus piezas como defensa, con preguntas entre oleadas.

<p align="center">
  <img src="docs/img/defensa.png" width="190" alt="Defender Sion">
  <img src="docs/img/libro.png" width="190" alt="Libro del Peregrino">
</p>

### Cuenta y progreso en la nube

Opcional: con una cuenta (correo y contraseña, vía Supabase) el progreso se guarda en la nube y se puede continuar en otro dispositivo. Nunca se pierde progreso: se une lo del dispositivo con lo de la nube, quedándose con las mayores estrellas por nivel. Sin configurar Supabase el juego funciona igual y no aparece el botón CUENTA. Pasos de configuración y SQL en [docs/nube-supabase.md](docs/nube-supabase.md).

### Libro del Peregrino y el Juicio

El **Libro del Peregrino** guarda lo que descubres: héroes, jefes transformados, personas, dioses falsos, parábolas y mentiras. **El Juicio** es un examen mixto con preguntas de las unidades que ya completaste, uno por libro. **El Gran Juicio** mezcla las preguntas de todos los libros (se abre con 4 unidades completas de cualquier libro, repartidas parejo entre libros).

## Libros

| Libro | Unidades | Estado |
|---|---|---|
| Las 28 creencias | 28 | completo |
| El camino a Cristo | 13 | completo |
| El Deseado de todas las gentes | 87 de 87 capítulos | completo |
| El conflicto de los siglos | 43 de 43 capítulos | completo |
| Patriarcas y profetas | 73 de 73 capítulos | completo |
| Los hechos de los apóstoles | 58 de 58 capítulos | completo |
| Palabras de vida del gran Maestro | 29 de 29 capítulos | completo |

Jesús acompaña como guía: sus palabras (RV1909) aparecen al empezar cada capítulo de *El Deseado* y al ganar una unidad o un Juicio.

Hoy hay 342 personajes (4 iniciales, entre ellos Jesús, el resto se desbloquea jugando; algunos son jefes que se transforman al ser vencidos) y unos 6 600 retos en 331 unidades de 7 libros.

**Derechos de autor.** El texto bíblico es Reina-Valera 1909 (dominio público). Los libros de Elena G. de White **no se copian**: las preguntas y los pergaminos son paráfrasis propias con la referencia del capítulo. Los PDF de los libros no están en el repositorio y no deben subirse (`*.pdf` está en `.gitignore`).

## Tecnología

- **Nuxt 3** (`ssr: false`, sitio estático) + **Phaser 3.80** + **PWA** (`@vite-pwa/nuxt`).
- JavaScript puro, sin TypeScript. Los dibujos de héroes y jefes se pintan por código (`arte_heroes.js`, `arte_jefes.js`); la música y los efectos se generan con WebAudio.
- Letra *Press Start 2P* con una variante propia que dibuja las mayúsculas con tilde (`herramientas/fuente_tildes.py`).
- Progreso guardado en el navegador (`localStorage`); con cuenta opcional se sincroniza en la nube (Supabase).
- Publicación automática en GitHub Pages con `.github/workflows/publicar.yml`.

## Estructura

```
contenido/            Contenido del juego (la fuente de verdad)
  libros.json           Catálogo de libros
  libros/<libro>/unidades.json   Unidades, niveles, jefes, retos
  biblia/rv1909.json    Biblia RV1909
juego/                Aplicación Nuxt + Phaser
  game/escenas/         Pantallas: inicio, biblioteca, mapa, camino, batalla, defensa, sion, libro…
  game/libros/          Unidades en JS (generadas, no editar a mano)
  game/personajes.js    Héroes y reglas de desbloqueo
herramientas/         Scripts de Python para el contenido
docs/                 Diseño, notas por libro e imágenes de este README
prototipo/            Prototipo antiguo, congelado
CONTEXTO.md           Decisiones y estado detallado del proyecto
CREDITS.md            Licencias y créditos
```

## Desarrollo

```bash
cd juego
npm install
npm run dev                                       # http://localhost:3000
NUXT_APP_BASE_URL=/PEREGRINO/ npx nuxt generate   # como en GitHub Pages
npx eslint game                                   # revisar el código
```

## Añadir o cambiar contenido

1. Edita `contenido/libros/<libro>/unidades.json`.
2. Revisa las reglas de calidad (4 niveles × 5 retos, un solo reto de ordenar por nivel y como máximo un unir pares, respuestas y enunciados con límite de largo, referencias bíblicas reales y sin repetir):

   ```bash
   python3 herramientas/revisar_unidad.py dtg
   ```

3. Regenera los módulos del juego:

   ```bash
   python3 herramientas/generar_unidades.py dtg
   ```

4. Compila y prueba. Un libro nuevo se registra en `contenido/libros.json`.

Para buscar el texto de un versículo: `python3 herramientas/texto_biblico.py "Juan 3:16"`.

## Estado y pendientes

- Probar en un móvil real: saltos, esquivar, tamaños de letra.
- Próximos libros: *Profetas y reyes* (Atalía, Senaquerib) u otro; antagonistas sin historia propia: Nimrod, los hermanos de José, Abimelec y Tobías.
- Más diseños de jefes: cada jefe tiene un diseño propio (silueta distinta, no solo otro color). `herramientas/jefes_unicos.py` rehace cualquier jefe repetido con una silueta a mano (`siluetas.py`, 33 diseños) o un monstruo armado con piezas (`monstruos.py` (relleno) y `herramientas/dibujos/*.txt` (un dibujo a mano por jefe, según su nombre y capítulo; `cercanos.py` lista siluetas parecidas)); se puede dibujar a mano cualquiera que se quiera mejorar.
- Cuentas y progreso en la nube (Supabase). App nativa: proyecto Android listo (`docs/app-android.md`), falta probarla en un celular real.

Detalle completo en [`CONTEXTO.md`](CONTEXTO.md).

## Créditos

Ver [`CREDITS.md`](CREDITS.md). Autor: Jh.
