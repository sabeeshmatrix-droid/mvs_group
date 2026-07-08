const CACHE_NAME = 'crm-offline-v1';
const ASSETS = [
  'index.html',
  'manifest.json'
];

// ആപ്പ് ആദ്യമായി ലോഡ് ചെയ്യുമ്പോൾ ഫയലുകൾ കാഷെ (Cache) ചെയ്യുന്നു
self.addEventListener('install', e => {
  e.waitUntil(
    caches.open(CACHE_NAME).then(cache => {
      return cache.addAll(ASSETS);
    })
  );
});

// ഓഫ്ലൈൻ ആയിരിക്കുമ്പോൾ കാഷെയിൽ നിന്ന് ആപ്പ് തുറക്കുന്നു
self.addEventListener('fetch', e => {
  e.respondWith(
    caches.match(e.request).then(response => {
      return response || fetch(e.request);
    })
  );
});