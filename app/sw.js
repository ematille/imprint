// Generated at build time by scripts/sw.mjs. Do not edit by hand.
const VERSION = "d0c3ab51cede";
const PRINT_VERSION = "375ac558dc72";
const CORE_ASSETS = [
  "./apple-touch-icon.png",
  "./assets/__vite-browser-external-CbPj5M-i.js",
  "./assets/dist-CENHoLiH.js",
  "./assets/dist-DNgBqzwp.js",
  "./assets/harrow-map-Diq2t8tZ.png",
  "./assets/index-BB3RfIkJ.js",
  "./assets/index-C7x8esbQ.css",
  "./assets/lib-BPyKoVGD.js",
  "./assets/manuscript-D57g6VjJ.js",
  "./assets/manuscript-Yl2TiVpQ.js",
  "./assets/preload-helper-DUTjbZNf.js",
  "./assets/print-D9kpBf2G.js",
  "./assets/proof-Cr0RZPe0.js",
  "./assets/rolldown-runtime-CRPlNszT.js",
  "./assets/worker-DJBLrhjQ.js",
  "./favicon.svg",
  "./help/ebooks.html",
  "./help/editing.html",
  "./help/faq.html",
  "./help/getting-started.html",
  "./help/help.css",
  "./help/importing.html",
  "./help/index.html",
  "./help/preflight.html",
  "./help/print.html",
  "./help/privacy.html",
  "./help/store-links.html",
  "./help/styles.html",
  "./icon-192.png",
  "./icon-512.png",
  "./index.html",
  "./manifest.webmanifest"
];
const PRINT_ASSETS = [
  "./assets/Alegreya_400Regular_Italic-N6furSLg.ttf",
  "./assets/Alegreya_400Regular-C1amFdyw.ttf",
  "./assets/Alegreya_700Bold_Italic-CX3ltGRc.ttf",
  "./assets/Alegreya_700Bold-LMaOLa8R.ttf",
  "./assets/Cinzel_400Regular-BGsxYBEC.ttf",
  "./assets/Cinzel_700Bold-wILiW7ft.ttf",
  "./assets/CormorantGaramond_500Medium_Italic-BDuhekM-.ttf",
  "./assets/CormorantGaramond_500Medium-BlCyJZoz.ttf",
  "./assets/CormorantGaramond_700Bold-Q3jUdXm6.ttf",
  "./assets/CrimsonPro_400Regular_Italic-B_ex8eJE.ttf",
  "./assets/CrimsonPro_400Regular-DrLj1RkV.ttf",
  "./assets/CrimsonPro_600SemiBold_Italic-BfmbiMOx.ttf",
  "./assets/CrimsonPro_600SemiBold-D_fyTkqv.ttf",
  "./assets/EBGaramond_400Regular_Italic-CxEnxuff.ttf",
  "./assets/EBGaramond_400Regular-CSi_GcjB.ttf",
  "./assets/EBGaramond_600SemiBold_Italic-DnOWuqpW.ttf",
  "./assets/EBGaramond_600SemiBold-ii23aeJ7.ttf",
  "./assets/JosefinSans_300Light-CSbVnX16.ttf",
  "./assets/JosefinSans_600SemiBold-tT5S4vmp.ttf",
  "./assets/LibertinusSans-Bold-v7MWt3oe.otf",
  "./assets/LibertinusSans-Italic-CD8rhEBz.otf",
  "./assets/LibertinusSans-Regular-C36xIkz_.otf",
  "./assets/LibertinusSerif-Bold-BSJs482x.otf",
  "./assets/LibertinusSerif-BoldItalic-ZPMjpmjS.otf",
  "./assets/LibertinusSerif-Italic-DZ-KE9SE.otf",
  "./assets/LibertinusSerif-Regular-C6mmvgqg.otf",
  "./assets/LibertinusSerif-Semibold-D7EcZdrA.otf",
  "./assets/LibreBaskerville_400Regular_Italic-DfyEOJ0l.ttf",
  "./assets/LibreBaskerville_400Regular-Mw8E0th4.ttf",
  "./assets/LibreBaskerville_700Bold-Dbf9H8xz.ttf",
  "./assets/Montserrat_400Regular-BdMzRefO.ttf",
  "./assets/Montserrat_600SemiBold-C0-6BeuA.ttf",
  "./assets/Montserrat_800ExtraBold-Cwewate7.ttf",
  "./assets/Oswald_400Regular-Cyp0OCha.ttf",
  "./assets/Oswald_600SemiBold-DQ0ILBgh.ttf",
  "./assets/PlayfairDisplay_400Regular_Italic-k7ygr7eI.ttf",
  "./assets/PlayfairDisplay_400Regular-cAkczocX.ttf",
  "./assets/PlayfairDisplay_700Bold-Dsgb2Oov.ttf",
  "./assets/SourceSerif4_400Regular_Italic-C9o0zrs8.ttf",
  "./assets/SourceSerif4_400Regular-CC0gpOMS.ttf",
  "./assets/SourceSerif4_600SemiBold_Italic-D66NPOG8.ttf",
  "./assets/SourceSerif4_600SemiBold-_6mSq1KG.ttf",
  "./assets/typst_ts_renderer_bg-DRRWm1TP.wasm",
  "./assets/typst_ts_web_compiler_bg-D2mWRS72.wasm"
];
const PRINT_BYTES = 40179535;

const CORE_SET = new Set(CORE_ASSETS);
const PRINT_SET = new Set(PRINT_ASSETS);

function scopeTag(scope) {
  let h = 2166136261;
  for (let i = 0; i < scope.length; i++) {
    h ^= scope.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return (h >>> 0).toString(16).padStart(8, '0');
}

const SCOPE_TAG = scopeTag(self.registration.scope);
const CORE_PREFIX = 'imprint-core-' + SCOPE_TAG + '-';
const CORE_CACHE = CORE_PREFIX + VERSION;
const PRINT_CACHE = 'imprint-print-' + SCOPE_TAG + '-v1';
const PRINT_PREFIX = 'imprint-print-' + SCOPE_TAG + '-';

function isSameOriginOk(res) {
  return !!res && res.status === 200 && (!res.type || res.type === 'basic' || res.type === 'default');
}

async function validAssetResponse(res, rel) {
  if (!isSameOriginOk(res)) return false;
  const ct = (res.headers?.get?.('content-type') || '').toLowerCase();
  if (rel.endsWith('.html')) return !ct || ct.includes('text/html');
  if (ct.includes('text/html')) return false;
  if (!rel.endsWith('.wasm') && !rel.endsWith('.ttf') && !rel.endsWith('.otf')) return true;
  if (typeof res.clone !== 'function' || typeof res.arrayBuffer !== 'function') return true;
  const copy = res.clone();
  const buf = await copy.arrayBuffer().catch(() => null);
  if (!buf || buf.byteLength === 0) return false;
  const lenHeader = res.headers?.get?.('content-length');
  if (lenHeader && Number(lenHeader) > 0 && Number(lenHeader) !== buf.byteLength) return false;
  if (rel.endsWith('.wasm')) {
    if (buf.byteLength < 4) return false;
    const magic = new Uint8Array(buf, 0, 4);
    if (magic[0] !== 0x00 || magic[1] !== 0x61 || magic[2] !== 0x73 || magic[3] !== 0x6d) return false;
  }
  return true;
}

async function bestEffortPut(cache, key, res) {
  try { await cache.put(key, res); } catch {}
}

function relPath(url) {
  const scope = self.registration.scope;
  if (!url.startsWith(scope)) return null;
  const rest = url.slice(scope.length).split('#')[0].split('?')[0];
  return './' + rest;
}

function normalizeRel(rel) {
  if (rel === './' || rel === '.') return './index.html';
  if (rel.endsWith('/')) return rel + 'index.html';
  return rel;
}

function scopeUrl(rel) {
  return new URL(rel, self.registration.scope).href;
}

async function offlineStatus() {
  const coreCache = await caches.open(CORE_CACHE);
  const printCache = await caches.open(PRINT_CACHE);
  const coreHits = await Promise.all(CORE_ASSETS.map((p) => coreCache.match(scopeUrl(p))));
  const printHits = await Promise.all(PRINT_ASSETS.map((p) => printCache.match(scopeUrl(p))));
  const coreCached = coreHits.filter(Boolean).length;
  const printCached = printHits.filter(Boolean).length;
  return {
    coreReady: CORE_ASSETS.length > 0 && coreCached === CORE_ASSETS.length,
    coreCached,
    coreTotal: CORE_ASSETS.length,
    printCached,
    printTotal: PRINT_ASSETS.length,
    printBytes: PRINT_BYTES,
    printVersion: PRINT_VERSION,
  };
}

let printWarming = null;

function cachePrintAssets() {
  if (printWarming) return printWarming;
  printWarming = (async () => {
    const cache = await caches.open(PRINT_CACHE);
    const missing = [];
    for (const rel of PRINT_ASSETS) {
      const url = scopeUrl(rel);
      if (!(await cache.match(url))) missing.push({ rel, url });
    }
    const batchSize = 4;
    for (let i = 0; i < missing.length; i += batchSize) {
      const slice = missing.slice(i, i + batchSize);
      await Promise.all(slice.map(async ({ rel, url }) => {
        const res = await fetch(url);
        if (!(await validAssetResponse(res, rel))) {
          throw new Error('Could not verify offline print asset.');
        }
        try {
          await cache.put(url, res);
        } catch {
          throw new Error('Browser storage is full; could not save print files offline.');
        }
      }));
    }
    return offlineStatus();
  })().finally(() => {
    printWarming = null;
  });
  return printWarming;
}

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CORE_CACHE).then((cache) => cache.addAll(CORE_ASSETS))
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil((async () => {
    const names = await caches.keys();
    await Promise.all(
      names
        .filter((name) => (name.startsWith(CORE_PREFIX) && name !== CORE_CACHE)
          || (name.startsWith(PRINT_PREFIX) && name !== PRINT_CACHE))
        .map((name) => caches.delete(name))
    );
    const validPrint = new Set(PRINT_ASSETS.map(scopeUrl));
    const printCache = await caches.open(PRINT_CACHE);
    const cachedPrint = await printCache.keys();
    await Promise.all(
      cachedPrint
        .filter((req) => !validPrint.has(req.url))
        .map((req) => printCache.delete(req))
    );
    await self.clients.claim();
  })());
});

self.addEventListener('fetch', (event) => {
  if (event.request.method !== 'GET') return;
  const rel = relPath(event.request.url);
  if (!rel) return;
  const norm = normalizeRel(rel);

  if (event.request.mode === 'navigate' || norm.endsWith('.html')) {
    if (!CORE_SET.has(norm)) {
      if (event.request.mode === 'navigate') {
        event.respondWith(
          fetch(event.request).catch(() => new Response('Offline — page not cached.', {
            status: 404,
            headers: { 'Content-Type': 'text/plain; charset=utf-8' },
          }))
        );
      }
      return;
    }
    event.respondWith((async () => {
      const cache = await caches.open(CORE_CACHE);
      const target = scopeUrl(norm);
      const hit = await cache.match(target);
      if (hit) return hit;
      try {
        const res = await fetch(event.request);
        if (await validAssetResponse(res, norm)) {
          await bestEffortPut(cache, target, res.clone());
        }
        return res;
      } catch {
        return new Response('Offline — reload once connected.', {
          status: 503,
          headers: { 'Content-Type': 'text/plain; charset=utf-8' },
        });
      }
    })());
    return;
  }

  if (PRINT_SET.has(norm)) {
    event.respondWith((async () => {
      const cache = await caches.open(PRINT_CACHE);
      const target = scopeUrl(norm);
      const hit = (await cache.match(event.request)) || (await cache.match(target));
      if (hit) return hit;
      const res = await fetch(event.request);
      if (await validAssetResponse(res, norm)) {
        await bestEffortPut(cache, target, res.clone());
      }
      return res;
    })());
    return;
  }

  if (CORE_SET.has(norm)) {
    event.respondWith((async () => {
      const cache = await caches.open(CORE_CACHE);
      const target = scopeUrl(norm);
      const hit = (await cache.match(event.request)) || (await cache.match(target));
      if (hit) return hit;
      const res = await fetch(event.request);
      if (await validAssetResponse(res, norm)) {
        await bestEffortPut(cache, target, res.clone());
      }
      return res;
    })());
  }
});

self.addEventListener('message', (event) => {
  const port = event.ports?.[0];
  const type = event.data?.type;
  if (!port) return;
  if (type === 'OFFLINE_STATUS') {
    event.waitUntil(
      offlineStatus()
        .then((status) => port.postMessage({ ok: true, ...status }))
        .catch((err) => port.postMessage({ ok: false, error: err?.message || 'Offline status unavailable' }))
    );
  } else if (type === 'CACHE_PRINT') {
    event.waitUntil(
      cachePrintAssets()
        .then((status) => port.postMessage({ ok: true, ...status }))
        .catch((err) => port.postMessage({ ok: false, error: err?.message || 'Could not cache print assets' }))
    );
  }
});
