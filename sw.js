const CACHE='lifetimothy-08';
const ROOT=new URL('./',self.location.href);
const SHELL=new URL('index.html',ROOT).href;
self.addEventListener('install',event=>event.waitUntil((async()=>{const cache=await caches.open(CACHE);await cache.addAll(['index.html','manifest.json','icon.png','english7.js','camper8.js'].map(p=>new Request(new URL(p,ROOT),{cache:'reload'})));await self.skipWaiting()})()));
self.addEventListener('activate',event=>event.waitUntil((async()=>{for(const key of await caches.keys())if(key.startsWith('lifetimothy-')&&key!==CACHE)await caches.delete(key);await self.clients.claim()})()));
self.addEventListener('fetch',event=>{const req=event.request,u=new URL(req.url);if(req.method!=='GET'||u.origin!==ROOT.origin||!u.pathname.startsWith(ROOT.pathname))return;if(req.mode==='navigate'){event.respondWith((async()=>{const cache=await caches.open(CACHE);try{const res=await fetch(req,{cache:'no-store'});if(res.ok){await cache.put(SHELL,res.clone());return res}}catch(e){}return await cache.match(SHELL)||Response.error()})());return}event.respondWith((async()=>{const cache=await caches.open(CACHE);return await cache.match(req)||await fetch(req)})())});
