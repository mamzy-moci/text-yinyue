// chat-main/sw.js — 照搬 Mochi SW 离线缓存策略，PRECACHE 为 chat-main 实际文件
const CACHE = 'chat-mv' + Date.now().toString(36);
const NETWORK_TIMEOUT = 3500;
const INDEX_NETWORK_TIMEOUT = 30000;

const PRECACHE = [
  "./index.html",
  "./css/cinema.css",
  "./css/companion.css",
  "./css/global-msg-banner.css",
  "./css/more-menu.css",
  "./css/music-local.css",
  "./css/my-sticker-groups.css",
  "./css/period.css",
  "./css/redpacket.css",
  "./css/styles.css",
  "./css/survey.css",
  "./css/throw-egg.css",
  "./js/music-adapter.js",
  "./js/features/music-player.js",
  "./js/app.js",
  "./js/backup-engine.js",
  "./js/cloud-media-migration.js",
  "./js/cloud-media.js",
  "./js/cloud-sync-engine.js",
  "./js/cloud-sync-ui.js",
  "./js/cloud-sync.js",
  "./js/config.js",
  "./js/core.js",
  "./js/data.js",
  "./js/features.js",
  "./js/features/album.js",
  "./js/features/anniversary.js",
  "./js/features/call.js",
  "./js/features/cinema.js",
  "./js/features/companion-diary.js",
  "./js/features/companion.js",
  "./js/features/envelope.js",
  "./js/features/global-msg-banner.js",
  "./js/features/group-chat.js",
  "./js/features/moments.js",
  "./js/features/mood.js",
  "./js/features/more-menu.js",
  "./js/features/period.js",
  "./js/features/redpacket.js",
  "./js/features/reply-library.js",
  "./js/features/survey.js",
  "./js/features/theme-editor.js",
  "./js/features/throw-egg.js",
  "./js/features/voice-tts.js",
  "./js/games.js",
  "./js/listeners-step2.js",
  "./js/listeners-sticker.js",
  "./js/listeners-voice.js",
  "./js/listeners.js",
  "./js/onboarding.js",
  "./js/state.js",
  "./js/utils.js",
  "./js/vendor/gsap.min.js",
  "./js/vendor/jszip.min.js",
  "./vendor-cdn/fontawesome/all.min.css",
  "./vendor-cdn/fontawesome/webfonts/fa-solid-900.woff2",
  "./vendor-cdn/fontawesome/webfonts/fa-solid-900.ttf",
  "./vendor-cdn/fontawesome/webfonts/fa-regular-400.woff2",
  "./vendor-cdn/fontawesome/webfonts/fa-regular-400.ttf",
  "./vendor-cdn/fontawesome/webfonts/fa-brands-400.woff2",
  "./vendor-cdn/fontawesome/webfonts/fa-brands-400.ttf",
  "./vendor-cdn/fontawesome/webfonts/fa-v4compatibility.woff2",
  "./vendor-cdn/tabler/tabler-icons.min.css",
  "./vendor-cdn/tabler/fonts/tabler-icons.woff2",
  "./vendor-cdn/tabler/fonts/tabler-icons.woff",
  "./vendor-cdn/localforage/localforage.min.js",
  "./assets/tarot/00.jpg",
  "./assets/tarot/01.jpg",
  "./assets/tarot/02.jpg",
  "./assets/tarot/03.jpg",
  "./assets/tarot/04.jpg",
  "./assets/tarot/05.jpg",
  "./assets/tarot/06.jpg",
  "./assets/tarot/07.jpg",
  "./assets/tarot/08.jpg",
  "./assets/tarot/09.jpg",
  "./assets/tarot/10.jpg",
  "./assets/tarot/11.jpg",
  "./assets/tarot/12.jpg",
  "./assets/tarot/13.jpg",
  "./assets/tarot/14.jpg",
  "./assets/tarot/15.jpg",
  "./assets/tarot/16.jpg",
  "./assets/tarot/17.jpg",
  "./assets/tarot/18.jpg",
  "./assets/tarot/19.jpg",
  "./assets/tarot/20.jpg",
  "./assets/tarot/21.jpg",
  "./assets/tarot/cups-01.jpg",
  "./assets/tarot/cups-02.jpg",
  "./assets/tarot/cups-03.jpg",
  "./assets/tarot/cups-04.jpg",
  "./assets/tarot/cups-05.jpg",
  "./assets/tarot/cups-06.jpg",
  "./assets/tarot/cups-07.jpg",
  "./assets/tarot/cups-08.jpg",
  "./assets/tarot/cups-09.jpg",
  "./assets/tarot/cups-10.jpg",
  "./assets/tarot/cups-11.jpg",
  "./assets/tarot/cups-12.jpg",
  "./assets/tarot/cups-13.jpg",
  "./assets/tarot/cups-14.jpg",
  "./assets/tarot/pentacles-01.jpg",
  "./assets/tarot/pentacles-02.jpg",
  "./assets/tarot/pentacles-03.jpg",
  "./assets/tarot/pentacles-04.jpg",
  "./assets/tarot/pentacles-05.jpg",
  "./assets/tarot/pentacles-06.jpg",
  "./assets/tarot/pentacles-07.jpg",
  "./assets/tarot/pentacles-08.jpg",
  "./assets/tarot/pentacles-09.jpg",
  "./assets/tarot/pentacles-10.jpg",
  "./assets/tarot/pentacles-11.jpg",
  "./assets/tarot/pentacles-12.jpg",
  "./assets/tarot/pentacles-13.jpg",
  "./assets/tarot/pentacles-14.jpg",
  "./assets/tarot/swords-01.jpg",
  "./assets/tarot/swords-02.jpg",
  "./assets/tarot/swords-03.jpg",
  "./assets/tarot/swords-04.jpg",
  "./assets/tarot/swords-05.jpg",
  "./assets/tarot/swords-06.jpg",
  "./assets/tarot/swords-07.jpg",
  "./assets/tarot/swords-08.jpg",
  "./assets/tarot/swords-09.jpg",
  "./assets/tarot/swords-10.jpg",
  "./assets/tarot/swords-11.jpg",
  "./assets/tarot/swords-12.jpg",
  "./assets/tarot/swords-13.jpg",
  "./assets/tarot/swords-14.jpg",
  "./assets/tarot/wands-01.jpg",
  "./assets/tarot/wands-02.jpg",
  "./assets/tarot/wands-03.jpg",
  "./assets/tarot/wands-04.jpg",
  "./assets/tarot/wands-05.jpg",
  "./assets/tarot/wands-06.jpg",
  "./assets/tarot/wands-07.jpg",
  "./assets/tarot/wands-08.jpg",
  "./assets/tarot/wands-09.jpg",
  "./assets/tarot/wands-10.jpg",
  "./assets/tarot/wands-11.jpg",
  "./assets/tarot/wands-12.jpg",
  "./assets/tarot/wands-13.jpg",
  "./assets/tarot/wands-14.jpg"
];

function fetchWithTimeout(req, ms) {
  return new Promise((resolve, reject) => {
    const timer = setTimeout(() => reject(new Error('net-timeout')), ms);
    fetch(req).then(
      (res) => { clearTimeout(timer); resolve(res); },
      (err) => { clearTimeout(timer); reject(err); }
    );
  });
}

function fetchIndexRes(url, ms) {
  return fetchWithTimeout(url, ms).catch(() => fetch(url));
}

function cacheVersion(name) {
  const m = /^chat-mv([a-z0-9]+)$/.exec(String(name || ''));
  if (m) {
    const v = parseInt(m[1], 36);
    if (!isNaN(v)) return v;
  }
  return 0;
}

const HTML_EOF_MARKER = '__CHAT_EOF__';
const HTML_EOF_STAMPED = /<!-- __CHAT_EOF__ [a-z0-9]+ -->/;

function isIndexUrl(url) {
  const p = String(url);
  return p.endsWith('/index.html') || p.endsWith('./') || /\/$/.test(p);
}
function isCompleteHtml(text) {
  if (typeof text !== 'string' || !text.length) return false;
  // 简化版：不要求 EOF 标记，只要求返回的是真实 HTML 且能完整结束
  // 末尾必须是 </html> 或 </body></html>，防半截页
  const tail = text.slice(-200).trim();
  return /<\/html>\s*$/i.test(tail);
}
self.addEventListener('install', (e) => {
  self.skipWaiting();
  e.waitUntil(
    (async () => {
      const c = await caches.open(CACHE);
      for (let i = 0; i < PRECACHE.length; i += 12) {
        await Promise.allSettled(PRECACHE.slice(i, i + 12).map((url) =>
          fetchIndexRes(url, isIndexUrl(url) ? INDEX_NETWORK_TIMEOUT : NETWORK_TIMEOUT).then((res) => {
            if (res && res.ok) {
              if (isIndexUrl(url)) {
                return res.clone().text().then((t) => {
                  if (!isCompleteHtml(t)) return undefined;
                  return c.put(url, res);
                });
              }
              return c.put(url, res);
            }
          })
        ));
      }
    })().catch(() => {})
  );
});

self.addEventListener('activate', (e) => {
  e.waitUntil(
    caches.keys().then((keys) => {
      const oldKeys = keys.filter((k) => k !== CACHE);
      const rescue = (function () {
        if (!oldKeys.length) return Promise.resolve(null);
        const sorted = oldKeys.slice().sort((a, b) => cacheVersion(b) - cacheVersion(a));
        return sorted.reduce((p, k) => p.then((found) => found || caches.match('./index.html', { cacheName: k }).then((m) => {
          if (!m || !m.ok) return null;
          return m.clone().text().then((t) => (isCompleteHtml(t) ? m : null));
        })), Promise.resolve(null)).catch(() => null);
      })();
      const cleanup = !oldKeys.length ? Promise.resolve()
        : caches.open(CACHE).then((c) => c.match('./index.html')).then((hit) => {
          if (hit) return Promise.all(oldKeys.map((k) => caches.delete(k)));
          return Promise.all(oldKeys.map((k) =>
            caches.open(k).then((c) => c.match('./index.html')).then((m) => m ? k : null)
          )).then((hits) => {
            const keep = hits.filter(Boolean).sort((a, b) => cacheVersion(b) - cacheVersion(a))[0];
            if (keep) return Promise.all(oldKeys.filter((k) => k !== keep).map((k) => caches.delete(k)));
            return Promise.all(oldKeys.map((k) => caches.delete(k)));
          });
        });
      return cleanup
        .then(() => self.clients.claim())
        .then(() => rescue)
        .then((rescued) => {
          return caches.open(CACHE).then((c) => c.match('./index.html')).then((hit) => {
            if (hit) {
              return hit.clone().text().then((t) => {
                if (isCompleteHtml(t)) return;
                return c.delete('./index.html').catch(() => {}).then(() => {
                  return rescued ? c.put('./index.html', rescued).catch(() => {}) : undefined;
                });
              }).catch(() => {});
            }
            const seed = rescued ? c.put('./index.html', rescued).catch(() => {}) : Promise.resolve();
            return seed.then(() => fetchIndexRes('./index.html', INDEX_NETWORK_TIMEOUT).then((res) => {
              if (res && res.ok) {
                return res.clone().text().then((t) => {
                  if (!isCompleteHtml(t)) return undefined;
                  return c.put('./index.html', res);
                });
              }
            }).catch(() => {}));
          });
        });
    })
  );
});

self.addEventListener('message', (e) => {
  const data = e.data || {};
  if (data.type === 'PURGE_INDEX') {
    caches.keys().then((keys) => Promise.all(keys.map((k) =>
      caches.open(k).then((c) => c.delete('./index.html').catch(() => {}))
    ))).catch(() => {}).then(() => {
      try { if (e.source && e.source.postMessage) e.source.postMessage({ type: 'PURGE_DONE' }); } catch (x) {}
    });
    return;
  }
  if (data.type !== 'PRECACHE_NOW') return;
  const urls = Array.isArray(data.urls) ? data.urls : ['./index.html'];
  caches.open(CACHE).then((c) =>
    Promise.allSettled(urls.map((u) =>
      fetchIndexRes(u, isIndexUrl(u) ? INDEX_NETWORK_TIMEOUT : NETWORK_TIMEOUT).then((res) => {
        if (res && res.ok) {
          if (isIndexUrl(u)) {
            return res.clone().text().then((t) => {
              if (!isCompleteHtml(t)) return false;
              c.put(u, res); return true;
            });
          }
          c.put(u, res); return true;
        }
        return false;
      })
    ))
  ).then(() => {
    try { if (e.source && e.source.postMessage) e.source.postMessage({ type: 'PRECACHE_DONE' }); } catch (x) {}
  }).catch(() => {
    try { if (e.source && e.source.postMessage) e.source.postMessage({ type: 'PRECACHE_DONE' }); } catch (x) {}
  });
});

self.addEventListener('fetch', (e) => {
  const req = e.request;
  if (req.method !== 'GET') return;
  if (new URL(req.url).origin !== self.location.origin) return;

  const u = new URL(req.url);
  if (u.pathname.endsWith('/version.json') || u.pathname.endsWith('/notice.json')) return;

  if (/\/js\/[a-zA-Z0-9._-]+\.js$/.test(u.pathname)) {
    const healKey = /[?&]mb=/.test(u.search) ? u.pathname : req;
    const isJsBody = (res) => !!res && res.ok && !/text\/html/i.test(String((res.headers && res.headers.get('content-type')) || ''));
    const cachePut = (res) => {
      if (isJsBody(res)) {
        const copy = res.clone();
        caches.open(CACHE).then((c2) => c2.put(healKey, copy));
      }
      return res;
    };
    e.respondWith(
      caches.open(CACHE).then((c) => c.match(req)).then((m) => {
        if (m) {
          e.waitUntil(fetchWithTimeout(req, NETWORK_TIMEOUT).then(cachePut).catch(() => {}));
          return m;
        }
        return fetchWithTimeout(req, NETWORK_TIMEOUT).then(cachePut, () =>
          caches.match(req).then((m2) => m2 || fetch(req).then(cachePut)));
      })
    );
    return;
  }

  const navCached = req.mode === 'navigate'
    ? caches.open(CACHE).then((c) => c.match('./index.html')).then((m) => m || caches.match(req)).then((m) => {
      if (m && !/text\/html/i.test(String((m.headers && m.headers.get('content-type')) || 'text/html'))) m = null;
      if (!m) return null;
      e.waitUntil(
        fetchIndexRes(req, INDEX_NETWORK_TIMEOUT).then((res) => {
          if (res && res.ok) {
            return res.clone().text().then((t) => {
              if (!isCompleteHtml(t)) return undefined;
              const copy = res.clone();
              caches.open(CACHE).then((c) => c.put('./index.html', copy));
              return res;
            }).catch(() => {});
          }
          return undefined;
        }).catch(() => {})
      );
      return m;
    }).catch(() => null)
    : Promise.resolve(null);

  e.respondWith(
    navCached.then((hit) => hit || fetchWithTimeout(req, NETWORK_TIMEOUT)
      .then((res) => {
        if (res && res.ok) {
          if (req.mode === 'navigate') {
            return res.clone().text().then((t) => {
              if (isCompleteHtml(t)) {
                caches.open(CACHE).then((c) => c.put('./index.html', res.clone()));
                return res;
              }
              throw new Error('truncated-html');
            });
          }
          const copy = res.clone();
          caches.open(CACHE).then((c) => c.put(req, copy));
        }
        return res;
      })
      .catch(() => {
        const fallback = req.mode === 'navigate'
          ? caches.open(CACHE).then((c) => c.match('./index.html')).then((m) => m || caches.match(req)).then((m) => m || caches.keys().then((keys) => {
            return keys.slice().sort((a, b) => cacheVersion(b) - cacheVersion(a)).reduce((p, k) =>
              p.then((found) => found || caches.match('./index.html', { cacheName: k }))
            , Promise.resolve(null));
          }))
          : caches.match(req);
        return fallback.then((m) => {
          if (req.mode === 'navigate' && m &&
            !/text\/html/i.test(String((m.headers && m.headers.get('content-type')) || 'text/html'))) m = null;
          if (m) return m;
          return fetch(req).then((res) => {
            if (res && res.ok && req.mode === 'navigate') {
              return res.clone().text().then((t) => {
                if (!isCompleteHtml(t)) return res;
                const copy = res.clone();
                caches.open(CACHE).then((c) => c.put('./index.html', copy));
                return res;
              }).catch(() => res);
            }
            return res;
          });
        });
      })
    )
  );
});