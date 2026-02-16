const CACHE_NAME = 'capteurs-app-v1';

// Fichiers à mettre en cache dès l'installation (App Shell)
const APP_SHELL = [
  '/',
  '/index.html',
  '/style.css',
  '/App.js',
  '/manifest.json'
];

// INSTALL : mettre en cache l'App Shell
self.addEventListener('install', (event) => {
  console.log('[SW] Installation...');
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then(cache => cache.addAll(APP_SHELL))
      .then(() => self.skipWaiting())  // activer immédiatement
  );
});

// ACTIVATE : nettoyer les anciens caches
self.addEventListener('activate', (event) => {
  console.log('[SW] Activation...');
  event.waitUntil(
    caches.keys().then(keys =>
      Promise.all(
        keys
          .filter(key => key !== CACHE_NAME)
          .map(key => caches.delete(key))
      )
    ).then(() => self.clients.claim())  // contrôler toutes les pages
  );
});

// FETCH : stratégie Cache First
self.addEventListener('fetch', (event) => {
  event.respondWith(
    caches.match(event.request)
      .then(cached => {
        // Si trouvé dans le cache, on le sert
        if (cached) return cached;
        // Sinon, on va le chercher sur le réseau
        return fetch(event.request);
      })
  );
});

