"""episodios.py CARPETA : lee la lista de YouTube de la serie y anota en CARPETA/episodios.json los episodios que ya son públicos.
Lo corre GitHub solo (.github/workflows/episodios.yml) y lo guarda en la rama «episodios»; la página lo lee de ahí.
El número sale del final del título, «… - EP 3»; el nombre, de lo que va entre los dos puntos y el guion: «Simon Si: Tu Mejor Amigo - EP 1».
Lo que no diga EP y un número no se toma en cuenta. Lo ya anotado no se borra."""
import datetime, json, os, re, sys, urllib.request
import xml.etree.ElementTree as ET
LISTA, CANAL = 'PLTtQvb7d5lmc', 'UC-UH-wiTX5_BDFp0-F1FQDw'
N = {'a': 'http://www.w3.org/2005/Atom', 'y': 'http://www.youtube.com/xml/schemas/2015'}
def baja(u):
    with urllib.request.urlopen(urllib.request.Request(u, headers={'User-Agent': 'Mozilla/5.0'}), timeout=30) as r: return r.read()
def lee(xml):
    out = {}; ya = datetime.datetime.now(datetime.timezone.utc)
    for e in ET.fromstring(xml).findall('a:entry', N):
        v, c, t, f = (e.findtext(k, '', N).strip() for k in ('y:videoId', 'y:channelId', 'a:title', 'a:published'))
        m = re.search(r'\bEP(?:ISODIO)?\.?\s*(\d{1,3})\s*$', t, re.I)
        if not m or not re.fullmatch(r'[\w-]{11}', v) or c != CANAL: continue
        nombre = re.sub(r'[\s\-–—|:]+$', '', t[:m.start()]); nombre = re.sub(r'^\s*Simon\s+S[ií]\s*[:|\-–—]\s*', '', nombre, flags=re.I)[:80]
        try: d = min(datetime.datetime.fromisoformat(f), ya)
        except ValueError: d = ya
        out[str(int(m[1]))] = {'youtube': v, 'es': nombre or 'Episodio ' + str(int(m[1])), 'fecha': d.astimezone(datetime.timezone.utc).strftime('%Y-%m-%dT%H:%M:%SZ')}
    return out
def main():
    D = sys.argv[1]; os.makedirs(D, exist_ok=True); f = os.path.join(D, 'episodios.json')
    antes = json.load(open(f, encoding='utf8')) if os.path.exists(f) else {}; hoy = dict(antes)
    nuevos = lee(open(sys.argv[2], 'rb').read() if len(sys.argv) > 2 else baja('https://www.youtube.com/feeds/videos.xml?playlist_id=' + LISTA))
    for n, c in nuevos.items():
        a = antes.get(n, {})
        if a.get('youtube') == c['youtube']: c = {**c, 'fecha': a['fecha'], **({'img': a['img']} if a.get('img') else {})}
        for q in ('maxresdefault',) if c.get('img') else ('maxresdefault', 'hqdefault'):   # se baja cada vez: si cambias la miniatura en YouTube, cambia aquí
            try: b = baja(f"https://i.ytimg.com/vi/{c['youtube']}/{q}.jpg")
            except Exception: continue
            g = f"ep{n}-{c['youtube']}.jpg"; open(os.path.join(D, g), 'wb').write(b); c['img'] = g; break
        hoy[n] = c
    hoy = dict(sorted(hoy.items(), key=lambda x: int(x[0])))
    if hoy != antes or not os.path.exists(f): json.dump(hoy, open(f, 'w', encoding='utf8', newline='\n'), ensure_ascii=False, indent=1)
    print('episodios:', ', '.join(f"{n} «{c['es']}» {c['youtube']}" for n, c in hoy.items()) or 'todavía ninguno público')
if __name__ == '__main__': main()
