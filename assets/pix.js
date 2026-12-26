/* Letra pixel, foquitos, cuenta regresiva y episodios: las mismas piezas que dibuja el juego.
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
  /* La hora de cada país sale del reloj mundial del navegador: los cambios de verano e invierno se actualizan solos. En México siempre es a las 5 pm.
     [bandera: su lugar en banderas.png, zona horaria, español, inglés]. Las banderas se dibujan con herramientas/banderas.py */
  var PAISES = [[0, 'America/Mexico_City', 'México', 'Mexico'], [1, 'America/Argentina/Buenos_Aires', 'Argentina', 'Argentina'], [2, 'America/La_Paz', 'Bolivia', 'Bolivia'], [3, 'America/Sao_Paulo', 'Brasil', 'Brazil'], [4, 'America/Santiago', 'Chile', 'Chile'], [5, 'America/Bogota', 'Colombia', 'Colombia'], [6, 'America/Costa_Rica', 'Costa Rica', 'Costa Rica'], [7, 'America/Havana', 'Cuba', 'Cuba'], [8, 'America/Guayaquil', 'Ecuador', 'Ecuador'], [9, 'America/El_Salvador', 'El Salvador', 'El Salvador'], [10, 'Europe/Madrid', 'España', 'Spain'], [11, 'America/New_York', 'EE. UU., este', 'USA, Eastern'], [11, 'America/Chicago', 'EE. UU., centro', 'USA, Central'], [11, 'America/Denver', 'EE. UU., montaña', 'USA, Mountain'], [11, 'America/Los_Angeles', 'EE. UU., pacífico', 'USA, Pacific'], [12, 'America/Guatemala', 'Guatemala', 'Guatemala'], [13, 'Africa/Malabo', 'Guinea Ecuatorial', 'Equatorial Guinea'], [14, 'America/Tegucigalpa', 'Honduras', 'Honduras'], [15, 'America/Managua', 'Nicaragua', 'Nicaragua'], [16, 'America/Panama', 'Panamá', 'Panama'], [17, 'America/Asuncion', 'Paraguay', 'Paraguay'], [18, 'America/Lima', 'Perú', 'Peru'], [19, 'America/Puerto_Rico', 'Puerto Rico', 'Puerto Rico'], [20, 'America/Santo_Domingo', 'Rep. Dominicana', 'Dominican Rep.'], [21, 'America/Montevideo', 'Uruguay', 'Uruguay'], [22, 'America/Caracas', 'Venezuela', 'Venezuela']];
  var IGUAL = { 'America/Buenos_Aires': 'America/Argentina/Buenos_Aires', 'America/Argentina/Cordoba': 'America/Argentina/Buenos_Aires', 'America/Cordoba': 'America/Argentina/Buenos_Aires', 'America/Monterrey': 'America/Mexico_City', 'America/Merida': 'America/Mexico_City', 'America/Detroit': 'America/New_York' };
  var ZONA = (function () { try { var z = Intl.DateTimeFormat().resolvedOptions().timeZone; return IGUAL[z] || z || ''; } catch (e) { return ''; } })(), MIO = PAISES.filter(function (p) { return p[1] === ZONA; })[0] || null;
  function hora(f, zona) {   // «5 p. m.», «6:30 p. m.»
    var o = { hour: 'numeric', minute: '2-digit', hourCycle: 'h23' }, h = 0, m = '00'; if (zona) o.timeZone = zona;
    new Intl.DateTimeFormat('en-US', o).formatToParts(new Date(f)).forEach(function (x) { if (x.type === 'hour') h = +x.value % 24; if (x.type === 'minute') m = x.value; });
    return (h % 12 || 12) + (m === '00' ? '' : ':' + m) + '\u00a0' + (en() ? (h < 12 ? 'am' : 'pm') : (h < 12 ? 'a.\u00a0m.' : 'p.\u00a0m.'));
  }
  function dia(f, zona) { var o = { weekday: 'long' }; if (zona) o.timeZone = zona; return new Date(f).toLocaleDateString(en() ? 'en-US' : 'es-MX', o); }
  function siguiente() { var A = activo(); if (A.prox) return Date.parse(A.prox.fecha); var d = new Date(); d.setUTCHours(23, 0, 0, 0); while (d.getUTCDay() !== 6 || d <= Date.now()) d.setUTCDate(d.getUTCDate() + 1); return +d; }   // sábado, 5 pm de México
  function horarios() {
    var z = document.querySelector('[data-horarios]'); if (!z) return; var f = siguiente(), base = dia(f, 'America/Mexico_City'), G = {}, orden = []; z.textContent = '';
    PAISES.forEach(function (p) {   // los que coinciden en hora van juntos, de la más temprana a la más tarde
      try { var x = new Date(f).toLocaleString('sv-SE', { timeZone: p[1] }), k = x.slice(0, 16); if (!G[k]) { G[k] = []; orden.push(k); } if (p === MIO) G[k].unshift(p); else G[k].push(p); } catch (e) { }
    });
    orden.sort().forEach(function (k) {
      var P = G[k], li = document.createElement('li'), b = document.createElement('b'), u = document.createElement('ul'), d = dia(f, P[0][1]); if (P[0] === MIO) li.className = 'mio';
      b.textContent = hora(f, P[0][1]); if (d !== base) { var q = document.createElement('small'); q.textContent = d; b.appendChild(q); }
      P.forEach(function (p) { var c = document.createElement('li'); c.innerHTML = '<i class="bandera" aria-hidden="true"></i><span></span>'; c.firstChild.style.backgroundPositionX = -48 * p[0] + 'px'; c.lastChild.textContent = en() ? p[3] : p[2]; if (p === MIO) c.className = 'yo'; u.appendChild(c); });
      li.appendChild(b); li.appendChild(u); z.appendChild(li);
    });
    var n = document.querySelector('[data-mi-hora]'); if (n && !MIO) { n.hidden = false; n.textContent = (en() ? 'Where you are: ' : 'Donde estás: ') + dia(f) + ', ' + hora(f) + '.'; }
  }
  function fecha(f, corta) { var o = { day: 'numeric', month: 'long' }; if (!corta) o.weekday = 'long'; return new Date(f).toLocaleDateString(en() ? 'en-US' : 'es-MX', o); }   // en la hora de quien mira
  function cuando(f) { return (fecha(f) === fecha(Date.now()) ? (en() ? 'Today at ' : /^1\D/.test(hora(f)) && !/^1:?\d/.test(hora(f)) ? 'Hoy a la ' : 'Hoy a las ') : fecha(f) + ', ') + hora(f) + (MIO ? (en() ? ' in ' : ' en ') + (en() ? MIO[3].replace(/^(USA|Domin)/, 'the $1') : MIO[2]).replace(/,.*/, '') : (en() ? ', your time' : ', tu hora')); }
  function activo() {   // el que se anuncia: el próximo si falta por salir; si no, el más nuevo
    var ya = Date.now(), L = S.capitulos.slice().sort(function (a, b) { return a.n - b.n; }), P = L.filter(function (c) { return Date.parse(c.fecha) <= ya; }), Q = L.filter(function (c) { return Date.parse(c.fecha) > ya; });
    return { prox: Q[0] || null, ult: P[P.length - 1] || null, todos: L };
  }
  function cine() {
    var A = activo(), c = A.prox || A.ult; if (!c) return; var falta = A.prox ? Date.parse(c.fecha) - Date.now() : 0, dos = function (n) { return ('0' + n).slice(-2); };
    todos('[data-cine]').forEach(function (z) {
      var q = function (s) { return z.querySelector(s); }, d = Math.floor(falta / 864e5), h = Math.floor(falta / 36e5) % 24, m = Math.floor(falta / 6e4) % 60, s = Math.floor(falta / 1e3) % 60;
      pon(q('.ci-cap'), (en() ? 'Episode ' : 'Episodio ') + c.n); pon(q('.ci-tit'), tit(c));
      z.classList.toggle('salio', !A.prox); if (A.prox) { pon(q('.ci-d'), d > 99 ? String(d) : dos(d)); pon(q('.ci-h'), dos(h)); pon(q('.ci-m'), dos(m)); pon(q('.ci-s'), dos(s)); }
      var f = q('.ci-fecha'); if (f) { var t = A.prox ? cuando(c.fecha) : (bien(c.youtube) ? (en() ? 'Out since ' : 'Salió el ') : (en() ? 'Premiere: ' : 'Estreno: ')) + fecha(c.fecha, 1); if (f.textContent !== t) f.textContent = t; }
      var g = q('.se-ver'); if (g) pon(g.querySelector('.px-t'), A.ult && bien(A.ult.youtube) ? (en() ? 'Watch episode ' : 'Ver episodio ') + A.ult.n : (en() ? 'See the series' : 'Ver la serie'));
      var v = bien((A.ult || {}).youtube) ? A.ult : null; todos('.ci-ver', z).forEach(function (a) { a.href = v && !demo ? 'https://www.youtube.com/watch?v=' + v.youtube : A.ult && S.lista ? S.lista : S.canal; pon(a.querySelector('.px-t'), v ? (en() ? 'Watch episode ' : 'Ver episodio ') + v.n : A.ult && S.lista ? (en() ? 'Watch on YouTube' : 'Ver en YouTube') : (en() ? 'Go to the channel' : 'Ir al canal')); });
    });
  }
  function lista() {
    var z = document.querySelector('[data-capitulos]'); if (!z) return; var A = activo(), ya = Date.now(), R = z.getAttribute('data-r'); z.textContent = '';
    A.todos.concat([null]).forEach(function (c) {
      var li = document.createElement('li'), sale = c && Date.parse(c.fecha) <= ya, ver = sale && bien(c.youtube), a = document.createElement(ver ? 'a' : 'div'); if (ver) { a.href = demo ? '#' : 'https://www.youtube.com/watch?v=' + c.youtube; a.target = demo ? '' : '_blank'; a.rel = 'noopener'; }
      a.className = 'cuadro' + (ver ? '' : ' cerrado'); var f = document.createElement('div'); f.className = 'cu-foto';
      if (c && c.img) { var im = new Image(); im.src = /^(https:|\/)/.test(c.img) ? c.img : R + c.img; im.alt = ''; f.appendChild(im); } else f.innerHTML = '<span class="px-t" data-una data-k="5" data-m="4" data-c="' + (c ? 'oro' : 'crema') + '">' + (c ? c.n : '?') + '</span>';
      a.appendChild(f); var t = document.createElement('div'); t.className = 'cu-tx';
      t.innerHTML = '<span class="px-t" data-k="2" data-m="2" data-c="blanco"></span><p></p>'; t.firstChild.textContent = c ? tit(c) : (en() ? 'More episodes' : 'Más episodios');
      t.lastChild.textContent = !c ? (en() ? 'A new one every Saturday' : 'Uno nuevo cada sábado') : ver ? (en() ? 'Watch on YouTube' : 'Ver en YouTube') : sale ? (en() ? 'On the channel' : 'Ya está en el canal') : fecha(c.fecha);
      a.appendChild(t); li.appendChild(a); z.appendChild(li);
    });
    todos('.px-t', z).forEach(pinta);
  }

  /* Los episodios nuevos llegan solos: GitHub lee la lista de YouTube y los anota (herramientas/episodios.py). Lo escrito en datos.js manda en título y fecha; la miniatura, la de YouTube */
  function solos() {
    if (demo || !S.auto || !window.fetch) return;
    fetch(S.auto + 'episodios.json', { cache: 'no-cache' }).then(function (r) { return r.ok ? r.json() : {}; }).then(function (Y) {
      var cambio = false; Object.keys(Y).forEach(function (k) {
        var y = Y[k], n = +k, c = S.capitulos.filter(function (x) { return x.n === n; })[0]; if (!n || !y || !bien(y.youtube)) return;
        var foto = /^[\w.-]+\.jpg$/.test(y.img || '') ? S.auto + y.img : '';
        if (!c) { c = { n: n, es: String(y.es || ''), en: '', fecha: y.fecha, img: '' }; S.capitulos.push(c); }
        if (foto && c.img !== foto && Date.parse(c.fecha) <= Date.now()) { c.img = foto; cambio = true; }
        if (c.youtube !== y.youtube) { c.youtube = y.youtube; cambio = true; }
      });
      if (cambio) { cine(); lista(); horarios(); }
    }).catch(function () { });
  }

  /* ---- videos cortos: se bajan y corren solo cuando se ven; con «menos movimiento» o ahorro de datos se queda la imagen ---- */
  function videos() {
    var L = todos('video[data-v]'), cel = innerWidth <= 820, ahorra = navigator.connection && navigator.connection.saveData;
    L.forEach(function (v) { if (cel && v.dataset.cel) { v.dataset.v = v.dataset.cel + '.mp4'; } v.muted = true; });
    var P = todos('video[data-p]'), pone = function (v) { v.poster = v.dataset.p; };   // la imagen de cada video se baja al irse acercando
    if (window.IntersectionObserver) { var i = new IntersectionObserver(function (E) { E.forEach(function (x) { if (x.isIntersecting) { pone(x.target); i.unobserve(x.target); } }); }, { rootMargin: '900px' }); P.forEach(function (v) { i.observe(v); }); } else P.forEach(pone);
    if (quieto || ahorra || !window.IntersectionObserver) return;
    var o = new IntersectionObserver(function (E) { E.forEach(function (x) { var v = x.target; if (x.isIntersecting) { if (!v.src) v.src = v.dataset.v; var p = v.play(); if (p) p.catch(function () {}); } else if (v.src) v.pause(); }); }, { rootMargin: '120px' });
    L.forEach(function (v) { o.observe(v); });
  }

  /* ---- la escena del inicio del mod: con sonido, empieza solo al tocar el botón ---- */
  function cinema() {
    todos('[data-cinema]').forEach(function (z) {
      var v = z.querySelector('video'), b = document.createElement('button'); b.type = 'button'; b.className = 'dale'; b.setAttribute('aria-label', z.dataset.cinema); b.innerHTML = '<span class="play"></span>'; v.controls = false; z.appendChild(b);
      b.onclick = function () { b.hidden = true; v.controls = true; v.play().catch(function () { v.controls = true; }); v.focus(); };
      v.onended = function () { if (document.fullscreenElement) document.exitFullscreen(); v.controls = false; v.load(); b.hidden = false; };
    });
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
  function todo() { cine(); todos('.px-t').forEach(pinta); todos('.foquitos').forEach(foquitos); }
  document.addEventListener('DOMContentLoaded', function () {
    videos(); cinema(); trailer(); lista(); horarios(); todo(); setInterval(function () { if (!document.hidden) cine(); }, 1000); solos(); setInterval(function () { var u = activo().ult; if (!document.hidden && u && !bien(u.youtube)) solos(); }, 120000);
    if (!quieto && document.querySelector('.foquitos')) setInterval(function () { if (!document.hidden) todos('.foquitos').forEach(foquitos); }, 200);
    document.addEventListener('idioma', function () { lista(); horarios(); todo(); }); var t; addEventListener('resize', function () { clearTimeout(t); t = setTimeout(todo, 120); });
  });
})();
