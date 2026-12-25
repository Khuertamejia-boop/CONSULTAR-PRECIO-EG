// ═════════════════════════════════════════════════════════════════════
// Service worker · Consultor de Garantía Extendida
// v3.84 · Abre al instante: muestra lo guardado y, en segundo plano, trae lo
// nuevo de internet para la próxima vez (sin señal también funciona).
// - Cuando sube VERSION, el celular baja la versión nueva en segundo plano y la
//   página se recarga sola si aún no la tocaste (si ya la usabas, sale el aviso).
// - Las fotos (img/) llevan su huella en el nombre: nunca cambian, se bajan una
//   vez y se quedan guardadas aunque cambie la versión.
// IMPORTANTE: sube VERSION en cada publicación (también si solo cambia
// datos.js o stock.js). Si agregas una foto, súmala a FOTOS.
// ═════════════════════════════════════════════════════════════════════
const VERSION = '5.62';
const CACHE = 'eg-' + VERSION;          // app, datos y stock de esta versión
const CACHE_FOTOS = 'eg-fotos';         // fotos con huella: se quedan entre versiones
const CACHE_LIB = 'eg-lib-1';           // lectores de códigos y de texto (lib/): no cambian
const ARCHIVOS = ['./', './index.html', './datos.js', './stock.js', './manifest.webmanifest',
  './icon-192.png', './icon-512.png', './icon-maskable-512.png', './apple-touch-icon.png'];
const FOTOS = [
  // promocionales
  './img/pr/aspiradora-5788c8b2.jpg', './img/pr/bancada-745844ef.jpg', './img/pr/bitdef-55df59f5.jpg',
  './img/pr/blackfryer-bc89a52b.jpg', './img/pr/cargador-299bf79c.jpg', './img/pr/combo-2507b783.jpg', './img/pr/grill-2cc0b396.jpg', './img/pr/h633-f5fa99bd.jpg',
  './img/pr/hervidor-77c1ef46.jpg', './img/pr/kplus-7b8147ff.jpg', './img/pr/kstd-ad669ac3.jpg',
  './img/pr/licuadora-3728e0c4.jpg', './img/pr/monitor-ee7d6b0f.jpg', './img/pr/office-45098345.jpg',
  './img/pr/proy-7862de16.jpg', './img/pr/rack-de6d65aa.jpg', './img/pr/sk801-1ffd1dcc.jpg', './img/pr/sk907-90019875.jpg',
  './img/pr/tws-aba69274.jpg', './img/pr/watch-0f7ab213.jpg',
  // stock
  './img/st/afeitadora-9a917a43.webp', './img/st/airpods-e10696f1.webp', './img/st/audifonos-5e8d09ff.webp',
  './img/st/cafetera-cd677bb2.webp', './img/st/celular-d389f33c.webp', './img/st/consola-8d6b1bf9.webp',
  './img/st/echo-8c0c3533.webp', './img/st/laptop-a8f67261.webp', './img/st/lavadora-527d3e2a.webp',
  './img/st/licuadora-18d0df3b.webp', './img/st/mando-e4402e63.webp', './img/st/monitor-d71b0f2c.webp',
  './img/st/parlante-75311309.webp', './img/st/refri-0d424fff.webp', './img/st/tablet-0c8ad933.webp',
  './img/st/torre-c96bad2f.webp', './img/st/tv-2ff72905.webp',
  './img/st/iphone17promax-553782b3.webp', './img/st/iphone17pro-c272cd31.webp', './img/st/iphone17-e765454b.webp', './img/st/iphone15-bcf737f4.webp', './img/st/galaxyultra-73615665.webp', './img/st/tvsamsung-28e247b8.webp', './img/st/tvlg-b153ad34.webp', './img/st/tvhisense-a91be623.webp', './img/st/parlante2-8c77ab67.webp', './img/st/parlantevolkano-f22cd08d.webp', './img/st/torresony-22fbb093.webp', './img/st/plancha-8be7a40f.webp', './img/st/hervidor-fc7820c8.webp', './img/st/ventilador-347fd667.webp', './img/st/alisador-97c4bdf7.webp', './img/st/mochila-137d749a.webp', './img/st/rack-0d05cc34.webp', './img/st/office-30260ed8.webp',
  './img/st/audifsony-bd78cb17.webp', './img/st/audifonos2-13f76b46.webp', './img/st/airpods3-68183160.webp', './img/st/jblcharge-1979b663.webp', './img/st/reloj-1c26a7df.webp', './img/st/insurama-f9f8289a.webp'
];
// Fotos por modelo (img/md/): no se bajan al instalar; se guardan al mostrarse, hasta un máximo.
// Pasado el máximo se borran las que llevan más tiempo sin verse.
const CACHE_MODELOS = 'eg-modelos';
const MAX_MODELOS = 300;
const PROPIAS = [CACHE, CACHE_FOTOS, CACHE_LIB, CACHE_MODELOS];

self.addEventListener('install', function (e) {
  e.waitUntil(caches.open(CACHE)
    .then(function (c) { return c.addAll(ARCHIVOS.map(function (u) { return new Request(u, { cache: 'reload' }); })); })
    .then(function () { return guardarFotos().catch(function () {}); })   // si falla alguna foto, se baja cuando se muestre
    .then(function () { return self.skipWaiting(); }));
});

function guardarFotos() {
  return caches.open(CACHE_FOTOS).then(function (c) {
    return Promise.all(FOTOS.map(function (u) {
      return c.match(u).then(function (r) { return r || c.add(u); });
    }));
  });
}

self.addEventListener('activate', function (e) {
  e.waitUntil(caches.keys()
    .then(function (ks) { return Promise.all(ks.filter(function (k) { return /^eg-/.test(k) && PROPIAS.indexOf(k) < 0; }).map(function (k) { return caches.delete(k); })); })
    .then(function () { return caches.open(CACHE_FOTOS); })
    .then(function (c) {   // fotos que ya no se usan: fuera
      var vivas = FOTOS.map(function (u) { return new URL(u, self.location).href; });
      return c.keys().then(function (rs) { return Promise.all(rs.filter(function (r) { return vivas.indexOf(r.url) < 0; }).map(function (r) { return c.delete(r); })); });
    })
    .then(function () { return self.clients.claim(); }));
});

// La página pregunta qué versión trae este service worker
self.addEventListener('message', function (e) {
  if (e.data === 'version' && e.source) e.source.postMessage({ tipo: 'version', version: VERSION });
});

self.addEventListener('fetch', function (e) {
  var req = e.request;
  if (req.method !== 'GET') return;
  var url = new URL(req.url);
  if (url.origin !== self.location.origin) return;            // enlaces de Ripley y otros: sin tocar
  var ruta = url.pathname;
  if (/\/img\/md\//.test(ruta)) return e.respondWith(fotoModelo(e, req, ruta));
  if (/\/img\//.test(ruta)) return e.respondWith(primeroGuardado(CACHE_FOTOS, req, ruta));
  if (/\/lib\//.test(ruta)) return e.respondWith(primeroGuardado(CACHE_LIB, req, ruta));
  var nav = req.mode === 'navigate';
  var clave = nav ? './index.html' : ruta;                    // ?v=... no crea copias nuevas
  e.respondWith(caches.open(CACHE).then(function (cache) {
    var red = fetch(req, { cache: 'no-cache' }).then(function (res) {
      if (res && res.ok && res.type === 'basic') cache.put(clave, res.clone());
      return res;
    });
    return cache.match(clave, { ignoreSearch: true }).then(function (g) {
      if (g) { e.waitUntil(red.catch(function () {})); return g; }   // al instante; lo nuevo queda para la próxima
      return red.catch(function () {
        return nav ? cache.match('./', { ignoreSearch: true }).then(function (r) { return r || Response.error(); }) : Response.error();
      });
    });
  }));
});

// Fotos y librerías: si ya está guardado se usa eso; si no, se baja y se guarda
function primeroGuardado(nombre, req, clave) {
  return caches.open(nombre).then(function (c) {
    return c.match(clave, { ignoreSearch: true }).then(function (g) {
      return g || fetch(req).then(function (res) {
        if (res && res.ok && res.type === 'basic') c.put(clave, res.clone());
        return res;
      });
    });
  });
}

// Foto por modelo: guardada → al instante (y pasa al final de la cola); si no, se baja, se guarda y se recorta la cola
var _colaMd = Promise.resolve();   // los cambios a la caché de modelos van de a uno, así el recorte siempre ve todo
function enCola(fn) { _colaMd = _colaMd.then(fn, fn).catch(function () {}); return _colaMd; }
function fotoModelo(e, req, clave) {
  return caches.open(CACHE_MODELOS).then(function (c) {
    return c.match(clave, { ignoreSearch: true }).then(function (g) {
      if (g) { var cp = g.clone(); e.waitUntil(enCola(function () { return c.delete(clave).then(function () { return c.put(clave, cp); }); })); return g; }
      return fetch(req).then(function (res) {
        if (res && res.ok && res.type === 'basic') { var cp = res.clone(); e.waitUntil(enCola(function () { return c.put(clave, cp).then(function () { return recortar(c); }); })); }
        return res;
      });
    });
  });
}
function recortar(c) {
  return c.keys().then(function (ks) {
    var sobran = ks.length - MAX_MODELOS; if (sobran <= 0) return;
    return Promise.all(ks.slice(0, sobran).map(function (k) { return c.delete(k); }));
  });
}
