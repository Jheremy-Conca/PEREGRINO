// Panel de cuenta (HTML sobre el juego, para que el teclado del móvil funcione bien).
import {sesion,registrar,entrar,salir,borrarCuenta,recuperar,cambiarClave,sincronizar,ultimaSync,otraCuenta} from './nube.js'
let abierto=null;
const EST='position:fixed;inset:0;z-index:1000;background:rgba(13,10,28,.97);display:flex;align-items:center;justify-content:center;font-family:"Press Start 2P",monospace;color:#f4e4bc;';
const CAJA='width:min(92vw,340px);background:#251d44;border:4px solid #f2b632;padding:18px 14px;box-sizing:border-box;display:flex;flex-direction:column;gap:10px;font-size:9px;line-height:1.6;';
const INP='width:100%;box-sizing:border-box;padding:11px 8px;background:#15112a;color:#f4e4bc;border:3px solid #6a6c80;font:inherit;font-size:10px;';
const BTN=c=>'width:100%;box-sizing:border-box;padding:12px 6px;background:'+c+';color:#f4e4bc;border:3px solid #a79bd6;font:inherit;font-size:9px;cursor:pointer;';
const hora=t=>t?new Date(t*1000).toLocaleString('es',{dateStyle:'short',timeStyle:'short'}):'nunca';
export function abrirCuenta(modo){
 if(abierto)return;
 const ov=document.createElement('div');ov.style.cssText=EST;abierto=ov;
 // los toques sobre el panel no deben llegar al juego (Phaser escucha en window y pulsaría los botones de detrás)
 ['mousedown','mouseup','mousemove','touchstart','touchend','touchmove','pointerdown','pointerup','pointermove'].forEach(ev=>ov.addEventListener(ev,e=>e.stopPropagation()));
 let hecho=false;
 const cerrar=()=>{ov.remove();abierto=null};
 const pinta=(aviso,bueno)=>{
  const s=sesion();
  ov.innerHTML='<div style="'+CAJA+'"><div style="font-size:12px;color:#f2b632;text-align:center">CUENTA</div>'
   +(s&&modo==='clave'&&!hecho
    ?'<div style="color:#c9b98f">Escribe tu contraseña nueva (mín. 6).</div><input id="n-np" type="password" autocomplete="new-password" placeholder="contraseña nueva" style="'+INP+'"><button id="n-ok" style="'+BTN('#2d4f9c')+'">GUARDAR CONTRASEÑA</button>'
    :s
    ?'<div style="color:#c9b98f;word-break:break-all">Sesión: '+esc(s.email)+'</div><div style="color:#c9b98f">Última sincronización: '+hora(ultimaSync())+'</div>'
     +'<button id="n-sync" style="'+BTN('#2d4f9c')+'">SINCRONIZAR AHORA</button><button id="n-out" style="'+BTN('#4a2d2d')+'">SALIR DE LA CUENTA</button><button id="n-del" style="'+BTN('#5a1f1f')+'">BORRAR MI CUENTA</button>'
    :'<div style="color:#c9b98f">Guarda tu progreso en la nube y úsalo en otros dispositivos. Tu progreso de este dispositivo nunca se borra.</div>'
     +'<input id="n-mail" type="email" autocomplete="email" placeholder="correo" style="'+INP+'"><input id="n-pass" type="password" autocomplete="current-password" placeholder="contraseña (mín. 6)" style="'+INP+'">'
     +'<button id="n-in" style="'+BTN('#2d4f9c')+'">ENTRAR</button><button id="n-new" style="'+BTN('#251d44')+'">CREAR CUENTA</button><button id="n-rec" style="'+BTN('#1b1630')+'">¿OLVIDASTE TU CONTRASEÑA?</button>')
   +'<div id="n-msg" style="min-height:28px;color:'+(bueno?'#3fd1b0':'#ff8a7a')+';word-break:break-word">'+esc(aviso||'')+'</div>'
   +'<button id="n-x" style="'+BTN('#1b1630')+'">CERRAR</button></div>';
  const q=id=>ov.querySelector('#'+id),msg=t=>{q('n-msg').textContent=t};
  q('n-x').onclick=cerrar;
  const ocupado=(b,f)=>async()=>{if(b.disabled)return;b.disabled=true;b.style.opacity='.6';try{await f()}finally{b.disabled=false;b.style.opacity='1'}};
  if(s&&modo==='clave'&&!hecho){
   q('n-ok').onclick=ocupado(q('n-ok'),async()=>{const c=q('n-np').value;if(c.length<6){msg('La contraseña debe tener al menos 6 caracteres.');return}
    msg('Guardando…');try{await cambiarClave(c);hecho=true;const r=await sincronizar({reemplazar:otraCuenta()});pinta('Contraseña cambiada. '+(r.ok?r.msg:r.msg),true)}catch(e){msg(e.message)}});
  }else if(s){
   q('n-sync').onclick=ocupado(q('n-sync'),async()=>{msg('Sincronizando…');const r=await sincronizar();pinta(r.msg,r.ok)});
   q('n-out').onclick=()=>{salir();pinta('Sesión cerrada. Tu progreso sigue en este dispositivo.',true)};
   let seguro=false;
   q('n-del').onclick=ocupado(q('n-del'),async()=>{
    if(!seguro){seguro=true;q('n-del').textContent='¿SEGURO? PULSA OTRA VEZ';msg('Se borra tu cuenta y tu progreso en la nube. El de este dispositivo se queda.');return}
    msg('Borrando…');try{await borrarCuenta();pinta('Cuenta borrada. Tu progreso sigue en este dispositivo.',true)}catch(e){seguro=false;q('n-del').textContent='BORRAR MI CUENTA';msg(e.message)}});
  }else{
   const datos=()=>{const e=q('n-mail').value.trim(),p=q('n-pass').value;if(!/^\S+@\S+\.\S+$/.test(e)){msg('Escribe un correo válido.');return null}if(p.length<6){msg('La contraseña debe tener al menos 6 caracteres.');return null}return {e,p}};
   // cuenta nueva: se empieza de cero; cuenta distinta a la última de este dispositivo: solo cuenta su progreso (sin preguntar)
   const alEntrar=async(nueva)=>{
    const r=await sincronizar({reemplazar:!!nueva||otraCuenta()});pinta(r.ok?'Listo: '+r.msg:r.msg,r.ok)};
   q('n-rec').onclick=ocupado(q('n-rec'),async()=>{const e=q('n-mail').value.trim();if(!/^\S+@\S+\.\S+$/.test(e)){msg('Escribe tu correo arriba y vuelve a pulsar.');return}
    msg('Enviando…');try{await recuperar(e);msg('Si ese correo tiene cuenta, te llegará un enlace para cambiar la contraseña.')}catch(er){msg(er.message)}});
   q('n-in').onclick=ocupado(q('n-in'),async()=>{const d=datos();if(!d)return;msg('Entrando…');try{await entrar(d.e,d.p);await alEntrar()}catch(e){msg(e.message)}});
   q('n-new').onclick=ocupado(q('n-new'),async()=>{const d=datos();if(!d)return;msg('Creando cuenta…');
    try{const r=await registrar(d.e,d.p);if(r.sesion)await alEntrar(true);else pinta('Cuenta creada. Revisa tu correo para confirmarla y luego pulsa ENTRAR.',true)}catch(e){msg(e.message)}})}};
 pinta();document.body.appendChild(ov)}
const esc=t=>String(t).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
