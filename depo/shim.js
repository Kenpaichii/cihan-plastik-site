/* Firebase backend that mimics the small window.claude API the app uses (db + user).
   No accounts: the device signs in anonymously; the shared data lives under depolar/<key>,
   and the key only travels inside the link that Kenan sends (?k=...). */
(function(){
  var gate=document.getElementById("giris"),msg=document.getElementById("giris-hata");
  function stop(t){gate.hidden=false;msg.textContent=t;window.claude={use:function(){return Promise.resolve(null);}};}
  var key=null;try{key=new URLSearchParams(location.search).get("k");}catch(e){}
  try{if(key)localStorage.setItem("depo-k",key);else key=localStorage.getItem("depo-k");}catch(e){}
  if(!key||key.length<16)return stop("Uygulamayı açmak için sana gönderilen linki kullan.");
  if(!window.FIREBASE_CONFIG)return stop("Kurulum henüz tamamlanmadı.");
  if(!window.firebase)return stop("İnternet bağlantısı yok. Bağlanınca uygulamayı yeniden aç.");
  firebase.initializeApp(window.FIREBASE_CONFIG);var auth=firebase.auth();var fs=firebase.firestore();
  try{fs.enablePersistence({synchronizeTabs:true}).catch(function(){});}catch(e){}
  var base=fs.collection("depolar").doc(key);
  var db={collection:function(n){return base.collection(n);},doc:function(p){var a=p.split("/");return base.collection(a[0]).doc(a[1]);}};
  var resolveReady;var ready=new Promise(function(r){resolveReady=r;});
  auth.onAuthStateChanged(function(u){if(u)resolveReady(u);});
  auth.signInAnonymously().catch(function(){stop("Bağlanılamadı. İnternet bağlantını kontrol edip uygulamayı yeniden aç.");});
  var user={id:function(){return ready.then(function(u){return u.uid;});},can:function(){return Promise.resolve(true);},isOwner:function(){return Promise.resolve(true);},
    me:function(){return Promise.resolve({id:null,name:""});},profiles:function(ids){var o={};(ids||[]).forEach(function(i){o[i]={id:i,name:""};});return Promise.resolve(o);}};
  window.claude={use:function(n){if(n==="db")return ready.then(function(){return db;});if(n==="user")return Promise.resolve(user);return Promise.resolve(null);}};
  if("serviceWorker" in navigator)window.addEventListener("load",function(){navigator.serviceWorker.register("sw.js").catch(function(){});});
})();
