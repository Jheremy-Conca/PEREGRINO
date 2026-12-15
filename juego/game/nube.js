// Cuentas y progreso en la nube con Supabase, sin dependencias: se usa la API REST (auth/v1 y rest/v1).
// Lo que se sincroniza: el progreso (pgs2), las notas del Juicio (pgx*), la mejor defensa (pgd) y lo ya leído del Libro (pgl).
// Los ajustes (pga) y el último libro abierto (pgn) son de cada dispositivo y no se suben.
// Regla de fusión: nunca se pierde progreso; por cada nivel se queda la mayor cantidad de estrellas.
import {NUBE} from './nube_config.js'
import {PG,PROG,guardarProg,alGuardar} from './ui.js'
import {LEIDO} from './escenas/libro.js'

export const nubeActiva=()=>!!(NUBE.url&&NUBE.key)
const SES='pgu',ULT='pgu_ult',SYNC='pgu_sync';
const ls={get:k=>{try{return localStorage.getItem(k)}catch(e){return null}},set:(k,v)=>{try{localStorage.setItem(k,v)}catch(e){}},del:k=>{try{localStorage.removeItem(k)}catch(e){}}};
const ahora=()=>Math.floor(Date.now()/1000);

// ---------- datos locales y fusión (puro, sin red) ----------
export function recogerLocal(){
 const x={};
 try{for(let i=0;i<localStorage.length;i++){const k=localStorage.key(i);if(/^pgx(_|$)/.test(k))x[k]=+localStorage.getItem(k)||0}}catch(e){}
 return {v:1,prog:JSON.parse(JSON.stringify(PROG)),leido:Object.assign({},LEIDO),x,pgd:+ls.get('pgd')||0}}
export function fusionar(a,b){
 a=a||{};b=b||{};const prog={};
 const pa=a.prog||{},pb=b.prog||{};
 new Set([...Object.keys(pa),...Object.keys(pb)]).forEach(lb=>{
  const A=pa[lb]||{},B=pb[lb]||{};prog[lb]={};
  new Set([...Object.keys(A),...Object.keys(B)]).forEach(u=>{
   const x=A[u]||[],y=B[u]||[],n=Math.max(x.length,y.length,4);
   prog[lb][u]=Array.from({length:n},(_,i)=>Math.max(+x[i]||0,+y[i]||0))})});
 const x={},xa=a.x||{},xb=b.x||{};
 new Set([...Object.keys(xa),...Object.keys(xb)]).forEach(k=>{x[k]=Math.max(+xa[k]||0,+xb[k]||0)});
 return {v:1,prog,leido:Object.assign({},b.leido,a.leido),x,pgd:Math.max(+a.pgd||0,+b.pgd||0)}}
export function hayProgreso(d){return !!d&&Object.keys(d.prog||{}).some(lb=>Object.keys(d.prog[lb]).some(u=>d.prog[lb][u].some(s=>s>0)))}
// Deja el dispositivo sin progreso (se usa al cambiar de cuenta y elegir «usar solo el de esta cuenta»)
function limpiarLocal(){
 Object.keys(PROG).forEach(k=>delete PROG[k]);Object.keys(LEIDO).forEach(k=>delete LEIDO[k]);
 try{const ks=[];for(let i=0;i<localStorage.length;i++){const k=localStorage.key(i);if(/^pgx(_|$)/.test(k))ks.push(k)}ks.forEach(k=>ls.del(k))}catch(e){}
 ls.del('pgd');ls.del('pgl');guardarProg()}
function aplicarLocal(d){
 Object.keys(d.prog||{}).forEach(lb=>{const P=PG(lb);Object.keys(d.prog[lb]).forEach(u=>{P[u]=d.prog[lb][u]})});
 guardarProg();
 Object.assign(LEIDO,d.leido||{});ls.set('pgl',JSON.stringify(LEIDO));
 Object.keys(d.x||{}).forEach(k=>ls.set(k,String(d.x[k])));
 if(d.pgd)ls.set('pgd',String(d.pgd))}

// ---------- sesión ----------
export function sesion(){try{return JSON.parse(ls.get(SES)||'null')}catch(e){return null}}
const guardaSes=s=>{if(s)ls.set(SES,JSON.stringify(s));else ls.del(SES)};
const H=tok=>({apikey:NUBE.key,Authorization:'Bearer '+(tok||NUBE.key),'Content-Type':'application/json'});
const msgErr=j=>{
 const m=String((j&&(j.msg||j.error_description||j.message||j.error))||'');
 if(/invalid login/i.test(m))return 'Correo o contraseña incorrectos.';
 if(/already registered|already been registered/i.test(m))return 'Ese correo ya tiene cuenta: usa ENTRAR.';
 if(/email not confirmed/i.test(m))return 'Falta confirmar el correo: revisa tu bandeja.';
 if(/password/i.test(m)&&/6|short|weak/i.test(m))return 'La contraseña debe tener al menos 6 caracteres.';
 if(/same password|different from the old/i.test(m))return 'La contraseña nueva debe ser distinta de la anterior.';
 if(/rate limit|too many/i.test(m))return 'Demasiados intentos: espera un momento.';
 return m||'No se pudo completar la operación.'};
async function pedir(url,op){
 let r;try{r=await window.fetch(url,op)}catch(e){throw new Error('Sin conexión. Tu progreso sigue guardado en este dispositivo.')}
 let j=null;try{j=await r.json()}catch(e){j=null}
 if(!r.ok)throw new Error(msgErr(j));return j}
const aSes=j=>({tok:j.access_token,ref:j.refresh_token,exp:j.expires_at||ahora()+(j.expires_in||3600),id:j.user.id,email:j.user.email});
export async function registrar(email,pass){
 const volver=encodeURIComponent(new window.URL('./',document.baseURI).href);
 const j=await pedir(NUBE.url+'/auth/v1/signup?redirect_to='+volver,{method:'POST',headers:H(),body:JSON.stringify({email,password:pass})});
 if(j&&j.access_token){guardaSes(aSes(j));return {sesion:true}}
 return {sesion:false}}   // con confirmación por correo activada no hay sesión hasta confirmar
export async function entrar(email,pass){
 const j=await pedir(NUBE.url+'/auth/v1/token?grant_type=password',{method:'POST',headers:H(),body:JSON.stringify({email,password:pass})});
 guardaSes(aSes(j))}
// Recuperar contraseña: Supabase manda un correo (plantilla «Reset password») cuyo enlace vuelve al juego con type=recovery
export async function recuperar(email){
 const volver=encodeURIComponent(new window.URL('./',document.baseURI).href);
 await pedir(NUBE.url+'/auth/v1/recover?redirect_to='+volver,{method:'POST',headers:H(),body:JSON.stringify({email})})}
export async function cambiarClave(pass){
 const s=await token();
 await pedir(NUBE.url+'/auth/v1/user',{method:'PUT',headers:H(s.tok),body:JSON.stringify({password:pass})})}
export function salir(){guardaSes(null)}
// Borra la cuenta y su progreso en la nube (función borrar_mi_cuenta de docs/nube-supabase.md). El progreso de este dispositivo se conserva.
export async function borrarCuenta(){
 const s=await token();
 await pedir(NUBE.url+'/rest/v1/rpc/borrar_mi_cuenta',{method:'POST',headers:H(s.tok),body:'{}'});
 guardaSes(null);ls.del(ULT);ls.del(SYNC)}
async function token(){
 const s=sesion();if(!s)throw new Error('Inicia sesión primero.');
 if(s.exp-60>ahora())return s;
 try{const j=await pedir(NUBE.url+'/auth/v1/token?grant_type=refresh_token',{method:'POST',headers:H(),body:JSON.stringify({refresh_token:s.ref})});const n=aSes(j);guardaSes(n);return n}
 catch(e){guardaSes(null);throw new Error('Tu sesión venció: entra de nuevo.')}}

// ---------- sincronización ----------
export const ultimaSync=()=>+ls.get(SYNC)||0;
let enCurso=false;
async function bajar(s){
 const j=await pedir(NUBE.url+'/rest/v1/progreso?select=datos&user_id=eq.'+encodeURIComponent(s.id),{headers:H(s.tok)});
 return j&&j[0]?j[0].datos:null}
async function subir(s,datos){
 await pedir(NUBE.url+'/rest/v1/progreso?on_conflict=user_id',{method:'POST',headers:Object.assign(H(s.tok),{Prefer:'resolution=merge-duplicates,return=minimal'}),
  body:JSON.stringify({user_id:s.id,datos,actualizado:new Date().toISOString()})})}
// opciones.reemplazar: el progreso de este dispositivo era de otra cuenta; se usa solo el de la nube
export async function sincronizar(opciones){
 if(enCurso)return {ok:false,msg:'Ya se está sincronizando.'};
 enCurso=true;
 try{
  const s=await token(),nube=await bajar(s),local=recogerLocal();
  const reemplazar=!!(opciones&&opciones.reemplazar);
  const datos=reemplazar?fusionar(nube,{}):fusionar(local,nube);
  if(reemplazar)limpiarLocal();
  aplicarLocal(datos);await subir(s,datos);
  ls.set(ULT,s.id);ls.set(SYNC,String(ahora()));
  return {ok:true,msg:'Progreso sincronizado.'}}
 catch(e){return {ok:false,msg:e.message}}
 finally{enCurso=false}}
export const otraCuenta=()=>{const s=sesion(),u=ls.get(ULT);return !!(s&&u&&u!==s.id&&hayProgreso(recogerLocal()))};

// Sincronización automática: al guardar el progreso (fin de nivel) espera 4 s y sube lo nuevo
let t=null;
alGuardar(()=>{if(!nubeActiva()||!sesion()||enCurso)return;clearTimeout(t);t=setTimeout(()=>{sincronizar()},4000)});

// Enlace de confirmación del correo: Supabase vuelve al juego con #access_token=…&refresh_token=… en la dirección.
// Se entra solo a la cuenta, se limpia la dirección y se sincroniza (una cuenta distinta a la última del dispositivo empieza con su propio progreso).
function leerEnlace(){
 try{
  const h=window.location.hash||'';
  if(!/access_token=|error_code=/.test(h))return;
  const p=new window.URLSearchParams(h.replace(/^#/,''));
  window.history.replaceState(null,'',window.location.pathname+window.location.search);
  if(!nubeActiva()||!p.get('access_token')||!p.get('refresh_token'))return;
  const c=JSON.parse(decodeURIComponent(escape(window.atob(p.get('access_token').split('.')[1].replace(/-/g,'+').replace(/_/g,'/')))));
  guardaSes({tok:p.get('access_token'),ref:p.get('refresh_token'),exp:+p.get('expires_at')||ahora()+(+p.get('expires_in')||3600),id:c.sub,email:c.email||''});
  if(p.get('type')==='recovery'){setTimeout(()=>{import('./nube_ui.js').then(m=>m.abrirCuenta('clave'))},1500);return}
  setTimeout(()=>{sincronizar({reemplazar:otraCuenta()})},1500)}
 catch(e){/* enlace no válido: se ignora */}}
leerEnlace();
