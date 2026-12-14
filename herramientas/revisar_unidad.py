"""Revisa las unidades de un libro (contenido/libros/<libro>/unidades.json) contra las reglas del juego.

Uso:  python3 herramientas/revisar_unidad.py creencias 5   (una unidad de un libro)
      python3 herramientas/revisar_unidad.py creencias     (todas las de un libro)
      python3 herramientas/revisar_unidad.py               (todos los libros)

Reglas que comprueba:
  - 4 niveles de 5 retos; un solo «ordenar» por nivel.
  - Tipos: opcion, ordenar (uno por nivel), completar (completa el versículo), quien (¿quién habla?) y unir (4 pares; como máximo uno por nivel).
  - Enunciado de hasta 120 caracteres (150 en «completar»); cada opción de hasta 65; 3 distractores.
  - La respuesta correcta nunca es la única opción más larga.
  - «Alguien dice» solo en el nivel 4.
  - Costos de pista 10, 15, 20 y 30.
  - La cita de cada reto es un pasaje real, no pasa de 900 caracteres y no repite versículos de otras creencias
    ni de otro reto de la misma creencia (salvo que se marque con «repite» en la referencia).
"""
import json, sys
from pathlib import Path
sys.path.insert(0, str(Path(__file__).resolve().parent))
from texto_biblico import claves, pasaje

RAIZ = Path(__file__).resolve().parent.parent
LIBROS = [l["id"] for l in json.loads((RAIZ / "contenido" / "libros.json").read_text(encoding="utf-8"))["libros"]]
if len(sys.argv) < 2:  # sin argumentos: todos los libros
    import subprocess
    sys.exit(max(subprocess.call([sys.executable, __file__, l]) for l in LIBROS))
libro = sys.argv[1]
if libro not in LIBROS:
    sys.exit("Libro desconocido: %s (catálogo: %s)" % (libro, ", ".join(LIBROS)))
datos = json.loads((RAIZ / "contenido" / "libros" / libro / "unidades.json").read_text(encoding="utf-8"))["unidades"]
solo = int(sys.argv[2]) if len(sys.argv) > 2 else None
usados = {}  # (libro, cap, vers) -> (creencia, nivel, reto)
for c in datos:
    for i, nv in enumerate(c["niveles"]):
        for j, x in enumerate(nv["nodos"]):
            for k in claves(x["referencia"]):
                usados.setdefault(k, []).append((c["numero"], i + 1, j + 1))
malo = 0
for c in datos:
    if solo and c["numero"] != solo:
        continue
    errs = []
    for i, nv in enumerate(c["niveles"]):
        L = "C%d N%d" % (c["numero"], i + 1)
        if nv["costoPistaLuz"] != [10, 15, 20, 30][i]: errs.append(L + ": costo de pista %s" % nv["costoPistaLuz"])
        nodos = nv["nodos"]
        if len(nodos) != 5: errs.append(L + ": %d retos" % len(nodos))
        if sum(x["tipo"] == "unir" for x in nodos) > 1: errs.append(L + ": más de un unir")
        if sum(x["tipo"] == "ordenar" for x in nodos) != 1: errs.append(L + ": debe haber un solo ordenar")
        for j, x in enumerate(nodos):
            R = "%s R%d" % (L, j + 1)
            if len(x["enunciado"]) > (150 if x["tipo"] == "completar" else 120): errs.append(R + ": enunciado de %d caracteres" % len(x["enunciado"]))
            if "Alguien dice" in x["enunciado"] and i != 3: errs.append(R + ": «Alguien dice» fuera del nivel 4")
            if x["tipo"] == "unir":
                pr = x.get("pares", [])
                if len(pr) != 4: errs.append(R + ": unir con %d pares (deben ser 4)" % len(pr))
                if any(len(a) > 30 for a, b in pr): errs.append(R + ": elemento izquierdo de más de 30 caracteres")
                if any(len(b) > 55 for a, b in pr): errs.append(R + ": elemento derecho de más de 55 caracteres")
                if len({b for a, b in pr}) != len(pr) or len({a for a, b in pr}) != len(pr): errs.append(R + ": unir con elementos repetidos")
                if len(x["enunciado"]) > 70: errs.append(R + ": enunciado de unir de más de 70 caracteres")
            elif x["tipo"] != "ordenar":
                ops = [x["respuestaCorrecta"]] + x["distractores"]
                if len(x["distractores"]) != 3: errs.append(R + ": %d distractores" % len(x["distractores"]))
                for o in ops:
                    if len(o) > 65: errs.append(R + ": opción de %d caracteres: %s" % (len(o), o[:30]))
                m = max(len(o) for o in ops)
                if len(x["respuestaCorrecta"]) == m and sum(len(o) == m for o in ops) == 1:
                    errs.append(R + ": la respuesta correcta es la única más larga")
            else:
                if len(x["secuenciaCorrecta"]) != 4: errs.append(R + ": ordenar con %d pasos" % len(x["secuenciaCorrecta"]))
                if any(len(o) > 65 for o in x["secuenciaCorrecta"]): errs.append(R + ": paso de más de 65 caracteres")
            ks = claves(x["referencia"])
            t = pasaje(x["referencia"])
            if ks and t is None: errs.append(R + ": cita demasiado larga: " + x["referencia"])
            elif t and len(t) > 900: errs.append(R + ": pasaje de %d caracteres" % len(t))
            if "repite" not in x["referencia"]:
                for k in ks:
                    otros = [u for u in usados.get(k, []) if u != (c["numero"], i + 1, j + 1)]
                    if otros:
                        errs.append(R + ": repite versículo con C%d N%d R%d (%s)" % (otros[0] + (x["referencia"],)))
                        break
    print("%s %d: %s" % (libro, c["numero"], "OK" if not errs else "%d avisos" % len(errs)))
    for e in errs: print("  -", e)
    malo += len(errs)
sys.exit(1 if malo else 0)
