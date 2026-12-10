# Diseño multilibro: de «28 creencias» a una biblioteca

Pedido del autor (10 dic 2026): las 28 creencias son **solo un apartado**. Después vienen *El Deseado de todas las gentes*, *El conflicto de los siglos* y otros libros. Este documento fija cómo se organiza el juego para que cada libro nuevo entre sin rehacer el motor.

Estado (10 dic 2026): **pasos 1 a 3 de la sección 9 hechos** (datos por libro, registro por libro y progreso `pgs2`) y **primer libro nuevo jugable: `cc` (El camino a Cristo, 13 unidades, 260 retos)**. En la pantalla de selección hay una estantería de 4 botones: Creencias y Camino a Cristo activos; Conflicto de los siglos y Deseado de todas las gentes apagados («próximamente»). La Biblioteca completa (paso 4) sigue pendiente.

---

## 1. Idea central

```
BIBLIOTECA
 └─ LIBRO            (un apartado: «28 creencias», «El Deseado de todas las gentes», …)
     └─ UNIDAD       (lo que hoy es una «creencia»: un capítulo o un tema, con su mapa de 4 niveles)
         └─ NIVEL    (4 jefes, 5 retos cada uno)
             └─ RETO (opción, ordenar, completar, quién habla…)
```

La **unidad** es lo que ya existe y funciona: 4 niveles × 5 retos, un aliado que se desbloquea, una pieza de Sion, un jefe por nivel. **El motor de batalla no cambia**; lo que cambia es que ya no hay una sola lista de unidades sino una lista por libro.

Regla de oro: *un libro nuevo es contenido, no código.* Si agregar un libro obliga a tocar `batalla.js`, el diseño falló.

## 2. Libros previstos

| id | Libro | Unidades | Naturaleza | Jefes típicos |
|---|---|---|---|---|
| `creencias` | Las 28 creencias fundamentales | 28 | Doctrinal: tema → pasajes bíblicos | Errores y personajes que los encarnan (ya hecho) |
| `dtg` | El Deseado de todas las gentes | 87 capítulos | Narrativo: vida de Cristo | Herodes, el tentador, los fariseos, Judas, Pilato… |
| `gc` | El conflicto de los siglos | 42 capítulos | Histórico/profético | Roma papal, la Inquisición, el falso reavivamiento, el sello de la bestia… |
| `pp` | Patriarcas y profetas | 73 | Narrativo: Edén a David | Caín, Faraón, Coré, Balaam… |
| `hch` | Hechos de los apóstoles | 59 | Narrativo | Simón el mago, Saulo, Nerón… |
| `cc` | El camino a Cristo | 13 | Devocional | Dudas y obstáculos del corazón |
| … | Los que vengan | | | |

Orden sugerido de construcción: `creencias` (terminado) → `cc` (corto, sirve de prueba del sistema) → `gc` → `dtg` → los demás. Cada libro es independiente: se puede jugar en cualquier orden y ninguno bloquea a otro.

**Unidad por capítulo, no por libro entero.** *El Deseado* tiene 87 capítulos: una unidad de 4 niveles por capítulo da 87 mapas. Es mucho pero es parejo con lo ya hecho (28 × 20 = 560 retos). Para los libros largos se permite agrupar capítulos cortos de un mismo tema en una sola unidad (campo `capitulos: [3, 4]`). La decisión de agrupar se toma libro por libro, antes de empezar a escribir.

## 3. Cómo cambia cada tipo de unidad

El esquema de niveles se mantiene; cambia el **criterio** de cada nivel según la naturaleza del libro.

| Nivel | Doctrinal (`creencias`) | Narrativo (`dtg`, `pp`, `hch`) | Histórico/profético (`gc`) |
|---|---|---|---|
| 1 | Detalle fino de un pasaje | Qué pasó y quién (hechos del capítulo) | Quién, cuándo y dónde |
| 2 | Relacionar dos pasajes u ordenar | Orden de los hechos; causa y consecuencia | Causa y efecto entre épocas; profecía ↔ cumplimiento |
| 3 | Aplicar al error del jefe | Qué enseña la escena; cómo la aplicaría hoy | Qué principio permanece (libertad de conciencia, sola Escritura…) |
| 4 | Objeciones | Objeciones y malas lecturas del relato | Objeciones comunes a la historia o a la profecía |

Los tipos de reto nuevos encajan así: **completar el versículo** funciona en todos; **¿quién habla?** brilla en los narrativos (cada capítulo tiene diálogos); **ordenar** es natural en los históricos (cronología) y en los narrativos (secuencia de la escena).

## 4. Fuentes y derechos (importante)

- La Biblia sigue siendo la **única fuente citada textualmente**, en Reina-Valera 1909 (dominio público, ya en `contenido/biblia/rv1909.json`).
- Los libros de Elena G. de White: el original en inglés es de dominio público, **pero la traducción al español que tiene el autor probablemente no lo es**. Regla: **no se copia el texto del libro al repositorio** (igual que con el PDF de las 28 creencias, `*.pdf` está en `.gitignore`).
- Cómo se cita entonces: cada reto lleva `fuente` con libro y capítulo (por ejemplo `{"libro":"dtg","capitulo":12}`), y el pergamino es **paráfrasis propia** del autor o de Claude, marcada con `r: 0` («paráfrasis»), junto con el pasaje bíblico real cuando exista (`r: 1`). Si el autor confirma que usará una traducción de dominio público, se podrá citar con comillas y página; hasta entonces, paráfrasis.
- Las referencias a la Biblia dentro de cada capítulo siguen el mismo revisor: pasaje real, ≤ 900 caracteres.

## 5. Estructura de archivos propuesta

```
contenido/
  libros.json                     <- catálogo de la biblioteca (ver sección 6)
  biblia/rv1909.json
  libros/
    creencias/unidades.json       <- hoy contenido/creencias.json (se mueve y se renombra)
    cc/unidades.json
    gc/unidades.json
    dtg/unidades.json
herramientas/
  generar_unidades.py             <- hoy generar_creencias.py; recibe el id del libro
  revisar_unidad.py               <- hoy revisar_creencia.py; reglas por libro
prototipo/js/libros/
  creencias/unidad-01.js …
  gc/unidad-01.js …
docs/
  libros/<id>/unidad-NN-notas.md  <- hoy docs/creencia-NN-notas.md
```

Se conserva la regla «los archivos de `prototipo/js/libros/` los genera la herramienta; no se editan a mano».

## 6. Catálogo `contenido/libros.json`

```json
{
  "libros": [
    {
      "id": "creencias",
      "titulo": "Las 28 creencias",
      "subtitulo": "Lo que cree la iglesia, con la Biblia abierta",
      "tipo": "doctrinal",
      "unidades": 28,
      "etiqueta": "UNIDAD",
      "color": "0xf2b632",
      "iconoLomo": "libro_dorado",
      "fuenteDerechos": "biblia"
    },
    {
      "id": "gc",
      "titulo": "El conflicto de los siglos",
      "subtitulo": "La gran controversia a través de la historia",
      "tipo": "historico",
      "unidades": 42,
      "etiqueta": "CAPÍTULO",
      "color": "0xc8323c",
      "iconoLomo": "libro_rojo",
      "fuenteDerechos": "parafrasis"
    },
    {
      "id": "dtg",
      "titulo": "El Deseado de todas las gentes",
      "subtitulo": "La vida de Jesús, capítulo a capítulo",
      "tipo": "narrativo",
      "unidades": 87,
      "etiqueta": "CAPÍTULO",
      "color": "0x3f8fd1",
      "iconoLomo": "libro_azul",
      "fuenteDerechos": "parafrasis"
    }
  ]
}
```

Cada unidad ahora lleva `libro` y `numero`. Campos nuevos opcionales de la unidad: `capitulos` (si agrupa varios), `relacionadas` (ver 7) y `fuente`.

## 7. Conexión entre libros

El valor de tener varios libros es que se **refuerzan entre sí**. Cada unidad puede declarar:

```json
"relacionadas": [{"libro":"creencias","unidad":24}, {"libro":"gc","unidad":23}]
```

Usos concretos:
- **Desde una unidad** se muestra «Esto también está en…» con acceso directo al capítulo relacionado.
- **En el Libro del Peregrino** (bestiario) los jefes de todos los libros quedan en una sola enciclopedia, con filtro por libro. Un mismo enemigo puede aparecer en varios (por ejemplo el *falso reavivamiento* en `gc` y en la creencia 18).
- **Repaso espaciado:** un reto fallado puede volver mezclado con retos del mismo tema de otro libro.
- **El Juicio (examen final)**: hoy usa las objeciones de las creencias completas. Se amplía en dos niveles: *Juicio del libro* (solo ese libro) y *Gran Juicio* (mezcla todos los libros que el jugador completó).

## 8. Pantallas y progreso

**Flujo nuevo:**

```
Inicio → elegir personaje → BIBLIOTECA (estantería con los libros)
        → LIBRO (lista de unidades, paginada)  → MAPA de la unidad (4 niveles) → BATALLA
```

- **Biblioteca:** una estantería con un lomo por libro (color y título), con la barra de progreso de estrellas. Los libros «próximamente» se ven como lomos grises, igual que hoy la creencia «próximamente».
- **Libro:** lo que hoy es el menú de creencias paginado (5 por página). Las 87 unidades de *El Deseado* necesitan además **agrupación por partes** del libro (por ejemplo «Infancia», «Ministerio», «Pasión») como separadores, para no tener 18 páginas planas.
- **Ciudad de Sion:** cada libro construye **su propio barrio** (las 28 creencias = el núcleo y los muros; *El Deseado* = el barrio de Galilea y Jerusalén; *El conflicto* = la gran muralla de la historia). La pieza sigue siendo una por unidad.
- **Personajes (aliados):** cada libro tiene sus propios aliados; se siguen desbloqueando por unidad completada.
- **Progreso guardado:** hoy es `localStorage` clave `pgs` = `{0:[estrellas×4], 1:[…]}`. Pasa a `pgs2` = `{ "creencias": {"0":[…]}, "gc": {"0":[…]} }`. Se escribe una migración que, si encuentra `pgs`, lo mueve dentro de `creencias` y lo deja guardado. **No se pierde progreso de nadie.**

## 9. Cambios en el código, en orden

Se hace por pasos pequeños; cada uno deja el juego funcionando y publicado.

1. **HECHO — Catálogo y migración de datos (sin cambiar lo que ve el jugador).**
   - Crear `contenido/libros.json` con un solo libro (`creencias`).
   - Mover `contenido/creencias.json` a `contenido/libros/creencias/unidades.json` y renombrar las herramientas (`generar_unidades.py LIBRO [N]`, `revisar_unidad.py LIBRO [N]`).
   - El generador escribe `prototipo/js/libros/<id>/unidad-NN.js` y llama a `registrarUnidad(libro, {...})` en vez de `registrarCreencia`. Quedó así: `contenido/libros.json`, `contenido/libros/creencias/unidades.json` (la clave es `unidades`), `herramientas/generar_unidades.py [libro] [N]`, `herramientas/revisar_unidad.py [libro] [N]`, notas en `docs/libros/creencias/unidad-NN-notas.md`. Los marcadores de `index.html` son `<!-- <unidades> -->`. No quedó alias de `registrarCreencia`: ya nadie lo llama.
2. **HECHO — Registro por libro.** `BIBLIOTECA = { creencias: [...] }` (base.js, `registrarUnidad`). La Batalla y el Mapa reciben `{libro, b}` (por defecto `creencias`); el Libro del Peregrino recorre todos los libros. Las texturas y ids de jefe usan `JK(libro, b, nivel)`: en `creencias` siguen siendo `b{i}_{nivel}` (así no se pierden las entradas ya leídas del Libro), y en los demás libros serán `{libro}_{i}_{nivel}`. `BEL` sigue existiendo como atajo a las 28 creencias (+ «Próximamente» si faltan).
3. **HECHO — Progreso `pgs2`** = `{libro: {unidad: [estrellas ×4]}}` (ui.js: `PROG`, `PG(libro)`, `guardarProg()`). Si existe `pgs` y no `pgs2`, se copia dentro de `creencias`; `pgs` queda intacto por si hay que volver atrás.
4. **HECHO — Pantalla Biblioteca** y menú de unidades por libro (etiqueta de tipo, marca «ÚLTIMO», «CONTINUAR» en Inicio).
5. **HECHO — Sion con barrios** (una pieza por unidad, agrupada por libro). La Ciudad abre en una vista general con un barrio por libro (`escenas/sion.js`: `ciudad()`); al tocar un barrio se ve su cuadrícula de piezas (`barrio()`). Desde el Mapa o al completar una unidad se abre directo el barrio de ese libro. Texturas de pieza: `SPK(libro,i)`; nombres de barrio en `BARRIO`.
6. **Revisor por tipo de libro** (criterios de la sección 3; `fuenteDerechos` decide si el pergamino debe ser texto real o paráfrasis).
7. **HECHO — Primer libro de prueba: `cc` (El camino a Cristo, 13 unidades)**, para validar el sistema con poco contenido antes de empezar `gc` y `dtg`.
8. **Juicio por libro: HECHO** (panel en Inicio, `crearExamen(libro)`). Falta el «Gran Juicio» con todos los libros.

Pruebas de cada paso: el mismo recorrido completo con Playwright que ya existe (`t6.js`), generalizado para recibir `libro` y número de unidad, más una prueba de que un progreso viejo (`pgs`) se migra bien.

## 10. Flujo de trabajo para cada libro nuevo

1. El autor entrega el libro (PDF solo local, nunca al repositorio).
2. Se decide la **tabla de unidades** (¿1 capítulo por unidad o se agrupan?) y las **partes** del libro. Se guarda en `docs/libros/<id>/indice.md`.
3. Por cada unidad: notas del capítulo (idea central, personajes, pasajes bíblicos clave), los **4 jefes** (nombre, mentira, cómo vencerlo) y los 20 retos con el criterio de la sección 3. Mismas reglas del revisor: enunciado ≤ 120, opciones ≤ 65, correcta nunca la única más larga, un solo «ordenar» por nivel, «Alguien dice» solo en el nivel 4.
4. Revisor, generación, recorrido completo con Playwright, commit y publicación.
5. Las notas de la unidad (`docs/libros/<id>/unidad-NN-notas.md`) quedan para la revisión doctrinal del autor.

## 11. Riesgos y decisiones abiertas

- **Volumen:** 129 unidades más (87 + 42) son ~2.600 retos. Es el mismo ritmo que ya se llevó, pero conviene entregar por libros completos, no a medias.
- **Fidelidad al texto de Elena G. de White:** al ser paráfrasis, requiere revisión del autor contra su edición. Cada reto lleva `fuente` (libro y capítulo) para que sea fácil de contrastar.
- **Agrupar o no capítulos de *El Deseado*:** se decide al armar su índice (paso 2 de la sección 10).
- **Tamaño de la página:** 87 + 42 + … unidades cargadas como scripts sueltos pueden hacer lenta la primera carga en celulares. Mitigación prevista: cargar solo el libro elegido (carga perezosa por libro) en el paso 4.
