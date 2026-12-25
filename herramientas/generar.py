# Arma las páginas de neocortexstudio.github.io a partir de los textos de abajo (contenido/*.html).
# Uso: python herramientas/generar.py   (desde la carpeta NeoCortexStudio_web)
# Cada página = encabezado + contenido + pie. Los textos van en español e inglés: <div lang="es"> y <div lang="en">.
import os, re
# Atajos en contenido/*.html:  [[español|inglés]]   y   [[T 4 3 oro|español|inglés]] = letra del juego (tamaño en computadora, en celular y color).
# Los capítulos de la serie y las descargas del mod NO van aquí: están en assets/datos.js.

RAIZ = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
GP = 'https://play.google.com/store/apps/details?id=com.neocortex.simonsi'
AS = 'https://apps.apple.com/app/id6833710828'
APP_STORE_LISTA = True    # Simon Sí ya está en la App Store (publicado 2026-11-13)
CORREO = 'soporte.neocortexstudio@gmail.com'

PAGINAS = [
    # (archivo, contenido, nav activo, título es, título en, descripción es)
    ('index.html', 'inicio.html', 'inicio', 'NeoCortex Studio', 'NeoCortex Studio', 'Creadores de Simon Sí: el mod para Minecraft, el juego para Android y iPhone, y la serie.'),
    ('simonsi/index.html', 'simonsi.html', 'simonsi', 'Simon Sí - Tu Mascota Virtual', 'Simon Sí - Your Virtual Pet', 'Cuida a Simon, un alien que solo dice "Sí": dale de comer, vístelo, decora su casa y juega minijuegos.'),
    ('mod/index.html', 'mod.html', 'mod', 'El mod de Simon Sí, para Minecraft', 'The Simon Sí mod, for Minecraft', 'Un mod gratis que te da un mejor amigo. Para Java y Bedrock. No es un producto oficial de Minecraft.'),
    ('serie/index.html', 'serie.html', 'serie', 'Simon Si - La Serie', 'Simon Si - The Series', 'Los capítulos de Simon Si - La Serie. Uno nuevo cada sábado a las 5 pm, hora del centro de México.'),
    ('soporte/index.html', 'soporte.html', 'soporte', 'Soporte - Simon Sí', 'Support - Simon Sí', 'Ayuda y contacto de Simon Sí.'),
    ('privacidad/index.html', 'privacidad.html', 'privacidad', 'Política de privacidad - Simon Sí', 'Privacy policy - Simon Sí', 'Política de privacidad de Simon Sí (Android y iPhone).'),
    ('404.html', '404.html', '', 'Página no encontrada', 'Page not found', 'Esta página no existe.'),
]

def dos(m):
    t = re.match(r'T (\d) (\d) (\w+)\|(.*)', m.group(1), re.S)
    if t:
        es, en = t.group(4).split('|')
        return ''.join(f'<span class="px-t" lang="{l}" data-k="{t.group(1)}" data-m="{t.group(2)}" data-c="{t.group(3)}">{x}</span>' for l, x in (('es', es), ('en', en)))
    es, en = m.group(1).split('|')
    return f'<span lang="es">{es}</span><span lang="en">{en}</span>'

def atajos(x): return re.sub(r'\[\[(.+?)\]\]', dos, x, flags=re.S)

def boton(cl, url, es, en, fuera=True):
    return f'<a class="bt {cl}" href="{url}"' + (' target="_blank" rel="noopener"' if fuera else '') + f'>[[T 2 2 blanco|{es}|{en}]]</a>'

def botones_tiendas():
    return boton('verde', GP, 'Google Play', 'Google Play') + (boton('azul', AS, 'App Store', 'App Store') if APP_STORE_LISTA else '')

CAPS = {'es': ['La casa de Simón', 'Simon Ball, multijugador', 'Cuídalo', 'Vístelo', 'Decora tu casa', '19 minijuegos', 'Boliche multijugador', 'Adopta mascotas'],
        'en': ["Simon's house", 'Simon Ball, multiplayer', 'Take care of him', 'Dress him up', 'Decorate your home', '19 minigames', 'Multiplayer bowling', 'Adopt pets']}
def capturas(r): return ''.join(f'<img lang="{l}" src="{r}assets/img/juego{i}_{l}.jpg" width="540" height="960" loading="lazy" alt="{t}">' for l, T in CAPS.items() for i, t in enumerate(T, 1))

# Tráiler del juego (canal Neo Cortex Studio): uno por idioma. El video de YouTube solo se carga al tocarlo; sin JavaScript abre YouTube.
TRAILER = {'es': ('dVjgP1PQEBU', 'Ver el tráiler de Simon Sí'), 'en': ('5opZWiS7iVU', 'Watch the Simon Sí trailer')}
def trailer(r): return '<div class="trailer" id="trailer">' + ''.join(f'<div class="video" lang="{l}"><a href="https://www.youtube.com/watch?v={y}" data-yt="{y}" target="_blank" rel="noopener" aria-label="{t}"><img src="{r}assets/img/trailer_{l}.jpg" width="1280" height="720" loading="lazy" alt=""><span class="play"></span></a></div>' for l, (y, t) in TRAILER.items()) + '</div>'

def cine(r, pag):
    h = 'h1' if pag else 'h2'; yt = 'https://www.youtube.com/@MrSimonSi'
    n = lambda c, es, en: f'<div><span class="px-t ci-{c}" data-una data-k="7" data-m="3" data-c="blanco">00</span>[[{es}|{en}]]</div>'
    otro = '' if pag else boton('morado', r + 'serie/', 'Ver la serie', 'See the series', False)
    x = f"""<section class="cine" data-cine>
  <{h} class="foquitos">[[T 4 2 oro|Simon Si - La Serie|Simon Si - The Series]]</{h}>
  <div class="ci"><picture><source media="(max-width: 820px)" srcset="{r}assets/pix/cine_alto.png"><img src="{r}assets/pix/cine_ancho.png" alt=""></picture>
    <div class="ci-p"><span class="px-t ci-cap" data-k="3" data-m="2" data-c="crema">Capítulo 1</span><span class="px-t ci-tit" data-k="6" data-m="3" data-c="oro">Tu Mejor Amigo</span>
      <div class="reloj">{n('d', 'días', 'days')}{n('h', 'horas', 'hours')}{n('m', 'min', 'min')}{n('s', 'seg', 'sec')}</div></div>
  </div>
  <div class="ancho"><div class="panel boleto"><p class="ci-fecha"></p><div class="botones"><a class="bt rojo ci-ver" href="{yt}" target="_blank" rel="noopener"><span class="px-t" data-una data-k="2" data-m="2" data-c="blanco">Ir al canal</span></a>{otro}</div></div>"""
    if pag: x += f"""
    <ul class="cinta" data-capitulos data-r="{r}"></ul>
    <p style="margin:28px 0 0">[[Los capítulos se ven en YouTube, en el canal|Chapters are on YouTube, on the channel]] <a href="{yt}" target="_blank" rel="noopener">@MrSimonSi</a>.</p>"""
    return x + '</div></section>'

def pagina(archivo, cont, activo, tes, ten, desc):
    prof = archivo.count('/')
    r = '/' if archivo == '404.html' else '../' * prof   # ruta a la raíz (la 404 se muestra en cualquier dirección: va con ruta absoluta)
    cuerpo = open(os.path.join(RAIZ, 'herramientas', 'contenido', cont), encoding='utf-8').read()
    cuerpo = cuerpo.replace('{{R}}', r).replace('{{CINE}}', cine(r, 0)).replace('{{CINE1}}', cine(r, 1)).replace('{{CAPTURAS}}', capturas(r)).replace('{{TRAILER}}', trailer(r)).replace('{{TIENDAS}}', botones_tiendas()).replace('{{CORREO}}', CORREO)
    legal = cont in ('soporte.html', 'privacidad.html')   # sus textos no se tocan: solo cambia el marco
    cuerpo = f'<div class="hoja"><main id="m" class="ancho">\n{cuerpo}\n</main></div>' if legal else f'<main id="m">\n{atajos(cuerpo)}\n</main>'
    nav = [('inicio', '', 'casa', 'Inicio', 'Home'), ('simonsi', 'simonsi/', 'simon', 'Juego', 'Game'), ('mod', 'mod/', 'pico', 'Mod', 'Mod'), ('serie', 'serie/', 'tele', 'Serie', 'Series')]
    navh = ''.join('<a href="%s"%s><img src="%sassets/pix/i_%s.png" alt="">[[T 2 1 blanco|%s|%s]]</a>' % (r + u or './', ' class="on" aria-current="page"' if k == activo else '', r, i, es, en) for k, u, i, es, en in nav)
    navh = atajos(navh).replace('class="px-t"', 'class="px-t" data-una')
    return f'''<!doctype html>
<html lang="es" data-idioma="es">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title data-es="{tes}" data-en="{ten}">{tes}</title>
<meta name="description" content="{desc}">
<meta name="theme-color" content="#0f1230">
<meta property="og:title" content="{tes}">
<meta property="og:description" content="{desc}">
<meta property="og:image" content="https://neocortexstudio.github.io/assets/img/portada_es.png">
<link rel="icon" href="{r}assets/img/favicon_estudio.png">
<link rel="apple-touch-icon" href="{r}assets/img/logo_neocortex_180.png">
<link rel="stylesheet" href="{r}assets/estilo.css?v=4">
<script src="{r}assets/idioma.js?v=4"></script>
<script src="{r}assets/datos.js?v=4" defer></script>
<script src="{r}assets/pix.js?v=4" defer></script>
</head>
<body>
<a class="salta" href="#m"><span lang="es">Ir al contenido</span><span lang="en">Skip to content</span></a>
<header class="barra">
  <a class="marca" href="{r or './'}"><img src="{r}assets/img/logo_neocortex_180.png" alt="">NeoCortex Studio</a>
  <nav class="nav">{navh}</nav>
  <div class="idioma"><button data-l="es" aria-label="Español">ES</button><button data-l="en" aria-label="English">EN</button></div>
</header>
{cuerpo}
<footer><div class="ancho">
  <span>© 2026 NeoCortex Studio</span>
  <span><a href="{r}privacidad/"><span lang="es">Privacidad</span><span lang="en">Privacy</span></a> · <a href="{r}soporte/"><span lang="es">Soporte</span><span lang="en">Support</span></a> · <a href="mailto:{CORREO}">{CORREO}</a></span>
</div></footer>
</body>
</html>
'''

for p in PAGINAS:
    ruta = os.path.join(RAIZ, p[0]); os.makedirs(os.path.dirname(ruta), exist_ok=True)
    open(ruta, 'w', encoding='utf-8', newline='\n').write(pagina(*p))
    print('ok', p[0])
