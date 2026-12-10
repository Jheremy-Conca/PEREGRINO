"""Genera los archivos de contenido del prototipo a partir de contenido/creencias.json.

Uso:
  python3 herramientas/generar_creencias.py        -> regenera todas las creencias
  python3 herramientas/generar_creencias.py 14     -> regenera solo la creencia 14

Qué hace:
  1. Escribe prototipo/js/creencias/creencia-NN.js (uno por creencia; no editar a mano).
  2. Actualiza la lista de <script> de prototipo/index.html (entre los marcadores
     <!-- <creencias> --> y <!-- </creencias> -->), así una creencia nueva aparece sola.

Para agregar una creencia: escríbela en el JSON (con sus 4 dibujos de jefe) y corre este script.
"""
import json, re, sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))
from texto_biblico import pasaje  # texto bíblico real (Reina-Valera 1909)

RAIZ = Path(__file__).resolve().parent.parent
JSON = RAIZ / "contenido" / "creencias.json"
PROTO = RAIZ / "prototipo"
CARPETA = PROTO / "js" / "creencias"
INDEX = PROTO / "index.html"
TINTES = ["0xffffff", "0xbbddff", "0xffd9a0", "0xff9a9a"]


def js(v):
    return json.dumps(v, ensure_ascii=False)


SIN_TEXTO = []  # citas que no se pudieron resolver (se usa la paráfrasis del JSON)


def reto(x):
    # El pergamino es el texto bíblico real de la referencia; si la cita no es un pasaje
    # (p. ej. «Cap. 24 del libro») o es demasiado larga, se usa el campo "pergamino" del JSON.
    real = pasaje(x["referencia"])
    if real is None and x.get("pergamino") and re.search(r"\d+:\d+", x["referencia"]):
        SIN_TEXTO.append(x["referencia"])
    perg = real or x.get("pergamino")
    r = 1 if real else 0
    if x["tipo"] != "ordenar":  # opcion, completar (completa el versículo) o quien (¿quién habla?)
        args = [x["enunciado"], x["respuestaCorrecta"], x["distractores"], x["referencia"], x["explicacion"], perg, r]
        return "  " + {"opcion": "op", "completar": "oc", "quien": "oq"}[x["tipo"]] + "(" + ",".join(js(a) for a in args) + ")"
    args = [x["enunciado"], x["secuenciaCorrecta"], x["referencia"], x["explicacion"], perg, r]
    return "  od(" + ",".join(js(a) for a in args) + ")"


def dibujo(filas):
    return "[\n" + ",\n".join("   " + js(f) for f in filas) + "]"


def nivel(i, nv):
    f = nv["jefeFicha"]
    ficha = f["aspecto"] + "\n\nSu mentira: " + f["mentira"] + "\n\nCómo vencerlo: " + f["comoVencerlo"]
    partes = [
        "n:" + js(nv["nombre"]), "s:" + js(nv["subtitulo"]), "e:" + js(nv["jefe"]), "ef:" + js(ficha),
        "tint:" + TINTES[i], "hc:%d" % nv["costoPistaLuz"],
    ]
    # "tipoJefe": persona, espiritu, figura o idea (sección del Libro del Peregrino)
    if nv.get("tipoJefe"):
        partes.append("k:" + js(nv["tipoJefe"]))
    # "transformacion" (opcional): el jefe no se destruye, se transforma (ej. Saulo -> Pablo)
    if nv.get("transformacion"):
        partes.append("tr:" + js(nv["transformacion"]))
    partes.append("dib:" + dibujo(nv["dibujo"]))
    if nv.get("dibujoTransformado"):
        partes.append("dibT:" + dibujo(nv["dibujoTransformado"]))
    items = ",\n".join(reto(x) for x in nv["nodos"])
    return " {" + ",\n  ".join(partes) + ",\n  items:[\n" + items + "]}"


def archivo(c):
    n = c["numero"]
    niveles = ",\n".join(nivel(i, nv) for i, nv in enumerate(c["niveles"]))
    return (
        f"// Creencia {n}: {c['nombre']}\n"
        "// Generado con herramientas/generar_creencias.py desde contenido/creencias.json. No editar a mano.\n"
        "registrarCreencia({num:%d,n:%s,ally:%s,piece:%s,pi:%s,pt:%s,pr:%s,tiers:[\n%s]});\n"
        % (n, js(c["nombreCorto"]), js(c["aliadoQueDesbloquea"]), js(c["piezaDeSion"]), js(c.get("piezaIcono", "muralla")), js(c.get("piezaTexto", "")), js(c.get("piezaReferencia", "")), niveles)
    )


def actualizar_index(numeros):
    html = INDEX.read_text(encoding="utf-8")
    tags = "\n".join(f'<script src="js/creencias/creencia-{n:02d}.js"></script>' for n in numeros)
    nuevo = "<!-- <creencias> (generado; no editar a mano) -->\n" + tags + "\n<!-- </creencias> -->"
    patron = re.compile(r"<!-- <creencias>.*?<!-- </creencias> -->", re.S)
    if not patron.search(html):
        sys.exit("No están los marcadores <!-- <creencias> --> en prototipo/index.html")
    INDEX.write_text(patron.sub(lambda m: nuevo, html), encoding="utf-8")


def main():
    datos = json.loads(JSON.read_text(encoding="utf-8"))
    creencias = sorted(datos["creencias"], key=lambda c: c["numero"])
    solo = int(sys.argv[1]) if len(sys.argv) > 1 else None
    CARPETA.mkdir(parents=True, exist_ok=True)
    for c in creencias:
        if solo and c["numero"] != solo:
            continue
        ruta = CARPETA / f"creencia-{c['numero']:02d}.js"
        ruta.write_text(archivo(c), encoding="utf-8")
        print(f"Creencia {c['numero']}: {sum(len(nv['nodos']) for nv in c['niveles'])} retos -> {ruta.relative_to(RAIZ)}")
    actualizar_index([c["numero"] for c in creencias])
    if SIN_TEXTO:
        print("Pasajes largos con paráfrasis (conviene acortar la cita):", "; ".join(sorted(set(SIN_TEXTO))))


if __name__ == "__main__":
    main()
