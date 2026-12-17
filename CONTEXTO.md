# CONTEXTO DEL PROYECTO: El Peregrino (28 creencias)

Actualizado: 7 de diciembre de 2026. Este archivo resume todo lo decidido y construido para poder continuar el proyecto en cualquier momento. Donde difiera de `GAME_DESIGN.md`, **manda este archivo** (ver sección 9).

## 1. Qué es

Juego de aventura retro (pixel art, estilo Zelda/RPG) para aprender a fondo las 28 creencias fundamentales adventistas, con esfuerzo real y no con trivia. Web y móvil (PWA). Cada creencia es como un "libro" del que se exprime todo el contenido. A futuro se agregarán otros libros como "Mundos" (El conflicto de los siglos, El deseado de todas las gentes).

Autor: Jh (desarrollador junior). Stack que domina: Vue 3 / Nuxt, Node + Express, Supabase (Postgres). **No usa TypeScript ni Angular.** Trabaja en español; prefiere comunicación directa y eficiente.

## 2. Principios de diseño (lo que el autor pidió)

1. **Esfuerzo, no adivinar.** Si una pregunta se resuelve razonando y descartando, está mal. Debe depender de un detalle del pasaje.
2. **Profundidad progresiva** dentro de cada creencia: básico, intermedio, profundo y maestro.
3. **Dificultad creciente** también entre creencias y regiones.
4. **Didáctico, interactivo y que alimente espiritualmente.**
5. **Innovador**: efectos, jefes que evolucionan, personajes bíblicos, mapa.
6. **Sin monedas por responder** (premiaban adivinar). Se premia investigar.
7. Letra: **pixel (Press Start 2P)**. Se probó una letra serif y el autor prefirió la pixel. Press Start 2P dibuja Á É Í Ó Ú Ü Ñ como minúsculas; por eso el juego usa delante una fuente propia, «Peregrino Tildes» (`prototipo/fuentes/tildes.woff2`, licencia OFL), que solo trae esas mayúsculas con el acento encima. Se genera con `herramientas/fuente_tildes.py`. Cada texto lleva un margen arriba para que Phaser no corte el acento (`PADT` en `js/ui.js`).

## 3. Estructura del juego (vigente)

**Mundo → Creencia (libro) → 4 niveles (nodos del mapa) → 5 retos por nivel + jefe del nivel.**

| Nivel | Enfoque |
|---|---|
| 1 Básico | Qué dice y quién es |
| 2 Intermedio | Carácter, autoridad, verdad |
| 3 Profundo | Interpretación, relación entre textos y personas |
| 4 Maestro | Defender, razonar y aplicar frente a objeciones |

- **Mapa por creencia**: 4 nodos en un camino. El personaje camina hasta el nodo que se toca. Se desbloquean en orden (completar el nivel N abre el N+1). Cada nodo muestra el icono de su jefe.
- **Estrellas 1 a 5 por nivel**: 5 − errores − 1 si usó pista (mínimo 1). Se guardan y se suman en el mapa (máx. 20 por creencia).
- **Jefe**: cada creencia tiene su propio jefe temático, con **4 formas** (una por nivel), cada una más compleja. Al superar el nivel, la forma se rompe en pedazos.
- **Retos**: opción entre 4 respuestas plausibles, u ordenar 4 pasos de un argumento. **Sin verdadero/falso.** Cada reto trae referencia y explicación, que se muestran al responder.
- **Pergamino**: botón "Leer pergamino" con el pasaje del nodo. Las preguntas dependen de detalles del texto. Leer antes de responder da +2 de **Luz**.
- **Error**: repite el nodo (opciones reordenadas) y cuesta 1 vida. 5 vidas por nivel.
- **Luz** (reemplaza las monedas): +2 por leer el pergamino antes de responder, +10 al completar un nivel. Se gasta en pistas (10, 15, 20 y 30 según el nivel). Empieza con 20.
- **Pista gratis** tras 2 errores seguidos en el mismo nodo (dificultad adaptativa).
- **Modo estudio**: sin pérdida de vidas, para repasar con calma.
- **Racha**: 3 aciertos seguidos dan golpe crítico (efecto visual; ya no da recompensa).
- **Habilidades de personaje** (una vez por nivel): Moisés = pista gratis; David = el próximo acierto es crítico; Pedro = escudo contra el próximo error. Los personajes desbloqueables usan estas y dos nuevas (+2 vidas, +15 de Luz): ver «Personajes».
- Habilidades y pista no se usan mientras se muestra la respuesta (bloqueo del turno).

### Personajes
- **Iniciales (3)**: Moisés, David, Pedro. Se descartó guía mayor y aventurero: **solo personajes bíblicos**.
- **Desbloqueables (28 + transformados)**: uno por creencia al completarla (lista en `GAME_DESIGN.md` sección 5). Hechos: 1 Esdras, 2 Juan, 3 Abraham, 4 Juan el Bautista, 5 Bezalel, 6 Job, 7 Adán, 8 Elías, 9 María Magdalena, 10 Zaqueo, 11 Timoteo, 12 Priscila y 13 Daniel (todos aprobados por el autor, 7 dic 2026); 14 Rut (aprobada por el autor, 7 dic 2026); 15 Felipe (aprobado por el autor, 7 dic 2026); 16 María de Betania (aprobada por el autor, 7 dic 2026); 17 Dorcas (aprobada por el autor, 7 dic 2026); 18 Samuel (aprobado por el autor, 7 dic 2026); 19 Josías (aprobado por el autor, 7 dic 2026); 20 Nehemías (aprobado por el autor, 7 dic 2026); 21 Bernabé (aprobado por el autor, 7 dic 2026); 22 José (aprobado por el autor, 7 dic 2026); 23 Ana (aprobada por el autor, 7 dic 2026); 24 Aarón (aprobado por el autor, 7 dic 2026); 25 Enoc (aprobado por el autor, 7 dic 2026); 26 Lázaro (aprobado por el autor, 7 dic 2026); 27 Noé (aprobado por el autor, 7 dic 2026); 28 Isaías (aprobado por el autor, 7 dic 2026).
- **Jefes transformados también se desbloquean** (pedido del autor, 7 dic 2026): al vencer al jefe que se transforma, ese personaje se une al jugador. Hechos: Pablo (vencer a Saulo, creencia 10 nivel 3) , Nabucodonosor (creencia 11 nivel 2) y Naamán (creencia 15 nivel 3).
- **En el prototipo (hecho, 7 dic 2026):** todos los desbloqueados son **jugables**. El selector muestra 3 personajes por página; los bloqueados aparecen como sombra y, al tocarlos, dicen cómo se desbloquean. Al ganar, la pantalla final anuncia «¡Nuevo personaje!». El desbloqueo se calcula con el progreso guardado (`pgs`), así que vale también para partidas anteriores. Lista en `HEROES` (campo `u` = creencia y nivel que lo desbloquean; `tr` = jefe transformado).
- **Habilidades** (una vez por nivel; cada personaje tiene una, elegida por su historia): pista gratis (Moisés, Esdras, María Magdalena, Timoteo, Priscila, Felipe, Samuel, Isaías), golpe fuerte (David, Elías, Pablo, Josías), escudo (Pedro, Abraham, Juan el Bautista, Daniel, Nehemías, José, Aarón, Noé), +2 vidas (Job, Adán, Nabucodonosor, Rut, Naamán, Dorcas, Ana, Lázaro) y +15 de Luz (Juan, Bezalel, Zaqueo, María de Betania, Bernabé, Enoc). +2 vidas y +15 de Luz son nuevas.
- Cada personaje tendrá **ficha**: quién fue, su misión, dato curioso, referencias.
- **Jesús** (14 dic 2026, pedido del autor): ya aparece como personaje jugable desde el inicio (`jes`, primero de la lista, habilidad exclusiva «MI PAZ» (`paz`: cubre el próximo error y recupera 1 vida, una vez por nivel; filtro «PAZ» en la preparación), dibujo con cayado de Buen Pastor y sin aureola), porque es el protagonista de la historia. Antes se había previsto como guía no jugable.
- **Jesús como guía** (14 dic 2026): (1) al pulsar EMPEZAR en un capítulo de *El Deseado* sale una tarjeta con su palabra (una cita en la que habla Jesús, RV1909, una vez por capítulo y sesión); (2) al ganar una unidad (cualquier libro), el Juicio o el Gran Juicio, la celebración final incluye «JESÚS TE DICE» con una cita. Los textos salen de `contenido/biblia/rv1909.json` con `herramientas/generar_jesus.py` → `juego/game/jesus.js` (no editar a mano; para cambiar una cita se edita la lista del script). La lógica está en `juego/game/jesus_ui.js`. La Preparación muestra la tarjeta; la batalla añade la fiesta a `celebrar`. (3) En el **mapa** de cada unidad, Jesús espera junto al nivel 4 (si no juegas con él); al tocarlo repite su palabra de la unidad. (5) **Aspectos de Jesús** (`JESUS_ASPECTOS` en `personajes.js`, no jugables; `aspectoJesus` en `jesus_ui.js`): en los capítulos 74–80 de *El Deseado* (pasión y tumba) su dibujo es una túnica sencilla y sobria, sin cayado, con marco apagado; del 81 al 87 (resurrección y ascensión) lleva túnica blanca con ceñidor dorado y marco luminoso. Se usa en la tarjeta de inicio de capítulo y en la figura del mapa. Sin sangre ni escenas dramatizadas, por reverencia. (4) En el **Libro del Peregrino**, su pergamino (sección Héroes) incluye los siete «Yo soy» de Juan (`JESUS.yosoy`).
- Villanos bíblicos y dioses paganos como enemigos o jefes (Caín, Judas, Satanás/Lucifer, Balaam, Moloc, Nabucodonosor, Baal, etc.): ver `GAME_DESIGN.md` sección 7. **Pedido del autor (7 dic 2026): usar dioses paganos como jefes donde su historia enseñe la creencia.** Plan en `docs/libros/creencias/unidad-08-notas.md`, sección 4.
- **Regla para dioses paganos y antagonistas (aprobada, 7 dic 2026):** solo entran como jefe si un reto de su nivel cuenta su historia y esa historia enseña la creencia.
- **Antagonistas bíblicos (pedido del autor, 7 dic 2026): casi todos ya ubicados** con la misma regla (su historia se cuenta en un reto del nivel; el jefe puede llevar un nombre conceptual, p. ej. «EL HECHICERO» = Elimas, «EL NEGOCIO DE LOS ÍDOLOS» = Demetrio). Sin historia propia en ningún libro todavía: Nimrod, Atalía, Senaquerib, los hermanos de José (solo aparecen como «envidia»), Abimelec y Tobías; los libros actuales no cubren Reyes ni Crónicas, así que Atalía y Senaquerib esperan a un libro como *Profetas y reyes*.
- **Idea del autor: jefes que se transforman.** Algunos antagonistas cambiaron: Saulo terminó siguiendo a Jesús y Nabucodonosor reconoció al Dios verdadero (Dn 4:34-37). Pueden ser jefes que, al ser vencidos, se convierten en aliados. También Manasés (2 Cr 33:12-13). **Hecho en la creencia 10** (Saulo → Pablo) **y en la creencia 11** (Nabucodonosor alaba al Rey del cielo) (campo `"transformacion"` del nivel en el JSON).

### Ciudad de Sion (hecha como pantalla; falta el debilitamiento por repaso)
Cada creencia completada construye una pieza de la ciudad. Las piezas se debilitan si el repaso vence. Piezas hechas: Muralla de la Palabra (1), Puerta de los Tres (2), Fuente del Padre (3), Trono del Cordero (4), Candelabro de Oro (5), Jardín del Edén (6), Casa del Alfarero (7), Torre de la Armería (8), La Tumba Vacía (9), El Manantial Abierto (10), El Árbol Junto a las Aguas (11), La Piedra Angular (12), La Torre del Atalaya (13), La Plaza de las Naciones (14), El Río de la Vida (15), La Mesa de las Bodas (16), El Taller de los Dones (17), La Antorcha en la Oscuridad (18), El Arca del Pacto (19), La Casa de Oración (20), Las Ventanas de los Cielos (21), Las Vestiduras Blancas (22), El Altar Familiar (23), El Altar del Incienso (24), La Trompeta de Dios (25), Las Llaves de la Muerte (26), El Gran Trono Blanco (27), Las Puertas de Perla (28). Hoy el prototipo solo muestra el nombre de la pieza al completar la creencia.

## 4. Estado actual del prototipo

- **Prototipo jugable** (carpeta `prototipo/`, se abre con `prototipo/index.html`).
- **Diseño visual** (pantallas móviles, anterior al prototipo).
- Tecnología del prototipo: Phaser 3.80.1 (CDN), JavaScript sin módulos (scripts normales, funciona abriendo el archivo directamente), sonido generado con WebAudio (música y efectos chiptune), gráficos dibujados en código, progreso en localStorage (`pgs`).
- **Organización en archivos (7 dic 2026, pedido del autor para que ningún archivo se sature):**
  - `contenido/libros/creencias/unidades.json` es la **única fuente del contenido**: retos, fichas, aliado, pieza, nombre corto y también los **dibujos de los jefes** (`dibujo` y `dibujoTransformado` de cada nivel, 14 filas de 18 letras; cada letra es un color de la paleta `BPAL` de `js/graficos.js`).
  - `python3 herramientas/generar_unidades.py` crea `prototipo/js/libros/creencias/unidad-NN.js` (uno por creencia) y actualiza la lista de scripts de `index.html`. Esos archivos no se editan a mano.
  - El código del juego está dividido por tema: `js/base.js` (constantes, sonido, registro de creencias), `js/personajes.js`, `js/graficos.js`, `js/ui.js`, `js/escenas/` (`select.js`, `mapa.js`, `batalla.js`, `libro.js`, `sion.js`) y `js/main.js` (arranque). El orden de carga está en `index.html`.
  - Para publicar el artifact se suben todos los archivos de `prototipo/` con sus rutas.
- **Publicación para jugadores (7 dic 2026, pedido del autor para compartir con amigos):** GitHub Pages, gratis porque el repositorio es público. Dirección: https://jheremy-conca.github.io/PEREGRINO/
  - `.github/workflows/publicar.yml` publica la carpeta `prototipo/` en cada push que la cambie (rama `main`), o a mano desde la pestaña Actions («Run workflow»).
  - Requisito, una sola vez: en GitHub, Settings > Pages > Build and deployment > Source: **GitHub Actions**.
  - `index.html` tiene título, descripción, ícono (`img/icono.png`) e imagen para la vista previa al compartir (`img/portada.png`, 1200×630).
  - El pie del menú dice «Versión beta · contenido en revisión doctrinal».
  - El progreso de cada jugador se guarda solo en su navegador (localStorage); si borra los datos o cambia de celular, empieza de cero.
- **Escenas**: `Select` (personaje, modo normal/estudio, elegir creencia), `Mapa` (camino de 4 niveles con estrellas), `Batalla` (un nivel de 5 retos con jefe), `Libro` (el Libro del Peregrino), `Sion` (la Ciudad de Sion).
- **Héroes rediseñados (10 dic 2026, pedido del autor):** antes todos eran la misma figura con otra ropa. Ahora `js/arte_heroes.js` dibuja a cada héroe en 16×20 píxeles con piezas combinables: piel, peinado (corto, largo, rizado, salvaje, calvo), tocado (turbante, corona, casco, velo, mitra...), barba (corta, larga, canosa, rizada), ropa (túnica, túnica larga, vestido, piel de camello, armadura, ropa de sumo sacerdote, hojas, vendas, túnica de colores) y un objeto en la mano (báculo, arpa, llaves, pergamino, frasco, martillo, espigas, paloma, incensario...). Cada héroe se describe con su campo `v` en `personajes.js`. Inspirados en su historia: Moisés con báculo, David con arpa, Pedro con llaves, Aarón con mitra y pectoral, Lázaro con vendas, Adán con hojas, José con túnica de colores, Naamán con casco y armadura, Enoc con aura, etc. Los jefes ya tenían dibujos individuales y no se tocaron.
- **Preguntas más complejas (10 dic 2026, pedido del autor):** se rehacen las 28 creencias una por una, con el texto real a la vista. Reglas: nivel 1 detalle fino del pasaje; nivel 2 relacionar dos pasajes, ordenar un proceso o sacar una consecuencia; nivel 3 aplicar el pasaje al error del jefe; nivel 4 objeciones con distractores que son verdad en otro versículo. Pasajes de hasta 900 caracteres, sin repetir versículos entre creencias. Se comprueba con `python3 herramientas/revisar_unidad.py N` (largos, respuesta más larga, «Alguien dice», pasajes repetidos y demasiado largos). **Hecha: creencia 1** (`docs/libros/creencias/unidad-01-notas.md`, versión 2). Faltan 2 a 28; las demás siguen con su versión anterior y el revisor marca sus avisos.
- **Texto bíblico real (10 dic 2026, pedido del autor):** `contenido/biblia/rv1909.json` guarda toda la Reina-Valera 1909 (dominio público; texto digitalizado de scrollmapper/bible_databases; se quitaron las letras del Salmo 119 y las notas finales de las cartas, y los acentos circunflejos). `herramientas/texto_biblico.py` convierte una cita («Dn 8:27; 9:22-23», «Judas 6», «2 Reyes 22:8-23:3») en el texto; se prueba con `python3 herramientas/texto_biblico.py "Mt 24:36"`. `generar_unidades.py` ya no usa el campo `pergamino` del JSON si la `referencia` es un pasaje: pone el texto real, con los versículos numerados entre corchetes, y marca el reto con `r:1`. Si la cita no es un pasaje (por ejemplo «Cap. 24 del libro»), pasa de 1.500 caracteres o es un capítulo entero, se queda la paráfrasis del JSON y el generador avisa. En el juego el pergamino se reparte en páginas (botones < y >) y dice «Reina-Valera 1909 (dominio público)». Las citas largas ya se acortaron: el generador no avisa de ninguna.
- **Jefes rediseñados (10 dic 2026, pedido del autor):** `js/arte_jefes.js`. Los 22 jefes que son personas de la Biblia ya no usan la cuadrícula de 18×14: se dibujan con el mismo sistema de los héroes (peinado, tocado, ropa, objeto), con ojos rojos y cejas fruncidas, y su descripción está en `JEFEV` por nombre. Ejemplos: Saúl con lanza, Simón el Mago con su orbe, Saulo con cadenas, Goliat con armadura de bronce, el Faraón con tocado azul y dorado, Dalila con tijeras, los hijos de Elí con el tenedor de 3 dientes (1 S 2:13), Naamán y Giezi con manchas de lepra, Anás y Caifás y los hijos de Esceva en parejas. Al transformarse, Saulo, Nabucodonosor y Naamán se convierten en el héroe correspondiente (Pablo, Nabucodonosor alabando, Naamán limpio). Los otros 90 jefes conservan sus dibujos del JSON, pero ahora se suavizan al doble de resolución (Scale2x), con contorno oscuro y luz arriba y sombra abajo.
- **Ciudad de Sion (7 dic 2026, hecha):** pantalla con 28 casillas, una por creencia. Al completar los 4 niveles de una creencia se construye su pieza (icono de 10×10 píxeles, con animación suave); las no construidas se ven como sombra. Al tocar una pieza se lee su pergamino: nombre, creencia, significado y texto bíblico. El cielo se aclara con cada pieza. Se abre con el botón CIUDAD del menú y del mapa, y con «VER MI CIUDAD DE SION» al completar una creencia (abre la pieza recién ganada). Datos en el JSON por creencia: `piezaIcono` (clave del dibujo en `sion.js`), `piezaTexto` y `piezaReferencia`; el generador los pasa a `pi`, `pt` y `pr`. Falta: que las piezas se debiliten si vence el repaso (depende del repaso espaciado).
- **Libro del Peregrino (7 dic 2026, pedido del autor):** guarda el pergamino de cada figura descubierta, en 6 secciones: Héroes de la fe (31), Transformados por Dios (3), Personas de la Biblia (19), Dioses falsos y espíritus del mal (10), Figuras de parábolas y profecías (14), Ideas y mentiras (66). Un jefe se descubre al vencer su nivel y un héroe al desbloquearlo; lo no descubierto se ve como sombra con «???». Se abre con el botón LIBRO del menú y del mapa, y con «VER EN EL LIBRO» al ganar un nivel (abre directo el pergamino de ese jefe). La sección de cada jefe sale del campo `tipoJefe` del JSON (`persona`, `espiritu`, `figura`, `idea`); los transformados se detectan por `transformacion`. Las entradas sin leer llevan un cuadrito dorado (localStorage `pgl`).
- **Contenido**: creencias **1 a 28 completas** (20 retos cada una, 4 jefes cada una). Ya no aparece la entrada "Próximamente": `main.js` solo la agrega mientras haya menos de 28 creencias. Todo en `contenido/libros/creencias/unidades.json`.
- **Creencia 1 rehecha con el libro** (7 dic 2026): basada en el capítulo 1 del libro de las 28 creencias. Notas y cambios en `docs/libros/creencias/unidad-01-notas.md`. El prototipo la toma del JSON con `python3 herramientas/generar_unidades.py 1`. Las creencias 2 y 3 siguen en el borrador anterior.
- **Creencia 2 rehecha con el libro** (7 dic 2026): basada en el capítulo 2 («La Deidad»). Notas en `docs/libros/creencias/unidad-02-notas.md`. Generada con `python3 herramientas/generar_unidades.py 2`. Solo la creencia 3 sigue en el borrador anterior.
- **Creencia 3 rehecha con el libro** (7 dic 2026): basada en el capítulo 3 («Dios el Padre»). Notas en `docs/libros/creencias/unidad-03-notas.md`. Con esto, las **creencias 1 a 3 ya están rehechas** con el libro y se generan desde el JSON.
- **Creencia 4 escrita con el libro** (7 dic 2026): primera creencia nueva, basada en el capítulo 4 («Dios el Hijo»). Jefes con base de serpiente (Gn 3:15; Nm 21). Notas en `docs/libros/creencias/unidad-04-notas.md`. El prototipo la muestra en el menú; el mapa se ajustó para que la etiqueta del nivel 1 no se encime con el texto.
- **Creencia 5 escrita con el libro** (7 dic 2026): basada en el capítulo 5 («Dios el Espíritu Santo»). Jefes con base de nube oscura (la idea de una fuerza sin rostro). Notas en `docs/libros/creencias/unidad-05-notas.md`. El menú se compactó para que entren seis botones.
- **Creencia 6 escrita con el libro** (7 dic 2026): basada en el capítulo 6 («La creación»). Jefes con base de mundo roto (Gn 1:2). Notas en `docs/libros/creencias/unidad-06-notas.md`. El menú llegó a su límite: siete botones.
- **Creencia 7 escrita con el libro** (7 dic 2026): basada en el capítulo 7 («La naturaleza humana»). Jefes con base de vasija de barro rota (Jer 18). Notas en `docs/libros/creencias/unidad-07-notas.md`. **El menú de creencias pasó a páginas** (5 por página, botones `<` y `>`), así que ya caben las 28.
- **Creencia 8 escrita con el libro** (7 dic 2026): basada en el capítulo 8 («El gran conflicto»). Primera con **dioses paganos** como jefes (Moloc y Baal), a pedido del autor. Notas y plan de dioses paganos para otras creencias en `docs/libros/creencias/unidad-08-notas.md`.
- **Creencia 9 escrita con el libro** (7 dic 2026): basada en el capítulo 9 («La vida, muerte y resurrección de Cristo»). Usa a Quemos, dios de Moab, para mostrar que la cruz no es aplacar a un dios enojado. Notas en `docs/libros/creencias/unidad-09-notas.md`.
- **Creencia 10 escrita con el libro** (7 dic 2026): basada en el capítulo 10 («La experiencia de la salvación»). Primer jefe que se transforma: Saulo → Pablo. Notas en `docs/libros/creencias/unidad-10-notas.md`.
- **Creencia 11 escrita con el libro** (7 dic 2026): basada en el capítulo 11 («Crecer en Cristo»). Jefes de la lista del autor o con historia propia: Legión, Nabucodonosor (se transforma: alaba al Rey del cielo), Sanbalat y Goliat. Notas en `docs/libros/creencias/unidad-11-notas.md`.
- **Creencia 12 escrita con el libro** (7 dic 2026): basada en el capítulo 12 («La iglesia»). Jefes: El Faraón, Diótrefes, Anás y Caifás, Coré. Notas en `docs/libros/creencias/unidad-12-notas.md`.
- **Creencia 13 escrita con el libro** (7 dic 2026): basada en el capítulo 13 («El remanente y su misión»). Jefes: Jezabel, El Lobo Rapaz, El Falso Profeta, Babilonia la Grande. Al principio no se nombraba ninguna iglesia; **el autor cambió esa decisión (7 dic 2026)**: el juego sigue al libro completo. Ahora se identifica al hombre de pecado y a la bestia con el papado, los 1.260 años (538-1798), Babilonia y la marca de la bestia (ver `docs/libros/creencias/unidad-13-notas.md`).
- **Creencia 14 escrita con el libro** (7 dic 2026): basada en el capítulo 14 («La unidad en el cuerpo de Cristo»). Jefes: La Discordia, La Pared Intermedia, Absalón, La Raíz de Amargura. Aliado Rut y pieza La Plaza de las Naciones, aprobados por el autor (7 dic 2026) (ver `docs/libros/creencias/unidad-14-notas.md`).
- **Creencia 15 escrita con el libro** (7 dic 2026): basada en el capítulo 15 («El bautismo»). Jefes: El Atajo, El Viejo Hombre, Naamán (se transforma y se desbloquea), La Excusa. Aliado Felipe y pieza El Río de la Vida, aprobados por el autor (7 dic 2026) (ver `docs/libros/creencias/unidad-15-notas.md`).
- **Creencia 16 escrita con el libro** (7 dic 2026): basada en el capítulo 16 («La Cena del Señor»). Jefes: El Más Grande, La Levadura, Judas Iscariote, El Rito sin Corazón. Aliada María de Betania y pieza La Mesa de las Bodas, aprobadas por el autor (7 dic 2026) (ver `docs/libros/creencias/unidad-16-notas.md`).
- **Creencia 17 escrita con el libro** (7 dic 2026): basada en el capítulo 17 («Los dones y ministerios espirituales»). Jefes: El Siervo Negligente, El Ojo Orgulloso, Los hijos de Esceva, El Miedo. Aliada Dorcas y pieza El Taller de los Dones, aprobadas por el autor (7 dic 2026) (ver `docs/libros/creencias/unidad-17-notas.md`).
- **Creencia 18 escrita con el libro** (7 dic 2026): basada en el capítulo 18 («El don de profecía»). Jefes: El Silencio, El Burlador, Hananías, La Venda en los Ojos. Aliado Samuel y pieza La Antorcha en la Oscuridad, aprobados por el autor (7 dic 2026). La opción A (no mencionar a Elena G. de White) **fue reemplazada (7 dic 2026)**: el nivel 4 trata de su ministerio, su vida, sus predicciones y su relación con la Biblia (ver `docs/libros/creencias/unidad-18-notas.md`).
- **Creencia 19 escrita con el libro** (7 dic 2026): basada en el capítulo 19 («La ley de Dios»). Jefes: El Becerro de Oro, El Espejo Empañado, La Balanza de Obras, El Cuerno Pequeño (identificado con el papado, como en el libro). Aliado Josías y pieza El Arca del Pacto, aprobados por el autor (7 dic 2026) (ver `docs/libros/creencias/unidad-19-notas.md`).
- **Creencia 20 escrita con el libro** (7 dic 2026): basada en el capítulo 20 («El sábado»). Jefes: El Gusano del Maná, El Mercader de Tiro, La Carga de Reglas, El Portillo. Incluye la historia del cambio al domingo (Constantino, Laodicea, Orleans), la pretensión católica del cambio, Col 2:16-17 y el sábado de puesta a puesta de sol. Aliado Nehemías y pieza La Casa de Oración, aprobados por el autor (7 dic 2026) (ver `docs/libros/creencias/unidad-20-notas.md`).
- **Creencia 21 escrita con el libro** (7 dic 2026): basada en el capítulo 21 («La mayordomía»). Jefes: El Rico Insensato, El Devorador, El Saco Roto, Giezi. Aliado Bernabé y pieza Las Ventanas de los Cielos, aprobados por el autor (7 dic 2026) (ver `docs/libros/creencias/unidad-21-notas.md`).
- **Creencia 22 escrita con el libro** (7 dic 2026): basada en el capítulo 22 («La conducta cristiana»). Jefes: El Perezoso, Belsasar, Acán, El Camaleón. Incluye las normas del libro: abstención de alcohol, tabaco, drogas y cafeína, carnes inmundas, dieta del Edén, joyas y cosméticos, recreación. Aliado José y pieza Las Vestiduras Blancas, aprobados por el autor (7 dic 2026) (ver `docs/libros/creencias/unidad-22-notas.md`).
- **Creencia 23 escrita con el libro** (7 dic 2026): basada en el capítulo 23 («El matrimonio y la familia»). Jefes: El Repudio, Dalila, La Mujer Extraña (Pr 7), Los Hijos de Elí. Incluye lo que enseña el libro: casarse solo dentro de la misma fe y comunión, monogamia, adulterio y pensamientos impuros, incesto, divorcio (solo por fornicación; la separación por violencia no da derecho a volver a casarse), homosexualidad con trato redentor, el esposo como cabeza que sirve, dedicación de los hijos y Mal 4:5-6. Aliada Ana y pieza El Altar Familiar, aprobadas por el autor (ver `docs/libros/creencias/unidad-23-notas.md`).
- **Creencia 24 escrita con el libro** (7 dic 2026): basada en el capítulo 24 («El ministerio de Cristo en el Santuario celestial»). Jefes: La Sombra, Azazel (Lv 16), El Cuerno que Creció (Dn 8), El Falso Creyente (Mt 7:21-23). Incluye lo que enseña el libro: el santuario celestial es un lugar real; sacrificio, mediación y juicio; el Día de la Expiación; Azazel representa a Satanás; el cuerno de Daniel 8 es Roma pagana y papal, que oscureció la mediación de Cristo con un sacerdocio humano; día por año; los 2.300 años de 457 a.C. a 1844; el chasco; el juicio investigador ante el Anciano de días; la seguridad del creyente en Cristo y el fin del tiempo de gracia. Aliado Aarón y pieza El Altar del Incienso, aprobados por el autor (ver `docs/libros/creencias/unidad-24-notas.md`).
- **Creencia 25 escrita con el libro** (7 dic 2026): basada en el capítulo 25 («La segunda venida de Cristo»). Jefes: El Rapto Secreto, La Lámpara Apagada (Mt 25), Los Amadores de Sí (2 Ti 3), La Bestia (Ap 19). Incluye lo que enseña el libro: venida literal, visible, audible y gloriosa (sin rapto secreto); el día llega como ladrón, no Jesús; nadie sabe la fecha; las diez vírgenes; las señales de 1755, 1780 y 1833 tras los 1.260 años (1798); decadencia religiosa; resurgimiento del papado con prodigios mentirosos; la imagen de Daniel 2; la destrucción de la bestia y el falso profeta. Aliado Enoc y pieza La Trompeta de Dios, aprobados por el autor (7 dic 2026; ver `docs/libros/creencias/unidad-25-notas.md`).
- **Creencia 26 escrita con el libro** (7 dic 2026): basada en el capítulo 26 («La muerte y la resurrección»). Jefes: El Alma Inmortal, La Desesperanza (1 Ts 4:13), La Pitonisa de Endor (1 S 28), El Último Enemigo. Incluye lo que enseña el libro: solo Dios es inmortal; la inmortalidad es condicional y se recibe en la resurrección; la muerte es un sueño inconsciente; el espiritismo nace de la primera mentira y se comunica con demonios (Endor); el engaño final con señales; dos resurrecciones; cuerpos reales y glorificados; la segunda muerte. Aliado Lázaro y pieza Las Llaves de la Muerte, aprobados por el autor (7 dic 2026; ver `docs/libros/creencias/unidad-26-notas.md`).
- **Creencia 27 escrita con el libro** (7 dic 2026): basada en el capítulo 27 («El milenio y el fin del pecado»). Jefes: El Prisionero del Abismo (Ap 20:1-3), Los Ángeles Caídos (Jud 6), Gog y Magog (Ap 20:7-9), El Tormento sin Fin. Incluye lo que enseña el libro: el milenio empieza en la venida; los impíos vivos mueren y la tierra queda desolada; Satanás atado por las circunstancias (como Azazel); los santos reinan en el cielo y revisan el juicio, aun de los ángeles; al final resucitan los impíos, rodean la ciudad y son consumidos; el gran trono blanco; no hay tormento eterno («eterno» es el resultado: Sodoma, Mal 4:1); castigo según la culpa; la tierra purificada por fuego. Aliado Noé y pieza El Gran Trono Blanco, aprobados por el autor (7 dic 2026; ver `docs/libros/creencias/unidad-27-notas.md`).
- **Creencia 28 escrita con el libro** (7 dic 2026): basada en el capítulo 28 («La Tierra Nueva»). Jefes: El Cielo de Nubes, Los de Afuera (Ap 22:15), El Aburrimiento, El Pecado (Nah 1:9). Incluye lo que enseña el libro: la tierra nueva es esta tierra renovada, real y tangible (los tres mundos de 2 P 3); la Nueva Jerusalén, sus puertas de perla, el río y el árbol de la vida; el pecado no entra; casas, viñas, reconocimiento de los seres queridos, sin matrimonio pero sin perder ningún bien; servir, reinar y adorar de sábado en sábado; no más muerte, llanto ni enfermedad; la aflicción no se levantará dos veces; todo el universo alaba a Dios. Aliado Isaías y pieza Las Puertas de Perla, aprobados por el autor (7 dic 2026; ver `docs/libros/creencias/unidad-28-notas.md`).
- **Persistencia**: estrellas en `localStorage` (clave `pgs2` = `{libro:{unidad:[4 niveles]}}`; el formato viejo `pgs` se migra solo). Sin login.
- **Efectos**: proyectiles, chispas, críticos con destello y anillos, jefe que se rompe en pedazos, cámara lenta en el jefe final, confeti.
- **No probado en un dispositivo real.** Hay que verificar: sonido tras el primer toque, tamaño de texto, orden de fragmentos, rendimiento en móviles modestos.

### Jefes y contenido hechos

| # | Creencia | Jefes (nivel 1 a 4) | Aliado | Pieza de Sion |
|---|---|---|---|---|
| 1 | Las Sagradas Escrituras | El Libro Sellado, La Pluma Humana, La Tradición Humana, La Gran Duda | Esdras | Muralla de la Palabra |
| 2 | La Trinidad | El Dios No Conocido, Dagón, El Rostro Cambiante, La Gran Confusión | Juan | Puerta de los Tres |
| 3 | El Padre | Bel y Nebo, El Juez Sin Piedad, La Imagen Deformada, El Acusador | Abraham | Fuente del Padre |
| 4 | Dios el Hijo | El Falso Mesías, El Simple Maestro, El Fantasma, La Serpiente Antigua | Juan el Bautista (aprobado) | Trono del Cordero |
| 5 | Dios el Espíritu Santo | El Espíritu Ausente, La Fuerza Sin Rostro, El Dios Menor, El Fuego Extraño | Bezalel (aprobado) | Candelabro de Oro (aprobado) |
| 6 | La creación | El Caos, Las Edades Sin Fin, El Azar Ciego, El Gran Olvido | Job (aprobado) | Jardín del Edén (aprobado) |
| 7 | La naturaleza humana | El Sin Origen, El Alma Fugitiva, La Primera Mentira, El Corazón de Piedra | Adán (aprobado) | Casa del Alfarero (aprobada) |
| 8 | El gran conflicto | Lucifer, Moloc, Baal, El Gran Dragón | Elías (aprobado) | Torre de la Armería (aprobada) |
| 9 | Vida, muerte y resurrección de Cristo | La Deuda Impagable, Quemos, El Amo del Pecado, El Sepulcro Sellado | María Magdalena (aprobada) | La Tumba Vacía (aprobada) |
| 10 | La experiencia de la salvación | El Rey Saúl, Simón el Mago, Saulo de Tarso (se transforma en Pablo), El Fariseo | Zaqueo (aprobado) | El Manantial Abierto (aprobada) |
| 11 | Crecer en Cristo | Legión, Nabucodonosor (se transforma), Sanbalat, Goliat | Timoteo (aprobado) | El Árbol Junto a las Aguas (aprobada) |
| 12 | La iglesia | El Faraón, Diótrefes, Anás y Caifás, Coré | Priscila (aprobada) | La Piedra Angular (aprobada) |
| 13 | El remanente y su misión | Jezabel, El Lobo Rapaz, El Falso Profeta, Babilonia la Grande | Daniel (aprobado) | La Torre del Atalaya (aprobada) |
| 14 | La unidad en el cuerpo de Cristo | La Discordia, La Pared Intermedia, Absalón, La Raíz de Amargura | Rut (aprobada) | La Plaza de las Naciones (aprobada) |
| 15 | El bautismo | El Atajo, El Viejo Hombre, Naamán (se transforma), La Excusa | Felipe y Naamán (aprobados) | El Río de la Vida (aprobada) |
| 16 | La Cena del Señor | El Más Grande, La Levadura, Judas Iscariote, El Rito sin Corazón | María de Betania (aprobada) | La Mesa de las Bodas (aprobada) |
| 17 | Los dones y ministerios espirituales | El Siervo Negligente, El Ojo Orgulloso, Los hijos de Esceva, El Miedo | Dorcas (aprobada) | El Taller de los Dones (aprobada) |
| 18 | El don de profecía | El Silencio, El Burlador, Hananías, La Venda en los Ojos | Samuel (aprobado) | La Antorcha en la Oscuridad (aprobada) |
| 19 | La ley de Dios | El Becerro de Oro, El Espejo Empañado, La Balanza de Obras, El Cuerno Pequeño | Josías (aprobado) | El Arca del Pacto (aprobada) |
| 20 | El sábado | El Gusano del Maná, El Mercader de Tiro, La Carga de Reglas, El Portillo | Nehemías (aprobado) | La Casa de Oración (aprobada) |
| 21 | La mayordomía | El Rico Insensato, El Devorador, El Saco Roto, Giezi | Bernabé (aprobado) | Las Ventanas de los Cielos (aprobada) |
| 22 | La conducta cristiana | El Perezoso, Belsasar, Acán, El Camaleón | José (aprobado) | Las Vestiduras Blancas (aprobada) |
| 23 | El matrimonio y la familia | El Repudio, Dalila, La Mujer Extraña, Los Hijos de Elí | Ana (aprobada) | El Altar Familiar (aprobada) |
| 24 | El ministerio de Cristo en el santuario celestial | La Sombra, Azazel, El Cuerno que Creció, El Falso Creyente | Aarón (aprobado) | El Altar del Incienso (aprobada) |
| 25 | La segunda venida de Cristo | El Rapto Secreto, La Lámpara Apagada, Los Amadores de Sí, La Bestia | Enoc | La Trompeta de Dios |
| 26 | La muerte y la resurrección | El Alma Inmortal, La Desesperanza, La Pitonisa de Endor, El Último Enemigo | Lázaro | Las Llaves de la Muerte |
| 27 | El milenio y el fin del pecado | El Prisionero del Abismo, Los Ángeles Caídos, Gog y Magog, El Tormento sin Fin | Noé | El Gran Trono Blanco |
| 28 | La Tierra Nueva | El Cielo de Nubes, Los de Afuera, El Aburrimiento, El Pecado | Isaías | Las Puertas de Perla |

Diseño de jefes (rehecho el 7 dic 2026 a pedido del autor): **cada jefe tiene su propio dibujo**, ligado a su nombre (libro con cadenas, pluma, juez con mazo, fantasma, reloj de arena, dado vendado, corazón de piedra, etc.). Ya no se usa una base por creencia con accesorios acumulativos. Los dibujos son cuadrículas de 18 x 14 píxeles en `mkBosses` del prototipo (una letra por color, «.» transparente). Para un jefe nuevo se agrega su cuadrícula.

Ficha del jefe: en la batalla, al tocar al jefe o su nombre (lleva «[?]») se abre un pergamino con su aspecto, «su mentira» y «cómo vencerlo» (con texto bíblico). Se guarda en el JSON como `jefeFicha` en cada nivel ({aspecto, mentira, comoVencerlo}).

## 5. Formato de cada reto (para escribir contenido nuevo)

```json
{
  "tipo": "opcion",
  "enunciado": "Lee el pergamino (Pasaje).\n¿Pregunta que dependa de un detalle del texto?",
  "referencia": "Libro 0:0-0",
  "explicacion": "Una línea que enseña el porqué.",
  "pergamino": "Paráfrasis (o texto bíblico real con licencia) del pasaje.",
  "respuestaCorrecta": "...",
  "distractores": ["...", "...", "..."]
}
```
Tipo `ordenar` usa `secuenciaCorrecta` (4 pasos) en lugar de respuesta y distractores.
Tipo `unir` (unir pares, 14 dic 2026) usa `pares`: 4 parejas `[izquierda, derecha]` (izquierda ≤ 30 caracteres, derecha ≤ 55, enunciado ≤ 70, sin repetidos, máximo un `unir` por nivel; no cuenta como el «ordenar» del nivel). En el juego (`escenas/batalla.js`, `ou` en `base.js`) funciona como ordenar: el enunciado lista los elementos de la izquierda (`>` marca el actual, `OK` los unidos) y las 4 respuestas son los elementos de la derecha mezclados; hay que tocar el que corresponde a cada uno, en orden. Un error cuenta como fallo (igual que ordenar); las pistas y la «doble pista» señalan el siguiente par; al terminar, la tarjeta de explicación muestra los 4 pares. Los jefes no lo embisten como relámpago. Hoy hay un `unir` en el nivel 3 de cada unidad de los tres libros: *El camino a Cristo* (13), *El Deseado de todas las gentes* (87, sustituye la pregunta del libro que ocupaba el reto 3) y las 28 creencias (pares basados en el pasaje bíblico de la pregunta que sustituye, que conserva su referencia; en las unidades 7, 18, 24 y 25 sustituye otro reto del nivel porque el tercero es de ordenar). Test: `unir_shot.js` (scratchpad).

Tipos `completar` (completa el versículo: el enunciado trae la cita con «____») y `quien` (¿quién habla?) usan los mismos campos que `opcion` (respuestaCorrecta y 3 distractores). Reemplazan un reto de nivel 1 o 2 sobre el mismo versículo, así no se repite ninguno. El generador los convierte en `oc(...)` y `oq(...)` (base.js) y la Batalla ya sabe mostrarlos; en `completar` el enunciado puede llegar a 150 caracteres.

**Reglas para redactar:**
- Todas las opciones deben sonar correctas en general; solo una es lo que dice *ese* pasaje.
- La respuesta correcta **no debe ser sistemáticamente la más larga ni la más matizada.**
- Que dependa de un detalle (cuántos, quién, en qué orden, qué ocurre después, a quién).
- Los retos abstractos ("¿qué principio...?") se reservan para el nivel 4.
- Explicación de una línea y referencia siempre presentes.
- Nunca citar largos fragmentos de libros con derechos de autor: redactar en palabras propias.
- **Seguir el libro completo (decisión del autor, 7 dic 2026).** El libro ya pasó por la revisión de la iglesia; el juego es para un **público adulto** y adventista. No se omiten ni suavizan temas: identificaciones proféticas, historia, Elena G. de White, normas de conducta. Cuando un reto no se basa en un texto bíblico, el pergamino resume el libro en palabras propias y la referencia dice «Cap. N del libro».

## 6. Mejoras acordadas, aún sin construir

1. **Diario del peregrino**: entradas por creencia, personaje y jefe; guarda textos para profundizar.
2. **Repaso espaciado** (cajas de 1, 3, 7, 14 y 30 días) y piezas de Sion débiles.
3. **Nodos de pausa espiritual**: pasaje, pregunta de reflexión personal (se guarda, no se califica) y oración breve opcional.
4. **Devocional diario corto** fuera de la travesía.
5. **Tipos de reto nuevos**: completar el texto, ubicar el pasaje, unir pasajes, detectar el error del enemigo, responder una objeción con dos textos.
6. ~~**Ficha de personajes y galería de aliados.**~~ Hecho con el Libro del Peregrino (7 dic 2026).
7. **Unificar los 9 pasos de `GAME_DESIGN.md` con los 4 niveles** (decisión recomendada, no confirmada): cada nivel incorpora una de esas mecánicas.
8. **Animación real** con hojas de sprites (reposo, caminar, atacar, golpe, celebrar) y sprites definitivos; hoy son bocetos hechos en código.
9. **Música y efectos** con licencia clara, registrados en `CREDITS.md`.
10. **Texto bíblico real** con una versión de licencia clara (por ejemplo una de dominio público) y buscador dentro del juego.
11. **Cuenta y nube** (Supabase) y **modo dúo** (2 jugadores, sala con código): después de que el juego base funcione.
12. **Escalado de dificultad por región**: R1 y R2 con 5 retos por nivel; R3 y R4 con 6; R5 y R6 con 7; pistas más caras y menos vidas en regiones avanzadas; límite de tiempo en las últimas.

## 7. Cómo seguir: contenido a partir de los libros

El autor tiene libros (PDF o físicos) de las creencias adventistas. El método acordado:
1. Subir **una creencia por vez** (PDF o fotos de las páginas).
2. Se analiza el libro y extrae conceptos, pasajes, argumentos y objeciones comunes.
3. Rehace los 20 retos de esa creencia con más profundidad: más básicos al inicio y más complejos al final, con pergaminos más fieles.
4. Propone jefes y aliados relacionados con lo que enseña el libro.
5. **Límite**: los libros tienen derechos de autor. Se usan para analizar y redactar preguntas originales; no se reproducen párrafos.

## 8. Pendientes y riesgos

- **Revisión doctrinal obligatoria** (pastor o maestro) antes de publicar. Más sensibles: creencias 7, 13, 18, 24, 26 y 27; el reto de Génesis 1:26 en la creencia 2; cómo se presentan Satanás, Lucifer y los dioses paganos.
- **El contenido es el cuello de botella**: 28 creencias × 20 retos = 560 retos y 112 jefes. Se necesita plantilla fija y revisores desde el inicio.
- **Probar con personas reales** tras terminar las primeras creencias y ajustar la dificultad.
- Los pergaminos ya son **texto bíblico real** (Reina-Valera 1909, dominio público) en 521 de los 560 retos. Quedan con paráfrasis los que citan un capítulo largo o un «Cap. N del libro» (ver «Texto bíblico real» arriba).
- Falta decidir fuente de arte (packs, ilustrador) y de audio.
- El prototipo no está probado en celular real.

## 9. Relación con `GAME_DESIGN.md`

`GAME_DESIGN.md` (documento largo, 12 secciones) sigue siendo la base técnica: modelo de datos, las 28 creencias con textos y aliados, jefes por región, modo dúo, roadmap. **Está desactualizado en:**
- Economía: habla de monedas; ahora es **Luz** y no se gana por responder.
- Estructura: no incluye el **mapa de 4 niveles con estrellas**.
- Pasos 4 a 9 por región: pendiente de unificar con los niveles.
- No incluye el **modo estudio**, la pista adaptativa ni el estado de las creencias 1 a 3.
- Roadmap: ya existe un prototipo de las etapas E0 a E2; el stack real es **Nuxt 3 + Phaser 3**.

## 10. Roadmap sugerido para continuar

| Orden | Qué | Resultado |
|---|---|---|
| 1 | ~~Subir el libro de la creencia 1 y rehacerla con esa base~~ Hechas las 28 creencias con el libro (falta revisión doctrinal y prueba con personas) | Creencia 1 de referencia |
| 2 | ~~Actualizar `GAME_DESIGN.md` con este archivo~~ `GAME_DESIGN.md` no está en el repositorio; `CONTEXTO.md` es la referencia vigente | Documentos alineados |
| 3 | Probar en celular, ajustar dificultad y rendimiento | Prototipo estable |
| 4 | Pasar el prototipo a Nuxt + Phaser (etapas E0 a E2 del documento) | Proyecto real con contenido en JSON |
| 5 | Diario, repaso espaciado, ciudad de Sion, ficha de personajes | Bucle completo de una creencia |
| 6 | Creencias 4 a 28 por regiones, con libro de cada una | Mundo 1 completo |
| 7 | Cuenta, nube y dúo | Multijugador |
| 8 | Arte y audio definitivos, revisión doctrinal, publicación (web y Capacitor) | Lanzamiento |

## 11. Archivos

| Archivo | Para qué |
|---|---|
| `CONTEXTO.md` | Este resumen (fuente de verdad) |
| `GAME_DESIGN.md` | Especificación técnica y de contenido (parcialmente desactualizada). **No está en el repositorio**: falta subirlo |
| `prototipo/index.html` | Entrada del prototipo: carga Phaser y los scripts en orden |
| `prototipo/js/` | Código del juego por tema (base, personajes, gráficos, interfaz, escenas, arranque) y `creencias/` (generado, uno por creencia) |
| `prototipo/css/estilo.css` | Estilo de la página |
| `prototipo/img/` | Ícono e imagen de vista previa para compartir |
| `.github/workflows/publicar.yml` | Publica `prototipo/` en GitHub Pages |
| `contenido/libros/creencias/unidades.json` | Contenido de las creencias 1 a 28: 560 retos, jefes, aliados y piezas (antes `contenido-creencias-1-3.json`) |
| `docs/libros/creencias/unidad-NN-notas.md` | Análisis de cada capítulo del libro, estructura nueva y puntos para revisión doctrinal (hechas: 1 a 13) |
| `herramientas/generar_unidades.py` | Genera `prototipo/js/libros/creencias/` desde el JSON y actualiza `index.html` |
| Libro PDF de las 28 creencias | Fuente de análisis. **No se sube al repo** (derechos de autor; `.gitignore` excluye los PDF) |

## 12. Cómo retomar en una conversación nueva

Pegar este texto al empezar y subir los archivos:

> Lee `CONTEXTO.md` y `GAME_DESIGN.md`. Seguimos con el proyecto "El Peregrino". Hoy quiero: [tarea]. Si pido contenido nuevo, sigue las reglas de la sección 5 de CONTEXTO.md y no copies párrafos de libros.

- Preguntas complejas: las 28 creencias rehechas (preguntas más complejas, texto bíblico real RV1909).
- Retos nuevos (10 dic 2026): `completar` en las 28 creencias (1 por creencia) y `quien` en 13 (¿quién habla?). Ver sección de tipos de reto.
- **Visión multilibro (10 dic 2026, pedido del autor):** las 28 creencias son solo un apartado; vendrán *El Deseado de todas las gentes*, *El conflicto de los siglos* y otros. Diseño completo en `docs/diseno-multilibro.md` (biblioteca > libro > unidad > nivel > reto; el motor de batalla no cambia; pasos de migración en la sección 9). **Pasos 1 a 3 hechos (10 dic 2026):** datos en `contenido/libros/<libro>/`, registro `BIBLIOTECA`, progreso `pgs2`. **Primer libro nuevo: `cc` (El camino a Cristo)**, 13 unidades en `contenido/libros/cc/unidades.json`, con estantería de libros en la pantalla de selección (`escenas/select.js`; `gc` y `dtg` están como botones apagados). Falta la pantalla Biblioteca completa y el resto. Regla de derechos: no se copia texto de libros de E. G. de White al repositorio; pergaminos en paráfrasis propia, la Biblia sí en RV1909.
- Nivel 4 con `completar` y `quien`: en cada creencia, 1 objeción del nivel 4 es de «completa el versículo» o «¿quién habla?» (28 en total); así entran también al Juicio.
- **El Juicio (examen final):** botón JUICIO en la pantalla de inicio. Se desbloquea al completar 4 creencias (nivel 4 con estrella). Son 20 preguntas del nivel 4 (objeciones) de las creencias completadas, repartidas parejo entre ellas, en 4 rondas contra La duda, El engañador, El acusador y El adversario. Usa el motor de la Batalla (`exam` en `escenas/examen.js`); guarda la mejor puntuación en `localStorage` clave `pgx`. Da +30 de Luz.

## Migración a Nuxt 3 + Phaser 3 + PWA (hecha)
El juego vive ahora en `juego/` (Nuxt 3 SPA estática, Phaser 3.80.1 empaquetado, `@vite-pwa/nuxt`). El workflow compila y publica `juego/`; el prototipo antiguo queda congelado en `/prototipo/`. Ver `juego/README.md`.

## El camino a Cristo: preguntas del libro, personajes y animación de desbloqueo
- Los títulos de las 13 unidades siguen la edición oficial del libro (PDF aportado por el autor; no se sube al repo).
- 38 preguntas de razonamiento basadas en el libro (3 por capítulo, niveles 2–4, `referencia: "El camino a Cristo, cap. N"`, pergamino = paráfrasis propia).
- 17 personajes nuevos en `juego/game/personajes.js` con `u.libro:'cc'`: uno al completar cada capítulo (Hijo pródigo, Jacob, Rey de Nínive, Publicano, Eliseo, Centurión, Nicodemo, Caleb, Lidia, Salomón, Ezequías, Gedeón, Habacuc) y 4 jefes que se transforman (Manasés, Carcelero de Filipos, Jonás, Tomás).
- Jefes-persona nuevos (Fariseo, Joven rico, Siervo perezoso y los 4 transformados) definidos en `JEFEV` (`arte_jefes.js`).
- Al desbloquear un personaje, `Batalla.celebrar()` (antes `desbloqueo`) muestra una animación (rayos, héroe, nombre, habilidad) antes de los resultados.
- Ahora hay 129 preguntas del libro en cc (ver más abajo la ronda de habilidades y preguntas).
- **Ronda de «ordenar» del libro (14 dic 2026):** los 26 «ordenar» de los niveles 2 y 3 de las 13 unidades pasaron de ordenar versículos a ordenar el argumento o la escena del capítulo (`referencia: "El camino a Cristo, cap. N"`, con pergamino de paráfrasis propia). Ahora hay 155 preguntas del libro en cc de 260; los «ordenar» de los niveles 1 y 4 siguen siendo bíblicos (RV1909). Builder en el scratchpad (`ccn/ord.py`, no está en el repo).

## Ronda de mejoras (10 dic 2026)
- **PWA arreglada de verdad:** faltaba `<NuxtPwaAssets />` en `app.vue` (sin él no hay `<link rel=manifest>`) y el service worker fallaba al instalarse porque precacheaba `200.html`/`404.html` (en `nuxt.config.js` ahora `globIgnores`). Se registra desde `juego/plugins/sw.client.js`. Verificado en local con Playwright: SW activo, controla la página y el juego abre sin conexión.
- **CI con `npm ci`:** `juego/package-lock.json` regenerado; el workflow ya no usa `npm install`.
- **El Juicio por libro:** `crearExamen(libro)` y `unidadesCompletas(libro)` en `examen.js`. En Inicio, EL JUICIO abre un panel con un examen por libro (4 unidades completas del libro lo abren). La mejor nota se guarda en `pgx` (creencias) o `pgx_<libro>`. **El Gran Juicio** (libro `todos`, `GRAN` en `examen.js`): última opción del panel; con 4 unidades completas sumando todos los libros se abre, y toma 20 preguntas del nivel 4 intercalando libros y, dentro de cada libro, unidades (cada pregunta lleva `lb`); nota en `pgx_todos`. Test: `gran.js` (scratchpad).
- **Personajes:** en Preparación hay filtros por libro, por habilidad y «solo míos»; los desbloqueados salen primero.
- **Navegación:** `NAV` (localStorage `pgn`) recuerda el último capítulo; Inicio tiene «CONTINUAR» y Biblioteca marca «ÚLTIMO». Mapa y Preparación vuelven a la misma página de unidades.
- **Ajustes** (Inicio > AJUSTES, localStorage `pga`): letra grande (+25 % en pregunta, respuestas y pergamino) modo daltónico (azul/naranja y marcas OK / X) y «esquivar al jefe» (`AJ.noesq`). Ver `AJ`, `fz`, `COL` en `ui.js`.
- **Variedad en la batalla** (`escenas/batalla.js`): (1) *Relámpago*: en cada nivel algunas preguntas de opción (`esRelampago()`: reto 3 en niveles 1–2; retos 2 y 4 en niveles 3–4) se juegan como verdadero/falso con barra de 9 s; se derivan solas del contenido (se propone la respuesta buena o una mala; `cur()` devuelve `t:'vf'`). El pergamino pausa el reloj. (2) *Embestida* (`embiste()`/`esquiva()`): antes del último reto de los niveles 2–4 y del reto 3 del nivel 4, el jefe lanza proyectiles por 3 carriles; se esquiva tocando el carril (o flechas). Cada impacto quita 1 vida (el escudo lo bloquea); sin impactos, el siguiente acierto es crítico. Tests: `full.js` desactiva la embestida con `pga={noesq:1}`; `esq.js` la prueba con un bot.
- **Camino entre niveles** (`escenas/camino.js`, escena `Camino`): al pulsar JUGAR NIVEL en el Mapa se pasa primero por un tramo corto con un suceso al azar (nunca el mismo dos veces seguidas): *caminante* (cuenta la ficha del jefe, +10 Luz), *bifurcación* (senda segura +15 Luz / atajo +35 Luz y 4 vidas / santuario con escudo) o *carrera de luces* (8 s, tocar para saltar piedras y recoger luces; camino limpio = primer acierto crítico). Pasa un `bono` a la Batalla (`luz, hp, escudo, golpe, txt`). Siempre hay SALTAR; Ajustes > «CAMINO ENTRE NIVELES» (`AJ.nocamino`) lo quita. El Juicio y los reintentos no pasan por el camino. Test: `cam.js`. Ojo: las escenas Phaser se reutilizan, así que todo estado propio se reinicia en `init`.
- **Defender Sion** (`escenas/defensa.js`, escena `Defensa`, botón en Inicio; se abre con `DEF_MIN`=3 piezas construidas): las piezas de Sion de todos los libros son las defensas. 5 oleadas de «mentiras» bajan por 4 carriles hacia el muro (10 de vida). 8 huecos detrás del muro; colocar cuesta Luz (inicio 80) y tocar una pieza puesta la quita (devuelve la mitad). Tipo según el icono (`tipoDe`): ATAQUE dispara a su carril (daño 1 + estrellas de la unidad/8), LUZ frena 45 % a su carril, SANAR +1 de muro cada 8 s. Entre oleadas sale una pregunta de opción de las unidades completas (acierto +25 Luz y +1 muro; fallo −1 muro). Mejor marca en localStorage `pgd`. `P.vel` acelera la simulación (tests). Test: `def.js` (bot que gana con 6 piezas y pierde con 1). Pendiente de ajustar al jugar: dificultad y costes.
- **Regla de maquetación (textos y botones):** ningún texto puede salirse de su botón ni pisar a otro. Tras responder en la batalla, la explicación sale en una tarjeta que cubre las respuestas (`expl()`/`espera()`: el tiempo de espera crece con el largo del texto, hasta 7 s, y tocar la tarjeta salta). Los paneles superpuestos (Ajustes, Juicio, jefe, pergamino) usan fondo casi opaco. Auditor automático (fuera del repo, en el scratchpad): recorre pantallas y todas las preguntas con letra normal y grande, y marca textos que desbordan su botón, que se pisan o que salen de pantalla. Al añadir pantallas, pasar ese auditor o revisar a mano en 360×640. También hay un auditor de imágenes (sprites sobre botones o textos). Todo texto lleva `lineSpacing:4` por defecto (`T()` en `ui.js`) para que las líneas de un botón de dos líneas no se toquen. En la bifurcación del Camino se oculta al héroe para que no tape los botones.
- **Música por libro:** `MELS` en `base.js`; `music(on, libro)`.
- **Celebración genérica** `Batalla.celebrar(lista, fin)`: también anuncia «¡NUEVA PIEZA DE SION!» la primera vez que se completa una unidad.
- **Arte:** peinados nuevos (trenza, moño, melena), tocados (capucha, laurel, sombrero, pañuelo), objetos (cayado, red, trompeta, libro), objeto en la mano izquierda (`item2`: escudo, escudoR, libro, trompeta) y collar (`acc:'collar'`).
- **Prueba automática de partidas:** las 164 batallas (28 creencias × 4 + 13 capítulos × 4) se juegan de punta a punta sin errores (script en el scratchpad de la sesión, no está en el repo).

## Habilidades de personajes y más preguntas del libro (10 dic 2026)
- **8 habilidades** (`AB`/`ABD` en `personajes.js`, lógica en `Batalla.ability()`): `pista` (descarta 1 respuesta mala), `doble` (descarta 2), `golpe` (el próximo acierto es crítico: +10 Luz), `escudo` (cubre el próximo error), `segunda` (si fallas, eliges otra vez y no cuenta como error), `estrella` (el primer error del nivel no quita estrella), `abierto` (abre el pergamino gratis, +2 Luz) y `luzx` (+3 Luz por acierto). Se quitaron «+2 vidas» y «+15 Luz»; el crítico ya no da vida. Los 21 héroes que tenían vida o luz fueron reasignados.
- **Corregido:** `errors`, `fails`, `hintsUsed` y los estados de habilidad se arrastraban de una batalla a otra (la escena se reutiliza); ahora se reinician en `create`.
- **cc:** 26 preguntas más basadas en el libro (2 por capítulo, niveles 2 y 4, paráfrasis propia, `referencia` con capítulo). Total en cc: 78 de 260 tras la ronda 2, 104 tras la ronda 3 y 129 tras la ronda 4. Builders en el scratchpad (no están en el repo); las preguntas viven en `contenido/libros/cc/unidades.json`.

## El Deseado de todas las gentes (dtg) — en marcha (10 dic 2026)
- Libro activo en la Biblioteca (`on:1`, `total:87`): el autor aportó el PDF (no se sube al repo; `*.pdf` está ignorado). El libro tiene 87 capítulos; se escriben por tandas. **Hechas: capítulos 1 a 87 (libro completo)** (`contenido/libros/dtg/unidades.json`, 20 retos cada una).
- Estructura por unidad = igual que cc: 4 niveles × 5 retos; por nivel 1 ordenar, 1 completar o quien, y el resto opciones, la mayoría basadas en el libro (`referencia: "El Deseado de todas las gentes, cap. N"`, pergamino = paráfrasis propia) y algunas bíblicas (RV1909, sin repetir versículos).
- Personajes nuevos (139 en total, con Jesús `jes` jugable desde el inicio; 138 antes de añadirlo; caps. 85–87: Pedro restaurado `pdr`, Mensajero de las naciones `mnr`, Testigo de la ascensión `ats`; caps. 82–84: Magdalena `mgd`, Caminante de Emaús `emu`, Tomás creyente `tms`; caps. 79–81: Vencedor del Calvario `vct`, José de Arimatea `jsa`, Resucitado `rst`; caps. 76–78: Moneda devuelta `mnd`, Justo inocente `jst`, Ladrón creyente `lcr`; caps. 73–75: Morador del cielo `mrd`, Orante de Getsemaní `orc`, Pedro arrepentido `plr`; caps. 70–72: Misericordioso `msr`, Siervo de siervos `sdp`, Comensal de la cena `cna`; caps. 67–69: Dos blancas `dpv`, Griego buscador `gdt`, Vigilante del monte `vgl`; caps. 64–66: Higuera fructífera `hqs`, Guardián del templo `tpl`, Doble mandamiento `dos`; caps. 61–63: Zaqueo restituido `zqp`, María del nardo `mrn`, Rey humilde `rhm`; caps. 13–15: Natanael `nat`, Andrés `and`, Siervo de Caná `scn`; caps. 16–18: Mendigo sanado en el templo `snt`, Israelita de la serpiente `ser`, Amigo del esposo `aes`; caps. 19–21: Mujer de Samaria `msm`, Oficial de Capernaúm `ofc`, Paralítico de Betesda `pbt`; caps. 22–24: Discípulo de Juan `dsj`, Estudioso de la profecía `edp`, Viuda de Sarepta `vsr`; caps. 25–27: Pescador de Genesaret `pdg`, Libertado de la sinagoga `eml`, Leproso limpiado `lpr`; caps. 28–30: Mateo el publicano `mtp`, Hombre de la mano seca `mms`, Hijo del trueno `jht`; caps. 31–33: Oyente del sermón del monte `sdm`, Joven de Naín `jdn`, Hermano en la fe `hfe`; caps. 34–36: Cansado que acudió `inv`, Pescador de la tempestad `pte`, Mujer de fe `mfe`; caps. 37–39: Mensajero de los doce `evg`, Apóstol en retiro `rps`, Muchacho de los panes `cnt`; caps. 58–60: Marta de Betania `mbt`, Lázaro resucitado `lzr`, Siervo de todos `sjz`; caps. 55–57: Embajador del reino `enr`, Madre con su niño `mnb`, Joven príncipe `jpr`; caps. 52–54: Pastor del redil `pfr`, Mensajero de los setenta `msp`, Samaritano compasivo `scp`; caps. 49–51: Sediento de la cisterna `sdc`, Mujer perdonada `mpd`, Ciego que vio la luz `cnl`; caps. 46–48: Testigo del monte `tdm`, Padre del muchacho `pdm`, Pescador del estatero `pde`; caps. 43–45: Madre cananea `mcn`, Sordo de Decápolis `sda`, Confesor de Cesarea `cfs`; caps. 40–42: Remero de la cuarta vela `nch`, Discípulo fiel `dsc`, Defensor de la ley `tdc`): María (cap. 1), Ezequiel (cap. 2, clave `ezq`), Simeón (cap. 3), Pastor de Belén (cap. 4), Ana la Profetisa (cap. 5), Mago de Oriente (cap. 6), Carpintero de Nazaret (cap. 7, `cnz`), Peregrino de Pascua (cap. 8, `ppa`), Joven de «Escrito está» (cap. 9, `jee`), Zacarías el Sacerdote (cap. 10, `zac`), Testigo del Jordán (cap. 11, `tjo`), Caminante del Desierto (cap. 12, `cdd`), con `u:{libro:'dtg',b,lv:3}`.
- Empaquetado: Phaser va en su propio chunk (`vite.build.rollupOptions.output.manualChunks` en `nuxt.config.js`) porque el archivo del juego pasó de 2 MiB y el build del PWA fallaba («Maximum file size exceeded for precaching»). Si el chunk del juego vuelve a acercarse a 2 MiB al añadir libros, cargar cada libro con `import()` dinámico.
- Cada jefe tiene un diseño único (silueta distinta a las demás, no solo otro color). Tras escribir unidades nuevas corre `python3 herramientas/jefes_unicos.py` (deja intactos los dibujos ya únicos; a los repetidos les da una silueta a mano de `siluetas.py` si el nombre encaja, o un monstruo armado por `monstruos.py` (relleno) y `herramientas/dibujos/*.txt` (un dibujo a mano por jefe, según su nombre y capítulo; `cercanos.py` lista siluetas parecidas)) y luego `python3 herramientas/generar_unidades.py <libro>`. Los jefes de dtg generados llevan `_gen: true`.
- Los builders de preguntas están en el scratchpad de la sesión (no en el repo); para seguir con el cap. 4 en adelante se lee el capítulo del PDF y se agrega la unidad al JSON, luego `generar_unidades.py dtg`.
- El Juicio de un libro requiere 4 unidades completas (`EXAMEN_MIN`), así que el de dtg se abre al completar 4.

## Cuentas y progreso en la nube (14 dic 2026)

- Supabase opcional, sin dependencias nuevas (API REST). `juego/game/nube.js` (sesión, fusión, sincronización), `nube_ui.js` (panel de cuenta en HTML sobre el juego), `nube_config.js` (lee `VITE_SUPABASE_URL` y `VITE_SUPABASE_ANON_KEY` al compilar). Sin esas variables no aparece el botón CUENTA y todo sigue local.
- Se sincroniza `pgs2` (progreso), `pgx*` (notas del Juicio), `pgd` y `pgl`; no `pga` ni `pgn`. Fusión: máximo por nivel, nunca se pierde progreso. Una cuenta nueva empieza de cero y, al entrar con una cuenta distinta a la última del dispositivo, solo cuenta el progreso de esa cuenta (sin preguntar); con la misma cuenta se unen ambos. Sube solo 4 s después de `guardarProg()` (gancho `alGuardar` en `ui.js`), al entrar y con SINCRONIZAR AHORA.
- Tabla `public.progreso` (una fila por usuario, RLS). SQL y pasos en `docs/nube-supabase.md`; el flujo `publicar.yml` pasa las variables `SUPABASE_URL` y `SUPABASE_ANON_KEY` de GitHub (Settings > Variables).
- Probado con un Supabase simulado (scratchpad `nube_test.js`) y **contra el proyecto real (15 dic 2026)**: crear cuenta con correo de confirmación, entrar con el enlace, sincronizar, recuperar contraseña y borrar la propia cuenta (función SQL `borrar_mi_cuenta`).
- Correo propio por SMTP (Brevo) con plantillas «Confirm sign up» y «Reset password» en español y con `img/portada.png`; detalles y límites en `docs/nube-supabase.md`.
- Al abrir el enlace del correo (`#access_token=…`), `leerEnlace()` en `nube.js` guarda la sesión y limpia la dirección; con `type=recovery` abre el panel de contraseña nueva.
- Ojo: el panel es HTML y detiene los eventos de ratón/táctiles para que Phaser (que escucha en `window`) no pulse los botones de detrás.

## El conflicto de los siglos (gc) — completo (15 dic 2026)
- Libro activo en la Biblioteca (`on:1`, `total:43`): el autor aportó el PDF (no se sube al repo). **Hechos los 43 capítulos** (`contenido/libros/gc/unidades.json` → `juego/game/libros/gc/unidad-01..43.js`), uno por unidad, 4 niveles × 5 retos, con la misma estructura que dtg (un «unir pares» en el nivel 2 de cada unidad, un «ordenar» por nivel, «Alguien dice» solo en el nivel 4). Preguntas y pergaminos son paráfrasis propia con `referencia: "El conflicto de los siglos, cap. N"`; la Biblia va en RV1909. El revisor impone que **ninguna referencia bíblica se repita en todo el libro**.
- Personajes nuevos: 43 (uno por capítulo, `gc01`…`gc43`, desbloqueo `u:{libro:'gc',b,lv:3}`), en total 182 con Jesús. Los jefes tienen diseño único (`herramientas/jefes_unicos.py` incluye `gc` en ORDEN y FORZAR; tras correrlo, `git checkout contenido/libros/creencias/unidades.json`).
- El código del juego va dividido en un archivo por libro (`libro-gc`, `libro-dtg`…) y Phaser aparte (`nuxt.config.js`, `manualChunks`), porque un solo archivo pasaba de 2 MiB y el service worker no lo precargaba.
- El Juicio de gc se abre al completar 4 unidades (`EXAMEN_MIN`). Barrio de Sion: «Gran Muralla». Música propia (`base.js`).

## Patriarcas y profetas (pp) — completo (16 dic 2026)
- Libro activo en la Biblioteca (`on:1`, `total:73`): el autor aportó el PDF (no se sube al repo). **Hechos los 73 capítulos** (`contenido/libros/pp/unidades.json` → `juego/game/libros/pp/unidad-01..73.js`), uno por unidad, 4 niveles × 5 retos. Preguntas y pergaminos son paráfrasis propia con `referencia: "Patriarcas y profetas, cap. N"`; la Biblia va en RV1909. Ninguna referencia bíblica se repite en todo el libro (lo impone el revisor).
- Personajes nuevos: 73 (`pp01`…`pp73`, desbloqueo `u:{libro:'pp',b,lv:3}`), en total 255 con Jesús. Jefes con diseño único (`herramientas/jefes_unicos.py` incluye `pp` en ORDEN y FORZAR; tras correrlo, `git checkout contenido/libros/creencias/unidades.json`).
- Barrio de Sion: «Barrio de los Patriarcas». Música propia (`base.js`). Etiqueta «capítulo». El Juicio de pp se abre con `EXAMEN_MIN`.

## Los hechos de los apóstoles (hch) — completo (16 dic 2026)
- Libro activo en la Biblioteca (`on:1`, `total:58`): el autor aportó el PDF (no se sube al repo). **Hechos los 58 capítulos** (`contenido/libros/hch/unidades.json` → `juego/game/libros/hch/unidad-01..58.js`), uno por unidad, 4 niveles × 5 retos. Preguntas y pergaminos son paráfrasis propia con `referencia: "Los hechos de los apóstoles, cap. N"`; la Biblia va en RV1909. Ninguna referencia bíblica se repite en todo el libro (lo impone el revisor).
- Personajes nuevos: 58 (`hch01`…`hch58`, desbloqueo `u:{libro:'hch',b,lv:3}`), en total 313 con Jesús. Jefes con diseño único (`herramientas/jefes_unicos.py` incluye `hch` en ORDEN y FORZAR; tras correrlo, `git checkout contenido/libros/creencias/unidades.json`).
- Barrio de Sion y música propia en `base.js`. Etiqueta «capítulo».

- **Biblioteca paginada** (17 dic 2026): máximo 4 libros por vista (`PER=4` en `escenas/biblioteca.js`), con botones < > y «PÁGINA n / N»; al volver abre en la página del último libro jugado.

## Palabras de vida del gran Maestro (pv) — completo y activo (17 dic 2026)
- Libro registrado en la Biblioteca como «próximamente» (`on:0`, `total:29`); el autor aportó el PDF (no se sube al repo). Son 29 capítulos, uno por unidad, 4 niveles × 5 retos (op, oc, op, op, ordenar).
- **Hechas: capítulos 1 a 29 (libro completo, activo)** (`contenido/libros/pv/unidades.json` → `juego/game/libros/pv/unidad-NN.js`). Preguntas y pergaminos son paráfrasis propia con `referencia: "Palabras de vida del gran Maestro, cap. N"`; la Biblia va en RV1909 y no se repite ningún versículo en el libro.
- Personajes nuevos: 29 (`pv01`…`pv29`, desbloqueo `u:{libro:'pv',b,lv:3}`), en total 342 con Jesús. `pv` se añadió a ORDEN y FORZAR de `herramientas/jefes_unicos.py`; al correrlo se reescriben también hch y pp (restaurar con `git checkout contenido/libros/hch contenido/libros/pp contenido/libros/creencias`).
- Al terminar: poner `on:1`, añadir los héroes `pv01…`, incluir `pv` en `herramientas/jefes_unicos.py` (ORDEN y FORZAR) y actualizar el README.
