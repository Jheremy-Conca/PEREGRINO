"""Genera los archivos de contenido del prototipo a partir de contenido/libros/<libro>/unidades.json.

Uso:
  python3 herramientas/generar_unidades.py                 -> regenera todos los libros
  python3 herramientas/generar_unidades.py creencias       -> regenera un libro
  python3 herramientas/generar_unidades.py creencias 14    -> regenera solo la unidad 14 de ese libro

Qué hace:
  1. Escribe juego/game/libros/<libro>/unidad-NN.js (módulos ES, uno por unidad; no editar a mano).
  2. Escribe juego/game/libros/index.js, que importa todas las unidades de todos los libros del catálogo
     contenido/libros.json (el juego lo carga al arrancar).
  (El prototipo antiguo, prototipo/, quedó congelado: ya no se regenera.)

Para agregar una unidad: escríbela en el JSON del libro (con sus 4 dibujos de jefe) y corre este script.
Para agregar un libro: agrégalo a contenido/libros.json y crea contenido/libros/<id>/unidades.json.
"""
import json, re, sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))
from texto_biblico import pasaje  # texto bíblico real (Reina-Valera 1909)

RAIZ = Path(__file__).resolve().parent.parent
CATALOGO = RAIZ / "contenido" / "libros.json"
GAME = RAIZ / "juego" / "game"
DESTINO = GAME / "libros"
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
    if x["tipo"] == "unir":  # unir pares: cada elemento de la izquierda con el de la derecha
        args = [x["enunciado"], x["pares"], x["referencia"], x["explicacion"], perg, r]
        return "  ou(" + ",".join(js(a) for a in args) + ")"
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


def archivo(libro, c):
    n = c["numero"]
    niveles = ",\n".join(nivel(i, nv) for i, nv in enumerate(c["niveles"]))
    return (
        f"// {libro} · unidad {n}: {c['nombre']}\n"
        "// Generado con herramientas/generar_unidades.py desde contenido/libros/%s/unidades.json. No editar a mano.\n"
        "import {registrarUnidad,op,oc,oq,od,ou} from '../../base.js'\n"
        "registrarUnidad(%s,{num:%d,n:%s,ally:%s,piece:%s,pi:%s,pt:%s,pr:%s,tiers:[\n%s]});\n"
        % (libro, js(libro), n, js(c["nombreCorto"]), js(c["aliadoQueDesbloquea"]), js(c["piezaDeSion"]), js(c.get("piezaIcono", "muralla")), js(c.get("piezaTexto", "")), js(c.get("piezaReferencia", "")), niveles)
    )


def escribir_index(libros):
    lineas = ["// Generado con herramientas/generar_unidades.py. No editar a mano.",
              "// Importa todas las unidades de todos los libros: cada una se registra sola en BIBLIOTECA."]
    for libro in libros:
        for f in sorted((DESTINO / libro).glob("unidad-*.js")):
            lineas.append(f"import './{libro}/{f.name}'")
    (DESTINO / "index.js").write_text("\n".join(lineas) + "\n", encoding="utf-8")


def main():
    catalogo = [l["id"] for l in json.loads(CATALOGO.read_text(encoding="utf-8"))["libros"]]
    args = sys.argv[1:]
    solo_libro = args[0] if args else None
    solo = int(args[1]) if len(args) > 1 else None
    if solo_libro and solo_libro not in catalogo:
        sys.exit("Libro desconocido: %s (catálogo: %s)" % (solo_libro, ", ".join(catalogo)))
    for libro in catalogo:
        ruta_json = RAIZ / "contenido" / "libros" / libro / "unidades.json"
        if not ruta_json.exists() or (solo_libro and libro != solo_libro):
            continue
        carpeta = DESTINO / libro
        carpeta.mkdir(parents=True, exist_ok=True)
        unidades = sorted(json.loads(ruta_json.read_text(encoding="utf-8"))["unidades"], key=lambda c: c["numero"])
        for c in unidades:
            if solo and c["numero"] != solo:
                continue
            ruta = carpeta / f"unidad-{c['numero']:02d}.js"
            ruta.write_text(archivo(libro, c), encoding="utf-8")
            print(f"{libro} {c['numero']}: {sum(len(nv['nodos']) for nv in c['niveles'])} retos -> {ruta.relative_to(RAIZ)}")
    escribir_index(catalogo)
    if SIN_TEXTO:
        print("Pasajes largos con paráfrasis (conviene acortar la cita):", "; ".join(sorted(set(SIN_TEXTO))))


if __name__ == "__main__":
    main()
