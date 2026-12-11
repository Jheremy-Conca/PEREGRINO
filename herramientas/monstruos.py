"""Generador de jefes únicos (18 x 14, letras de BPAL).
Cada jefe se arma combinando: un cuerpo (perfil de anchura), un adorno de cabeza, adornos laterales, una base
(patas, tentáculos, llamas...), una cara y un patrón. Todo sale de una semilla, así que es reproducible, y
`crear` rechaza cualquier dibujo cuya silueta se parezca demasiado a otra ya usada."""
import random, zlib

W, H, MW = 18, 14, 9  # ancho, alto, ancho de la mitad izquierda

# paletas: (luz, medio, sombra, acento, acento2)
PAL = {
 'purpura': ('V', 'v', 'N', 'G', 'Y'),   'rojo': ('R', 'r', 'K', 'Y', 'O'),    'acero': ('S', 'a', 's', 'O', 'Y'),
 'verde': ('E', 'E', 'e', 'Y', 'O'),     'azul': ('u', 'U', 'c', 'C', 'W'),    'oro': ('Y', 'G', 'g', 'r', 'B'),
 'hueso': ('P', 'p', 'L', 'r', 'K'),     'marron': ('L', 'B', 'b', 'Y', 'O'),  'turquesa': ('C', 'c', 'U', 'Y', 'W'),
 'naranja': ('Y', 'O', 'r', 'K', 'W'),   'gris': ('A', 'a', 'K', 'R', 'Y'),    'noche': ('v', 'N', 'K', 'C', 'W'),
 'sangre': ('r', 'r', 'K', 'R', 'Y'),    'piedra': ('p', 'l', 'b', 'E', 'Y'),  'violeta': ('V', 'N', 'K', 'R', 'Y'),
 'ceniza': ('A', 's', 'K', 'Y', 'W'),
}
NOMBRES = list(PAL)
TEMAS = [  # (fragmento del nombre, paleta)
 ('FUEGO', 'naranja'), ('IRA', 'rojo'), ('SANGRE', 'sangre'), ('ODIO', 'sangre'), ('VENGANZA', 'rojo'), ('DEMONIO', 'rojo'),
 ('SATAN', 'violeta'), ('LUCIFER', 'oro'), ('NOCHE', 'noche'), ('SOMBRA', 'noche'), ('OSCUR', 'noche'), ('CIEGO', 'noche'),
 ('ORGULLO', 'oro'), ('RIQUEZA', 'oro'), ('MUNDO', 'oro'), ('LUJO', 'oro'), ('PRESTIGIO', 'oro'), ('ÉXITO', 'oro'),
 ('MUERTE', 'hueso'), ('TEMOR', 'ceniza'), ('MIEDO', 'ceniza'), ('DUDA', 'gris'), ('INCREDUL', 'gris'), ('FRÍA', 'azul'), ('FRIA', 'azul'),
 ('AGUA', 'azul'), ('LAGO', 'turquesa'), ('MAR', 'turquesa'), ('TEMPESTAD', 'azul'), ('SED', 'turquesa'),
 ('ENVIDIA', 'verde'), ('CELOS', 'verde'), ('VENENO', 'verde'), ('ENGAÑ', 'purpura'), ('MENTIRA', 'purpura'), ('FALS', 'purpura'),
 ('LEY', 'piedra'), ('TRADICI', 'piedra'), ('RITUAL', 'piedra'), ('MURO', 'piedra'), ('LETRA', 'piedra'), ('FORMAL', 'piedra'),
 ('PECADO', 'violeta'), ('PESO', 'acero'), ('YUGO', 'acero'), ('CADENA', 'acero'), ('SERVIDUMBRE', 'acero'), ('JUSTICIA', 'acero'),
 ('PAN', 'marron'), ('HAMBRE', 'marron'), ('TIERRA', 'marron'), ('ARENA', 'marron'), ('OCIO', 'marron'), ('POLVO', 'marron'),
]


def paleta_para(nombre, rng):
    n = nombre.upper()
    for frag, p in TEMAS:
        if frag in n:
            return p
    return rng.choice(NOMBRES)


# ---------- cuerpo: perfiles de anchura (en celdas de la mitad: 1..9) ----------
PERFILES = {
 'campana': [(0, 2), (.3, 4), (1, 8)], 'huevo': [(0, 2), (.35, 6), (.7, 6), (1, 3)], 'reloj': [(0, 7), (.5, 2), (1, 7)],
 'hongo': [(0, 3), (.3, 8), (.45, 7), (.5, 2), (1, 2)], 'pilar': [(0, 3), (1, 3)], 'diamante': [(0, 1), (.5, 7), (1, 1)],
 'copa': [(0, 7), (.4, 4), (.6, 1), (.8, 1), (1, 6)], 'T': [(0, 8), (.28, 8), (.34, 3), (1, 3)], 'cono': [(0, 8), (1, 2)],
 'bola': [(0, 2), (.5, 7), (1, 2)], 'torre': [(0, 2), (.3, 2), (.31, 5), (.6, 5), (.61, 8), (1, 8)], 'cuña': [(0, 3), (1, 7)],
 'gota': [(0, 1), (.6, 6), (1, 4)], 'ancho': [(0, 5), (.5, 8), (1, 8)], 'estrecho': [(0, 2), (1, 4)], 'cruz': [(0, 2), (.3, 2), (.35, 8), (.6, 8), (.65, 2), (1, 2)],
 'cintura': [(0, 5), (.3, 7), (.55, 3), (.8, 6), (1, 4)], 'escalera': [(0, 2), (.25, 2), (.26, 4), (.5, 4), (.51, 6), (.75, 6), (.76, 8), (1, 8)],
}


def perfil(nombre, y0, y1, rng):
    pts = PERFILES[nombre]
    n = y1 - y0 + 1
    out = []
    for i in range(n):
        t = i / max(1, n - 1)
        for a, b in zip(pts, pts[1:]):
            if a[0] <= t <= b[0]:
                u = 0 if b[0] == a[0] else (t - a[0]) / (b[0] - a[0])
                out.append(a[1] + (b[1] - a[1]) * u)
                break
        else:
            out.append(pts[-1][1])
    w = [max(1, min(MW, round(v + rng.choice((0, 0, 0, 1, -1) if rng.random() < .35 else (0,))))) for v in out]
    return w


class Lienzo:
    def __init__(self):
        self.g = [['.'] * MW for _ in range(H)]

    def p(self, y, x, ch):
        if 0 <= y < H and 0 <= x < MW:
            self.g[y][x] = ch

    def linea_h(self, y, x0, x1, ch):
        for x in range(min(x0, x1), max(x0, x1) + 1):
            self.p(y, x, ch)

    def linea_v(self, x, y0, y1, ch):
        for y in range(min(y0, y1), max(y0, y1) + 1):
            self.p(y, x, ch)


# ---------- adornos de cabeza (sobre la fila ty) ----------
def cab_cuernos(L, c, rng):
    x = 9 - c['w'][0] + rng.choice((0, 0, 1)); ty = c['ty']; h = rng.choice((2, 3))
    for i in range(1, h + 1):
        L.p(ty - i, x - (i - 1 if rng.random() < .5 else 0) if False else x - (i // 2 if h == 3 else 0) , '+')
    L.p(ty - h - 1, x - 1, '*') if ty - h - 1 >= 0 else None


def cab_cuernos2(L, c, rng):
    ty = c['ty']; x = 9 - c['w'][0]; h = min(ty, rng.choice((2, 3, 3)))
    curva = rng.choice((-1, 0, 1))
    for i in range(1, h + 1):
        xx = x - (curva if i == h and curva else 0)
        L.p(ty - i, xx, '+' if i < h else '*')


def cab_corona(L, c, rng):
    ty = c['ty']; a = 9 - c['w'][0]
    for x in range(a, 9, 2):
        L.p(ty - 1, x, '+')
    if ty >= 2:
        for x in range(a, 9, 4):
            L.p(ty - 2, x, '*')
    L.p(ty - 1, 8, '*')


def cab_halo(L, c, rng):
    ty = c['ty']
    if ty < 2:
        return
    r = rng.choice((0, 1))
    L.linea_h(ty - 2, 5, 8, '*')
    L.p(ty - 1, 4, '*')
    if r:
        L.p(ty - 1, 3, '+')


def cab_aguja(L, c, rng):
    ty = c['ty']; h = min(ty, rng.choice((2, 3, 4)))
    L.linea_v(8, ty - h, ty - 1, '+')
    L.p(ty - h, 8, '*')


def cab_astas(L, c, rng):
    ty = c['ty']; x = 9 - c['w'][0]
    if ty < 2:
        return cab_cuernos2(L, c, rng)
    L.p(ty - 1, x, '+'); L.p(ty - 2, x - 1, '+'); L.p(ty - 2, x + 1, '+'); L.p(ty - 1, x + 2, '+')
    if x - 2 >= 0 and ty >= 3:
        L.p(ty - 3, x - 2, '*')


def cab_llamas(L, c, rng):
    ty = c['ty']
    for x in range(9 - c['w'][0], 9):
        h = rng.choice((1, 1, 2, 3))
        for i in range(1, min(h, ty) + 1):
            L.p(ty - i, x, '*' if i == h else '+')


def cab_orejas(L, c, rng):
    ty = c['ty']; x = 9 - c['w'][0]
    L.p(ty - 1, x, '+'); L.p(ty - 2, x, '+'); L.p(ty - 2, x - 1, '*') if x >= 1 else None
    L.p(ty - 1, x - 1, '+') if x >= 1 else None


def cab_penacho(L, c, rng):
    ty = c['ty']; h = min(ty, 3)
    for i in range(1, h + 1):
        L.linea_h(ty - i, 8 - (h - i) - 1, 8, '+' if i < h else '*')


def cab_antena(L, c, rng):
    ty = c['ty']; x = 9 - c['w'][0] + 1
    L.linea_v(x, max(0, ty - 3), ty - 1, '+'); L.p(max(0, ty - 3), x - 1, '*')


def cab_capucha(L, c, rng):
    ty = c['ty']
    L.linea_h(ty - 1, 9 - c['w'][0] + 1, 8, '+')
    if ty >= 2:
        L.linea_h(ty - 2, 6, 8, '+')


def cab_nada(L, c, rng):
    pass


CABEZAS = [cab_cuernos2, cab_corona, cab_halo, cab_aguja, cab_astas, cab_llamas, cab_orejas, cab_penacho, cab_antena,
           cab_capucha, cab_nada]


# ---------- adornos laterales ----------
def lat_alas(L, c, rng):
    ty, by, w = c['ty'], c['by'], c['w']
    n = rng.choice((4, 5, 6)); y0 = ty + rng.choice((0, 1))
    for i in range(n):
        y = y0 + i
        if y > by:
            break
        ext = 9 - w[y - ty] - 1  # primera columna libre a la izquierda
        largo = max(1, (i + 1) if i < n // 2 + 1 else n - i)
        if rng.random() < .5:
            largo = n - i  # ala que cae hacia afuera
        for k in range(largo):
            L.p(y, ext - k, '+' if k < largo - 1 else '*')


def lat_brazos(L, c, rng):
    ty, by, w = c['ty'], c['by'], c['w']
    y = ty + rng.choice((2, 3, 4)); y = min(y, by - 1)
    ext = 9 - w[y - ty] - 1
    for k in range(rng.choice((2, 3))):
        L.p(y, ext - k, '+')
    L.p(y + 1, ext - k, '*'); L.p(y + 2, ext - k, '*') if rng.random() < .6 else None


def lat_brazos_alzados(L, c, rng):
    ty, by, w = c['ty'], c['by'], c['w']
    y = min(ty + rng.choice((3, 4, 5)), by - 1)
    ext = 9 - w[y - ty] - 1
    L.p(y, ext, '+'); L.p(y - 1, ext - 1, '+'); L.p(y - 2, ext - 1, '+'); L.p(y - 3, ext - 1, '*')
    if rng.random() < .5:
        L.p(y - 3, ext - 2, '*')


def lat_hombreras(L, c, rng):
    ty, w = c['ty'], c['w']
    ext = 9 - w[1] - 1
    L.p(ty + 1, ext, '+'); L.p(ty + 1, ext - 1, '+'); L.p(ty, ext - 1, '*'); L.p(ty + 2, ext, '+')


def lat_espinas(L, c, rng):
    ty, by, w = c['ty'], c['by'], c['w']
    for y in range(ty + 1, by, 2):
        ext = 9 - w[y - ty] - 1
        L.p(y, ext, '*')


def lat_cadenas(L, c, rng):
    ty, by, w = c['ty'], c['by'], c['w']
    y = ty + 2; ext = 9 - w[min(2, len(w) - 1)] - 2
    ext = max(0, ext)
    for i in range(0, 6, 1):
        if y + i < H:
            L.p(y + i, ext, '*' if i % 2 == 0 else '+')


def lat_orbes(L, c, rng):
    ty = c['ty']; y = ty + rng.choice((1, 3, 5))
    L.p(y, 0, '*'); L.p(y + 1, 0, '*'); L.p(y, 1, '+'); L.p(y + 1, 1, '+')


def lat_baculo(L, c, rng):
    x = rng.choice((0, 1))
    for y in range(2, H):
        L.p(y, x, 'b')
    L.p(1, x, '*'); L.p(2, x + 1, '+') if rng.random() < .5 else None; L.p(0, x, '+') if rng.random() < .5 else None


def lat_espada(L, c, rng):
    x = rng.choice((0, 1))
    L.linea_v(x, 1, 9, 'q'); L.linea_h(10, x - 1 if x else 0, x + 1, '*'); L.linea_v(x, 11, 12, 'b')


def lat_escudo(L, c, rng):
    ty, by, w = c['ty'], c['by'], c['w']
    y = ty + 2
    ext = max(0, 9 - w[min(2, len(w) - 1)] - 3)
    for dy in range(4):
        L.linea_h(y + dy, ext, ext + 1 + (1 if dy in (1, 2) else 0), '*' if dy in (1, 2) else '+')


def lat_pergamino(L, c, rng):
    ty = c['ty']; y = ty + 3
    for dy in range(4):
        L.linea_h(y + dy, 0, 2, 'P' if dy not in (0, 3) else 'p')


def lat_nada(L, c, rng):
    pass


LATERALES = [lat_alas, lat_brazos, lat_brazos_alzados, lat_hombreras, lat_espinas, lat_cadenas, lat_orbes, lat_baculo,
             lat_espada, lat_escudo, lat_nada]


# ---------- bases ----------
def base_patas(L, c, rng):
    by = c['by']; ancho = 9 - c['w'][-1]
    ymax = min(H - 1, by + 2)
    for y in range(by + 1, ymax + 1):
        L.linea_h(y, ancho + 1, ancho + 2, '#')
        L.p(y, 8, '.')
    L.p(ymax, ancho, '*')


def base_tentaculos(L, c, rng):
    by = c['by']; a = 9 - c['w'][-1]
    for x in range(a, 9):
        h = rng.choice((1, 2, 3)) if (x - a) % 2 == 0 else rng.choice((0, 1, 2))
        for i in range(1, h + 1):
            L.p(by + i, x, '+')


def base_raices(L, c, rng):
    by = c['by']; a = 9 - c['w'][-1]
    L.p(by + 1, a, '+'); L.p(by + 1, a + 2, '+'); L.p(by + 2, a - 1, '+'); L.p(by + 2, a + 3, '*') if rng.random() < .5 else None
    L.p(by + 2, a - 1, '*')


def base_llamas(L, c, rng):
    by = c['by']
    for x in range(max(0, 9 - c['w'][-1] - 1), 9):
        h = rng.choice((1, 2, 3))
        for i in range(1, h + 1):
            L.p(by + i, x, '*' if i == h else 'o')


def base_faldon(L, c, rng):
    by = c['by']; a = 9 - c['w'][-1]
    for x in range(a, 9):
        L.p(by + 1, x, '+' if x % 2 == 0 else '#')
    L.p(by + 2, a, '+')


def base_nube(L, c, rng):
    by = c['by']
    for x in range(1, 9):
        L.p(by + 1, x, 's' if x % 2 else 'A')
    L.p(by + 2, 3, 's'); L.p(by + 2, 4, 'A'); L.p(by + 2, 6, 's')


def base_pedestal(L, c, rng):
    by = c['by']
    if by + 1 < H:
        L.linea_h(by + 1, 1, 8, 'a')
    if by + 2 < H:
        L.linea_h(by + 2, 0, 8, 's')


def base_ruedas(L, c, rng):
    by = c['by']; a = 9 - c['w'][-1]
    L.p(by + 1, a, 'K'); L.p(by + 1, a + 1, 'S'); L.p(by + 2, a, 'S'); L.p(by + 2, a + 1, 'K')


def base_nada(L, c, rng):
    pass


BASES = [base_patas, base_tentaculos, base_raices, base_llamas, base_faldon, base_nube, base_pedestal, base_ruedas, base_nada]


# ---------- cara ----------
def cara(L, c, rng):
    ty, w = c['ty'], c['w']
    ey = ty + rng.choice((1, 2))
    tipo = rng.choice(('par', 'par', 'par', 'ciclope', 'tres', 'visor', 'vacios', 'cuatro', 'ojo_grande'))
    gap = rng.choice((1, 2, 3))
    ox = lambda k: 8 - k
    if tipo == 'par':
        L.p(ey, ox(gap), 'e'); L.p(ey, ox(gap + 1), 'k') if rng.random() < .4 else None
    elif tipo == 'ciclope':
        L.p(ey, 8, 'e'); L.p(ey + 1, 8, 'e'); L.p(ey, 7, 'k'); L.p(ey + 1, 7, 'k')
    elif tipo == 'tres':
        L.p(ey, 8, 'e'); L.p(ey + 1, 6, 'e'); L.p(ey + 1, 5, 'k')
    elif tipo == 'visor':
        L.linea_h(ey, 4, 8, 'k'); L.linea_h(ey, 6, 7, 'e')
    elif tipo == 'vacios':
        L.p(ey, ox(gap), 'k'); L.p(ey + 1, ox(gap), 'k'); L.p(ey, ox(gap + 1), 'k')
    elif tipo == 'cuatro':
        L.p(ey, ox(gap), 'e'); L.p(ey - 1 if ey > ty else ey + 1, ox(gap + 2), 'e')
    else:
        L.linea_h(ey, 6, 8, 'k'); L.linea_h(ey + 1, 6, 8, 'k'); L.p(ey, 7, 'w'); L.p(ey, 8, 'e'); L.p(ey + 1, 8, 'e'); L.p(ey + 1, 7, 'w')
    boca = rng.choice(('colmillos', 'linea', 'abierta', 'dientes', 'nada', 'nada'))
    my = ey + rng.choice((2, 3))
    if my < c['by']:
        if boca == 'colmillos':
            L.linea_h(my, 6, 8, 'k'); L.p(my + 1, 6, 'w') if rng.random() < .8 else None; L.p(my, 5, 'k') if rng.random() < .5 else None
        elif boca == 'linea':
            L.linea_h(my, 5, 8, 'k')
        elif boca == 'abierta':
            L.linea_h(my, 6, 8, 'k'); L.linea_h(my + 1, 7, 8, 'k')
        elif boca == 'dientes':
            for x in range(4, 9):
                L.p(my, x, 'w' if x % 2 else 'k')


# ---------- patrón del cuerpo ----------
def patron(L, c, rng):
    ty, by, w = c['ty'], c['by'], c['w']
    tipo = rng.choice(('rayas', 'puntos', 'panel', 'gema', 'costillas', 'escamas', 'cinturon', 'nada', 'nada'))
    ymed = (ty + by) // 2
    if tipo == 'rayas':
        for y in range(ty + 3, by + 1, 2):
            for x in range(9 - w[y - ty], 8, 2):
                if L.g[y][x] == '#':
                    L.g[y][x] = '%'
    elif tipo == 'puntos':
        for y in range(ty + 3, by, 2):
            for x in range(9 - w[y - ty] + 1, 8, 3):
                if L.g[y][x] == '#':
                    L.g[y][x] = '%'
    elif tipo == 'panel':
        for y in range(ty + 3, by):
            if L.g[y][8] == '#':
                L.g[y][8] = '%'
            if L.g[y][7] == '#' and rng.random() < .5:
                L.g[y][7] = '%'
    elif tipo == 'gema':
        for y in (ymed, ymed + 1):
            if 0 <= y < H and L.g[y][8] == '#':
                L.g[y][8] = '*'
    elif tipo == 'costillas':
        for y in range(ty + 3, by, 2):
            for x in range(5, 9):
                if L.g[y][x] == '#':
                    L.g[y][x] = 'k'
    elif tipo == 'escamas':
        for y in range(ty + 2, by + 1):
            for x in range(9 - w[y - ty] + 1, 8):
                if L.g[y][x] == '#' and (x + y) % 3 == 0:
                    L.g[y][x] = '%'
    elif tipo == 'cinturon':
        y = ymed + 1
        for x in range(9 - w[min(len(w) - 1, y - ty)], 9):
            if L.g[y][x] == '#':
                L.g[y][x] = '+'
        L.g[y][8] = '*' if L.g[y][8] != '.' else '.'


def construir(rng):
    L = Lienzo()
    ty = rng.choice((2, 3, 3, 4)); by = rng.choice((10, 11, 11, 12))
    nombre_perfil = rng.choice(list(PERFILES))
    w = perfil(nombre_perfil, ty, by, rng)
    c = {'ty': ty, 'by': by, 'w': w}
    for i, ww in enumerate(w):
        L.linea_h(ty + i, 9 - ww, 8, '#')
    rng.choice(CABEZAS)(L, c, rng)
    for f in rng.sample(LATERALES, rng.choice((1, 2, 2))):
        f(L, c, rng)
    rng.choice(BASES)(L, c, rng)
    patron(L, c, rng)
    cara(L, c, rng)
    return L


def pintar(L, pal, rng):
    lu, me, so, a1, a2 = PAL[pal]
    g = L.g
    out = [['.'] * MW for _ in range(H)]
    for y in range(H):
        for x in range(MW):
            ch = g[y][x]
            if ch == '.':
                continue
            izq = x == 0 or g[y][x - 1] == '.'
            arriba = y == 0 or g[y - 1][x] == '.'
            if ch == '#':
                o = so if izq else (lu if arriba else me)
            elif ch == '%':
                o = so
            elif ch == '+':
                o = a1
            elif ch == '*':
                o = a2
            elif ch == 'e':
                o = rng_eye
            elif ch == 'k':
                o = 'K'
            elif ch == 'w':
                o = 'W'
            elif ch == 'o':
                o = 'O'
            elif ch == 'q':
                o = 'S'
            else:
                o = ch
            out[y][x] = o
    return out


rng_eye = 'Y'


def a_filas(m):
    return [''.join(r) + ''.join(r[::-1]) for r in m]


def mascara(filas):
    return {(y, x) for y, r in enumerate(filas) for x, ch in enumerate(r) if ch != '.'}


def distancia(a, b):
    return len(a ^ b)


def crear(nombre, semilla, usados, minimo=34, paleta=None):
    """usados: lista de máscaras (set) ya ocupadas. Devuelve (filas, paleta)."""
    global rng_eye
    base = zlib.crc32(f'{nombre}|{semilla}'.encode())
    mejor = None
    for intento in range(400):
        rng = random.Random(base + intento * 7919)
        L = construir(rng)
        pal = paleta or paleta_para(nombre, rng)
        rng_eye = rng.choice(('Y', 'R', 'O', 'W', 'C')) if pal not in ('oro', 'naranja') else rng.choice(('R', 'W', 'K'))
        filas = a_filas(pintar(L, pal, rng))
        m = mascara(filas)
        if len(m) < 70 or len(m) > 200:
            continue
        d = min((distancia(m, u) for u in usados), default=999)
        if d >= minimo:
            return filas, pal
        if mejor is None or d > mejor[0]:
            mejor = (d, filas, pal)
    return mejor[1], mejor[2]
