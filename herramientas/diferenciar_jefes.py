#!/usr/bin/env python3
"""Hace que cada jefe tenga un dibujo propio.
Los jefes de un libro nuevo se arman al principio con el dibujo de otro jefe. Este script (determinista) deja
intacto al primero que usa un dibujo y transforma a los demás: espejo, otra paleta de colores y un emblema
de 5x5 según el tema del nombre (corona, nube, moneda, ojo...). Se corre antes de generar_unidades.py.
Uso: python3 herramientas/diferenciar_jefes.py [libro ...]   (por defecto: dtg)"""
import json, sys, zlib, glob, os
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from siluetas import SIL, CLAVES
RAIZ = os.path.join(os.path.dirname(__file__), '..', 'contenido', 'libros')
ORDEN = ['creencias', 'cc']  # dueños originales del arte (no se tocan)

# Emblemas 5x5 (. = transparente)
EMB = {
 'corona': ['G.G.G', 'GGGGG', 'GgGgG', 'GGGGG', '.....'],
 'nube':   ['.SSS.', 'SSSSS', 'SSSSS', '.sss.', '.C.C.'],
 'moneda': ['.GGG.', 'GYgYG', 'GgYgG', 'GYgYG', '.GGG.'],
 'ojo':    ['.....', '.WWW.', 'WWrWW', '.WWW.', '.....'],
 'llama':  ['..O..', '.OOO.', 'OYOYO', 'OYYYO', '.OOO.'],
 'cadena': ['S.S.S', '.sSs.', 'S.S.S', '.sSs.', 'S...S'],
 'espada': ['....S', '...S.', 'G.S..', '.GS..', 'BG...'],
 'pergamino': ['PPPPP', 'PKKKP', 'PKKPP', 'PKKKP', 'pppPP'],
 'ola':    ['.....', 'C.C..', 'cCcC.', 'ccccC', 'ccccc'],
 'pan':    ['.....', '.LLL.', 'LFLFL', 'lLLLl', '.....'],
 'calavera': ['.WWW.', 'WWWWW', 'WKWKW', '.WWW.', '.W.W.'],
 'rayo':   ['..YY.', '.YY..', 'YYYY.', '..YY.', '.Y...'],
 'corazon': ['.r.r.', 'rrrrr', 'rrrrr', '.rrr.', '..r..'],
 'estrella': ['..Y..', 'YYYYY', '.YYY.', 'YY.YY', '.....'],
 'balanza': ['..S..', 'SSSSS', 'S.S.S', 'S.S.S', 'sss.s'],
 'copa':   ['G...G', 'GGGGG', '.GGG.', '..G..', '.GGG.'],
 'serpiente': ['.EEE.', 'E...E', '.EEE.', 'E...e', '.eee.'],
 'espina': ['E...E', '.E.E.', '..E..', '.E.E.', 'E...E'],
 'vela':   ['..Y..', '..O..', '.PPP.', '.PPP.', '.PPP.'],
 'ancla':  ['..S..', '.SSS.', '..S..', 'S.S.S', '.SSS.'],
}
TEMA = [ # (fragmento del nombre, emblema)
 ('CORONA','corona'),('TRONO','corona'),('REY','corona'),('ORGULLO','corona'),('EXALTACI','corona'),('GLORIA','estrella'),
 ('TEMPESTAD','rayo'),('LAGO','ola'),('MAR ','ola'),('AGUA','ola'),('NOCHE','nube'),('NIEBLA','nube'),('ANSIEDAD','nube'),('SOMBRA','nube'),
 ('PAN','pan'),('HAMBRE','pan'),('VIENTRE','pan'),('MESA','pan'),
 ('TEMOR','calavera'),('MIEDO','calavera'),('MUERTE','calavera'),('LEGI','calavera'),
 ('MUNDO','moneda'),('RIQUEZA','moneda'),('DINERO','moneda'),('CODICIA','moneda'),('INTER','moneda'),('AVARICIA','moneda'),
 ('LEY','pergamino'),('LETRA','pergamino'),('TRADICI','pergamino'),('ESCRIB','pergamino'),('RITUAL','pergamino'),('FARISE','pergamino'),
 ('DUDA','ojo'),('INCREDUL','ojo'),('ESPÍA','ojo'),('VER','ojo'),('ENGAÑ','ojo'),
 ('FUEGO','llama'),('IRA','llama'),('VENGANZA','llama'),('ODIO','llama'),
 ('YUGO','cadena'),('SERVIDUMBRE','cadena'),('PESO','cadena'),('CADENA','cadena'),('PRISI','cadena'),('ESCLAV','cadena'),
 ('AMOR','corazon'),('CORAZ','corazon'),('LÁGRIMA','corazon'),('DOLOR','corazon'),
 ('SERPIENTE','serpiente'),('TENTA','serpiente'),('ACUSADOR','serpiente'),('MENTIRA','serpiente'),
 ('ESPADA','espada'),('GUERRA','espada'),('VIOLENCIA','espada'),('PODER','espada'),
 ('JUSTICIA','balanza'),('JUICIO','balanza'),('MÉRITO','balanza'),('OBRAS','balanza'),
 ('COPA','copa'),('FIESTA','copa'),('PLACER','copa'),('VINO','copa'),
 ('ESPINA','espina'),('QUEJA','espina'),('DETALLE','espina'),('CRÍTIC','espina'),
 ('OCIO','vela'),('LUZ','vela'),('APAGA','vela'),('IMPACIENCIA','vela'),
 ('CONFIANZA EN SÍ','ancla'),('YO ','ancla'),('DESERCI','ancla'),('ABANDON','ancla'),
]
# familias de color (se permutan juntas para cambiar la paleta sin perder el sombreado)
FAM = [('G','g','Y'), ('V','v','N'), ('E','e'), ('U','u'), ('C','c'), ('r','R','O'), ('B','b'), ('L','l','F'), ('S','s'), ('A','a')]

def semilla(t): return zlib.crc32(t.encode())
def espejo(f): return [r[::-1] for r in f]
def repaleta(f, s):
    fams = [x for x in FAM if any(c in ''.join(f) for c in x)]
    if len(fams) < 2: return f
    # rota las familias presentes (misma longitud de tono para no romper el sombreado)
    ok = [x for x in fams if len(x) == 2 or len(x) == 3]
    m = {}
    k = 1 + s % max(1, len(ok) - 1)
    for i, x in enumerate(ok):
        y = ok[(i + k) % len(ok)]
        for j, ch in enumerate(x): m[ch] = y[min(j, len(y) - 1)]
    return [''.join(m.get(c, c) for c in r) for r in f]
def sitio(f, h, w, k=0):
    """Busca un hueco de h x w todo transparente; prefiere esquinas."""
    H, W = len(f), len(f[0])
    cand = [(0, 0), (0, W - w), (H - h, 0), (H - h, W - w), (0, 1), (0, W - w - 1), (1, 0), (1, W - w)]
    cand = cand[k % len(cand):] + cand[:k % len(cand)]
    for y, x in cand + [(y, x) for y in range(H - h + 1) for x in range(W - w + 1)]:
        if y < 0 or x < 0: continue
        if all(f[y + i][x + j] == '.' for i in range(h) for j in range(w)): return y, x
    return None
def estampar(f, e, s, k=0):
    h, w = 5, 5
    p = sitio(f, h, w, k)
    if not p: return None
    y, x = p
    g = [list(r) for r in f]
    for i in range(h):
        for j in range(w):
            c = EMB[e][i][j]
            if c != '.': g[y + i][x + j] = c
    return [''.join(r) for r in g]
def marcar(f, k, s):
    """Cicatrices/brillos: unos píxeles de acento en el cuerpo (cambia el dibujo cuando no cabe un emblema)."""
    g = [list(r) for r in f]; H, W = len(g), len(g[0]); acento = 'YWKRrO'
    for i in range(3):
        v = zlib.crc32(('%d-%d-%d' % (s, k, i)).encode())
        y, x = 2 + v % (H - 3), 1 + (v >> 8) % (W - 2)
        if g[y][x] != '.' and g[y][x] not in 'K': g[y][x] = acento[(v >> 16) % len(acento)]
    return [''.join(r) for r in g]
def tema(nombre, s):
    n = ' ' + nombre.upper() + ' '
    for k, e in TEMA:
        if k in n: return e
    return sorted(EMB)[s % len(EMB)]

def elegir_silueta(nombre, s, usos):
    """Silueta por tema del nombre; si ya se usó mucho (o no hay tema), la menos usada."""
    n = ' ' + nombre.upper() + ' '
    for k, sil in CLAVES:
        if k in n and usos[sil] <= 5: return sil
    return sorted(SIL, key=lambda x: (usos[x], zlib.crc32((x + str(s)).encode())))[0]

def main():
    libros = sys.argv[1:] or ['dtg']
    vistos = set()
    usos = {k: 0 for k in SIL}
    for L in ORDEN:  # reserva los dibujos de los libros originales
        d = json.load(open(f'{RAIZ}/{L}/unidades.json'))
        for u in (d['unidades'] if isinstance(d, dict) else d):
            for n in u['niveles']: vistos.add(tuple(n['dibujo']))
    for L in libros:
        ruta = f'{RAIZ}/{L}/unidades.json'
        d = json.load(open(ruta)); us = d['unidades'] if isinstance(d, dict) else d
        cambios = 0
        for u in us:
            for n in u['niveles']:
                base = n['dibujo']; s = semilla(n['jefe'] + str(u['numero']))
                if L in ORDEN: vistos.add(tuple(base)); continue
                sil = elegir_silueta(n['jefe'], s, usos); usos[sil] += 1
                orig = SIL[sil]; n['_silueta'] = sil
                lista = [tema(n['jefe'], s)] + [x for x in sorted(EMB)]
                f = None
                for k in range(200):  # primer intento: el tema del nombre; si choca, otras combinaciones
                    g = list(orig)
                    if ((s >> 3) + k) & 1: g = espejo(g)
                    g2 = estampar(g, lista[(k // 6) % len(lista)], s, k)
                    if g2 is not None: g = g2
                    elif k > 1: g = marcar(g, k, s)
                    g = repaleta(g, (s >> 1) + k)
                    if tuple(g) not in vistos: f = g; break
                if f is None: f = g
                n['_orig'] = orig; n['dibujo'] = f; n['_variado'] = f
                vistos.add(tuple(f)); cambios += 1
        json.dump(d, open(ruta, 'w'), ensure_ascii=False, indent=2)
        print(L, 'jefes diferenciados:', cambios)
if __name__ == '__main__': main()
