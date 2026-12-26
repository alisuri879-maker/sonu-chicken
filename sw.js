self.addEventListener('install',()=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
const KEY='./app-page';
self.addEventListener('fetch',e=>{
if(e.request.mode!=='navigate')return;
e.respondWith((async()=>{
const c=await caches.open('sonu');
try{const r=await fetch(e.request.url,{cache:'no-cache'});if(r.ok){await c.put(KEY,r.clone());return r}}catch(x){}
return (await c.match(KEY))||new Response('<meta charset="utf-8"><meta name="viewport" content="width=device-width"><p style="font:18px system-ui;text-align:center;margin-top:40vh">অ্যাপ খোলা যাচ্ছে না। ইন্টারনেট দেখে আবার চেষ্টা করুন।<br><br><button onclick="location.reload()">আবার চেষ্টা করুন</button></p>',{headers:{'Content-Type':'text/html; charset=utf-8'}});
})());
});
