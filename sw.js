// ===========================================
// FLŌRA — Service Worker v3
// - En ligne : dernière version, vérifiée à chaque ouverture (plus besoin de Ctrl+Maj+R)
// - Réseau lent (plus de 2,5 s) ou absent : version enregistrée sur l'appareil
// - Polices : enregistrées une fois pour toutes
// ===========================================
const CACHE_NAME = 'flora-cache-v3.21.0';
const DELAI_RESEAU = 2500;

const CORE_ASSETS = [
  './',
  './index.html',
  './style.css',
  './flora_modals.css',
  './flora-ghibli.css',
  './flora-accueil.css',
  './flora-journal.css',
  './flora-placard.css',
  './flora-repas.css',
  './flora-boutons.css',
  './flora-quotidien.css',
  './flora-batch.css',
  './flora-design.css',
  './flora_recettes.js',
  './flora_recettes_anciennes.js',
  './flora-icones.js',
  './flora-quotidien.js',
  './flora-accueil.js',
  './flora-illustrations.js',
  './app.js',
  './flora-courses.js',
  './flora-scan.js',
  './flora-prises.js',
  './flora-travail.js',
  './flora-sante.js',
  './flora-pas.js',
  './flora-journal.js',
  './flora-placard.js',
  './flora-repas.js',
  './flora-batch.js',
  './flora-boutons.js',
  './flora-idees.js',
  './flora-ghibli-anim.js',
  './manifest.json',
  './icon.svg'
];

self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      // Un par un : un fichier manquant n'empêche pas les autres d'être enregistrés
      .then(cache => Promise.all(CORE_ASSETS.map(f =>
        cache.add(new Request(f, { cache: 'reload' })).catch(e => console.warn('[SW] non enregistré :', f, e)))))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', event => {
  event.waitUntil(
    caches.keys()
      .then(noms => Promise.all(noms.filter(n => n.startsWith('flora-cache-') && n !== CACHE_NAME).map(n => caches.delete(n))))
      .then(() => self.clients.claim())
  );
});

async function reseauPuisCache(request) {
  const cache = await caches.open(CACHE_NAME);
  const enregistre = await cache.match(request, { ignoreSearch: true });
  const reseau = fetch(request.url, { cache: 'no-cache', credentials: 'same-origin' }).then(rep => {
    if (rep.ok) cache.put(request, rep.clone());
    return rep;
  });
  if (!enregistre) {
    try { return await reseau; } catch (e) {
      if (request.mode === 'navigate') {
        const accueil = await cache.match('./index.html');
        if (accueil) return accueil;
      }
      return new Response('Hors ligne', { status: 503, headers: { 'Content-Type': 'text/plain;charset=UTF-8' } });
    }
  }
  reseau.catch(() => {});
  const attente = new Promise(ok => setTimeout(() => ok(enregistre), DELAI_RESEAU));
  try {
    const rep = await Promise.race([reseau, attente]);
    return rep.ok ? rep : enregistre;
  } catch (e) { return enregistre; }
}

self.addEventListener('fetch', event => {
  if (event.request.method !== 'GET') return;
  const url = new URL(event.request.url);

  if (url.hostname === 'fonts.googleapis.com' || url.hostname === 'fonts.gstatic.com') {
    event.respondWith(caches.match(event.request).then(c => c || fetch(event.request).then(rep => {
      if (rep.ok || rep.type === 'opaque') {
        const copie = rep.clone();
        caches.open(CACHE_NAME).then(cache => cache.put(event.request, copie));
      }
      return rep;
    })));
    return;
  }
  // Uniquement les fichiers de l'app ; le reste passe normalement
  if (url.origin === self.location.origin) event.respondWith(reseauPuisCache(event.request));
});
