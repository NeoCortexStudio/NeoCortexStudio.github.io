/* Letra pixel, foquitos, cuenta regresiva y capítulos: las mismas piezas que dibuja el juego.
   Los textos siguen siendo textos (se leen y se traducen); aquí solo se pintan con la letra de Simon Sí. */
(function () {
  'use strict';
  const F = {
    A: ['.###.', '#...#', '#...#', '#####', '#...#', '#...#', '#...#'], B: ['####.', '#...#', '#...#', '####.', '#...#', '#...#', '####.'], C: ['.###.', '#...#', '#....', '#....', '#....', '#...#', '.###.'],
    D: ['####.', '#...#', '#...#', '#...#', '#...#', '#...#', '####.'], E: ['#####', '#....', '#....', '####.', '#....', '#....', '#####'], F: ['#####', '#....', '#....', '####.', '#....', '#....', '#....'],
    G: ['.####', '#....', '#....', '#..##', '#...#', '#...#', '.###.'], H: ['#...#', '#...#', '#...#', '#####', '#...#', '#...#', '#...#'], I: ['###', '.#.', '.#.', '.#.', '.#.', '.#.', '###'],
    J: ['..###', '...#.', '...#.', '...#.', '#..#.', '#..#.', '.##..'], K: ['#...#', '#..#.', '#.#..', '##...', '#.#..', '#..#.', '#...#'], L: ['#....', '#....', '#....', '#....', '#....', '#....', '#####'],
    M: ['#...#', '##.##', '#.#.#', '#.#.#', '#...#', '#...#', '#...#'], N: ['#...#', '##..#', '#.#.#', '#.#.#', '#..##', '#...#', '#...#'], O: ['.###.', '#...#', '#...#', '#...#', '#...#', '#...#', '.###.'],
    P: ['####.', '#...#', '#...#', '####.', '#....', '#....', '#....'], Q: ['.###.', '#...#', '#...#', '#...#', '#.#.#', '#..#.', '.##.#'], R: ['####.', '#...#', '#...#', '####.', '#.#..', '#..#.', '#...#'],
    S: ['.####', '#....', '#....', '.###.', '....#', '....#', '####.'], T: ['#####', '..#..', '..#..', '..#..', '..#..', '..#..', '..#..'], U: ['#...#', '#...#', '#...#', '#...#', '#...#', '#...#', '.###.'],
    V: ['#...#', '#...#', '#...#', '#...#', '#...#', '.#.#.', '..#..'], W: ['#...#', '#...#', '#...#', '#.#.#', '#.#.#', '##.##', '#...#'], X: ['#...#', '#...#', '.#.#.', '..#..', '.#.#.', '#...#', '#...#'],
    Y: ['#...#', '#...#', '.#.#.', '..#..', '..#..', '..#..', '..#..'], Z: ['#####', '....#', '...#.', '..#..', '.#...', '#....', '#####'],
    0: ['.###.', '#...#', '#..##', '#.#.#', '##..#', '#...#', '.###.'], 1: ['.#.', '##.', '.#.', '.#.', '.#.', '.#.', '###'], 2: ['.###.', '#...#', '....#', '...#.', '..#..', '.#...', '#####'],
    3: ['####.', '....#', '....#', '.###.', '....#', '....#', '####.'], 4: ['...#.', '..##.', '.#.#.', '#..#.', '#####', '...#.', '...#.'], 5: ['#####', '#....', '####.', '....#', '....#', '#...#', '.###.'],
    6: ['.###.', '#....', '#....', '####.', '#...#', '#...#', '.###.'], 7: ['#####', '....#', '...#.', '..#..', '.#...', '.#...', '.#...'], 8: ['.###.', '#...#', '#...#', '.###.', '#...#', '#...#', '.###.'],
    9: ['.###.', '#...#', '#...#', '.####', '....#', '....#', '.###.'], '!': ['#', '#', '#', '#', '.', '.', '#'], '¡': ['#', '.', '.', '#', '#', '#', '#'], '-': ['...', '...', '...', '###', '...', '...', '...'],
    ':': ['.', '#', '.', '.', '.', '#', '.'], '/': ['....#', '...#.', '...#.', '..#..', '.#...', '.#...', '#....'], '.': ['.', '.', '.', '.', '.', '.', '#'], ',': ['..', '..', '..', '..', '..', '.#', '#.'], ';': ['..', '.#', '..', '..', '..', '.#', '#.'], '(': ['.#', '#.', '#.', '#.', '#.', '#.', '.#'], ')': ['#.', '.#', '.#', '.#', '.#', '.#', '#.'],
    '?': ['.###.', '#...#', '....#', '..##.', '.....', '.....', '..#..'], '+': ['.....', '..#..', '..#..', '#####', '..#..', '..#..', '.....'], '%': ['##..#', '##.#.', '...#.', '..#..', '.#...', '.#.##', '#..##'], "'": ['#', '#', '.', '.', '.', '.', '.']
  };
  const ACENTO = { 'Á': 'A', 'É': 'E', 'Í': 'I', 'Ó': 'O', 'Ú': 'U', 'Ñ': 'N' };
  const ESTILOS = {   // relleno de arriba a abajo, contorno, relieve
    oro: { fill: ['#fffbe0', '#ffe060', '#ffcc3a', '#ff9a1a'], borde: '#2a0e3a', relieve: '#9a2a14' },
    blanco: { fill: ['#ffffff', '#ffffff', '#e8ecff', '#c8d0f0'], borde: '#1a0a24', relieve: '#1a0a24' },
    crema: { fill: ['#fff8e0', '#fff0c8', '#f0dcae', '#e0c898'], borde: '#1a0a24', relieve: null },
    tinta: { fill: ['#1a1440', '#1a1440', '#2a2460', '#2a2460'], borde: '#fffaf0', relieve: null },   // letra oscura (para globos de diálogo blancos)
  };
  const CACHE = new Map();
  // dibuja «s» con la letra de Chu-Si: cada pixel de la letra = esc pixeles reales; devuelve un canvas (al doble del juego)
  function chuLetras(s, esc, estilo) {
    s = String(s).toUpperCase(); esc = esc || 2; const key = s + '|' + esc + '|' + estilo; if (CACHE.has(key)) return CACHE.get(key);
    const E = ESTILOS[estilo] || ESTILOS.oro, gl = [];
    const gr = Math.max(1, Math.round(esc * .5)), pad = 2 + gr, adv = esc + gr;   // gr: grosor extra (letra gorda); entre letras queda un hueco de «esc + gr»
    let px = pad; [...s].forEach(ch => { const base = ACENTO[ch] || ch, g = ch === ' ' ? null : F[base], w = g ? g[0].length : 3; gl.push({ g, w, ac: !!ACENTO[ch], ti: ch === 'Ñ', x: px }); px += w * esc + adv; }); px += pad - adv + gr;
    const rel = E.relieve ? Math.max(1, Math.round(esc * .6)) : 0, H0 = 2 * esc, W = Math.max(1, px), H = (7 * esc) + H0 + pad * 2 + rel + gr, oy = pad + H0;
    const M = new Uint8Array(W * H), V = new Float32Array(W * H);
    const pon = (X, Y, v) => { for (let yy = 0; yy < esc + gr; yy++) for (let xx = 0; xx < esc + gr; xx++) { const i = (Y + yy) * W + X + xx; M[i] = 1; V[i] = v; } };
    gl.forEach(q => { if (!q.g) return; q.g.forEach((fila, r) => [...fila].forEach((ch, c) => { if (ch === '#') pon(q.x + c * esc, oy + r * esc, r / 6); }));
      if (q.ac) pon(q.x + Math.floor((q.w - 1) / 2) * esc + esc, oy - 2 * esc, 0);
      if (q.ti) [0, 1, 2, 3].forEach(k => pon(q.x + k * esc, oy - (k % 2 ? 2 : 1) * esc, 0)); });
    const cv = document.createElement('canvas'); cv.width = W; cv.height = H; const c = cv.getContext('2d'), im = c.createImageData(W, H), d = im.data;
    const set = (i, col) => { const n = parseInt(col.slice(1), 16); d[i * 4] = n >> 16; d[i * 4 + 1] = (n >> 8) & 255; d[i * 4 + 2] = n & 255; d[i * 4 + 3] = 255; };
    const ext = new Uint8Array(W * H); if (rel) for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) if (M[y * W + x]) for (let k = 1; k <= rel; k++) if (y + k < H && !M[(y + k) * W + x]) ext[(y + k) * W + x] = 1;
    for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) { const i = y * W + x;
      if (M[i]) { let col = E.fill[Math.min(3, Math.floor(V[i] * 4))]; if (y > 0 && !M[i - W] && esc > 1) col = E.fill[0]; set(i, col); }
      else if (ext[i]) set(i, E.relieve);
      else { let cerca = false; for (let dy = -1; dy <= 1 && !cerca; dy++) for (let dx = -1; dx <= 1; dx++) { const X = x + dx, Y = y + dy; if (X >= 0 && Y >= 0 && X < W && Y < H && (M[Y * W + X] || ext[Y * W + X])) { cerca = true; break; } } if (cerca) set(i, E.borde); } }
    c.putImageData(im, 0, 0); cv.__txt = true; cv.oy = oy; if (CACHE.size > 200) CACHE.clear(); CACHE.set(key, cv); return cv;
  }

  var D = window.NC || {}, quieto = matchMedia('(prefers-reduced-motion: reduce)').matches;
  var en = function () { return document.documentElement.getAttribute('data-idioma') === 'en'; };
  var todos = function (s, r) { return [].slice.call((r || document).querySelectorAll(s)); };
  var limpia = function (s) { return String(s).toUpperCase().replace(/[^A-ZÁÉÍÓÚÑ0-9 !¡?¿:.,;()+%'\/-]/g, ' ').replace(/\s+/g, ' ').trim(); };
  F['¿'] = ['..#..', '.....', '.....', '.##..', '#....', '#...#', '.###.'];

  /* ---- textos con la letra del juego: data-k = tamaño en computadora, data-m = en celular, data-c = color ---- */
  function pinta(el) {
    var tx = el._tx || (el._tx = el.textContent.replace(/\s+/g, ' ').trim()); if (el.offsetParent === null) return;
    var movil = innerWidth < 600, k = +(movil && el.dataset.m || el.dataset.k || 2), caja = el.closest('[data-ancho]') || el.parentElement, cs = getComputedStyle(caja);
    var w = el.hasAttribute('data-una') || el.closest('.bt') ? 1e9 : el.closest('.foquitos') ? document.documentElement.clientWidth - 96 : caja.clientWidth - parseFloat(cs.paddingLeft) - parseFloat(cs.paddingRight), P = limpia(tx).split(' '), R;
    var an = function (s) { return chuLetras(s, k, el.dataset.c).width; };
    while (k > 1 && P.some(function (p) { return an(p) > w; })) k--;
    R = ['']; P.forEach(function (p) { var q = (R[R.length - 1] + ' ' + p).trim(); if (R[R.length - 1] && an(q) > w) R.push(p); else R[R.length - 1] = q; });
    var firma = k + R.join('|') + el.dataset.c; if (el._f === firma) return; el._f = firma;
    el.textContent = ''; var o = document.createElement('span'); o.className = 'oculto'; o.textContent = tx; el.appendChild(o);
    R.forEach(function (s, i) { var a = chuLetras(s, k, el.dataset.c), c = document.createElement('canvas'), cut = /[ÁÉÍÓÚÑ]/.test(s) || el.closest('.hacer') ? 0 : 2 * k; c.width = a.width; c.height = a.height - cut; c.getContext('2d').drawImage(a, 0, -cut); c.setAttribute('aria-hidden', 'true'); if (i) c.style.marginTop = k + 'px'; el.appendChild(c); });
    el.classList.add('ya');
  }
  function pon(el, tx) { if (el._tx === tx) return; el._tx = tx; pinta(el); }

  /* ---- letrero de foquitos ---- */
  function foquitos(caja) {
    var c = caja._c; if (!c) { c = caja._c = document.createElement('canvas'); c.setAttribute('aria-hidden', 'true'); caja.insertBefore(c, caja.firstChild); }
    var w = Math.round(caja.offsetWidth / 2) * 2, h = Math.round(caja.offsetHeight / 2) * 2; if (!w) return; if (c.width !== w || c.height !== h) { c.width = w; c.height = h; }
    var g = c.getContext('2d'), P = function (x, y, a, b, q) { g.fillStyle = q; g.fillRect(x, y, a, b); };
    var placa = function (x, y, a, b, q) { for (var i = 0; i < b; i += 2) { var k = Math.min(i, b - 2 - i) / 2, m = [8, 4, 2, 2][k] || 0; P(x + m, y + i, a - m * 2, 2, typeof q === 'function' ? q(i / b) : q); } };
    placa(0, 0, w, h, '#2a0610'); placa(2, 2, w - 4, h - 4, function (q) { return q < .5 ? '#e8354a' : '#b81c34'; }); placa(12, 12, w - 24, h - 24, '#2a0610'); placa(14, 14, w - 28, h - 28, '#1c0f3c');
    var L = [], nx = Math.floor((w - 28) / 16), ny = Math.max(1, Math.floor((h - 28) / 16)), px = (w - 28) / nx, py = (h - 28) / ny, i;
    for (i = 0; i <= nx; i++) L.push([14 + i * px, 6]); for (i = 1; i < ny; i++) L.push([w - 7, 14 + i * py]); for (i = nx; i >= 0; i--) L.push([14 + i * px, h - 7]); for (i = ny - 1; i > 0; i--) L.push([6, 14 + i * py]);
    var n = quieto ? 0 : Math.floor(Date.now() / 200);
    L.forEach(function (q, j) { var on = (j + n) % 3 === 0, X = Math.round(q[0] / 2) * 2 - 3, Y = Math.round(q[1] / 2) * 2 - 3, o = on ? '#ffb02a' : '#7a1024'; P(X, Y + 1, 6, 4, o); P(X + 1, Y, 4, 6, o); P(X + 1, Y + 1, 4, 4, on ? '#fff6c0' : '#ffb0a0'); });
  }

  /* ---- la serie: todo sale de datos.js ---- */
  var S = D.serie || { capitulos: [] }, demo = /[?&]ejemplo=1/.test(location.search) && /^(localhost|127\.0\.0\.1)$/.test(location.hostname);   // solo para probar en esta computadora
  if (demo) S = { canal: S.canal, capitulos: S.capitulos.map(function (c) { return Object.assign({}, c, { fecha: '2026-12-20T17:00:00-06:00', youtube: 'EJEMPLO0000' }); }).concat([{ n: 2, es: 'Título de ejemplo', en: 'Sample title', fecha: '2026-12-21T17:00:00-06:00', youtube: 'EJEMPLO0000' }, { n: 3, es: 'Otro de ejemplo', en: 'Another sample', fecha: '2099-01-02T17:00:00-06:00', youtube: '' }]) };
  var bien = function (y) { return /^[\w-]{11}$/.test(y || ''); }, tit = function (c) { return en() && c.en ? c.en : c.es; };
  function fecha(f, corta) { var o = { day: 'numeric', month: 'long', timeZone: 'America/Mexico_City' }; if (!corta) o.weekday = 'long'; return new Date(f).toLocaleDateString(en() ? 'en-US' : 'es-MX', o); }
  function activo() {   // el que se anuncia: el próximo si falta por salir; si no, el más nuevo
    var ya = Date.now(), L = S.capitulos.slice().sort(function (a, b) { return a.n - b.n; }), P = L.filter(function (c) { return Date.parse(c.fecha) <= ya; }), Q = L.filter(function (c) { return Date.parse(c.fecha) > ya; });
    return { prox: Q[0] || null, ult: P[P.length - 1] || null, todos: L };
  }
  function cine() {
    var A = activo(), c = A.prox || A.ult; if (!c) return; var falta = A.prox ? Date.parse(c.fecha) - Date.now() : 0, dos = function (n) { return ('0' + n).slice(-2); };
    todos('[data-cine]').forEach(function (z) {
      var q = function (s) { return z.querySelector(s); }, d = Math.floor(falta / 864e5), h = Math.floor(falta / 36e5) % 24, m = Math.floor(falta / 6e4) % 60, s = Math.floor(falta / 1e3) % 60;
      pon(q('.ci-cap'), (en() ? 'Chapter ' : 'Capítulo ') + c.n); pon(q('.ci-tit'), tit(c));
      z.classList.toggle('salio', !A.prox); if (A.prox) { pon(q('.ci-d'), d > 99 ? String(d) : dos(d)); pon(q('.ci-h'), dos(h)); pon(q('.ci-m'), dos(m)); pon(q('.ci-s'), dos(s)); }
      var f = q('.ci-fecha'); if (f) { var t = A.prox ? fecha(c.fecha) + (en() ? ', 5\u00a0pm (Central\u00a0Mexico)' : ', 5\u00a0pm (centro\u00a0de\u00a0México)') : (bien(c.youtube) ? (en() ? 'Out since ' : 'Salió el ') : (en() ? 'Premiere: ' : 'Estreno: ')) + fecha(c.fecha, 1); if (f.textContent !== t) f.textContent = t; }
      var v = bien((A.ult || {}).youtube) ? A.ult : null; todos('.ci-ver', z).forEach(function (a) { a.href = v && !demo ? 'https://www.youtube.com/watch?v=' + v.youtube : S.canal; pon(a.querySelector('.px-t'), v ? (en() ? 'Watch chapter ' : 'Ver capítulo ') + v.n : (en() ? 'Go to the channel' : 'Ir al canal')); });
    });
  }
  function lista() {
    var z = document.querySelector('[data-capitulos]'); if (!z) return; var A = activo(), ya = Date.now(), R = z.getAttribute('data-r'); z.textContent = '';
    A.todos.concat([null]).forEach(function (c) {
      var li = document.createElement('li'), sale = c && Date.parse(c.fecha) <= ya, ver = sale && bien(c.youtube), a = document.createElement(ver ? 'a' : 'div'); if (ver) { a.href = demo ? '#' : 'https://www.youtube.com/watch?v=' + c.youtube; a.target = demo ? '' : '_blank'; a.rel = 'noopener'; }
      a.className = 'cuadro' + (ver ? '' : ' cerrado'); var f = document.createElement('div'); f.className = 'cu-foto';
      if (c && c.img) { var im = new Image(); im.src = R + c.img; im.alt = ''; f.appendChild(im); } else f.innerHTML = '<span class="px-t" data-una data-k="5" data-m="4" data-c="' + (c ? 'oro' : 'crema') + '">' + (c ? c.n : '?') + '</span>';
      a.appendChild(f); var t = document.createElement('div'); t.className = 'cu-tx';
      t.innerHTML = '<span class="px-t" data-k="2" data-m="2" data-c="blanco"></span><p></p>'; t.firstChild.textContent = c ? tit(c) : (en() ? 'More chapters' : 'Más capítulos');
      t.lastChild.textContent = !c ? (en() ? 'A new one every Saturday at 5 pm (Central Mexico)' : 'Uno nuevo cada sábado a las 5 pm (centro de México)') : ver ? (en() ? 'Watch on YouTube' : 'Ver en YouTube') : sale ? (en() ? 'On the channel' : 'Ya está en el canal') : fecha(c.fecha);
      a.appendChild(t); li.appendChild(a); z.appendChild(li);
    });
    todos('.px-t', z).forEach(pinta);
  }

  /* ---- descargas del mod: también de datos.js; sin enlace dice PRONTO ---- */
  function mod() {
    todos('[data-mod]').forEach(function (z) {
      var m = (D.mod || {})[z.getAttribute('data-mod')] || {}, a = z.querySelector('.bt'), listo = /^https:\/\//.test(m.url || ''); a.className = 'bt grande ' + (listo ? 'verde' : 'oscuro'); if (listo) a.href = m.url; else a.removeAttribute('href');
      pon(a.querySelector('.px-t'), listo ? (en() ? 'Download' : 'Descargar') : (en() ? 'Coming soon' : 'Muy pronto'));
      z.querySelector('.md-dato').textContent = listo ? [m.version && (en() ? 'Version ' : 'Versión ') + m.version, m.peso].filter(Boolean).join(' · ') : (en() ? 'The download button turns on here.' : 'Aquí se va a prender el botón de descarga.');
    });
  }
  // portada: los botones del mod se ponen verdes cuando ya hay descarga
  function modInicio() {
    var L = todos('[data-mod-ir]'); if (!L.length) return; var ya = {}, N = { java: 'Java', bedrock: 'Bedrock' };
    L.forEach(function (a) { var k = a.getAttribute('data-mod-ir'); ya[k] = /^https:\/\//.test(((D.mod || {})[k] || {}).url || ''); a.className = 'bt ' + (ya[k] ? 'verde' : 'morado'); });
    var e = en(), uno = ya.java ? 'java' : 'bedrock', otro = ya.java ? 'bedrock' : 'java';
    document.querySelector('.mod-estado').textContent = ya.java && ya.bedrock ? (e ? 'Download it free, for Java and Bedrock.' : 'Descárgalo gratis, para Java y Bedrock.') : !ya.java && !ya.bedrock ? (e ? 'Coming soon, free, for Java and Bedrock.' : 'Muy pronto, gratis, para Java y Bedrock.') : (e ? 'Download it free for ' + N[uno] + '. ' + N[otro] + ' is coming soon.' : 'Descárgalo gratis para ' + N[uno] + '. ' + N[otro] + ', muy pronto.');
  }

  /* ---- videos cortos: se bajan y corren solo cuando se ven; con «menos movimiento» o ahorro de datos se queda la imagen ---- */
  function videos() {
    var L = todos('video[data-v]'), cel = innerWidth <= 820, ahorra = navigator.connection && navigator.connection.saveData;
    L.forEach(function (v) { if (cel && v.dataset.cel) { v.poster = v.dataset.cel + '.jpg'; v.dataset.v = v.dataset.cel + '.mp4'; } v.muted = true; });
    if (quieto || ahorra || !window.IntersectionObserver) return;
    var o = new IntersectionObserver(function (E) { E.forEach(function (x) { var v = x.target; if (x.isIntersecting) { if (!v.src) v.src = v.dataset.v; var p = v.play(); if (p) p.catch(function () {}); } else if (v.src) v.pause(); }); }, { rootMargin: '120px' });
    L.forEach(function (v) { o.observe(v); });
  }

  /* ---- tráiler: se ve aquí mismo al tocarlo ---- */
  function trailer() {
    todos('[data-yt]').forEach(function (a) {
      a.onclick = function (ev) {
        if (ev.ctrlKey || ev.metaKey || ev.shiftKey) return; ev.preventDefault();
        var f = document.createElement('iframe'); f.src = 'https://www.youtube-nocookie.com/embed/' + a.getAttribute('data-yt') + '?autoplay=1&playsinline=1&rel=0'; f.title = a.getAttribute('aria-label');
        f.allow = 'autoplay; encrypted-media; picture-in-picture; fullscreen'; f.allowFullscreen = true; f.referrerPolicy = 'strict-origin-when-cross-origin'; a.replaceWith(f); f.focus();
        document.addEventListener('idioma', function () { if (f.isConnected) f.replaceWith(a); }, { once: true });   // al cambiar de idioma se apaga
      };
    });
  }
  function pestanas() {
    var B = todos('[role=tab]'); if (!B.length) return; var abre = function (id) { B.forEach(function (b) { var on = b.id === 't-' + id; b.setAttribute('aria-selected', on); b.tabIndex = on ? 0 : -1; document.getElementById(b.getAttribute('aria-controls')).hidden = !on; }); todos('.px-t').forEach(pinta); };
    B.forEach(function (b, i) { b.onclick = function () { abre(b.id.slice(2)); try { history.replaceState(null, '', '#' + b.id.slice(2)); } catch (_) {} }; b.onkeydown = function (ev) { if (ev.key === 'ArrowRight' || ev.key === 'ArrowLeft') { var o = B[(i + 1) % B.length]; o.focus(); o.click(); } }; });
    abre(location.hash === '#bedrock' || (!location.hash && /Android|iPhone|iPad/i.test(navigator.userAgent)) ? 'bedrock' : 'java');   // en celular solo sirve Bedrock
    if (/^#(java|bedrock)$/.test(location.hash)) {
      var ir = function () { document.getElementById('descargar').scrollIntoView({ behavior: 'instant' }); }, movio = false;
      ['wheel', 'touchstart', 'keydown'].forEach(function (e) { addEventListener(e, function () { movio = true; }, { once: true, passive: true }); });
      requestAnimationFrame(ir); addEventListener('load', function () { setTimeout(function () { if (!movio) ir(); }, 60); }); if (document.fonts) document.fonts.ready.then(function () { if (!movio) ir(); });   // otra vez cuando ya cargó todo
    }
  }

  function todo() { cine(); mod(); modInicio(); todos('.px-t').forEach(pinta); todos('.foquitos').forEach(foquitos); }
  document.addEventListener('DOMContentLoaded', function () {
    pestanas(); videos(); trailer(); lista(); todo(); setInterval(function () { if (!document.hidden) cine(); }, 1000);
    if (!quieto && document.querySelector('.foquitos')) setInterval(function () { if (!document.hidden) todos('.foquitos').forEach(foquitos); }, 200);
    document.addEventListener('idioma', function () { lista(); todo(); }); var t; addEventListener('resize', function () { clearTimeout(t); t = setTimeout(todo, 120); });
  });
})();
