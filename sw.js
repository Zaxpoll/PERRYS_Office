/* 페리스 비서실 서비스 워커
 * 전략: Network-First — 실시간 채팅과 배포 반영이 캐시에 막히지 않도록
 *   · Supabase(*.supabase.co) 요청과 GET 이외 요청은 캐시하지 않고 그대로 통과
 *   · 정적 자원은 네트워크 우선, 실패할 때만 캐시(오프라인 폴백) 사용
 */
var CACHE = 'perris-office-2026-12-03-2';
var CORE = [
  './',
  './index.html',
  './manifest.webmanifest',
  './icons/icon-192.png',
  './icons/icon-512.png',
  './icons/apple-touch-icon.png',
  './assets/office-map-bg.jpg'
];
var STATIC_CDN = ['cdn.jsdelivr.net'];

self.addEventListener('install', function (event) {
  self.skipWaiting();
  event.waitUntil(
    caches.open(CACHE).then(function (cache) {
      return Promise.all(CORE.map(function (url) {
        // 하나가 실패해도 설치 자체는 계속 진행
        return cache.add(new Request(url, { cache: 'reload' })).catch(function () {});
      }));
    })
  );
});

self.addEventListener('activate', function (event) {
  event.waitUntil(
    caches.keys().then(function (keys) {
      return Promise.all(keys.map(function (key) {
        if (key !== CACHE) { return caches.delete(key); }
        return null;
      }));
    }).then(function () {
      return self.clients.claim();
    })
  );
});

function isRealtimeHost(hostname) {
  return hostname === 'supabase.co' || /\.supabase\.(co|in)$/.test(hostname) ||
         hostname === 'supabase.in';
}

function isStaticCdn(hostname) {
  for (var i = 0; i < STATIC_CDN.length; i++) {
    if (hostname === STATIC_CDN[i]) { return true; }
  }
  return false;
}

function networkFirst(request) {
  return fetch(request).then(function (response) {
    if (response && (response.status === 200 || response.type === 'opaque')) {
      var copy = response.clone();
      caches.open(CACHE).then(function (cache) {
        cache.put(request, copy);
      }).catch(function () {});
    }
    return response;
  }).catch(function (error) {
    return caches.match(request, { ignoreSearch: true }).then(function (hit) {
      if (hit) { return hit; }
      if (request.mode === 'navigate') {
        return caches.match('./index.html').then(function (page) {
          if (page) { return page; }
          throw error;
        });
      }
      throw error;
    });
  });
}

self.addEventListener('fetch', function (event) {
  var request = event.request;
  if (request.method !== 'GET') { return; }

  var url;
  try { url = new URL(request.url); } catch (e) { return; }
  if (url.protocol !== 'http:' && url.protocol !== 'https:') { return; }

  // Supabase(데이터·실시간·인증)는 절대 캐시하지 않는다.
  if (isRealtimeHost(url.hostname)) { return; }

  var sameOrigin = url.origin === self.location.origin;
  if (!sameOrigin && !isStaticCdn(url.hostname)) { return; }

  event.respondWith(networkFirst(request));
});
