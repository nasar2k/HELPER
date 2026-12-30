// Helper - Service Worker (Offline App Support)
const CACHE_NAME = "helper-pwa-v3";
const APP_FILES = [
    "./",
    "./index.html",
    "./style.css",
    "./script.js",
    "./manifest.json",
    "./icon-192.png",
    "./icon-512.png",
    "./icon-maskable-512.png",
    "./lesson1.html",
    "./lesson2.html",
    "./lesson3.html",
    "./lesson4.html",
    "./lesson5.html",
    "./lesson6.html",
    "./lesson7.html",
    "./lesson8.html",
    "./lesson9.html",
    "./lesson10.html",
    "./lesson11.html",
    "./lesson12.html",
    "./lesson13.html",
    "./lesson14.html",
    "./lesson15.html",
    "./lesson16.html",
    "./lesson17.html",
    "./lesson18.html",
    "./lesson19.html",
    "./lesson20.html"
];

self.addEventListener("install", event => {
    event.waitUntil(
        caches.open(CACHE_NAME).then(cache => cache.addAll(APP_FILES))
    );
    self.skipWaiting();
});

self.addEventListener("activate", event => {
    event.waitUntil(
        caches.keys().then(keys =>
            Promise.all(
                keys
                    .filter(key => key !== CACHE_NAME)
                    .map(key => caches.delete(key))
            )
        )
    );
    self.clients.claim();
});

self.addEventListener("fetch", event => {
    if (event.request.method !== "GET") return;
    if (!event.request.url.startsWith(self.location.origin)) return;

    event.respondWith(
        fetch(event.request)
            .then(response => {
                if (response && response.status === 200) {
                    const copy = response.clone();
                    caches.open(CACHE_NAME).then(cache => cache.put(event.request, copy));
                }
                return response;
            })
            .catch(() => caches.match(event.request).then(res => res || caches.match("./index.html")))
    );
});
