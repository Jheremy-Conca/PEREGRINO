"""Copia una creencia del JSON de contenido al prototipo HTML.

Uso: python3 herramientas/json_a_prototipo.py 1
Reemplaza el bloque entre «// <creencia-N>» y «// </creencia-N>» del prototipo.
(Las creencias 1 a 13 tienen marcadores. Para una creencia nueva, agrega sus marcadores y su entrada en VARS.)
"""
import json, re, sys
from pathlib import Path

RAIZ = Path(__file__).resolve().parent.parent
JSON = RAIZ / "contenido" / "creencias.json"
HTML = RAIZ / "prototipo" / "peregrino-prototipo.html"
VARS = {1: ("TIERS", "Q"), 2: ("T2", "Q2"), 3: ("T3", "Q3"), 4: ("T4", "Q4"), 5: ("T5", "Q5"), 6: ("T6", "Q6"), 7: ("T7", "Q7"), 8: ("T8", "Q8"), 9: ("T9", "Q9"), 10: ("T10", "Q10"), 11: ("T11", "Q11"), 12: ("T12", "Q12"), 13: ("T13", "Q13")}
TINTES = ["0xffffff", "0xbbddff", "0xffd9a0", "0xff9a9a"]

def js(v):
    return json.dumps(v, ensure_ascii=False)

def nodo(x):
    if x["tipo"] == "opcion":
        args = [x["enunciado"], x["respuestaCorrecta"], x["distractores"], x["referencia"], x["explicacion"], x.get("pergamino")]
        return " op(" + ",".join(js(a) for a in args) + ")"
    args = [x["enunciado"], x["secuenciaCorrecta"], x["referencia"], x["explicacion"], x.get("pergamino")]
    return " od(" + ",".join(js(a) for a in args) + ")"

def bloque(n, creencia):
    t, q = VARS[n]
    niveles = []
    for i, nv in enumerate(creencia["niveles"]):
        items = ",\n".join(nodo(x) for x in nv["nodos"])
        f = nv["jefeFicha"]
        ficha = f["aspecto"] + "\n\nSu mentira: " + f["mentira"] + "\n\nCómo vencerlo: " + f["comoVencerlo"]
        # "transformacion" (opcional): el jefe no se destruye, se transforma (ej. Saulo -> Pablo)
        tr = (",tr:" + js(nv["transformacion"])) if nv.get("transformacion") else ""
        niveles.append("{n:%s,s:%s,e:%s,ef:%s,tint:%s,hc:%d%s,items:[\n%s]}" % (
            js(nv["nombre"]), js(nv["subtitulo"]), js(nv["jefe"]), js(ficha), TINTES[i], nv["costoPistaLuz"], tr, items))
    return (f"// <creencia-{n}> (generado con herramientas/json_a_prototipo.py; no editar a mano)\n"
            f"const {t}=[\n" + ",\n".join(niveles) + "\n];\n"
            f"const {q}=[];{t}.forEach((t,i)=>t.items.forEach(x=>{{x.tier=i;{q}.push(x)}}));\n"
            f"// </creencia-{n}>")

def main():
    n = int(sys.argv[1]) if len(sys.argv) > 1 else 1
    datos = json.loads(JSON.read_text(encoding="utf-8"))
    creencia = next(c for c in datos["creencias"] if c["numero"] == n)
    html = HTML.read_text(encoding="utf-8")
    patron = re.compile(rf"// <creencia-{n}>.*?// </creencia-{n}>", re.S)
    if not patron.search(html):
        sys.exit(f"No hay marcadores <creencia-{n}> en el prototipo.")
    HTML.write_text(patron.sub(lambda m: bloque(n, creencia), html), encoding="utf-8")
    print(f"Creencia {n}: {sum(len(nv['nodos']) for nv in creencia['niveles'])} retos copiados al prototipo.")

if __name__ == "__main__":
    main()
