'use strict';
(()=>{
const URL='https://rjplzqvygswontggcamj.supabase.co';
const KEY='sb_publishable_qxl7qz2hWFsduGiWi7tBug_PG358x_L';
const SESSION='ogrencios-auth-session-v1';
const GOOGLE_PKCE='ogrencios-google-pkce-v1';
const $=id=>document.getElementById(id);
const data=window.StudentAccountData;
let session=null, user=null, busy=false, refreshing=null;let coachAccess={signed:false,active:false,ready:false};function setCoachAccess(next){coachAccess=next;window.dispatchEvent(new Event("ogrencios-coach-access"));}window.StudentCoachAuth={status:()=>({...coachAccess}),generate:async payload=>{if(!user)throw Error("Önce hesabına giriş yap.");return request("/rest/v1/rpc/generate_yks_coach",{method:"POST",token:await token(),body:{p:payload}});}};
window.StudentFriendsAuth={status:()=>({ready:coachAccess.ready,userId:user?.id||null}),call:async(a,p={})=>{const id=user?.id;if(!id)throw Error('Önce giriş yap.');const access=await token();if(user?.id!==id)throw Error('Hesap değişti.');return request('/rest/v1/rpc/atlas_social',{method:'POST',token:access,body:{a,p}});}};
window.StudentPolishAuth={status:()=>({ready:coachAccess.ready,userId:user?.id||null}),call:async(name,body={})=>{if(!['atlas_share_auto','atlas_joint_history'].includes(name))throw Error('Geçersiz işlem.');const id=user?.id;if(!id)throw Error('Önce giriş yap.');const access=await token();if(user?.id!==id)throw Error('Hesap değişti.');return request('/rest/v1/rpc/'+name,{method:'POST',token:access,body});}};
window.StudentStudyAuth={status:()=>({ready:coachAccess.ready,userId:user?.id||null}),call:async(a,p={})=>{const id=user?.id;if(!id)throw Error('Önce giriş yap.');const access=await token();if(user?.id!==id)throw Error('Hesap değişti.');return request('/rest/v1/rpc/atlas_study',{method:'POST',token:access,body:{a,p}});}};
const msg=(s)=>{$('auth-status').textContent=s;};
function persist(){try{if(session)sessionStorage.setItem(SESSION,JSON.stringify(session));else sessionStorage.removeItem(SESSION)}catch{}}
async function request(path,{method='GET',body,token,prefer}={}){
 const headers={apikey:KEY};if(token)headers.Authorization='Bearer '+token;if(body!==undefined)headers['Content-Type']='application/json';if(prefer)headers.Prefer=prefer;
 const r=await fetch(URL+path,{method,headers,body:body===undefined?undefined:JSON.stringify(body)});
 const text=await r.text();let result=null;try{result=text?JSON.parse(text):null}catch{result=null}
 if(!r.ok){const err=new Error(result?.msg||result?.message||result?.error_description||result?.error||'Sunucu hatası: '+r.status);err.status=r.status;throw err}return result;
}
function store(s){if(!s?.access_token||!s?.refresh_token)throw Error('Oturum oluşturulamadı.');session={access_token:s.access_token,refresh_token:s.refresh_token,expires_at:Number(s.expires_at)||Math.floor(Date.now()/1000)+Number(s.expires_in||3600)};persist()}
async function token(){if(!session)throw Error('Önce giriş yap.');if(session.expires_at>Date.now()/1000+60)return session.access_token;if(!refreshing)refreshing=request('/auth/v1/token?grant_type=refresh_token',{method:'POST',body:{refresh_token:session.refresh_token}}).then(s=>{store(s);return session.access_token}).finally(()=>{refreshing=null});return refreshing;}
function render(){const signed=!!user;$('auth-member').hidden=!signed;$('auth-guest').hidden=signed;$('auth-identity').textContent=signed?user.email||'Öğrenci hesabı':'';$('account-link').textContent=signed?'◎ Hesabım':'◎ Giriş yap';$('auth-badge').textContent=signed?'Ücretsiz hesap aktif':'Ücretsiz hesap';setCoachAccess({signed,active:signed,ready:true,userId:user?.id||null});}
window.StudentMembership={refresh:async()=>render()};
async function verify(){const u=await request('/auth/v1/user',{token:await token()});if(!u?.id)throw Error('Hesap doğrulanamadı.');if(user?.id!==u.id)data.switchTo(u.id);user=u;render();setupSync();const id=u.id;window.dispatchEvent(new CustomEvent('ogrencios-start-account',{detail:{id,backup:'checking'}}));readBackup().then(r=>{if(user?.id===id)window.dispatchEvent(new CustomEvent('ogrencios-start-account',{detail:{id,backup:r?'exists':'none'}}))}).catch(()=>{if(user?.id===id)window.dispatchEvent(new CustomEvent('ogrencios-start-account',{detail:{id,backup:'unknown'}}))});}
function clear(){stopSync();if(user)data.switchTo(null);user=null;session=null;persist();render();window.dispatchEvent(new CustomEvent('ogrencios-start-account',{detail:{id:null,backup:'none'}}));}
async function run(fn){if(busy)return;busy=true;const controls=Array.from(document.querySelectorAll('#account button'));controls.forEach(b=>b.disabled=true);try{if(syncJob)await syncJob;await fn()}catch(e){msg('İşlem tamamlanamadı: '+e.message);if(e.status===401){clear();msg('Oturum sona erdi. Yeniden giriş yap.')}}finally{busy=false;controls.forEach(b=>b.disabled=false)}}
function credentials(){const f=$('auth-form');if(!f.reportValidity())throw Error('E-posta ve en az 8 karakterli şifre gir.');return {email:$('auth-email').value.trim(),password:$('auth-password').value}}
const redirect=()=>location.origin+'/';
const b64url=bytes=>btoa(String.fromCharCode(...bytes)).replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,'');
$('auth-google').onclick=()=>run(async()=>{
 if(!window.crypto?.subtle)throw Error('Google girişi için güvenli HTTPS bağlantısı gerekiyor.');
 const verifier=b64url(crypto.getRandomValues(new Uint8Array(32)));
 const challenge=b64url(new Uint8Array(await crypto.subtle.digest('SHA-256',new TextEncoder().encode(verifier))));
 sessionStorage.setItem(GOOGLE_PKCE,JSON.stringify({verifier,created:Date.now()}));
 const params=new URLSearchParams({provider:'google',redirect_to:redirect(),code_challenge:challenge,code_challenge_method:'s256',scopes:'openid email profile'});
 location.assign(URL+'/auth/v1/authorize?'+params.toString());
});

$('auth-form').addEventListener('submit',e=>{e.preventDefault();run(async()=>{const c=credentials();const s=await request('/auth/v1/token?grant_type=password',{method:'POST',body:c});store(s);await verify();$('auth-password').value='';msg('Giriş başarılı. Hesabına özel çalışma alanın açıldı.');})});
$('auth-signup').onclick=()=>run(async()=>{const c=credentials();const s=await request('/auth/v1/signup?redirect_to='+encodeURIComponent(redirect()),{method:'POST',body:c});$('auth-password').value='';if(s?.access_token){store(s);await verify();msg('Hesabın oluşturuldu.')}else msg('Kayıt isteği gönderildi. E-postana gelen doğrulama bağlantısını kontrol et; ardından giriş yap.');});
$('auth-recover').onclick=()=>run(async()=>{const email=$('auth-email');if(!email.reportValidity())throw Error('Önce e-posta adresini yaz.');await request('/auth/v1/recover?redirect_to='+encodeURIComponent(redirect()),{method:'POST',body:{email:email.value.trim()}});msg('Uygunsa şifre yenileme bağlantısı e-postana gönderilir.');});
$('auth-reset-form').onsubmit=e=>{e.preventDefault();run(async()=>{if(!$('auth-reset-form').reportValidity())return;await request('/auth/v1/user',{method:'PUT',token:await token(),body:{password:$('auth-new-password').value}});$('auth-new-password').value='';$('auth-reset').hidden=true;msg('Şifren güncellendi.');});};
$('auth-logout').onclick=()=>run(async()=>{if(!confirm('Çıkış yapılsın mı? Kaydedilmemiş bulut değişiklikleri bu cihazdaki hesap alanında kalır.'))return;try{await request('/auth/v1/logout?scope=local',{method:'POST',token:await token()})}finally{clear()}msg('Çıkış yapıldı. Misafir çalışma alanına döndün.');});
const ownPath=()=>'/rest/v1/student_backups?user_id=eq.'+encodeURIComponent(user.id);
async function readBackup(){if(!user)throw Error('Önce giriş yap.');return (await request(ownPath()+'&select=snapshot,updated_at',{token:await token()}))?.[0]||null;}
// Opt-in automatic sync. Compare-and-swap prevents silent cross-device overwrites.
let syncJob=null,syncTimer=null,syncEnabled=false,syncMeta=null,syncOwner=null,syncConflict=false;
const syncKey=id=>'ogrencios-sync-v1:'+id;
const syncText=t=>{$('cloud-sync-status').textContent=t;};
const canonical=x=>Array.isArray(x)?x.map(canonical):x&&typeof x==='object'?Object.fromEntries(Object.keys(x).sort().map(k=>[k,canonical(x[k])])):x;
async function fingerprint(x){const raw=new TextEncoder().encode(JSON.stringify(canonical(x)));return Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256',raw)),n=>n.toString(16).padStart(2,'0')).join('');}
function remember(revision,hash){syncMeta={revision,hash};persistSync();}
function persistSync(){if(!syncOwner)return;try{localStorage.setItem(syncKey(syncOwner),JSON.stringify({enabled:syncEnabled,meta:syncMeta}))}catch{syncText('Ayar cihazda saklanamadı. Yedek alman önerilir.');}}
function stopSync(){clearTimeout(syncTimer);syncEnabled=false;syncMeta=null;syncOwner=null;syncConflict=false;}
function setupSync(){if(syncOwner===user?.id)return;stopSync();syncOwner=user?.id;let saved=null;try{saved=JSON.parse(localStorage.getItem(syncKey(syncOwner))||'null')}catch{}syncEnabled=saved?.enabled===true;syncMeta=saved?.meta||null;$('cloud-auto').checked=syncEnabled;syncText(syncEnabled?'Otomatik eşitleme hazırlanıyor…':'Otomatik eşitleme kapalı. İstersen açabilirsin.');$('cloud-info').textContent='Yerel kayıtlar bu cihazda korunur.';scheduleSync(300);}
function scheduleSync(delay=1800){clearTimeout(syncTimer);if(syncEnabled&&!syncConflict&&user)syncTimer=setTimeout(()=>{if(busy||syncJob){scheduleSync(2000);return}syncJob=syncOnce().catch(e=>{syncText('Eşitleme yapılamadı. Yerel veriler korundu. '+(e.status===401?'Yeniden giriş yap.':'Bağlantı yeniden denenecek.'));}).finally(()=>{syncJob=null;});},delay);}
function conflict(){syncConflict=true;syncText('İki farklı kayıt var. Otomatik eşitleme durdu. Önce yerel JSON yedeğini al; ardından buluttan geri yükle veya buluta kaydet ile hangi kaydı koruyacağını seç.');}
function validBackup(r){return r&&r.snapshot&&typeof r.snapshot==='object'&&Array.isArray(r.snapshot.tasks)&&typeof r.updated_at==='string';}
async function writeBackup(snapshot,old,id){if(new TextEncoder().encode(JSON.stringify(snapshot)).length>2000000)throw Error('Yedek çok büyük. JSON olarak dışa aktar.');const revision=new Date(Math.max(Date.now(),old?Date.parse(old.updated_at)+1:0)).toISOString();const access=await token();if(user?.id!==id)throw Error('Hesap değişti.');const body={snapshot,updated_at:revision};let result;try{result=old?await request('/rest/v1/student_backups?user_id=eq.'+encodeURIComponent(id)+'&updated_at=eq.'+encodeURIComponent(old.updated_at),{method:'PATCH',token:access,prefer:'return=representation',body}):await request('/rest/v1/student_backups',{method:'POST',token:access,prefer:'return=representation',body:{user_id:id,...body}});}catch(e){if(e.status===409){conflict();throw Error('Bulut kaydı başka cihazda değişti. Tekrar kontrol et.')}throw e}if(!result?.[0]?.updated_at){conflict();throw Error('Bulut kaydı başka cihazda değişti. Tekrar kontrol et.')}return result[0].updated_at;}
function cloudTime(r,label='Son bulut kaydı: '){$('cloud-info').textContent=label+new Date(r).toLocaleString('tr-TR');}
async function syncOnce(){const id=user?.id;if(!id||!syncEnabled||syncConflict)return;if(!navigator.onLine){syncText('Çevrimdışı. Yerel veriler korunuyor.');return;}const local=data.snapshot(),hash=await fingerprint(local);const remote=await readBackup();if(user?.id!==id||!syncEnabled)return;if(await fingerprint(data.snapshot())!==hash){scheduleSync();return;}if(remote&&!validBackup(remote))throw Error('Bulut yedeği geçersiz.');const rev=remote?.updated_at||null;const remoteChanged=syncMeta?rev!==syncMeta.revision:!!remote;const localChanged=syncMeta?hash!==syncMeta.hash:!data.isPristine();
 if(remote&&await fingerprint(remote.snapshot)===hash){remember(rev,hash);cloudTime(rev);syncText('Tüm kayıtlar eşitlendi.');return;}
 if(remoteChanged&&localChanged){conflict();return;}
 if(remoteChanged){if(!remote){conflict();return;}if(await fingerprint(data.snapshot())!==hash){scheduleSync();return;}data.restore(remote.snapshot,true);remember(rev,await fingerprint(data.snapshot()));cloudTime(rev);syncText('Buluttaki son kayıtlar bu cihaza yüklendi.');return;}
 if(localChanged||!remote){const newRev=await writeBackup(local,remote,id);if(user?.id!==id)return;remember(newRev,hash);cloudTime(newRev);syncText('Değişiklikler otomatik kaydedildi.');if(await fingerprint(data.snapshot())!==hash)scheduleSync();return;}
 syncText('Tüm kayıtlar eşitlendi.');if(rev)cloudTime(rev);
}
$('cloud-auto').onchange=()=>{if(!user||busy){$('cloud-auto').checked=syncEnabled;return;}syncEnabled=$('cloud-auto').checked;persistSync();clearTimeout(syncTimer);if(syncEnabled){syncConflict=false;syncText('Bulut kayıtları kontrol ediliyor…');scheduleSync(100);}else syncText('Otomatik eşitleme kapalı.');};
window.addEventListener('ogrencios-data-change',()=>{if(syncEnabled&&!syncConflict)scheduleSync();});
window.addEventListener('online',()=>scheduleSync(100));
document.addEventListener('visibilitychange',()=>{if(!document.hidden)scheduleSync(100);});
setInterval(()=>{if(!document.hidden&&syncEnabled&&!syncConflict&&!busy&&!syncJob)scheduleSync(100);},30000);
$('cloud-save').onclick=()=>run(async()=>{if(!user)throw Error('Önce giriş yap.');const id=user.id,old=await readBackup();if(old&&!confirm('Buluttaki '+new Date(old.updated_at).toLocaleString('tr-TR')+' tarihli yedek bu cihazdaki kayıtlarla değiştirilecek. Devam edilsin mi?'))return;const snapshot=data.snapshot(),hash=await fingerprint(snapshot);const rev=await writeBackup(snapshot,old,id);remember(rev,hash);syncConflict=false;cloudTime(rev);syncText(syncEnabled?'Otomatik eşitleme açık. Kayıt güncel.':'Otomatik eşitleme kapalı.');msg('Çalışma verilerin buluta kaydedildi.');scheduleSync();});
$('cloud-load').onclick=()=>run(async()=>{const r=await readBackup();if(!r){msg('Bu hesapta henüz bulut yedeği yok.');return}if(!validBackup(r))throw Error('Yedek biçimi geçersiz.');if(!confirm('Bulut yedeği ('+new Date(r.updated_at).toLocaleString('tr-TR')+') bu hesaptaki yerel kayıtların yerine geçecek. Devam edilsin mi?'))return;data.restore(r.snapshot);remember(r.updated_at,await fingerprint(data.snapshot()));syncConflict=false;cloudTime(r.updated_at,'Geri yüklenen yedek: ');syncText(syncEnabled?'Otomatik eşitleme açık. Kayıt güncel.':'Otomatik eşitleme kapalı.');msg('Bulut yedeğin geri yüklendi.');scheduleSync();});
// Server-side self-deletion: the RPC derives identity from the authenticated session.
$('auth-delete').onclick=()=>run(async()=>{
 if(!user)throw Error('Önce giriş yap.');
 if($('delete-confirm').value.trim()!=='SİL')throw Error('Onay kutusuna SİL yaz.');
 if(!confirm('Hesabın ve bulut kayıtların kalıcı olarak silinecek. Bu işlem geri alınamaz. Devam edilsin mi?'))return;
 const id=user.id;
 const result=await request('/rest/v1/rpc/delete_my_account',{method:'POST',token:await token(),body:{}});
 if(result!==true)throw Error('Hesap silme doğrulanamadı.');
 clear();
 let localCleared=true;try{localStorage.removeItem('ogrencios-ultimate-v1:user:'+id);localStorage.removeItem(syncKey(id));sessionStorage.removeItem(GOOGLE_PKCE);}catch{localCleared=false;}
 $('delete-confirm').value='';
 msg(localCleared?'Hesabın ve bulut yedeğin silindi. Misafir çalışma alanına döndün. Diğer cihazlardaki yerel kopyaları ayrıca silebilirsin.':'Hesabın sunucudan silindi. Bu cihazdaki yerel verileri tarayıcı ayarlarından temizle.');
});
$('cloud-delete').onclick=()=>run(async()=>{if(!user||!confirm('Bulut yedeği kalıcı olarak silinsin mi? Yerel verilerin kalacak ve otomatik eşitleme kapanacak.'))return;syncEnabled=false;syncConflict=false;syncMeta=null;$('cloud-auto').checked=false;clearTimeout(syncTimer);persistSync();await request(ownPath(),{method:'DELETE',token:await token()});msg('Bulut yedeği silindi.');$('cloud-info').textContent='Bulutta yedek yok.';syncText('Otomatik eşitleme kapalı.');});
(async()=>{const q=new URLSearchParams(location.search);const h=new URLSearchParams(location.hash.slice(1));
if(q.has('code')||q.has('error')||(h.has('error')&&sessionStorage.getItem(GOOGLE_PKCE))){
 let pending=null;try{pending=JSON.parse(sessionStorage.getItem(GOOGLE_PKCE)||'null');sessionStorage.removeItem(GOOGLE_PKCE)}catch{}
 history.replaceState(null,'',location.pathname+'#account');window.dispatchEvent(new Event('hashchange'));
 if(q.has('error')||h.has('error')){msg('Google girişi tamamlanamadı veya iptal edildi. Yeniden deneyebilirsin.');return;}
 await run(async()=>{if(!pending?.verifier||Date.now()-pending.created>20*60*1000)throw Error('Google giriş işlemi sona erdi. Google ile devam et düğmesine yeniden bas.');const s=await request('/auth/v1/token?grant_type=pkce',{method:'POST',body:{auth_code:q.get('code'),code_verifier:pending.verifier}});store(s);await verify();msg('Google ile giriş başarılı. Çalışma alanın hazır.');location.hash='home';});return;
}
if(h.has('access_token')&&h.has('refresh_token')){history.replaceState(null,'',location.pathname+'#account');window.dispatchEvent(new Event('hashchange'));await run(async()=>{store({access_token:h.get('access_token'),refresh_token:h.get('refresh_token'),expires_in:h.get('expires_in')});await verify();if(h.get('type')==='recovery'){$('auth-reset').hidden=false;msg('Yeni şifreni belirle.')}else msg('E-posta doğrulandı. Giriş yapıldı.');});return}if(h.has('error')){history.replaceState(null,'',location.pathname+'#account');window.dispatchEvent(new Event('hashchange'));msg('Doğrulama bağlantısı kullanılamadı. Tekrar giriş yap.');return}try{session=JSON.parse(sessionStorage.getItem(SESSION)||'null')}catch{}if(session){try{await verify()}catch{clear();msg('Oturum doğrulanamadı. Yeniden giriş yap.')}}else render();})();
})();
