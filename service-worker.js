const CACHE_NAME = "muslim-app-v6";
const AUDIO_CACHE = "muslim-audio-v1";

const FILES_TO_CACHE = [
  "./",
  "./index.html",
  "./style.css",
  "./script.js",
  "./audio-offline.js",
  "./quran.js",
  "./quran-data.js",
  "./quran-page.js",
  "./mutashabihat.js",
];

// تثبيت التطبيق وتخزين ملفاته الأساسية
self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => {
      return cache.addAll(FILES_TO_CACHE);
    }),
  );

  self.skipWaiting();
});

// تحديث التطبيق مع الاحتفاظ بتنزيلات القرآن
self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys().then((keys) => {
      return Promise.all(
        keys
          .filter((key) => {
            return key !== CACHE_NAME && key !== AUDIO_CACHE;
          })
          .map((key) => caches.delete(key)),
      );
    }),
  );

  self.clients.claim();
});

// التعامل مع الطلبات
self.addEventListener("fetch", (event) => {
  if (event.request.method !== "GET") return;

  const url = new URL(event.request.url);

  // ملفات القرآن الصوتية
  if (url.origin === self.location.origin && url.pathname.includes("/audio/")) {
    event.respondWith(
      caches.open(AUDIO_CACHE).then(async (cache) => {
        const cached = await cache.match(event.request);

        if (cached) {
          return cached;
        }

        return fetch(event.request);
      }),
    );

    return;
  }

  // ملفات التطبيق
  event.respondWith(
    caches.match(event.request).then((cached) => {
      return cached || fetch(event.request);
    }),
  );
});
