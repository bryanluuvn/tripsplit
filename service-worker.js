/**
 * TripSplit Service Worker
 *
 * - Mở app: trả NGAY bản index.html đã lưu (nhanh, dùng được khi offline).
 * - Cùng lúc đó, chạy nền: hỏi mạng xem index.html có bản mới không (so nội dung).
 *   Có bản mới thì cất vào bộ nhớ và báo cho app; app hiện banner "Có phiên bản mới".
 *   Người dùng chạm banner thì tải lại và lấy bản mới ngay từ bộ nhớ.
 * - Các file phụ (manifest, icon...) giữ kiểu ưu tiên bản đã lưu.
 */

const CACHE_NAME = 'tripsplit-v2';
const ASSETS_TO_CACHE = [
  '/',
  '/index.html',
  '/manifest.json'
];

// Install: cache assets
self.addEventListener('install', (e) => {
  e.waitUntil(
    caches.open(CACHE_NAME).then((cache) => {
      return cache.addAll(ASSETS_TO_CACHE);
    }).catch(() => {
      // Nếu cache fail (asset không found), không cần throw error
      // Service Worker sẽ vẫn install, chỉ cache asset nào có được
      return caches.open(CACHE_NAME);
    })
  );
  self.skipWaiting();
});

// Activate: xóa cache của các phiên bản cũ (kể cả bản index.html cũ bị kẹt trong tripsplit-v1)
self.addEventListener('activate', (e) => {
  e.waitUntil(
    caches.keys().then((names) => {
      return Promise.all(
        names
          .filter((name) => name !== CACHE_NAME)
          .map((name) => caches.delete(name))
      );
    }).then(() => self.clients.claim())
  );
});

function isAppDocument(request, url) {
  const p = url.pathname;
  const isIndexPath = p === '/' || p.endsWith('/index.html');
  return isIndexPath && (request.mode === 'navigate' || request.destination === 'document');
}

// Mã phiên bản (APP_BUILD) nằm trong index.html; đọc ra để app so sánh với bản đang chạy
async function readCachedBuild() {
  try {
    const cache = await caches.open(CACHE_NAME);
    const res = (await cache.match('/index.html')) || (await cache.match('/'));
    if (!res) return null;
    const text = await res.clone().text();
    const m = text.match(/const APP_BUILD = '([^']+)'/);
    return m ? m[1] : null;
  } catch (err) {
    return null;
  }
}

async function broadcastLatestBuild(target) {
  const build = await readCachedBuild();
  if (!build) return;
  const msg = { type: 'LATEST_BUILD', build };
  if (target) { target.postMessage(msg); return; }
  const clients = await self.clients.matchAll({ type: 'window' });
  clients.forEach((c) => c.postMessage(msg));
}

// Hỏi mạng ở chế độ nền: nếu index.html khác bản đã lưu thì thay bản đã lưu và báo cho app.
// Mất mạng / lỗi: im lặng, bản đã lưu vẫn dùng bình thường.
let revalidating = null;
function revalidateDocument() {
  if (revalidating) return revalidating;
  revalidating = (async () => {
    try {
      const res = await fetch('/index.html', { cache: 'no-cache' }); // no-cache: hỏi server "có đổi không" (304 nếu không đổi)
      if (!res || res.status !== 200) return false;
      const cache = await caches.open(CACHE_NAME);
      const old = (await cache.match('/index.html')) || (await cache.match('/'));
      const newText = await res.clone().text();
      const oldText = old ? await old.clone().text() : null;
      if (oldText === newText) return false;
      await cache.put('/index.html', res.clone());
      await cache.put('/', res.clone());
      return oldText !== null; // lần lưu đầu tiên thì không coi là "có bản mới"
    } catch (err) {
      return false;
    }
  })().finally(() => { revalidating = null; });
  return revalidating;
}

async function handleDocument(e) {
  const cache = await caches.open(CACHE_NAME);
  const cached = (await cache.match('/index.html')) || (await cache.match('/'));
  // Hỏi mạng ở nền, không chờ: xong nếu có bản mới thì báo cho app
  e.waitUntil(revalidateDocument().then((changed) => { if (changed) return broadcastLatestBuild(); }));
  if (cached) return cached;
  // Chưa có gì trong bộ nhớ (lần cài đầu tiên): buộc phải đi mạng
  try {
    const res = await fetch(e.request);
    if (res && res.status === 200) {
      const copy = res.clone();
      cache.put('/index.html', copy.clone());
      cache.put('/', copy);
    }
    return res;
  } catch (err) {
    return new Response('Offline - Unable to load', {
      status: 503,
      statusText: 'Service Unavailable',
      headers: new Headers({ 'Content-Type': 'text/plain' })
    });
  }
}

// App chủ động hỏi (khi quay lại app): kiểm tra mạng rồi trả về mã phiên bản mới nhất đang lưu
self.addEventListener('message', (e) => {
  if (e.data && e.data.type === 'CHECK_UPDATE') {
    const source = e.source;
    e.waitUntil(revalidateDocument().then(() => broadcastLatestBuild(source)));
  }
});

// Fetch
self.addEventListener('fetch', (e) => {
  const { request } = e;
  const url = new URL(request.url);

  // Skip non-GET requests (POST to API, etc.)
  if (request.method !== 'GET') {
    return;
  }

  // Skip Google API calls
  if (url.hostname.includes('script.google.com') || url.hostname.includes('googleapis.com')) {
    return;
  }

  // Trang chính: trả bản đã lưu ngay, hỏi mạng ở nền
  if (url.origin === self.location.origin && isAppDocument(request, url)) {
    e.respondWith(handleDocument(e));
    return;
  }

  // File phụ: bản đã lưu trước, không có thì đi mạng
  e.respondWith(
    caches.match(request).then((response) => {
      if (response) return response;

      return fetch(request)
        .then((networkResponse) => {
          // Cache successful responses
          if (networkResponse && networkResponse.status === 200) {
            const cache = caches.open(CACHE_NAME);
            cache.then((c) => c.put(request, networkResponse.clone()));
          }
          return networkResponse;
        })
        .catch(() => {
          return new Response('Offline - Unable to load', {
            status: 503,
            statusText: 'Service Unavailable',
            headers: new Headers({ 'Content-Type': 'text/plain' })
          });
        });
    })
  );
});
