"""Genera prototipo/fuentes/tildes.woff2: mayúsculas con tilde para el juego.

La letra Press Start 2P dibuja Á, É, Í, Ó, Ú, Ü y Ñ como minúsculas (no tiene
espacio arriba de la mayúscula). Este script toma la mayúscula normal y le pone
encima un acento dibujado en la misma rejilla de píxeles, con una fila libre entre ambos.
El resultado es una fuente aparte («Peregrino Tildes», licencia OFL) que el juego
usa solo para esas letras; todo lo demás sigue en Press Start 2P.

Uso: python3 herramientas/fuente_tildes.py RUTA/press-start-2p-latin-400-normal.woff2
(el archivo viene del paquete npm @fontsource/press-start-2p). Requiere fonttools y brotli.
"""
import sys
from fontTools.ttLib import TTFont
from fontTools.subset import Subsetter, Options
from fontTools.pens.recordingPen import RecordingPen
from fontTools.pens.ttGlyphPen import TTGlyphPen

BASE = {'Á': 'A', 'É': 'E', 'Í': 'I', 'Ó': 'O', 'Ú': 'U', 'Ü': 'U', 'Ñ': 'N'}
PIXEL = 125          # la letra usa una rejilla de 8x8 en 1000 unidades
# Acentos dibujados a mano, sobre las columnas 0-6 de la letra. Fila 0 = la de más arriba.
# Entre la mayúscula (que llega a 1000) y el acento queda una fila libre.
AGUDO = ["....X..", "...X..."]
ACENTOS = {'Á': AGUDO, 'É': AGUDO, 'Í': AGUDO, 'Ó': AGUDO, 'Ú': AGUDO,
           'Ü': [".XX.XX."], 'Ñ': ["..XX..X", ".X..XX."]}
PARES = BASE

def contornos(gs, nombre):
    p = RecordingPen(); gs[nombre].draw(p)
    out, cur = [], []
    for op in p.value:
        cur.append(op)
        if op[0] in ('closePath', 'endPath'):
            out.append(cur); cur = []
    return out

def main(origen):
    f = TTFont(origen)
    opts = Options(); opts.name_IDs = ['*']; opts.notdef_outline = True
    s = Subsetter(opts); s.populate(text=''.join(BASE) + ''.join(BASE.values()))
    s.subset(f)
    cm = f.getBestCmap(); gs = f.getGlyphSet(); glyf = f['glyf']
    nuevos = {}
    alto = 1000
    for letra, base in BASE.items():
        pen = TTGlyphPen(gs)
        for c in contornos(gs, cm[ord(base)]):
            rp = RecordingPen(); rp.value = c; rp.replay(pen)
        filas = ACENTOS[letra]
        for i, fila in enumerate(filas):
            y = 1000 + PIXEL * (len(filas) - i)          # deja libre la fila 1000-1125
            for col, ch in enumerate(fila):
                if ch == 'X':
                    x = col * PIXEL
                    pen.moveTo((x, y)); pen.lineTo((x, y + PIXEL)); pen.lineTo((x + PIXEL, y + PIXEL)); pen.lineTo((x + PIXEL, y)); pen.closePath()
            alto = max(alto, y + PIXEL)
        nuevos[cm[ord(letra)]] = pen.glyph()
    for n, g in nuevos.items():
        glyf[n] = g
    # Quitar del mapa todo lo que no sea una mayúscula con tilde.
    for t in f['cmap'].tables:
        t.cmap = {k: v for k, v in t.cmap.items() if chr(k) in PARES}
    f['hhea'].ascent = alto; f['OS/2'].sTypoAscender = alto; f['OS/2'].usWinAscent = alto
    f['head'].yMax = alto
    for rec in f['name'].names:
        if rec.nameID in (1, 4, 16):
            rec.string = 'Peregrino Tildes'
        elif rec.nameID == 6:
            rec.string = 'PeregrinoTildes-Regular'
        elif rec.nameID == 3:
            rec.string = 'Peregrino Tildes 1.0'
    f.flavor = 'woff2'
    f.save('prototipo/fuentes/tildes.woff2')
    print('prototipo/fuentes/tildes.woff2:', ' '.join(PARES))

if __name__ == '__main__':
    main(sys.argv[1])
