# Arma las páginas de neocortexstudio.github.io a partir de los textos de abajo (contenido/*.html).
# Uso: python herramientas/generar.py   (desde la carpeta NeoCortexStudio_web)
# Cada página = encabezado + contenido + pie. Los textos van en español e inglés: <div lang="es"> y <div lang="en">.
import html, json, os, re
# Atajos en contenido/*.html:  [[español|inglés]]   y   [[T 4 3 oro|español|inglés]] = letra del juego (tamaño en computadora, en celular y color).
# Los episodios de la serie y las descargas del mod NO van aquí: están en assets/datos.js.

RAIZ = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
GP = 'https://play.google.com/store/apps/details?id=com.neocortex.simonsi'
AS = 'https://apps.apple.com/app/id6833710828'
APP_STORE_LISTA = True    # Simon Sí ya está en la App Store (publicado 2026-11-13)
CORREO = 'soporte@neocortexstudio.com'

SITIO = 'https://neocortexstudio.com/'

# Buscadores (2026-12-25): cada página va en su propia dirección por idioma: español en la de siempre e inglés en /en/. Privacidad, soporte y la 404 siguen con los dos juntos.
# (dirección, contenido, nav activo, imagen al compartir, {idioma: (título, descripción)})
PAGINAS = [
    ('', 'inicio.html', 'inicio', None, {
        'es': ('Neo Cortex Studio | Simon Sí: juego, mod de Minecraft y serie', 'La página oficial de Simon Sí (Simon Si), de Cortex: el mod para Minecraft Java, el juego de mascota virtual para Android y iPhone, y la serie.'),
        'en': ('Neo Cortex Studio | Simon Sí: game, Minecraft mod and series', 'The official home of Simon Sí (Simon Si), by Cortex: the mod for Minecraft Java, the virtual pet game for Android and iPhone, and the series.')}),
    ('simonsi/', 'simonsi.html', 'simonsi', None, {
        'es': ('Simon Sí: juego de mascota virtual para Android y iPhone', 'Descarga gratis Simon Sí (Simon Si) - Tu Mascota Virtual. Cuida a un alien que solo dice "Sí": vístelo, decora su casa y juega 19 minijuegos, también en línea.'),
        'en': ('Simon Sí: virtual pet game for Android and iPhone', 'Download Simon Sí (Simon Si) - Your Virtual Pet for free. Take care of an alien who only says "Yes": dress him up, decorate his house and play 19 minigames.')}),
    ('mod/', 'mod.html', 'mod', 'assets/mod/portada.jpg', {
        'es': ('Simon Sí - Tu Mejor Amigo | Mod para Minecraft Java 1.20.1', 'Tomas una corona y algo cae del cielo. La temporada 1 de Simon Sí (Simon Si) te pasa a ti, en un mod gratis para Java 1.20.1 con Forge. No es un producto oficial.'),
        'en': ('Simon Sí - Your Best Friend | Minecraft Java 1.20.1 mod', 'You take a crown and something falls from the sky. Season 1 of Simon Sí (Simon Si) happens to you, in a free mod for Java 1.20.1 with Forge. In Spanish. Not an official product.')}),
    ('serie/', 'serie.html', 'serie', None, {
        'es': ('Simon Si - La Serie | Episodios cada sábado', 'Los episodios de Simon Si - La Serie, de Cortex. Uno nuevo cada sábado en YouTube: mira a qué hora sale en tu país.'),
        'en': ('Simon Si - The Series | New episodes every Saturday', 'Episodes of Simon Si - The Series, by Cortex. A new one every Saturday on YouTube: see what time it airs near you.')}),
    ('soporte/', 'soporte.html', 'soporte', None, {'es': ('Soporte - Simon Sí', 'Ayuda y contacto de Simon Sí.'), 'en': ('Support - Simon Sí', '')}),
    ('privacidad/', 'privacidad.html', 'privacidad', None, {'es': ('Política de privacidad - Simon Sí', 'Política de privacidad de Simon Sí (Android y iPhone).'), 'en': ('Privacy policy - Simon Sí', '')}),
    ('404.html', '404.html', '', None, {'es': ('Página no encontrada', 'Esta página no existe.'), 'en': ('Page not found', '')}),
]
JUNTOS = ('soporte.html', 'privacidad.html', '404.html')   # los dos idiomas en la misma página; se cambian con assets/idioma.js
MOD = dict(re.findall(r"(url|version|peso): '([^']+)'", re.search(r'java: \{.*?\}', open(os.path.join(RAIZ, 'assets', 'datos.js'), encoding='utf-8').read()).group(0)))   # el enlace del mod queda escrito en la página: sirve hasta sin JavaScript
L = None   # idioma de la página que se está armando; None = los dos

def dos(m):
    t = re.match(r'T (\d+) (\d+) (\w+)\|(.*)', m.group(1), re.S)
    es, en = (t.group(4) if t else m.group(1)).split('|')
    letra = f' data-k="{t.group(1)}" data-m="{t.group(2)}" data-c="{t.group(3)}"' if t else ''
    if L: x = en if L == 'en' else es; return f'<span class="px-t"{letra}>{x}</span>' if t else x
    return ''.join((f'<span class="px-t" lang="{l}"{letra}>' if t else f'<span lang="{l}">') + x + '</span>' for l, x in (('es', es), ('en', en)))

def atajos(x): return re.sub(r'\[\[(.+?)\]\]', dos, x, flags=re.S)

def boton(cl, url, es, en, fuera=True):
    return f'<a class="bt {cl}" href="{url}"' + (' target="_blank" rel="noopener"' if fuera else '') + f'>[[T 2 2 blanco|{es}|{en}]]</a>'

def botones_tiendas():
    return boton('verde', GP, 'Google Play', 'Google Play') + (boton('azul', AS, 'App Store', 'App Store') if APP_STORE_LISTA else '')

def video(r, n, w, h, alt='', cl='', l='', cel=''):   # se carga y se reproduce solo cuando se ve (assets/pix.js); mientras, la primera imagen
    return f'<video class="{cl}"' + (f' lang="{l}"' if l and not L else '') + f' width="{w}" height="{h}" poster="{r}assets/anim/{n}.jpg" data-v="{r}assets/anim/{n}.mp4"' + (f' data-cel="{r}assets/anim/{cel}"' if cel else '') + ' muted loop playsinline preload="none"' + (f' aria-label="{alt}"' if alt else ' aria-hidden="true"') + '></video>'

# ---- tomas del mod: assets/mod/<nombre>.mp4 + .jpg (video) o .webp (foto). Si falta una, queda su marco vacío del mismo tamaño ----
def hay(n): return os.path.exists(os.path.join(RAIZ, 'assets', 'mod', n))
def toma(r, n, alt):
    a = f'{r}assets/mod/{n}'; t = f' width="960" height="540"'
    if hay(n + '.mp4'): return f'<video{t} data-p="{a}.jpg" data-v="{a}.mp4" muted loop playsinline preload="none" role="img" aria-label="{alt}"></video>'
    if hay(n + '.webp'): return f'<img{t} src="{a}.webp" loading="lazy" alt="{alt}">'
    print('   falta la toma', n); return f'<div class="marco"><span>{"Footage goes here" if L == "en" else "Aquí va la toma"}: {alt}</span></div>'
def fondo(r, n):   # a todo lo ancho; la imagen se ve enseguida y el video entra encima. En celular, <n>_cel
    a = f'{r}assets/mod/{n}'; lento = '' if n in ('portada', 'cartel') else ' loading="lazy"'
    if not hay(n + '.jpg'): print('   falta la toma', n); return f'<div class="fondo marco"><span>{"Footage goes here" if L == "en" else "Aquí va la toma"}: {n}</span></div>'
    x = '<picture>' + (f'<source media="(max-width: 820px)" srcset="{a}_cel.jpg">' if hay(n + '_cel.jpg') else '') + f'<img class="fondo" src="{a}.jpg"{lento} alt=""></picture>'
    if hay(n + '.mp4'): x += f'<video class="fondo" data-v="{a}.mp4"' + (f' data-cel="{a}_cel"' if hay(n + '_cel.mp4') else '') + ' muted loop playsinline preload="none" aria-hidden="true"></video>'
    return x

def cinematica(r):   # la única con sonido: no corre sola. Sin JavaScript se ve con los controles del navegador
    a = f'{r}assets/mod/inicio'; e = L == 'en'
    if not hay('inicio.mp4'): print('   falta la cinemática'); return f'<div class="cinema marco"><span>{"The opening scene goes here (53 s, with sound)" if e else "Aquí va la cinemática del inicio (53 s, con sonido)"}</span></div>'
    v = lambda n: f'?v={int(os.path.getsize(os.path.join(RAIZ, "assets", "mod", n)))}'
    return f'<div class="cinema" data-cinema="{"Play the opening scene" if e else "Reproducir la escena del inicio"}"><video width="1280" height="720" data-p="{a}.jpg" src="{a}.mp4{v("inicio.mp4")}" controls playsinline preload="none" aria-label="{"Opening scene of the mod: Simon running away from his planet" if e else "Escena del inicio del mod: Simon huye de su planeta"}">' + (f'<track kind="subtitles" src="{a}.vtt" srclang="en" label="English" default>' if e else '') + '</video></div>'

CLIPS = [('casa', 'La casa de Simón', "Simon's house"), ('bolos', 'Boliche Chu-Si', 'Chu-Si bowling'), ('ropa', 'Más de 500 prendas', 'Over 500 clothing items'), ('ski', 'Simon Ski', 'Simon Ski'), ('mascotas', 'El refugio de mascotas', 'The pet shelter'), ('basurero', 'Escapa del basurero', 'Junkyard escape')]
def capturas(r): return ''.join(video(r, f'{n}_{l}', 480, 854, t, '', l) for l, k in (('es', 1), ('en', 2)) if L in (None, l) for n, t in ((c[0], c[k]) for c in CLIPS))

# Tráiler del juego (canal Neo Cortex Studio): uno por idioma. El video de YouTube solo se carga al tocarlo; sin JavaScript abre YouTube.
TRAILER = {'es': ('dVjgP1PQEBU', 'Ver el tráiler de Simon Sí'), 'en': ('5opZWiS7iVU', 'Watch the Simon Sí trailer')}
def trailer(r): return '<div class="trailer" id="trailer">' + ''.join(f'<div class="video" lang="{l}"><a href="https://www.youtube.com/watch?v={y}" data-yt="{y}" target="_blank" rel="noopener" aria-label="{t}"><img src="{r}assets/img/trailer_{l}.jpg" width="1280" height="720" loading="lazy" alt=""><span class="play"></span></a></div>' for l, (y, t) in TRAILER.items() if L in (None, l)) + '</div>'

def reloj(k, m): return ''.join(f'<div><span class="px-t ci-{c}" data-una data-k="{k}" data-m="{m}" data-c="blanco">00</span>[[{es}|{en}]]</div>' for c, es, en in (('d', 'días', 'days'), ('h', 'horas', 'hours'), ('m', 'min', 'min'), ('s', 'seg', 'sec')))
# el logo oficial (Marca/Logo/Oficial): con el banner de la temporada; en inglés, sin banner y con el nombre debajo
def logo1(r):
    if L == 'es': return f'<img class="lg" src="{r}assets/img/logo_t1.webp" width="1200" height="465" alt="Simon Sí - Tu Mejor Amigo">'
    return f'<img class="lg" src="{r}assets/img/logo_simonsi.webp" width="1000" height="247" alt="Simon Sí"><span class="oculto"> - </span>[[T 3 2 blanco|Tu Mejor Amigo|Your Best Friend]]'
def cine(r, pag):
    h = 'h1' if pag else 'h2'; yt = 'https://www.youtube.com/@MrSimonSi'
    n = lambda c, es, en: f'<div><span class="px-t ci-{c}" data-una data-k="7" data-m="3" data-c="blanco">00</span>[[{es}|{en}]]</div>'
    otro = '' if pag else boton('morado', '{{R}}serie/', 'Ver la serie', 'See the series', False)
    x = f"""<section class="cine" data-cine>
  <{h} class="foquitos"><img class="lg" src="{r}assets/img/logo_simonsi.webp" width="1000" height="247" alt="Simon Si"><span class="oculto"> - </span>[[T 3 2 oro|La Serie|The Series]]</{h}>
  <div class="ci"><picture><source media="(max-width: 820px)" srcset="{r}assets/pix/cine_alto.png"><img src="{r}assets/pix/cine_ancho.png" alt=""></picture>
    <div class="ci-p"><span class="px-t ci-cap" data-k="3" data-m="2" data-c="crema">{'Episode 1' if L == 'en' else 'Episodio 1'}</span><span class="px-t ci-tit" data-k="6" data-m="3" data-c="oro">{'Your Best Friend' if L == 'en' else 'Tu Mejor Amigo'}</span>
      <div class="reloj">{n('d', 'días', 'days')}{n('h', 'horas', 'hours')}{n('m', 'min', 'min')}{n('s', 'seg', 'sec')}</div></div>
  </div>
  <div class="ancho"><div class="panel boleto"><p class="ci-fecha"></p><div class="botones"><a class="bt rojo ci-ver" href="{yt}" target="_blank" rel="noopener"><span class="px-t" data-una data-k="2" data-m="2" data-c="blanco">{'Go to the channel' if L == 'en' else 'Ir al canal'}</span></a>{otro}</div></div>"""
    x += f"""
    <p class="otras"><a href="{"" if pag else "{{R}}serie/"}#horarios">[[Ver la hora en otros países|See the time in other countries]]</a></p>"""
    if pag: x += f"""
    <ul class="cinta" data-capitulos data-r="{r}"></ul>
    <h2 id="horarios" class="hor-t">[[T 4 2 oro|A qué hora sale en tu país|What time it airs near you]]</h2>
    <p class="mi-hora" data-mi-hora hidden></p>
    <ul class="horarios" data-horarios></ul>
    <noscript><p>[[Los sábados a las 5 p. m. de la Ciudad de México.|Saturdays at 5 pm, Mexico City time.]]</p></noscript>
    <p style="margin:28px 0 0">[[Los episodios se ven en YouTube, en el canal|Episodes are on YouTube, on the channel]] <a href="{yt}" target="_blank" rel="noopener">@MrSimonSi</a>.</p>"""
    return x + '</div></section>'

# ---- lo que leen los buscadores: quién es el estudio, el juego, el mod, la serie y los tráilers (schema.org) ----
CORTEX = {'@type': 'Person', '@id': SITIO + '#cortex', 'name': 'Cortex', 'url': SITIO, 'sameAs': ['https://www.youtube.com/@Cortex_ST', 'https://www.youtube.com/@SoyCortexMC', 'https://www.youtube.com/@MrSimonSi']}
ESTUDIO = {'@type': 'Organization', '@id': SITIO + '#estudio', 'name': 'Neo Cortex Studio', 'alternateName': 'NeoCortex Studio', 'url': SITIO, 'logo': SITIO + 'assets/img/logo_neocortex.png', 'email': CORREO, 'founder': {'@id': SITIO + '#cortex'}, 'sameAs': ['https://www.youtube.com/@NeoCortexStudio', 'https://www.youtube.com/@MrSimonSi', 'https://github.com/NeoCortexStudio']}
TRAILER_DATO = {'es': ('Simón Si - Tu Mascota Virtual (Trailer)', '2026-11-13T18:56:23-08:00'), 'en': ('Simon Si - Your Virtual Pet (Trailer)', '2026-11-13T18:56:10-08:00')}
def datos(dire, url, tit, desc, img):
    e = L == 'en'; est, cor = {'@id': SITIO + '#estudio'}, {'@id': SITIO + '#cortex'}; G = [ESTUDIO, CORTEX]
    pag = {'@type': 'WebPage', '@id': url, 'url': url, 'name': tit, 'description': desc, 'inLanguage': L, 'isPartOf': {'@id': SITIO + '#sitio'}, 'publisher': est}
    G += [{'@type': 'WebSite', '@id': SITIO + '#sitio', 'url': SITIO, 'name': 'Neo Cortex Studio', 'alternateName': ['NeoCortex Studio', 'Simon Sí'], 'inLanguage': ['es', 'en'], 'publisher': est}, pag]
    gratis = {'@type': 'Offer', 'price': '0', 'priceCurrency': 'USD'}
    if dire == 'simonsi/':
        y = TRAILER[L][0]; n, f = TRAILER_DATO[L]
        G += [{'@type': ['MobileApplication', 'VideoGame'], 'name': 'Simon Sí - ' + ('Your Virtual Pet' if e else 'Tu Mascota Virtual'), 'alternateName': ['Simon Si', 'Simón Sí'], 'description': desc, 'url': url, 'image': SITIO + 'assets/img/icono.png', 'applicationCategory': 'GameApplication', 'operatingSystem': 'Android, iOS', 'inLanguage': ['es', 'en'], 'offers': gratis, 'installUrl': GP, 'sameAs': [GP, AS], 'author': cor, 'publisher': est},
              {'@type': 'VideoObject', 'name': n, 'description': desc, 'thumbnailUrl': f'{SITIO}assets/img/trailer_{L}.jpg', 'uploadDate': f, 'duration': 'PT1M1S', 'embedUrl': 'https://www.youtube-nocookie.com/embed/' + y, 'url': 'https://www.youtube.com/watch?v=' + y}]
    if dire == 'mod/': G.append({'@type': 'SoftwareApplication', 'name': 'Simon Sí - ' + ('Your Best Friend' if e else 'Tu Mejor Amigo'), 'alternateName': ['Simon Si mod', 'Simon mod', 'Cortex mod'], 'description': desc, 'url': url, 'image': img, 'applicationCategory': 'GameApplication', 'applicationSubCategory': 'Mod', 'operatingSystem': 'Minecraft: Java Edition 1.20.1 (Forge)', 'isAccessibleForFree': True, 'offers': gratis, 'inLanguage': 'es', 'author': cor, 'publisher': est})
    if dire == 'serie/': G.append({'@type': 'CreativeWorkSeries', 'name': 'Simon Si - ' + ('The Series' if e else 'La Serie'), 'description': desc, 'url': url, 'creator': cor, 'publisher': est, 'sameAs': 'https://www.youtube.com/@MrSimonSi'})
    if dire: G.append({'@type': 'BreadcrumbList', 'itemListElement': [{'@type': 'ListItem', 'position': 1, 'name': 'Neo Cortex Studio', 'item': SITIO + ('en/' if e else '')}, {'@type': 'ListItem', 'position': 2, 'name': tit.split(' | ')[0], 'item': url}]})
    return '<script type="application/ld+json">' + json.dumps({'@context': 'https://schema.org', '@graph': G}, ensure_ascii=False, separators=(',', ':')).replace('<', '\\u003c') + '</script>'

def pagina(dire, cont, activo, img, textos, idioma):
    global L
    junto = cont in JUNTOS; L = None if junto else idioma; e = L == 'en'
    archivo = dire if dire.endswith('.html') else ('en/' if e else '') + dire + 'index.html'
    r = '/' if archivo == '404.html' else '../' * archivo.count('/')   # ruta a la raíz (la 404 se muestra en cualquier dirección: va con ruta absoluta)
    P = r + ('en/' if e else '')   # páginas del mismo idioma
    tit, desc = textos[idioma]; es_url, en_url = SITIO + dire, SITIO + 'en/' + dire; url = en_url if e else es_url
    img = SITIO + (img or f"assets/img/{'banner_en' if e else 'portada_es'}.png")
    cuerpo = open(os.path.join(RAIZ, 'herramientas', 'contenido', cont), encoding='utf-8').read()
    cuerpo = cuerpo.replace('{{LOGO1}}', logo1(r)).replace('{{CINE}}', cine(r, 0)).replace('{{CINE1}}', cine(r, 1)).replace('{{CAPTURAS}}', capturas(r)).replace('{{TRAILER}}', trailer(r)).replace('{{FUT}}', ''.join(video(r, f'fut_{l}', 1100, 550, 'Simon Ball', l=l) for l in ('es', 'en') if L in (None, l))).replace('{{TORRES}}', ''.join(video(r, f'torres_{l}', 1040, 520, 'Keke Defense', l=l) for l in ('es', 'en') if L in (None, l))).replace('{{TIENDAS}}', botones_tiendas()).replace('{{CORREO}}', CORREO)
    if '{{CINEMATICA}}' in cuerpo: cuerpo = cuerpo.replace('{{CINEMATICA}}', cinematica(r))
    cuerpo = cuerpo.replace('{{RELOJ}}', reloj(4, 3))
    cuerpo = re.sub(r'\{\{FONDO (\w+)\}\}', lambda m: fondo(r, m.group(1)), cuerpo)
    cuerpo = re.sub(r'\{\{TOMA (\w+)\|(.+?)\|(.+?)\}\}', lambda m: toma(r, m.group(1), m.group(3 if e else 2)), cuerpo)
    cuerpo = re.sub(r'href="\{\{R\}\}(mod|simonsi|serie)/', lambda m: f'href="{P}{m.group(1)}/', cuerpo)
    if e: cuerpo = re.sub(r'<p lang="es">.*?</p>', '', cuerpo).replace('href="{{R}}soporte/"', 'href="{{R}}soporte/?lang=en"')
    cuerpo = cuerpo.replace('{{R}}', r).replace('{{MODURL}}', MOD['url']).replace('{{MODDATO}}', MOD['version'] + ' · ' + MOD['peso'])
    legal = cont in ('soporte.html', 'privacidad.html')   # sus textos no se tocan: solo cambia el marco
    cuerpo = f'<div class="hoja"><main id="m" class="ancho">\n{cuerpo}\n</main></div>' if legal else f'<main id="m">\n{atajos(cuerpo)}\n</main>'
    nav = [('inicio', '', 'casa', 'Inicio', 'Home'), ('simonsi', 'simonsi/', 'simon', 'Juego', 'Game'), ('mod', 'mod/', 'pico', 'Mod', 'Mod'), ('serie', 'serie/', 'tele', 'Serie', 'Series')]
    en = lambda u: f' data-en="{r}en/{u}"' if junto else ''   # en privacidad y soporte, el menú lleva a las páginas del idioma que se está viendo
    navh = ''.join('<a href="%s"%s%s><img src="%sassets/pix/i_%s.png" alt="">[[T 2 1 blanco|%s|%s]]</a>' % (P + u or './', en(u), ' class="on" aria-current="page"' if k == activo else '', r, i, a, b) for k, u, i, a, b in nav)
    navh = atajos(navh).replace('class="px-t"', 'class="px-t" data-una')
    if junto: idi = '<button data-l="es" aria-label="Español">ES</button><button data-l="en" aria-label="English">EN</button>'
    else: idi = ''.join(f'<a href="{r + x + dire or "./"}" data-l="{l}" hreflang="{l}" aria-label="{n}"' + (' class="on" aria-current="true"' if l == L else '') + f'>{l.upper()}</a>' for l, x, n in (('es', '', 'Español'), ('en', 'en/', 'English')))
    q = html.escape; ti2 = f' data-es="{q(tit)}" data-en="{q(textos["en"][0])}"' if junto else ''
    otra = f' data-en="{r}en/{dire}"' if not junto and not e else f' data-es="{r}{dire}"' if e else ''
    busca = '<meta name="robots" content="noindex">' if cont == '404.html' else f'<link rel="canonical" href="{url}">\n<meta name="robots" content="max-image-preview:large">'
    if not junto: busca += f'\n<link rel="alternate" hreflang="es" href="{es_url}">\n<link rel="alternate" hreflang="en" href="{en_url}">\n<link rel="alternate" hreflang="x-default" href="{es_url}">\n' + datos(dire, url, tit, desc, img)
    pie = (lambda u, a, b: f'<a href="{r}{u}/{"?lang=en" if e else ""}">' + (b if e else a) + '</a>') if L else (lambda u, a, b: f'<a href="{r}{u}/"><span lang="es">{a}</span><span lang="en">{b}</span></a>')
    salta = ('Skip to content' if e else 'Ir al contenido') if L else '<span lang="es">Ir al contenido</span><span lang="en">Skip to content</span>'
    x = f"""<!doctype html>
<html lang="{idioma}" data-idioma="{idioma}"{otra}>
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title{ti2}>{q(tit)}</title>
<meta name="description" content="{q(desc)}">
{busca}
<meta name="theme-color" content="#0f1230">
<meta property="og:type" content="website">
<meta property="og:site_name" content="Neo Cortex Studio">
<meta property="og:locale" content="{'en_US' if e else 'es_MX'}">
<meta property="og:url" content="{url}">
<meta property="og:title" content="{q(tit)}">
<meta property="og:description" content="{q(desc)}">
<meta property="og:image" content="{img}">
<meta name="twitter:card" content="summary_large_image">
<link rel="icon" href="{r}assets/img/favicon_estudio.png">
<link rel="apple-touch-icon" href="{r}assets/img/logo_neocortex_180.png">
<link rel="stylesheet" href="{r}assets/estilo.css?v=10">
<script src="{r}assets/idioma.js?v=10"></script>
<script src="{r}assets/datos.js?v=10" defer></script>
<script src="{r}assets/pix.js?v=10" defer></script>
</head>
<body>
<a class="salta" href="#m">{salta}</a>
<header class="barra">
  <a class="marca" href="{P or './'}"{en('')}><img src="{r}assets/img/logo_neocortex_180.png" alt=""><span class="marca-tx"><span class="px-t" data-una data-k="3" data-m="2" data-c="oro">Neo Cortex</span><span class="px-t" data-una data-k="2" data-m="1" data-c="blanco">Studio</span></span></a>
  <nav class="nav">{navh}</nav>
  <div class="idioma">{idi}</div>
</header>
{cuerpo}
<footer><div class="ancho">
  <span>© 2026 Neo Cortex Studio</span>
  <span>{pie('privacidad', 'Privacidad', 'Privacy')} · {pie('soporte', 'Soporte', 'Support')} · <a href="mailto:{CORREO}">{CORREO}</a></span>
</div></footer>
</body>
</html>
"""
    ruta = os.path.join(RAIZ, archivo); os.makedirs(os.path.dirname(ruta), exist_ok=True)
    open(ruta, 'w', encoding='utf-8', newline='\n').write(x); print('ok', archivo)

for p in PAGINAS:
    for l in ('es',) if p[1] in JUNTOS else ('es', 'en'): pagina(*p, l)

# mapa del sitio y permiso para los buscadores
def en_mapa(p):
    if p[1] == '404.html': return ''
    if p[1] in JUNTOS: return f'  <url><loc>{SITIO}{p[0]}</loc></url>\n'
    alt = ''.join(f'<xhtml:link rel="alternate" hreflang="{h}" href="{SITIO}{x}{p[0]}"/>' for h, x in (('es', ''), ('en', 'en/'), ('x-default', '')))
    return ''.join(f'  <url><loc>{SITIO}{x}{p[0]}</loc>{alt}</url>\n' for x in ('', 'en/'))
open(os.path.join(RAIZ, 'sitemap.xml'), 'w', encoding='utf-8', newline='\n').write('<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n' + ''.join(map(en_mapa, PAGINAS)) + '</urlset>\n')
open(os.path.join(RAIZ, 'robots.txt'), 'w', encoding='utf-8', newline='\n').write(f'User-agent: *\nAllow: /\n\nSitemap: {SITIO}sitemap.xml\n')
print('ok sitemap.xml y robots.txt')
