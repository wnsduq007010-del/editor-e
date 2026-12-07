/* 에디터E 서비스 워커: 페이지·이미지·아이콘은 미리 저장해 오프라인에서도 열리게, 영상(mp4)은 저장하지 않고 네트워크로 받는다 */
const V='ee-v1';
const SHELL=['./','index.html','manifest.webmanifest','icons/apple-touch-icon.png','icons/favicon-32.png','icons/icon-192.png','icons/icon-512.png','icons/icon-maskable-512.png','assets/hero-dongshin.jpg','assets/hero-jamsil.jpg','assets/works/aurora.jpg','assets/works/babsang.jpg','assets/works/busan.jpg','assets/works/ceramic.jpg','assets/works/connect.jpg','assets/works/dongshin.jpg','assets/works/finance.jpg','assets/works/flower.jpg','assets/works/food.jpg','assets/works/gimcheon.jpg','assets/works/gongso.jpg','assets/works/haechi.jpg','assets/works/jamsil.jpg','assets/works/jinju.jpg','assets/works/kiturami.jpg','assets/works/meat.jpg','assets/works/privacy.jpg','assets/works/process.jpg','assets/works/racing.jpg','assets/works/sizzle.jpg','assets/works/tax.jpg','assets/works/weather.jpg'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(SHELL)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==V).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{
  const r=e.request;if(r.method!=='GET')return;
  const u=new URL(r.url);if(u.origin!==location.origin)return;
  // 영상은 Range 요청이라 브라우저가 직접 받게 둔다
  if(u.pathname.endsWith('.mp4'))return;
  // 페이지: 네트워크 우선, 실패하면 저장본
  if(r.mode==='navigate'){
    e.respondWith(fetch(r).then(res=>{const c=res.clone();caches.open(V).then(x=>x.put('index.html',c));return res}).catch(()=>caches.match('index.html')));
    return;
  }
  // 이미지·아이콘·매니페스트: 저장본 우선, 없으면 받아서 저장
  e.respondWith(caches.match(r).then(hit=>hit||fetch(r).then(res=>{if(res.ok){const c=res.clone();caches.open(V).then(x=>x.put(r,c))}return res})));
});
