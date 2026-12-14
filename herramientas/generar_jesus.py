"""Genera juego/game/jesus.js: palabras de Jesús (Reina-Valera 1909, dominio público) que el juego muestra
al empezar cada capítulo de «El Deseado de todas las gentes» y al ganar una unidad o un Juicio.
Solo se escribe la cita: el texto sale de contenido/biblia/rv1909.json. Uso: python3 herramientas/generar_jesus.py"""
import json, re, sys
from pathlib import Path
sys.path.insert(0, str(Path(__file__).resolve().parent))
from texto_biblico import pasaje

# Capítulo n de El Deseado (posición = n-1) -> cita donde habla Jesús
DTG = ["Juan 14:9", "Juan 5:39", "Mateo 5:17", "Juan 3:17", "Marcos 10:45", "Apocalipsis 22:16", "Juan 8:29", "Lucas 2:49",
 "Juan 15:18", "Juan 5:35", "Mateo 3:15", "Mateo 4:4", "Mateo 4:10", "Juan 1:39", "Juan 2:7", "Juan 2:16", "Juan 3:3",
 "Mateo 23:12", "Juan 4:14", "Juan 4:50", "Juan 5:8", "Mateo 11:11", "Marcos 1:15", "Lucas 4:21", "Mateo 4:19", "Marcos 1:25",
 "Mateo 8:3", "Mateo 9:13", "Marcos 2:27", "Juan 15:16", "Mateo 5:3", "Mateo 8:13", "Mateo 12:50", "Mateo 11:28", "Marcos 4:39",
 "Marcos 5:34", "Mateo 10:8", "Marcos 6:31", "Mateo 14:16", "Mateo 14:27", "Juan 6:35", "Mateo 15:11", "Mateo 15:28",
 "Mateo 16:6", "Mateo 16:24", "Mateo 17:7", "Marcos 9:23", "Mateo 18:4", "Juan 7:37", "Juan 8:11", "Juan 8:12", "Juan 10:11",
 "Lucas 10:20", "Lucas 10:37", "Lucas 17:21", "Marcos 10:14", "Marcos 10:21", "Juan 11:25", "Juan 10:18", "Mateo 20:28",
 "Lucas 19:10", "Lucas 7:47", "Lucas 19:42", "Mateo 21:19", "Mateo 21:13", "Mateo 22:37", "Marcos 12:43", "Juan 12:32",
 "Mateo 24:44", "Mateo 25:40", "Juan 13:15", "Lucas 22:19", "Juan 14:1", "Mateo 26:39", "Marcos 14:62", "Lucas 22:48",
 "Juan 18:36", "Lucas 23:34", "Juan 19:30", "Mateo 12:40", "Apocalipsis 1:17-18", "Juan 20:15", "Lucas 24:26", "Juan 20:21",
 "Juan 21:17", "Mateo 28:19-20", "Juan 14:3"]
# al ganar una unidad (se reparten según el número de la unidad)
VICT = ["Juan 16:33", "Mateo 25:21", "Juan 14:27", "Juan 15:11", "Juan 10:10", "Lucas 12:32", "Apocalipsis 3:21", "Juan 15:9",
 "Juan 12:26", "Mateo 28:20", "Juan 6:37", "Juan 14:6"]
# los siete «Yo soy» del evangelio de Juan (para el pergamino de Jesús en el Libro del Peregrino)
YOSOY = [("Juan 6:35", "Yo soy el pan de vida"), ("Juan 8:12", "Yo soy la luz del mundo"), ("Juan 10:9", "Yo soy la puerta"),
 ("Juan 10:11", "Yo soy el buen pastor"), ("Juan 11:25", "Yo soy la resurrección y la vida"),
 ("Juan 14:6", "Yo soy el camino, y la verdad, y la vida"), ("Juan 15:1", "Yo soy la vid verdadera")]
JUICIO = "Juan 8:32"
GRAN = "Mateo 25:23"


# fragmento exacto del pasaje (cuando el versículo trae narración o palabras de otra persona)
FRAG = {
 "Juan 14:9": "El que me ha visto, ha visto al Padre", "Apocalipsis 22:16": "Yo soy la raíz y el linaje de David, la estrella resplandeciente, y de la mañana.",
 "Mateo 3:15": "Deja ahora; porque así nos conviene cumplir toda justicia.", "Juan 1:39": "Venid y ved.",
 "Juan 2:7": "Henchid estas tinajuelas de agua.", "Juan 4:50": "Ve, tu hijo vive.", "Juan 11:25": "Yo soy la resurrección y la vida: el que cree en mí, aunque esté muerto, vivirá.",
 "Marcos 1:15": "El tiempo es cumplido, y el reino de Dios está cerca: arrepentíos, y creed al evangelio.", "Lucas 4:21": "Hoy se ha cumplido esta Escritura en vuestros oídos.",
 "Mateo 4:19": "Venid en pos de mí, y os haré pescadores de hombres.", "Marcos 1:25": "Enmudece, y sal de él.", "Mateo 8:3": "Quiero; sé limpio.",
 "Mateo 9:13": "Misericordia quiero, y no sacrificio: porque no he venido á llamar justos, sino pecadores á arrepentimiento.",
 "Mateo 8:13": "Ve, y como creiste te sea hecho.", "Marcos 4:39": "Calla, enmudece.", "Marcos 6:31": "Venid vosotros aparte al lugar desierto, y reposad un poco.",
 "Mateo 15:28": "Oh mujer, grande es tu fe; sea hecho contigo como quieres.", "Juan 7:37": "Si alguno tiene sed, venga á mí y beba.",
 "Juan 8:11": "Ni yo te condeno: vete, y no peques más.", "Juan 8:12": "Yo soy la luz del mundo: el que me sigue, no andará en tinieblas, mas tendrá la lumbre de la vida.",
 "Lucas 10:37": "Ve, y haz tú lo mismo.", "Marcos 10:21": "Una cosa te falta: ve, vende todo lo que tienes, y da á los pobres, y tendrás tesoro en el cielo; y ven, sígueme, tomando tu cruz.",
 "Lucas 19:42": "¡Oh si también tú conocieses, á lo menos en este tu día, lo que toca á tu paz! mas ahora está encubierto de tus ojos.",
 "Mateo 21:19": "Nunca más para siempre nazca de ti fruto.", "Lucas 22:19": "Esto es mi cuerpo, que por vosotros es dado: haced esto en memoria de mí.",
 "Mateo 26:39": "Padre mío, si es posible, pase de mí este vaso; empero no como yo quiero, sino como tú.",
 "Marcos 14:62": "Yo soy; y veréis al Hijo del hombre sentado á la diestra de la potencia de Dios, y viniendo en las nubes del cielo.",
 "Juan 18:36": "Mi reino no es de este mundo: si de este mundo fuera mi reino, mis servidores pelearían para que yo no fuera entregado á los Judíos: ahora, pues, mi reino no es de aquí.",
 "Lucas 23:34": "Padre, perdónalos, porque no saben lo que hacen.", "Juan 19:30": "Consumado es.",
 "Apocalipsis 1:17-18": "No temas: yo soy el primero y el último; y el que vivo, y he sido muerto; y he aquí que vivo por siglos de siglos, Amén.",
 "Juan 20:15": "Mujer, ¿por qué lloras? ¿á quién buscas?", "Juan 21:17": "Apacienta mis ovejas.",
 "Mateo 28:19-20": "Por tanto, id, y doctrinad á todos los Gentiles, bautizándolos en el nombre del Padre, y del Hijo, y del Espíritu Santo: Enseñándoles que guarden todas las cosas que os he mandado: y he aquí, yo estoy con vosotros todos los días, hasta el fin del mundo.",
 "Mateo 28:20": "y he aquí, yo estoy con vosotros todos los días, hasta el fin del mundo.", "Marcos 12:43": "De cierto os digo que esta viuda pobre echó más que todos los que han echado en el arca",
}

def solo_palabras(t):
    # quita la frase de narración inicial («Y Jesús le dijo: …») si la hay
    m = re.match(r"^[^:«]{0,80}\b(dijo|dice|respondió|respondiendo|dícele|díjole|díjoles|clamó|habló)\b[^:«]{0,60}:\s*(.+)$", t)
    if m: t = m.group(2)
    t = t.strip()
    return t[0].upper() + t[1:]

def p(ref):
    t = pasaje(ref)
    if not t: sys.exit("cita no encontrada: " + ref)
    t = re.sub(r"\s+", " ", re.sub(r"\[\d+\]", " ", t))
    if ref in FRAG:
        i = t.lower().find(FRAG[ref].lower())
        if i < 0: sys.exit("el fragmento no está en el pasaje: " + ref)
        t = t[i:i + len(FRAG[ref])]
    else:
        t = solo_palabras(t)
    t = t.replace("; Y ", "; y ").strip(); t = t[0].upper() + t[1:]
    if t[-1] in ":;,": t = t[:-1] + "."
    elif t[-1] not in ".!?»": t += "."
    if len(t) > 260: sys.exit("demasiado larga (%d): %s" % (len(t), ref))
    return {"r": ref, "t": t}

def yo(ref, frase):
    t = re.sub(r"\s+", " ", pasaje(ref) or "")
    if frase not in t: sys.exit("«Yo soy» no está en " + ref)
    return {"r": ref, "t": frase + "."}

assert len(DTG) == 87, len(DTG)
datos = {"dtg": [p(r) for r in DTG], "vict": [p(r) for r in VICT], "juicio": p(JUICIO), "gran": p(GRAN), "yosoy": [yo(r, f) for r, f in YOSOY]}
js = "// Generado por herramientas/generar_jesus.py (texto: Reina-Valera 1909). No editar a mano.\nexport const JESUS=" + json.dumps(datos, ensure_ascii=False, indent=1) + "\n"
(Path(__file__).resolve().parent.parent / "juego" / "game" / "jesus.js").write_text(js, encoding="utf-8")
print("ok", max(len(x["t"]) for x in datos["dtg"]), "caracteres máx.")
