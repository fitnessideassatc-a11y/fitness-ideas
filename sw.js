// Fitness Ideas: shows notifications on iPhones that have the app on the Home Screen. It does nothing else.
self.addEventListener("install", () => self.skipWaiting());
self.addEventListener("activate", e => e.waitUntil(self.clients.claim()));
self.addEventListener("push", e => {
  let x = {}; try { x = e.data.json(); } catch {}
  const n = x.notification || {}, go = (x.data && x.data.go) || "notes";
  // Every push must show something, or the iPhone stops them
  e.waitUntil(self.registration.showNotification(n.title || "Fitness Ideas", { body: n.body || "", icon: "icon-192.png", data: { go } }));
});
self.addEventListener("notificationclick", e => {
  e.notification.close(); const go = (e.notification.data && e.notification.data.go) || "notes";
  e.waitUntil(self.clients.matchAll({ type: "window", includeUncontrolled: true }).then(a => {
    if (!a.length) return self.clients.openWindow("./?go=" + encodeURIComponent(go));
    a[0].postMessage({ go }); return a[0].focus();
  }));
});
