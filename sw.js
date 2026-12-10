var VERSION = 'fut-v1';
var APP_CACHE = VERSION + '-app';
var FONT_CACHE = VERSION + '-fonts';
var APP_FILES = [
  'index.html',
  'js/fila.js',
  'js/cronometro.js',
  'manifest.webmanifest',
  'icons/icon.svg',
  'icons/icon-192.png',
  'icons/icon-512.png',
  'icons/icon-maskable-512.png',
  'icons/apple-touch-icon.png'
];
var NETWORK_TIMEOUT_MS = 3000;

self.addEventListener('install', function(event){
  event.waitUntil(
    caches.open(APP_CACHE).then(function(cache){ return cache.addAll(APP_FILES); }).then(function(){ return self.skipWaiting(); })
  );
});

self.addEventListener('activate', function(event){
  event.waitUntil(
    caches.keys().then(function(keys){
      return Promise.all(keys.filter(function(k){ return k.indexOf(VERSION) !== 0; }).map(function(k){ return caches.delete(k); }));
    }).then(function(){ return self.clients.claim(); })
  );
});

function fromCache(request){
  if(request.mode === 'navigate') return caches.match('index.html');
  return caches.match(request, { ignoreSearch: true });
}

function networkFirst(request){
  return new Promise(function(resolve){
    var settled = false;
    function done(response){ if(!settled && response){ settled = true; resolve(response); } }
    var timer = setTimeout(function(){ fromCache(request).then(done); }, NETWORK_TIMEOUT_MS);
    fetch(request).then(function(response){
      clearTimeout(timer);
      if(response && response.ok){
        var copy = response.clone();
        caches.open(APP_CACHE).then(function(cache){ cache.put(request.mode === 'navigate' ? 'index.html' : request, copy); });
        done(response);
      } else {
        fromCache(request).then(function(hit){ done(hit || response); });
      }
    }).catch(function(){
      clearTimeout(timer);
      fromCache(request).then(function(hit){ done(hit || Response.error()); });
    });
  });
}

function staleWhileRevalidate(request){
  return caches.open(FONT_CACHE).then(function(cache){
    return cache.match(request).then(function(hit){
      var update = fetch(request).then(function(response){
        if(response && (response.ok || response.type === 'opaque')) cache.put(request, response.clone());
        return response;
      }).catch(function(){ return hit; });
      return hit || update;
    });
  });
}

self.addEventListener('fetch', function(event){
  var request = event.request;
  if(request.method !== 'GET') return;
  var url = new URL(request.url);
  if(url.origin === self.location.origin){
    event.respondWith(networkFirst(request));
  } else if(url.hostname === 'fonts.googleapis.com' || url.hostname === 'fonts.gstatic.com'){
    event.respondWith(staleWhileRevalidate(request));
  }
});
