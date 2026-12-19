const CACHE_NAME = 'kitob-v164';
const VENDOR_CACHE = 'kitob-vendor-v1';

// Тез ўзгарадиган асосий илова файллари (ҳар янгиланишда янгиланади)
const APP_ASSETS = [
  './',
  './index.html',
  './manifest.webmanifest',
  './css/styles.css',
  './js/app.js',
  './data/books.json',
  './icons/icon.svg',
  './icons/icon-192.png',
  './icons/icon-512.png',
  './icons/icon-maskable-192.png',
  './icons/icon-maskable-512.png',
];

// Кам ўзгарадиган катта кутубхоналар (~3 MB, алоҳида кешда сақланади)
const VENDOR_ASSETS = [
  './js/pdf.mjs',
  './js/pdf.worker.mjs',
];

const VENDOR_PATHS = new Set([
  '/js/pdf.mjs',
  '/js/pdf.worker.mjs',
  '/js/mammoth.browser.min.js',
]);

function isVendorAsset(pathname) {
  return [...VENDOR_PATHS].some((p) => pathname.endsWith(p));
}

function isNetworkFirstAsset(pathname) {
  return (
    pathname.endsWith('.html') ||
    pathname.endsWith('.json') ||
    pathname.endsWith('.css') ||
    pathname.endsWith('/js/app.js') ||
    pathname.endsWith('/sw.js')
  );
}

async function precacheSafely(cacheName, assets) {
  const cache = await caches.open(cacheName);
  await Promise.allSettled(
    assets.map(async (asset) => {
      try {
        const res = await fetch(asset, { cache: 'reload' });
        if (res && res.ok) {
          await cache.put(asset, res);
        }
      } catch (err) {
        console.warn('[SW] Кешга сақланмади:', asset, err);
      }
    })
  );
}

self.addEventListener('install', (event) => {
  event.waitUntil(
    Promise.all([
      precacheSafely(CACHE_NAME, APP_ASSETS),
      caches.open(VENDOR_CACHE).then(async (cache) => {
        await Promise.allSettled(
          VENDOR_ASSETS.map(async (asset) => {
            const existing = await cache.match(asset, { ignoreSearch: true });
            if (existing) return;
            try {
              const res = await fetch(asset);
              if (res && res.ok) await cache.put(asset, res);
            } catch (err) {
              console.warn('[SW] Vendor кешга сақланмади:', asset, err);
            }
          })
        );
      }),
    ]).then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((keys) =>
        Promise.all(
          keys
            .filter(
              (k) =>
                k.startsWith('kitob-') &&
                k !== CACHE_NAME &&
                k !== VENDOR_CACHE
            )
            .map((k) => caches.delete(k))
        )
      )
      .then(() => self.clients.claim())
  );
});

async function networkFirst(req, cacheName, fallbackKey) {
  const cache = await caches.open(cacheName);
  try {
    const res = await fetch(req);
    if (res && res.status === 200 && res.type === 'basic') {
      await cache.put(fallbackKey || req, res.clone());
    }
    return res;
  } catch {
    return (
      (await cache.match(fallbackKey || req, { ignoreSearch: true })) ||
      (await caches.match(req, { ignoreSearch: true }))
    );
  }
}

async function cacheFirst(req, cacheName) {
  const cache = await caches.open(cacheName);
  const cached = await cache.match(req, { ignoreSearch: true });
  if (cached) return cached;
  const res = await fetch(req);
  if (res && (res.status === 200 || res.type === 'opaque')) {
    await cache.put(req, res.clone());
  }
  return res;
}

self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (req.method !== 'GET') return;

  const url = new URL(req.url);

  // HTML навигацияси: Network-First (офлайнда ./index.html ёки ./)
  if (req.mode === 'navigate') {
    event.respondWith(
      networkFirst(req, CACHE_NAME, './').then(
        (res) => res || caches.match('./index.html', { ignoreSearch: true })
      )
    );
    return;
  }

  // Бир хил домендаги файллар
  if (url.origin === location.origin) {
    if (req.headers.has('range')) return;
    if (url.pathname.toLowerCase().endsWith('.pdf')) return;

    // PDF.js ва Mammoth — алоҳида узоқ муддатли кеш (Cache-First)
    if (isVendorAsset(url.pathname)) {
      event.respondWith(cacheFirst(req, VENDOR_CACHE));
      return;
    }

    // Асосий код, стиль ва books.json — доим энг янгиси (Network-First)
    if (isNetworkFirstAsset(url.pathname) || req.cache === 'no-cache') {
      event.respondWith(networkFirst(req, CACHE_NAME));
      return;
    }

    // Қолган иконка/муқова/статик файллар — Cache-First + ignoreSearch
    event.respondWith(cacheFirst(req, CACHE_NAME));
    return;
  }

  // Google Fonts
  if (/fonts\.(googleapis|gstatic)\.com/.test(url.hostname)) {
    event.respondWith(cacheFirst(req, VENDOR_CACHE));
  }
});