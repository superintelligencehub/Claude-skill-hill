/* приложение переехало на /elite-detailing/: этот помощник снимает сам себя */
self.addEventListener("install",()=>self.skipWaiting());
self.addEventListener("activate",e=>e.waitUntil(self.registration.unregister()));
