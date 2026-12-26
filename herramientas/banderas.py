# Dibuja las banderas de los horarios de la serie, pixel por pixel (24x18 cada una), en una sola tira: assets/pix/banderas.png
# El orden de ORDEN es el mismo que usa PAISES en assets/pix.js.   Uso: python herramientas/banderas.py
import os
from PIL import Image, ImageDraw
W, H = 24, 18
ORDEN = 'mx ar bo br cl co cr cu ec sv es us gt gq hn ni pa py pe pr do uy ve'.split()
B = '#ffffff'

def hor(*f):   # franjas acostadas: (color, alto)
    i = Image.new('RGB', (W, H), B); d = ImageDraw.Draw(i); y = 0
    for c, a in f: d.rectangle((0, y, W - 1, y + a - 1), fill=c); y += a
    return i, d
def ver(*f):
    i = Image.new('RGB', (W, H), B); d = ImageDraw.Draw(i); x = 0
    for c, a in f: d.rectangle((x, 0, x + a - 1, H - 1), fill=c); x += a
    return i, d
def pega(i, x, y, mapa, col):   # dibujito de letras
    for b, r in enumerate(mapa):
        for a, k in enumerate(r):
            if k != '.': i.putpixel((x + a, y + b), tuple(int(col[k][n:n + 2], 16) for n in (1, 3, 5)))
def estrella(i, x, y, c): pega(i, x, y, ['..s..', 'sssss', '.sss.', '.s.s.'], {'s': c})
def tri(d, c, ancho=10):   # triangulo pegado al asta
    for y in range(H): d.line((0, y, int(ancho * (1 - abs(y - 8.5) / 9)), y), fill=c)

def mx():
    i, d = ver(('#006847', 8), (B, 8), ('#ce1126', 8)); pega(i, 9, 5, ['..cc..', '.cccco', 'ccccc.', '.ccc..', 'v.c..v', '.vggv.', '..vv..'], {'c': '#7a4a22', 'o': '#d99a2b', 'v': '#2f8f4e', 'g': '#3aa6b9'}); return i
def ar():
    i, d = hor(('#74acdf', 6), (B, 6), ('#74acdf', 6)); pega(i, 10, 7, ['.ss.', 'ssss', 'ssss', '.ss.'], {'s': '#f6b40e'}); return i
def bo():
    i, d = hor(('#d52b1e', 6), ('#f9e300', 6), ('#007934', 6)); pega(i, 9, 6, ['.rccr.', 'caaaac', 'cavvac', 'cvvvvc', 'rccccr', '.r..r.'], {'r': '#b5402a', 'c': '#8a5a1e', 'a': '#6fc3e8', 'v': '#4c8f3a'}); return i
def br():
    i, d = hor(('#009739', 18)); d.polygon([(2, 8), (11, 2), (12, 2), (21, 8), (21, 9), (12, 15), (11, 15), (2, 9)], fill='#fedd00'); d.ellipse((8, 5, 15, 12), fill='#012169'); d.line((8, 7, 11, 7), fill=B); d.line((12, 8, 15, 9), fill=B); return i
def cl():
    i, d = hor((B, 9), ('#d52b1e', 9)); d.rectangle((0, 0, 8, 8), fill='#0039a6'); estrella(i, 2, 2, B); return i
def co(): return hor(('#fcd116', 9), ('#003893', 5), ('#ce1126', 4))[0]
def ec():
    i = co(); pega(i, 9, 4, ['c.cc.c', 'cccccc', '.caac.', '.avva.', '.avva.', '.gaag.', '..gg..'], {'c': '#5a3a1a', 'a': '#7cc7ea', 'v': '#4c9a45', 'g': '#c8952a'}); return i
def cr(): return hor(('#002b7f', 3), (B, 3), ('#ce1126', 6), (B, 3), ('#002b7f', 3))[0]
def cu():
    i, d = hor(('#002a8f', 4), (B, 3), ('#002a8f', 4), (B, 3), ('#002a8f', 4)); tri(d, '#cf142b'); estrella(i, 1, 7, B); return i
def sv():
    i, d = hor(('#0047ab', 6), (B, 6), ('#0047ab', 6)); pega(i, 9, 6, ['.voov.', 'v.oo.v', 'v.oo.v', 'v.oo.v', 'voooov', '.vvvv.'], {'v': '#3f8f3a', 'o': '#e2b22b'}); return i
def es():
    i, d = hor(('#aa151b', 4), ('#f1bf00', 10), ('#aa151b', 4)); pega(i, 4, 5, ['..oo..', 'c.rr.c', 'crrwwc', 'crrwwc', 'cyyrrc', 'cyyrrc', 'c.yr.c'], {'o': '#c8861a', 'c': '#d9d9d9', 'r': '#ad1519', 'w': '#f3f3f3', 'y': '#e08a1a'}); return i
def us():
    i, d = hor(*[(('#b22234', B)[n % 2], 2) for n in range(9)]); d.rectangle((0, 0, 11, 9), fill='#3c3b6e')
    for y in range(1, 9, 2):
        for x in range(1 + (y // 2) % 2, 11, 2): i.putpixel((x, y), (255, 255, 255))
    return i
def gt():
    i, d = ver(('#4997d0', 8), (B, 8), ('#4997d0', 8)); pega(i, 9, 5, ['..gg..', 'v.gr.v', 'vccccv', 'vccccv', 'v.gc.v', '.vgvv.', '..g...'], {'g': '#1f9a5b', 'r': '#d0312d', 'c': '#e3c98a', 'v': '#6d8f3c'}); return i
def gq():
    i, d = hor(('#3e9a00', 6), (B, 6), ('#e32118', 6)); tri(d, '#0073ce', 6); pega(i, 11, 6, ['.vvv.', 'vvvvv', '.vcv.', '..c..', '.ccc.'], {'v': '#3b7f3a', 'c': '#8a7a5a'}); return i
def hn():
    i, d = hor(('#18a3dc', 6), (B, 6), ('#18a3dc', 6))
    for x, y in ((11, 8), (7, 6), (7, 10), (15, 6), (15, 10)): d.rectangle((x, y, x + 1, y + 1), fill='#18a3dc')
    return i
def ni():
    i, d = hor(('#0067c6', 6), (B, 6), ('#0067c6', 6)); pega(i, 9, 6, ['.o..o.', 'o.rr.o', 'o.aa.o', 'o.vv.o', 'ovvvvo', '.oooo.'], {'o': '#d6b04a', 'r': '#d8433a', 'a': '#69c0e8', 'v': '#3f9a4a'}); return i
def pa():
    i, d = hor((B, 18)); d.rectangle((12, 0, 23, 8), fill='#da121a'); d.rectangle((0, 9, 11, 17), fill='#072357'); estrella(i, 3, 2, '#072357'); estrella(i, 15, 11, '#da121a'); return i
def py():
    i, d = hor(('#d52b1e', 6), (B, 6), ('#0038a8', 6)); pega(i, 9, 6, ['.vvvv.', 'v.oo.v', 'v.oo.v', 'v....v', '.vvvv.'], {'v': '#3f8f3a', 'o': '#e8b820'}); return i
def pe(): return ver(('#d91023', 8), (B, 8), ('#d91023', 8))[0]
def pr():
    i, d = hor(('#ed0000', 4), (B, 3), ('#ed0000', 4), (B, 3), ('#ed0000', 4)); tri(d, '#0050f0'); estrella(i, 1, 7, B); return i
def do():
    i, d = hor((B, 18)); d.rectangle((0, 0, 9, 6), fill='#002d62'); d.rectangle((14, 0, 23, 6), fill='#ce1126'); d.rectangle((0, 11, 9, 17), fill='#ce1126'); d.rectangle((14, 11, 23, 17), fill='#002d62'); pega(i, 10, 7, ['v..v', 'vrav', 'varv', '.vv.'], {'v': '#3f8f3a', 'r': '#ce1126', 'a': '#1b4f9c'}); return i
def uy():
    i, d = hor(*[((B, '#0038a8')[n % 2], 2) for n in range(9)]); d.rectangle((0, 0, 9, 9), fill=B); pega(i, 1, 1, ['s..s..s', '.sssss.', '.sssss.', 'sssssss', '.sssss.', '.sssss.', 's..s..s'], {'s': '#fcd116'}); return i
def ve():
    i, d = hor(('#ffcc00', 6), ('#00247d', 6), ('#cf142b', 6))
    for x, y in ((6, 10), (7, 8), (9, 7), (11, 6), (12, 6), (14, 7), (16, 8), (17, 10)): i.putpixel((x, y), (255, 255, 255))
    return i

tira = Image.new('RGB', (W * len(ORDEN), H))
for n, k in enumerate(ORDEN): tira.paste({'do': do}.get(k, globals()[k])(), (n * W, 0))
sale = os.path.join(os.path.dirname(os.path.dirname(os.path.abspath(__file__))), 'assets', 'pix', 'banderas.png'); tira.save(sale, optimize=True); print(len(ORDEN), 'banderas', os.path.getsize(sale), 'bytes')
