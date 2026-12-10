// Migrado de prototipo/js/escenas/biblioteca.js (módulo ES). No cambia la lógica del juego.
import Phaser from 'phaser'
import {BEL,ETQ,sfx,unidades} from '../base.js'
import {PG,T,btn,stars} from '../ui.js'
import {EXAMEN_MIN,creenciasCompletas} from './examen.js'
// Pantallas de navegación: Inicio -> Biblioteca (libros) -> Unidades (cuadrícula del libro) -> Preparación -> Mapa.
// CATALOGO = libros de la biblioteca. Los que no tienen contenido aún se ven apagados («próximamente»).
// Para activar un libro nuevo basta con ponerle on:1 (su contenido ya debe estar registrado en BIBLIOTECA).
export const CATALOGO=[
 {id:'creencias',t:'LAS 28 CREENCIAS',sub:'Lo que cree la iglesia, con la Biblia abierta',col:0xf2b632,total:28,on:1},
 {id:'cc',t:'EL CAMINO A CRISTO',sub:'Los pasos de la fe, del amor de Dios a la alegría',col:0x3fd1b0,total:13,on:1},
 {id:'gc',t:'EL CONFLICTO DE LOS SIGLOS',sub:'La gran lucha entre el bien y el mal',col:0xc8323c,total:42,on:0},
 {id:'dtg',t:'EL DESEADO DE TODAS LAS GENTES',sub:'La vida de Jesús, capítulo a capítulo',col:0x7fb7ff,total:87,on:0}];
// avance de un libro: unidades completas (nivel 4 con estrellas) y estrellas ganadas
export function avanceLibro(id){
 const P=PG(id);let c=0,s=0;Object.keys(P).forEach(k=>{const a=P[k]||[];if(a[3]>0)c++;s+=a.reduce((x,y)=>x+y,0)});return {c,s}}

export class Inicio extends Phaser.Scene{
 constructor(){super('Inicio')}
 create(){
  const P=this;stars(P);
  T(P,180,110,'EL PEREGRINO',{fontSize:'20px',color:'#f2b632'});
  T(P,180,150,'Camina con la Palabra',{fontSize:'8px',color:'#c9b98f'});
  P.info=T(P,180,540,'',{fontSize:'8px',wordWrap:{width:300},lineSpacing:6,color:'#c9b98f'});
  const g=btn(P,180,240,260,52,'JUGAR',0xf2b632,()=>{sfx.click();P.scene.start('Biblioteca')},'12px');g.t.setColor('#1b1630');
  btn(P,180,312,260,44,'CIUDAD DE SION',0x251d44,()=>{sfx.click();P.scene.start('Sion')},'10px');
  btn(P,180,372,260,44,'LIBRO DEL PEREGRINO',0x251d44,()=>{sfx.click();P.scene.start('Libro')},'10px');
  btn(P,180,432,260,44,'EL JUICIO',0x251d44,()=>{sfx.click();const n=creenciasCompletas().length;
   if(n<EXAMEN_MIN){P.info.setText('EL JUICIO: examen final con las objeciones de tus creencias.\nCompleta '+EXAMEN_MIN+' creencias para abrirlo (llevas '+n+').');return}
   P.scene.start('Preparacion',{exam:1})},'10px');
  T(P,180,626,'Versión beta · contenido en revisión doctrinal',{fontSize:'7px',color:'#a79bd6'})
 }
}

export class Biblioteca extends Phaser.Scene{
 constructor(){super('Biblioteca')}
 create(){
  const P=this;stars(P);
  btn(P,50,24,84,26,'< INICIO',0x251d44,()=>{sfx.click();P.scene.start('Inicio')},'8px');
  T(P,180,70,'BIBLIOTECA',{fontSize:'16px',color:'#f2b632'});
  T(P,180,100,'Elige un libro',{fontSize:'8px',color:'#c9b98f'});
  P.info=T(P,180,606,'',{fontSize:'8px',wordWrap:{width:320},lineSpacing:6,color:'#c9b98f'});
  CATALOGO.forEach((e,k)=>{
   const y=176+k*112,av=avanceLibro(e.id),on=e.on&&unidades(e.id).length>0;
   const r=P.add.rectangle(180,y,330,100,on?0x251d44:0x15112a).setStrokeStyle(3,on?e.col:0x4a3f78).setInteractive({useHandCursor:true});
   P.add.rectangle(30,y,16,100,e.col).setAlpha(on?1:.3);
   const t=T(P,190,y-28,e.t,{fontSize:e.t.length>24?'7px':'9px',color:on?'#f4e4bc':'#8a86a0',wordWrap:{width:290},lineSpacing:4});
   const s=T(P,190,y-4,e.sub,{fontSize:'6px',color:on?'#c9b98f':'#6a6c80',wordWrap:{width:290},lineSpacing:4});
   if(on){
    T(P,190,y+24,av.c+'/'+e.total+' '+(ETQ[e.id]==='creencia'?'creencias':'capítulos')+' · '+av.s+' estrellas',{fontSize:'7px',color:'#3fd1b0'});
    const w=290,x0=45;P.add.rectangle(x0+w/2,y+40,w,6,0x4a3f78);if(av.c>0)P.add.rectangle(x0+(w*av.c/e.total)/2,y+40,w*av.c/e.total,6,e.col)
   }else T(P,190,y+30,'PRÓXIMAMENTE',{fontSize:'8px',color:'#6a6c80'});
   r.on('pointerdown',()=>{sfx.click();if(!on){P.info.setText(e.t+': próximamente.');return}P.scene.start('Unidades',{libro:e.id})})})
 }
}

export class Unidades extends Phaser.Scene{
 constructor(){super('Unidades')}
 init(d){this.LB=d.libro||'creencias';this.pg=d.pg||0}
 create(){
  const P=this,E=CATALOGO.find(e=>e.id===P.LB)||CATALOGO[0],L=P.LB==='creencias'?BEL:unidades(P.LB);
  const N=Math.max(L.length,E.on?E.total:0),PER=28,NP=Math.max(1,Math.ceil(N/PER)),et=ETQ[P.LB]==='creencia'?'creencias':'capítulos';
  stars(P);
  btn(P,50,24,84,26,'< LIBROS',0x251d44,()=>{sfx.click();P.scene.start('Biblioteca')},'8px');
  const av=avanceLibro(P.LB);
  T(P,180,62,E.t,{fontSize:E.t.length>24?'8px':'10px',color:'#'+('000000'+E.col.toString(16)).slice(-6),wordWrap:{width:340}});
  T(P,180,86,av.c+'/'+E.total+' '+et+(ETQ[P.LB]==='creencia'?' completas':' completos')+' · '+av.s+' estrellas',{fontSize:'7px',color:'#c9b98f'});
  P.info=T(P,180,598,'',{fontSize:'7px',wordWrap:{width:340},lineSpacing:4,color:'#c9b98f'});
  const S=PG(P.LB);
  for(let k=0;k<PER;k++){
   const i=P.pg*PER+k;if(i>=N)break;
   const b=L[i],ok=b&&b.ok,s=S[i]||[0,0,0,0],hecho=s[3]>0,algo=s.some(v=>v>0);
   const col=col4=>col4;
   const cx=48+(k%4)*88,cy=130+Math.floor(k/4)*64;
   const r=P.add.rectangle(cx,cy,80,56,hecho?0x1f3a3a:(ok?0x251d44:0x15112a)).setStrokeStyle(3,hecho?0x3fd1b0:(algo?0xf2b632:(ok?0x4a3f78:0x2a2444)));
   T(P,cx,cy-18,String(i+1),{fontSize:'11px',color:ok?'#f4e4bc':'#4a4468'});
   T(P,cx,cy+2,ok?b.n:'',{fontSize:'5px',wordWrap:{width:74},lineSpacing:2,color:'#c9b98f'});
   for(let v=0;v<4;v++)P.add.rectangle(cx-15+v*10,cy+22,8,5,s[v]>0?0xf2b632:(ok?0x4a3f78:0x2a2444));
   if(ok){r.setInteractive({useHandCursor:true}).on('pointerdown',()=>{sfx.click();P.scene.start('Preparacion',{libro:P.LB,b:i})})}
  }
  if(NP>1){
   btn(P,60,616,64,22,'<',0x251d44,()=>{if(P.pg>0){sfx.click();P.scene.start('Unidades',{libro:P.LB,pg:P.pg-1})}},'9px');
   T(P,180,616,'PÁGINA '+(P.pg+1)+' / '+NP,{fontSize:'7px',color:'#c9b98f'});
   btn(P,300,616,64,22,'>',0x251d44,()=>{if(P.pg<NP-1){sfx.click();P.scene.start('Unidades',{libro:P.LB,pg:P.pg+1})}},'9px')
  }else T(P,180,616,'Toca '+(ETQ[P.LB]==='creencia'?'una creencia':'un capítulo')+' para jugar',{fontSize:'7px',color:'#a79bd6'})
 }
}
