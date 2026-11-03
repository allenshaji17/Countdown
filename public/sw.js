// Privacy-first: do not store authenticated pages, photographs, audio, or fonts.
// A reopened offline app cannot bypass an expired/revoked Access session.
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', event => {
  event.waitUntil((async () => {
    for (const name of await caches.keys()) {
      if (name.startsWith('olf-')) await caches.delete(name);
    }
    await self.clients.claim();
  })());
});
self.addEventListener('fetch', event => {
  if (event.request.mode !== 'navigate') return;
  event.respondWith(fetch(event.request, { cache: 'no-store' }).catch(() => new Response(
    '<!doctype html><html lang="en"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Our Little Forever</title><body style="background:#FAF8F5;color:#453C39;font:18px Georgia;text-align:center;padding:20vh 24px"><h1>A little pause.</h1><p>Reconnect to open our little place securely.</p><a href="/" style="color:inherit">Try again</a></body></html>',
    { status: 503, headers: { 'Content-Type': 'text/html; charset=utf-8', 'Cache-Control': 'no-store' } }
  )));
});
