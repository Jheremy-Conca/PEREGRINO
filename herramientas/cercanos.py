#!/usr/bin/env python3
"""Lista los jefes cuya silueta se parece demasiado a la de otro (distancia < UMBRAL casillas)."""
import json, sys, os
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import monstruos as M
UMBRAL = int(sys.argv[1]) if len(sys.argv) > 1 else 20
it = []
for L in ['creencias', 'cc', 'dtg']:
    d = json.load(open(os.path.join(os.path.dirname(__file__), '..', 'contenido', 'libros', L, 'unidades.json'), encoding='utf-8'))
    for u in (d['unidades'] if isinstance(d, dict) else d):
        for n in u['niveles']: it.append((L, n['jefe'], M.mascara(n['dibujo'])))
cnt = {}
for i in range(len(it)):
    for j in range(i + 1, len(it)):
        if M.distancia(it[i][2], it[j][2]) < UMBRAL:
            for k in (i, j): cnt[k] = cnt.get(k, 0) + 1
for k, c in sorted(cnt.items(), key=lambda x: -x[1]): print(c, it[k][0], it[k][1])
print('con vecino demasiado parecido:', len(cnt), 'de', len(it))
