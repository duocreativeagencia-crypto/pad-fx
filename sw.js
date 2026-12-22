// Cache offline do Pad FX (GitHub Pages / localhost).
// Ao publicar uma versão nova, troque o número abaixo (v3, v4…): o cache antigo é apagado sozinho.
const CACHE = 'padfx-v4';
const FILES = ['./', './index.html', './manifest.webmanifest', './icon.svg', './icon-192.png', './icon-512.png', './icon-maskable-512.png', './apple-touch-icon.png'];

self.addEventListener('install', e => {
  // cache:'reload' ignora o cache HTTP do GitHub Pages (10 min) e pega os arquivos novos de verdade
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES.map(u => new Request(u, { cache: 'reload' })))).then(() => self.skipWaiting()));
});

self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith('padfx') && k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});

// guarda só respostas boas do próprio site
const keep = (req, res) => { if (res && res.ok && res.type === 'basic') { const c = res.clone(); caches.open(CACHE).then(x => x.put(req, c)); } return res; };

self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET' || new URL(req.url).origin !== location.origin) return;
  if (req.mode === 'navigate') {
    // só a página do app ('./' ou './index.html') passa por aqui e é gravada como index.html. Abrir README.md, um ícone
    // etc. pelo navegador NÃO pode sobrescrever a cópia offline do app (senão, sem internet, abriria o README no lugar dos pads)
    const u = new URL(req.url), root = new URL('./', location).pathname;
    if (u.pathname !== root && u.pathname !== root + 'index.html') return;
    // página: rede primeiro (atualização chega na hora); sem rede ou rede lenta (> 4 s), usa a cópia salva
    e.respondWith((async () => {
      const cached = async () => (await caches.match('./index.html')) || (await caches.match(req, { ignoreSearch: true }));
      const net = fetch(req, { cache: 'no-cache' }).then(r => keep(new Request('./index.html'), r));
      const slow = new Promise(r => setTimeout(r, 4000)).then(cached);
      try { const r = await Promise.race([net, slow]); if (r) return r; } catch (err) {}
      try { return await net; } catch (err) { return (await cached()) || new Response('Sem conexão', { status: 503 }); }
    })());
    return;
  }
  // ícones/manifest: responde do cache na hora e atualiza em segundo plano
  e.respondWith(caches.match(req).then(hit => {
    const net = fetch(req).then(r => keep(req, r)).catch(() => hit);
    return hit || net;
  }));
});
