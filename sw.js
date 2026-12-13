const V="marunote-v19",AC="marunote-audio-7";
const SHELL=["./","index.html","manifest.webmanifest","icons/icon-180.png","icons/icon-192.png","icons/icon-512.png","files/img/hareket-diyagrami.jpg","files/pdf/MARUNOTE_Ornek_Sinav_Hareket_Egitimi.pdf","files/pdf/MARUNOTE_Ornek_Sinav_Egitim_Sosyolojisi.pdf","files/pdf/MARUNOTE_Ornek_Sinav_Egitime_Giris.pdf","files/pdf/MARUNOTE_Cevapli_Sinav_Hareket_Egitimi.pdf","files/pdf/MARUNOTE_Cevapli_Sinav_Egitim_Sosyolojisi.pdf","files/pdf/MARUNOTE_Cevapli_Sinav_Egitime_Giris.pdf","files/pdf/MARUNOTE_20_Soru_Cevapli_Hareket_Egitimi.pdf","files/pdf/MARUNOTE_20_Soru_Cevapli_Egitim_Sosyolojisi.pdf","files/pdf/MARUNOTE_20_Soru_Cevapli_Egitime_Giris.pdf","files/pdf/MARUNOTE_40_Soru_Tum_Dersler.pdf","fonts.css", "fonts/barlow-condensed-latin-600-normal.woff2", "fonts/barlow-condensed-latin-700-normal.woff2", "fonts/barlow-condensed-latin-800-normal.woff2", "fonts/barlow-condensed-latin-ext-600-normal.woff2", "fonts/barlow-condensed-latin-ext-700-normal.woff2", "fonts/barlow-condensed-latin-ext-800-normal.woff2", "fonts/barlow-latin-400-normal.woff2", "fonts/barlow-latin-500-normal.woff2", "fonts/barlow-latin-600-normal.woff2", "fonts/barlow-latin-700-normal.woff2", "fonts/barlow-latin-ext-400-normal.woff2", "fonts/barlow-latin-ext-500-normal.woff2", "fonts/barlow-latin-ext-600-normal.woff2", "fonts/barlow-latin-ext-700-normal.woff2"];
const EPS=["files/audio/bil-1.mp3", "files/audio/bil-2.mp3", "files/audio/bil-3.mp3", "files/audio/bil-4.mp3", "files/audio/bil-5.mp3", "files/audio/bil-6.mp3", "files/audio/hrk-1.mp3", "files/audio/hrk-2.mp3", "files/audio/hrk-3.mp3", "files/audio/hrk-4.mp3", "files/audio/hrk-5.mp3", "files/audio/hrk-6.mp3", "files/audio/hrk-7.mp3", "files/audio/hrk-8.mp3", "files/audio/sos-1.mp3", "files/audio/sos-2.mp3", "files/audio/sos-3.mp3", "files/audio/sos-4.mp3", "files/audio/sos-5.mp3", "files/audio/sos-6.mp3", "files/audio/sos-7.mp3"];
self.addEventListener("install",e=>{e.waitUntil((async()=>{const c=await caches.open(V);await c.addAll(SHELL);const a=await caches.open(AC);for(const u of EPS){try{if(!(await a.match(u)))await a.add(u)}catch(x){}}self.skipWaiting()})())});
self.addEventListener("activate",e=>{e.waitUntil((async()=>{for(const k of await caches.keys())if(k!==V&&k!==AC)await caches.delete(k);await self.clients.claim()})())});
async function audio(req){
  const a=await caches.open(AC);let r=await a.match(req.url,{ignoreSearch:true});
  if(!r){try{return await fetch(req)}catch(x){return new Response("",{status:504})}}
  const range=req.headers.get("range");if(!range)return r;
  const buf=await r.arrayBuffer(),n=buf.byteLength,m=/bytes=(\d*)-(\d*)/.exec(range)||[];
  let s=m[1]?+m[1]:0,e=m[2]?+m[2]:n-1;if(!m[1]&&m[2]){s=n-+m[2];e=n-1}e=Math.min(e,n-1);
  return new Response(buf.slice(s,e+1),{status:206,headers:{"Content-Type":"audio/mpeg","Content-Range":`bytes ${s}-${e}/${n}`,"Content-Length":String(e-s+1),"Accept-Ranges":"bytes"}});
}
self.addEventListener("fetch",e=>{
  const u=new URL(e.request.url);if(e.request.method!=="GET")return;
  if(u.pathname.includes("/files/audio/")){e.respondWith(audio(e.request));return}
  if(u.origin===location.origin){e.respondWith((async()=>{const c=await caches.open(V);try{const r=await fetch(e.request);if(r.ok)c.put(e.request,r.clone());return r}catch(x){return(await c.match(e.request,{ignoreSearch:true}))||(await c.match("index.html"))}})());return}
  if(/fonts\.(googleapis|gstatic)\.com$/.test(u.hostname)){e.respondWith((async()=>{const c=await caches.open(V);const h=await c.match(e.request);if(h)return h;try{const r=await fetch(e.request);c.put(e.request,r.clone());return r}catch(x){return new Response("",{status:504})}})())}
});
