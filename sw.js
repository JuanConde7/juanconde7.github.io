/* Avisos de "Zona de trabajo": muestra cada aviso que llega y, al tocarlo, abre la app.
   No guarda nada ni descarga nada. */

self.addEventListener('install', function () { self.skipWaiting(); });
self.addEventListener('activate', function (e) { e.waitUntil(self.clients.claim()); });

self.addEventListener('push', function (e) {
  var d = {};
  try { d = e.data ? e.data.json() : {}; } catch (err) { d = { b: e.data ? e.data.text() : '' }; }
  e.waitUntil(self.registration.showNotification(d.t || 'Zona de trabajo', {
    body: d.b || '',
    icon: 'icono-192.png',
    badge: 'icono-192.png',
    tag: d.tag || undefined,
    data: { u: d.u || './?abrir=1' }
  }));
});

self.addEventListener('notificationclick', function (e) {
  e.notification.close();
  var destino = new URL((e.notification.data && e.notification.data.u) || './?abrir=1', self.registration.scope).href;
  e.waitUntil(self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then(function (ventanas) {
    for (var i = 0; i < ventanas.length; i++) {
      if (ventanas[i].url.indexOf(self.registration.scope) === 0 && 'focus' in ventanas[i]) return ventanas[i].focus();
    }
    return self.clients.openWindow(destino);
  }));
});
