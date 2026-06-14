// sw.js — 古迹元 Service Worker（离线缓存运行）
const CACHE_NAME = 'gujiyuan-v1';

// 需要缓存的核心资源（本地文件）
const CACHE_URLS = [
  './',
  './index.html',
  './manifest.json',
  './icon.svg'
];

// 安装阶段：预缓存所有本地核心文件
self.addEventListener('install', (event) => {
  console.log('[SW] 安装中，缓存核心资源...');
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => {
      return cache.addAll(CACHE_URLS);
    })
  );
  // 跳过等待，立即激活
  self.skipWaiting();
});

// 激活阶段：清除旧版本缓存
self.addEventListener('activate', (event) => {
  console.log('[SW] 激活中，清理旧缓存...');
  event.waitUntil(
    caches.keys().then((keyList) => {
      return Promise.all(
        keyList.map((key) => {
          if (key !== CACHE_NAME) {
            console.log('[SW] 删除旧缓存:', key);
            return caches.delete(key);
          }
        })
      );
    })
  );
  // 立即接管所有页面
  self.clients.claim();
});

// 拦截网络请求：优先走缓存，缓存未命中则请求网络
self.addEventListener('fetch', (event) => {
  // 只处理 GET 请求
  if (event.request.method !== 'GET') return;

  // 外部 CDN 资源（three.js、mediapipe）采用"网络优先 + 回落缓存"策略
  const url = new URL(event.request.url);
  const isExternal = url.origin !== self.location.origin;

  if (isExternal) {
    event.respondWith(
      fetch(event.request)
        .then((response) => {
          // 网络成功时，顺手更新缓存
          const clone = response.clone();
          caches.open(CACHE_NAME).then((cache) => cache.put(event.request, clone));
          return response;
        })
        .catch(() => {
          // 网络失败时回落到缓存
          return caches.match(event.request);
        })
    );
  } else {
    // 本地资源采用"缓存优先 + 网络回落"策略
    event.respondWith(
      caches.match(event.request).then((cached) => {
        return cached || fetch(event.request).then((response) => {
          const clone = response.clone();
          caches.open(CACHE_NAME).then((cache) => cache.put(event.request, clone));
          return response;
        });
      })
    );
  }
});
