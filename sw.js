/* Rutina Juji · service worker
   - index.html: red primero (si hay conexión se descarga la versión nueva; si no, la guardada).
   - Manifiesto, iconos y fotos: se sirven de la caché y se actualizan en segundo plano.
   - Nada de otros dominios (vídeos de MuscleWiki, fuentes de Google…): pasa directo a la red.
   Al cambiar este archivo, sube el número de VERSION para que se borren las cachés viejas. */
const VERSION = 3;
const CACHE = "rutina-juji-v" + VERSION;
const PRECACHE = [
  "./",
  "index.html",
  "manifest.webmanifest",
  "icons/icon-180.png",
  "icons/icon-192.png",
  "icons/icon-512.png",
  "icons/icon-512-maskable.png",
  "img/maquinas/mancuernas.jpg",
  "img/maquinas/lat.jpg",
  "img/maquinas/abd.jpg",
  "img/maquinas/lp.jpg",
  "img/maquinas/kb.jpg",
  "img/maquinas/row.jpg",
  "img/maquinas/ht.jpg",
  "img/maquinas/lc.jpg"
];
const ESPERA_RED_MS = 6000; /* con poca cobertura, no esperar eternamente a la red */

self.addEventListener("install", ev => {
  ev.waitUntil(
    caches.open(CACHE)
      .then(c => Promise.all(PRECACHE.map(u => c.add(new Request(u, { cache: "reload" })).catch(() => {}))))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener("activate", ev => {
  ev.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys.filter(k => k.startsWith("rutina-juji-") && k !== CACHE).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

function esPagina(req, url) {
  return req.mode === "navigate" || url.pathname.endsWith("/") || url.pathname.endsWith("/index.html");
}

async function redPrimero(req, ev) {
  const cache = await caches.open(CACHE);
  const red = fetch(req).then(res => {
    if (res && res.ok) return cache.put("index.html", res.clone()).then(() => res, () => res);
    return res;
  });
  ev.waitUntil(red.catch(() => {}));
  const guardada = () => cache.match("index.html").then(r => r || cache.match("./"));
  try {
    /* si la red tarda demasiado y hay copia guardada, se usa la copia (la red sigue actualizando la caché) */
    const lenta = new Promise(resolve => setTimeout(resolve, ESPERA_RED_MS)).then(guardada);
    const res = await Promise.race([red, lenta.then(r => r || red)]);
    return res;
  } catch (e) {
    const r = await guardada();
    return r || Response.error();
  }
}

async function cacheYActualiza(req, ev) {
  const cache = await caches.open(CACHE);
  const guardada = await cache.match(req, { ignoreSearch: true });
  const red = fetch(req).then(res => {
    if (res && res.ok) return cache.put(req, res.clone()).then(() => res, () => res);
    return res;
  }).catch(() => null);
  ev.waitUntil(red);
  if (guardada) return guardada;
  const res = await red;
  /* sin red y sin copia (por ejemplo, una foto que aún no existe): respuesta vacía; la app la oculta */
  return res || new Response("", { status: 504, statusText: "Sin conexion" });
}

self.addEventListener("fetch", ev => {
  const req = ev.request;
  if (req.method !== "GET") return;
  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return; /* otros dominios: sin caché */
  ev.respondWith(esPagina(req, url) ? redPrimero(req, ev) : cacheYActualiza(req, ev));
});
