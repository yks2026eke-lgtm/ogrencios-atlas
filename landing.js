'use strict';
(()=>{
 const q=new URLSearchParams(location.search), hash=location.hash.slice(1), h=new URLSearchParams(hash);
 const oldPages=new Set(['home','rescue','focus','tasks','topics','exams','review','coach','studio','premium','settings','account','help']);
 // Keep the existing allow-listed root OAuth callback, including PKCE code and legacy recovery fragment.
 if(q.has('code')||q.has('error')||h.has('access_token')||h.has('error')){
  location.replace('/app.html'+location.search+location.hash);return;
 }
 if(oldPages.has(hash)){location.replace('/app.html#'+hash);return;}
 if(q.get('tanitim')!=='1'){
  try{const s=JSON.parse(sessionStorage.getItem('ogrencios-auth-session-v1')||'null');if(s?.access_token&&s?.refresh_token){location.replace('/app.html#home');return;}}catch{}
 }
})();
