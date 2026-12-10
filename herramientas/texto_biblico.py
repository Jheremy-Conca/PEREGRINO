"""Texto bíblico real (Reina-Valera 1909, dominio público) para los pergaminos del juego.

Uso en la terminal:
  python3 herramientas/texto_biblico.py "Colosenses 1:13-14"
  python3 herramientas/texto_biblico.py "Dn 8:27; 9:22-23"

Desde otros scripts:
  from texto_biblico import pasaje
  pasaje("Mt 24:36")   -> texto con los versículos, o None si la cita no es un pasaje bíblico

El texto está en contenido/biblia/rv1909.json (66 libros > capítulos > versículos).
Fuente: Reina-Valera 1909 (dominio público), digitalizada en scrollmapper/bible_databases.
"""
import json, re, sys, unicodedata
from pathlib import Path

RAIZ = Path(__file__).resolve().parent.parent
RV = json.loads((RAIZ / "contenido" / "biblia" / "rv1909.json").read_text(encoding="utf-8"))

LIBROS = ["Génesis", "Éxodo", "Levítico", "Números", "Deuteronomio", "Josué", "Jueces", "Rut", "1 Samuel", "2 Samuel",
          "1 Reyes", "2 Reyes", "1 Crónicas", "2 Crónicas", "Esdras", "Nehemías", "Ester", "Job", "Salmos", "Proverbios",
          "Eclesiastés", "Cantares", "Isaías", "Jeremías", "Lamentaciones", "Ezequiel", "Daniel", "Oseas", "Joel", "Amós",
          "Abdías", "Jonás", "Miqueas", "Nahúm", "Habacuc", "Sofonías", "Hageo", "Zacarías", "Malaquías", "Mateo", "Marcos",
          "Lucas", "Juan", "Hechos", "Romanos", "1 Corintios", "2 Corintios", "Gálatas", "Efesios", "Filipenses", "Colosenses",
          "1 Tesalonicenses", "2 Tesalonicenses", "1 Timoteo", "2 Timoteo", "Tito", "Filemón", "Hebreos", "Santiago",
          "1 Pedro", "2 Pedro", "1 Juan", "2 Juan", "3 Juan", "Judas", "Apocalipsis"]
# abreviaturas (sin tildes ni puntos, en minúsculas) -> índice
ABREV = {"gn": 0, "ex": 1, "lv": 2, "nm": 3, "dt": 4, "jos": 5, "jue": 6, "rt": 7, "1 s": 8, "2 s": 9, "1 r": 10, "1 re": 10,
         "2 r": 11, "2 re": 11, "1 cr": 12, "2 cr": 13, "esd": 14, "neh": 15, "est": 16, "sal": 18, "pr": 19, "ec": 20,
         "cnt": 21, "is": 22, "jer": 23, "lm": 24, "ez": 25, "dn": 26, "os": 27, "jl": 28, "am": 29, "abd": 30, "jon": 31,
         "mi": 32, "nah": 33, "hab": 34, "sof": 35, "hag": 36, "zac": 37, "mal": 38, "mt": 39, "mr": 40, "mc": 40, "lc": 41,
         "jn": 42, "hch": 43, "ro": 44, "1 co": 45, "2 co": 46, "ga": 47, "gal": 47, "ef": 48, "fil": 49, "col": 50,
         "1 ts": 51, "2 ts": 52, "1 ti": 53, "2 ti": 54, "tit": 55, "flm": 56, "heb": 57, "stg": 58, "1 p": 59, "2 p": 60,
         "1 jn": 61, "2 jn": 62, "3 jn": 63, "jud": 64, "ap": 65}


def _norm(s):
    s = unicodedata.normalize("NFD", s.lower())
    return re.sub(r"[̀-ͯ.]", "", s).strip()


MAXIMO = 1500  # más largo que esto se deja la paráfrasis y se avisa (conviene acortar la cita)
NOMBRES = {_norm(n): i for i, n in enumerate(LIBROS)}
NOMBRES["salmo"] = 18
NOMBRES["cantares"] = 21
NOMBRES["marcos"] = 40
_CIRC = str.maketrans("âêîôûÂÊÎÔÛ", "áéíóúÁÉÍÓÚ")
# libros de un solo capítulo: la cita no lleva capítulo («Judas 6», «3 Juan 9-10»)
UN_CAP = {56, 30, 62, 63, 64}


def libro(txt):
    k = _norm(txt)
    return NOMBRES.get(k, ABREV.get(k))


def _limpia(t):
    t = t.translate(_CIRC)
    t = re.sub(r"^(Aleph|Beth|Gimel|Daleth|He|Vau|Zain|Heth|Teth|Jod|Caph|Lamed|Mem|Nun|Samech|Ain|Pe|Sade|Coph|Resh|Sin|Tau)\. ", "", t)  # letras del Salmo 119
    t = re.sub(r"\s+(La|El) (primera|segunda|tercera)? ?(Epístola|Carta)\b.*$", "", t)  # nota final de algunas cartas
    # El texto trae en mayúsculas las primeras palabras: «EN el principio», «Y JESÚS, lleno...»
    pal = t.split(" ")
    for i in range(min(3, len(pal))):
        core = re.sub(r"[^\wÁÉÍÓÚÑÜ]", "", pal[i])
        if len(core) >= 2 and core == core.upper():
            pal[i] = pal[i].capitalize() if i == 0 else pal[i][0] + pal[i][1:].lower()
    return " ".join(pal)


# La numeración de la Reina-Valera 1909 difiere en pocos lugares de la usual: (libro, capítulo) -> desplazamiento
DESPLAZA = {(46, 13): -1}  # 2 Corintios 13:14 es el versículo 13 en esta edición


def _versiculos(b, cap, v1, v2):
    caps = RV[b]
    if 0 < cap <= len(caps) and (b, cap) in DESPLAZA:
        vs0 = caps[cap - 1]
        if v1 <= len(vs0) and not vs0[v1 - 1]:  # el versículo está vacío en esta edición
            v1 += DESPLAZA[(b, cap)]; v2 += DESPLAZA[(b, cap)]
    if cap < 1 or cap > len(caps):
        return None
    vs = caps[cap - 1]
    v2 = min(v2, len(vs))
    if v1 < 1 or v1 > v2:
        return None
    return [(v, _limpia(vs[v - 1])) for v in range(v1, v2 + 1) if vs[v - 1]]


def trozos(ref):
    """Convierte una cita en una lista de (cita corta, [(n, texto)]). None si no es un pasaje bíblico."""
    out = []
    b = cap = None
    for seg in [s.strip() for s in ref.split(";") if s.strip()]:
        m = re.match(r"^((?:[123] ?)?[A-Za-zÁÉÍÓÚáéíóúñÑ]+\.?)\s+(.*)$", seg)
        resto = seg
        if m and libro(m.group(1)) is not None:
            b = libro(m.group(1)); resto = m.group(2); cap = None
        elif b is None:
            return None
        if not re.match(r"^[\d:,\- ]+$", resto):
            return None
        for tok in [t.strip() for t in resto.split(",") if t.strip()]:
            m2 = re.match(r"^(\d+):(\d+)-(\d+):(\d+)$", tok)
            if m2:  # de un capítulo a otro: «22:8-23:3»
                c1, a1, c2, z2 = map(int, m2.groups())
                vs = _versiculos(b, c1, a1, 999) or []
                for cc in range(c1 + 1, c2):
                    vs += _versiculos(b, cc, 1, 999) or []
                vs2 = _versiculos(b, c2, 1, z2)
                if not vs or not vs2:
                    return None
                out.append(("%s %s" % (LIBROS[b], tok), vs + vs2, [(b, c1, n) for n, _ in vs[:len(vs) - len(vs2)] if True] + [(b, c2, n) for n, _ in vs2])); cap = c2
                continue
            if ":" in tok:
                c, v = tok.split(":"); cap = int(c); tok = v
            elif b in UN_CAP and cap is None:
                cap = 1
            elif cap is None:
                return None  # capítulo entero: no se muestra
            a, _, z = tok.partition("-")
            vs = _versiculos(b, cap, int(a), int(z or a))
            if not vs:
                return None
            out.append(("%s %d:%s" % (LIBROS[b], cap, tok), vs, [(b, cap, n) for n, _ in vs]))
    return out or None


def claves(ref):
    """Conjunto de versículos (libro, capítulo, versículo) que cita una referencia; vacío si no es un pasaje."""
    t = trozos(ref)
    return {k for _, _, ks in t for k in ks} if t else set()


def pasaje(ref):
    t = trozos(ref)
    if not t or sum(len(x) for _, vs, _k in t for _, x in vs) > MAXIMO:
        return None
    partes = []
    for cita, vs, _k in t:
        txt = " ".join(("[%d] " % n if len(vs) > 1 else "") + x for n, x in vs)
        partes.append(("%s: " % cita if len(t) > 1 else "") + txt)
    return "\n\n".join(partes)


if __name__ == "__main__":
    for r in sys.argv[1:]:
        print(r, "->", pasaje(r) or "(no es un pasaje bíblico)")
