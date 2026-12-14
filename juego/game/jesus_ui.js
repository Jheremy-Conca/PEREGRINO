// Jesús como guía: sus palabras (Reina-Valera 1909) al empezar cada capítulo de «El Deseado de todas las gentes»
// y al ganar una unidad o un Juicio. Los textos están en jesus.js (lo genera herramientas/generar_jesus.py).
import {JESUS} from './jesus.js'
import {T} from './ui.js'
import {sfx} from './base.js'

export const jesusDtg=b=>JESUS.dtg[b]||null
// al ganar: Juicio, Gran Juicio o unidad completa (se reparten según el número de la unidad)
export const jesusVictoria=(libro,b,ex)=>ex?(libro==='todos'?JESUS.gran:JESUS.juicio):JESUS.vict[(b||0)%JESUS.vict.length]
// Aspecto de Jesús según el capítulo de El Deseado: sobrio en la pasión (74-80), con túnica blanca y resplandor desde la resurrección (81-87)
export const aspectoJesus=(libro,b)=>{
 const n=libro==='dtg'?b+1:0;
 if(n>=74&&n<=80)return {tex:'jes_p',ring:0x8d82c4,fill:0x15112a};
 if(n>=81)return {tex:'jes_r',ring:0xf2d36b,fill:0x2b2450};
 return {tex:'jes',ring:0xf2b632,fill:0x1b1630}
};
export const fiestaJesus=d=>({tit:'JESÚS TE DICE',tex:'jes',esc:3.4,nom:d.r.toUpperCase(),sub:'',txt:d.t})

const vistos=new Set()
export const yaVisto=k=>vistos.has(k)
// Tarjeta a pantalla completa: Jesús con su palabra. Toca para continuar (fin se llama al cerrar).
export function tarjetaJesus(P,d,clave,fin,asp){
 asp=asp||{tex:'jes',ring:0xf2b632,fill:0x1b1630};
 vistos.add(clave);
 const o=[],D=40,add=x=>{o.push(x);return x};
 add(P.add.rectangle(180,320,360,640,0x0d0a1c,1).setInteractive().setDepth(D));
 const t1=add(T(P,180,70,'JESÚS',{fontSize:'14px',color:'#f2b632'}).setDepth(D+1).setAlpha(0));
 const aro=add(P.add.circle(180,230,86,asp.fill,1).setStrokeStyle(4,asp.ring).setDepth(D+1).setScale(0));
 const sp=add(P.add.image(180,236,asp.tex).setDepth(D+2).setScale(0));
 const ref=add(T(P,180,356,d.r.toUpperCase(),{fontSize:'10px',color:'#3fd1b0',wordWrap:{width:330}}).setDepth(D+1).setAlpha(0));
 const tx=add(T(P,180,436,'«'+d.t+'»',{fontSize:'9px',color:'#f4e4bc',wordWrap:{width:316},lineSpacing:7}).setDepth(D+1).setAlpha(0));
 const tap=add(T(P,180,572,'TOCA PARA CONTINUAR',{fontSize:'8px',color:'#a79bd6'}).setDepth(D+1).setAlpha(0));
 P.tweens.add({targets:[t1,ref],alpha:1,duration:400});
 P.tweens.add({targets:aro,scale:1,duration:400,ease:'Back.easeOut'});
 P.tweens.add({targets:sp,scale:3.6,duration:600,ease:'Back.easeOut',delay:150});
 P.tweens.add({targets:tx,alpha:1,duration:500,delay:500});
 P.tweens.add({targets:tap,alpha:1,duration:400,delay:1200});
 P.tweens.add({targets:tap,alpha:.35,duration:700,yoyo:true,repeat:-1,delay:1600});
 let listo=false;P.time.delayedCall(1200,()=>{listo=true});
 o[0].on('pointerdown',()=>{if(!listo)return;listo=false;sfx.click();o.forEach(x=>x.destroy());fin()})
}
