/* Español / inglés. Cada idioma tiene su dirección (/mod/ y /en/mod/): <html data-en="…"> dice dónde está la de inglés.
   Quien ya eligió inglés (o llega con ?lang=en) pasa solo a esa. Quien tiene el teléfono en otro idioma ve arriba un renglón para cambiar; no se le
   manda solo, porque Google entra en inglés y dejaría de ver la página en español.
   Privacidad, soporte y la 404 tienen los dos idiomas juntos y se cambian ahí mismo. */
(function () {
  var H = document.documentElement, q = /[?&]lang=(es|en)/.exec(location.search), guardado = null, aqui = H.getAttribute('data-idioma'), enEs = H.getAttribute('data-es'), enEn = H.getAttribute('data-en');
  try { guardado = localStorage.getItem('nc-idioma'); } catch (e) {}
  var nav = (navigator.language || 'es').toLowerCase().indexOf('es') === 0 ? 'es' : 'en';
  function elige(x) { try { localStorage.setItem('nc-idioma', x); } catch (e) {} }

  if (enEs || enEn) {
    if (enEn && ((q && q[1] === 'en') || (!q && guardado === 'en'))) { location.replace(enEn + location.hash); return; }
    if (enEs && q && q[1] === 'es') { location.replace(enEs + location.hash); return; }
    document.addEventListener('DOMContentLoaded', function () {
      var as = document.querySelectorAll('.idioma a');
      for (var i = 0; i < as.length; i++) as[i].addEventListener('click', function () { elige(this.getAttribute('data-l')); });
      if (enEn && nav === 'en' && !guardado && !q) {
        var p = document.createElement('p'), a = document.createElement('a'); p.className = 'otro-idioma'; p.appendChild(document.createTextNode('This page is also in English. ')); a.href = enEn + location.hash; a.textContent = 'View in English'; a.onclick = function () { elige('en'); }; p.appendChild(a);
        var b = document.querySelector('.barra'); b.parentNode.insertBefore(p, b.nextSibling);
      }
    });
    return;
  }

  var id = (q && q[1]) || guardado || nav;
  function pon(x) {
    id = x; H.setAttribute('data-idioma', x); H.lang = x;
    var t = document.querySelector('title[data-es]'); if (t) document.title = t.getAttribute('data-' + x);
    var bs = document.querySelectorAll('.idioma button'), ms = document.querySelectorAll('.barra a[data-en]'), i;
    for (i = 0; i < bs.length; i++) { bs[i].classList.toggle('on', bs[i].getAttribute('data-l') === x); bs[i].setAttribute('aria-pressed', bs[i].getAttribute('data-l') === x); }
    for (i = 0; i < ms.length; i++) { if (!ms[i].hasAttribute('data-es')) ms[i].setAttribute('data-es', ms[i].getAttribute('href')); ms[i].setAttribute('href', ms[i].getAttribute('data-' + x)); }
    document.dispatchEvent(new Event('idioma'));
  }
  pon(id);
  document.addEventListener('DOMContentLoaded', function () {
    pon(id);
    var bs = document.querySelectorAll('.idioma button');
    for (var i = 0; i < bs.length; i++) bs[i].addEventListener('click', function () { var x = this.getAttribute('data-l'); elige(x); pon(x); });
  });
})();
