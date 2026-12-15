// منصة أداء: عامل خدمة بسيط للتثبيت على الجوال؛ الصفحة نفسها دايم من الشبكة (البيانات حيّة)
self.addEventListener('install', function (e) { self.skipWaiting(); });
self.addEventListener('activate', function (e) { e.waitUntil(self.clients.claim()); });
self.addEventListener('fetch', function () {});
