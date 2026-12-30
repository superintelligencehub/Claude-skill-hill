self.addEventListener("install",()=>self.skipWaiting());
self.addEventListener("activate",e=>e.waitUntil(Promise.resolve().then(()=>self.registration.unregister())));
