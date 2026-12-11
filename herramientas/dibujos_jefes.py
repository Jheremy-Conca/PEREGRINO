"""Carga los dibujos de jefes hechos a mano (herramientas/dibujos/*.txt).
Formato: líneas "== NOMBRE" (o "== NOMBRE #2" si el nombre se repite en el libro); el prefijo del archivo (dtg_, cc_, creencias_) dice el libro y 14 filas de 9 letras (mitad izquierda, se
espeja) o de 18 letras (dibujo completo). Las líneas que empiezan por "#" son comentarios."""
import glob, os

AQUI = os.path.dirname(os.path.abspath(__file__))


def cargar():
    d = {}
    for ruta in sorted(glob.glob(os.path.join(AQUI, 'dibujos', '*.txt'))):
        libro = os.path.basename(ruta).split('_')[0]  # dtg_01.txt -> dtg
        nombre, filas = None, []
        for lin in open(ruta, encoding='utf-8').read().split('\n') + ['== ']:
            if lin.startswith('#'): continue
            if lin.startswith('== '):
                if nombre is not None:
                    assert len(filas) == 14, f'{nombre}: {len(filas)} filas'
                    out = []
                    for f in filas:
                        assert len(f) in (9, 18), f'{nombre}: fila "{f}"'
                        out.append(f if len(f) == 18 else f + f[::-1])
                    d[f'{libro}/{nombre}'] = out
                nombre, filas = lin[3:].strip(), []
            elif lin.strip() and nombre is not None:
                filas.append(lin.strip())
    return d


def buscar(d, libro, nombre, veces):
    """veces = cuántas veces se ha pedido ya ese nombre en ese libro (0 = primera)."""
    return d.get(f'{libro}/{nombre}' if veces == 0 else f'{libro}/{nombre} #{veces + 1}')
