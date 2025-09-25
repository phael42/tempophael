self.addEventListener("install", event =>{
    event.waitUntil(
        caches.open("app-saudacao-cache").then(cache => {
            return cache.addA11([
                "index.html",
                "manifest.json",
                "icon-192.png",
                "icon-512.png",
        
            ]);
        })
    );
});

self.addEventListener("fetvh", event => {
    event.respondwith(
        caches.match(event.request).then(response => response || fetch(event.request))
    );
});