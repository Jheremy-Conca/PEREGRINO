#!/usr/bin/env python3
"""Deja a cada jefe con un dibujo propio, distinto en diseño (no solo en color) al de todos los demás.
Orden de los libros: creencias, cc, dtg, gc (y los que vengan después). Para cada jefe:
  - si su dibujo ya es único (silueta a >= MIN_KEEP casillas de cualquier otro ya aceptado) se queda tal cual;
  - si no, se le asigna un diseño nuevo: una silueta dibujada a mano (herramientas/siluetas.py) si el nombre encaja
    con una y no se usó antes, o si no un monstruo armado por herramientas/monstruos.py (cuerpo, cabeza, laterales,
    base, cara y patrón, siempre con silueta distinta a las demás).
Los jefes de dtg se marcan con "_gen": true para no rehacerlos cada vez que se corre el script.
Los jefes que son personas (arte_jefes.js, JEFEV) se dibujan con el sistema de héroes y no entran en la cuenta.
Uso: python3 herramientas/jefes_unicos.py [libro ...]   (por defecto: creencias cc dtg gc)"""
import json, os, re, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from siluetas import SIL, CLAVES
import monstruos as M
import dibujos_jefes as DJ

RAIZ = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'contenido', 'libros')
JUEGO = os.path.join(RAIZ, '..', '..', 'juego', 'game', 'arte_jefes.js')
MIN_KEEP = 26    # los dibujos originales se conservan si se distinguen en al menos tanto
MIN_NUEVO = 36   # los nuevos tienen que distinguirse en al menos tanto
ORDEN = ['creencias', 'cc', 'dtg', 'gc', 'pp', 'hch', 'pv']
FORZAR = {'dtg', 'gc', 'pp', 'hch', 'pv'}  # estos libros se rehacen del todo la primera vez (sin "_gen")


def personas():
    s = open(JUEGO, encoding='utf-8').read()
    ini = s.index('export const JEFEV'); fin = s.index('};', ini)
    return set(re.findall(r"^ '([^']+)':", s[ini:fin], re.M))


def silueta_para(nombre, usadas):
    n = ' ' + nombre.upper() + ' '
    for k, sil in CLAVES:
        if k in n and sil not in usadas:
            return sil
    return None


def main():
    libros = sys.argv[1:] or ORDEN
    libros = [l for l in ORDEN if l in libros] + [l for l in libros if l not in ORDEN]
    pers = personas()
    manos = DJ.cargar()
    usados, sils = [M.mascara(f) for f in manos.values()], set()  # los dibujos a mano reservan su silueta
    mano_usados, sin_mano = set(), []
    total = {}
    for L in libros:
        ruta = f'{RAIZ}/{L}/unidades.json'
        texto = open(ruta, encoding='utf-8').read()
        d = json.loads(texto); us = d['unidades'] if isinstance(d, dict) else d
        nuevos, cambios, veces = [], 0, {}
        for u in us:
            for n in u['niveles']:
                f = n['dibujo']
                if n['jefe'] in pers:
                    nuevos.append(f); continue
                k = veces.get(n['jefe'], 0); veces[n['jefe']] = k + 1
                h = DJ.buscar(manos, L, n['jefe'], k)
                if h:  # dibujo hecho a mano para este jefe (herramientas/dibujos/)
                    if n['dibujo'] != h: cambios += 1
                    n['dibujo'] = list(h); n['_gen'] = True; mano_usados.add((L, n['jefe'], k))
                    for kk in ('_orig', '_variado', '_silueta'): n.pop(kk, None)
                    nuevos.append(n['dibujo']); continue
                m = M.mascara(f)
                conservar = (L not in FORZAR or n.get('_gen')) and min((M.distancia(m, x) for x in usados), default=999) >= MIN_KEEP
                if not conservar:
                    sil = silueta_para(n['jefe'], sils)
                    if sil:
                        g = SIL[sil]
                        if min((M.distancia(M.mascara(g), x) for x in usados), default=999) < MIN_NUEVO: sil = None
                    if sil: sils.add(sil); f = list(SIL[sil])
                    else: f, _ = M.crear(n['jefe'], '%s%s' % (L, u['numero']), usados, MIN_NUEVO)
                    n['dibujo'] = f; n['_gen'] = True; cambios += 1; sin_mano.append((L, n['jefe']))
                    m = M.mascara(f)
                for k in ('_orig', '_variado', '_silueta'): n.pop(k, None)
                usados.append(m); nuevos.append(n['dibujo'])
        if cambios or L == 'dtg':
            if isinstance(d, dict) and L == 'dtg':
                d['_nota'] = ('Los dibujos de jefes los hace herramientas/jefes_unicos.py: cada jefe tiene un diseño distinto '
                              '(siluetas a mano de siluetas.py o monstruos armados por monstruos.py). "_gen" marca los generados.')
                open(ruta, 'w', encoding='utf-8').write(json.dumps(d, ensure_ascii=False, indent=2))
            else:  # conserva el formato del archivo: solo se cambian los bloques "dibujo"
                it = iter(nuevos)
                pat = re.compile(r'("dibujo": \[\n)((?:[ \t]*"[^"\n]*",?\n){14})')
                def rep(mo):
                    filas = next(it)
                    lineas = mo.group(2).split('\n')[:-1]
                    sang = re.match(r'[ \t]*', lineas[0]).group(0)
                    return mo.group(1) + ''.join('%s"%s"%s\n' % (sang, r, ',' if i < 13 else '') for i, r in enumerate(filas))
                nt = pat.sub(rep, texto)
                open(ruta, 'w', encoding='utf-8').write(nt)
        total[L] = cambios
    print('jefes con diseño nuevo:', total)
    sobran = [k for k in manos if (k.split('/')[0] in libros) and not any(k == f'{l}/{j}' + (f' #{v + 1}' if v else '') for l, j, v in mano_usados)]
    if sobran: print('dibujos a mano sin jefe que los use:', sobran)
    if sin_mano: print('jefes aún sin dibujo a mano (%d):' % len(sin_mano), '; '.join(f'{l}:{j}' for l, j in sin_mano))


if __name__ == '__main__':
    main()
