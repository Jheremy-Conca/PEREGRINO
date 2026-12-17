// Migrado de prototipo/js/escenas/biblioteca.js (módulo ES). No cambia la lógica del juego.
import Phaser from 'phaser'
import {BEL,ETQ,silenciado,silenciar,sfx,unidades} from '../base.js'
import {AJ,NAV,PG,T,btn,guardarAJ,stars} from '../ui.js'
import {EXAMEN_MIN,GRAN,unidadesCompletas,completasTodos} from './examen.js'
import {DEF_MIN,piezasConstruidas} from './defensa.js'
import {nubeActiva} from '../nube.js'
import {abrirCuenta} from '../nube_ui.js'
// Pantallas de navegación: Inicio -> Biblioteca (libros) -> Unidades (cuadrícula del libro) -> Preparación -> Mapa.
// CATALOGO = libros de la biblioteca. Los que no tienen contenido aún se ven apagados («próximamente»).
// Para activar un libro nuevo basta con ponerle on:1 (su contenido ya debe estar registrado en BIBLIOTECA).
export const CATALOGO=[
 {id:'creencias',t:'LAS 28 CREENCIAS',sub:'Lo que cree la iglesia, con la Biblia abierta',col:0xf2b632,total:28,on:1,tag:'DOCTRINA'},
 {id:'cc',t:'EL CAMINO A CRISTO',sub:'Los pasos de la fe, del amor de Dios a la alegría',col:0x3fd1b0,total:13,on:1,tag:'DEVOCIONAL'},
 {id:'pp',t:'PATRIARCAS Y PROFETAS',sub:'De la creación al reinado de David',col:0xd9a441,total:73,on:1,tag:'HISTORIA SAGRADA'},
 {id:'dtg',t:'EL DESEADO DE TODAS LAS GENTES',sub:'La vida de Jesús, capítulo a capítulo',col:0x7fb7ff,total:87,on:1,tag:'VIDA DE JESÚS'},
 {id:'hch',t:'LOS HECHOS DE LOS APÓSTOLES',sub:'La iglesia primitiva, de Pentecostés al Apocalipsis',col:0xb07cff,total:58,on:1,tag:'IGLESIA PRIMITIVA'},
 {id:'gc',t:'EL CONFLICTO DE LOS SIGLOS',sub:'La gran lucha entre el bien y el mal',col:0xc8323c,total:43,on:1,tag:'HISTORIA Y PROFECÍA'},
 {id:'pv',t:'PALABRAS DE VIDA DEL GRAN MAESTRO',sub:'Las parábolas de Jesús y sus lecciones',col:0x6fcf6a,total:29,on:1,tag:'PARÁBOLAS'}];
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
  btn(P,180,298,260,40,'CIUDAD DE SION',0x251d44,()=>{sfx.click();P.scene.start('Sion')},'10px');
  const nd=piezasConstruidas().length;
  btn(P,180,346,260,40,'DEFENDER SION',nd>=DEF_MIN?0x7a2d2d:0x15112a,()=>{sfx.click();if(nd>=DEF_MIN)P.scene.start('Defensa');else P.info.setText('DEFENDER SION: construye al menos '+DEF_MIN+' piezas de Sion (completa '+DEF_MIN+' unidades). Llevas '+nd+'.')},'10px');
  btn(P,180,394,260,40,'LIBRO DEL PEREGRINO',0x251d44,()=>{sfx.click();P.scene.start('Libro')},'10px');
  btn(P,180,442,260,40,'EL JUICIO',0x251d44,()=>{sfx.click();P.juicio()},'10px');
  const E=NAV.libro&&CATALOGO.find(e=>e.id===NAV.libro&&e.on&&unidades(e.id).length>NAV.b);
  if(E){const c=btn(P,180,492,260,32,'CONTINUAR · '+E.t.replace('EL CAMINO A CRISTO','CAMINO A CRISTO')+' '+(NAV.b+1),0x2d4f9c,()=>{sfx.click();P.scene.start('Preparacion',{libro:E.id,b:NAV.b})},E.t.length>20?'6px':'7px')}
  if(nubeActiva()){btn(P,100,590,150,26,'CUENTA',0x251d44,()=>{sfx.click();abrirCuenta()},'8px');btn(P,260,590,150,26,'AJUSTES',0x251d44,()=>{sfx.click();P.ajustes()},'8px')}
  else btn(P,180,590,150,26,'AJUSTES',0x251d44,()=>{sfx.click();P.ajustes()},'8px');
  T(P,180,626,'Versión beta · contenido en revisión doctrinal',{fontSize:'7px',color:'#a79bd6'})
 }
 // Panel de ajustes: letra grande, modo daltónico y sonido
 ajustes(){
  const P=this,c=P.add.container(0,0).setDepth(40);
  const bg=P.add.rectangle(180,320,360,640,0x0d0a1c,.97).setInteractive();
  const pa=P.add.rectangle(180,310,330,372,0x251d44).setStrokeStyle(4,0xf2b632);
  const t1=T(P,180,150,'AJUSTES',{fontSize:'12px',color:'#f2b632'});
  const t2=T(P,180,432,'Toca un ajuste para cambiarlo.',{fontSize:'7px',color:'#c9b98f',wordWrap:{width:290}});
  const f=()=>[AJ.letra?'LETRA: GRANDE':'LETRA: NORMAL',AJ.dalto?'DALTÓNICO: SÍ':'DALTÓNICO: NO',silenciado()?'SONIDO: NO':'SONIDO: SÍ',AJ.noesq?'ESQUIVAR AL JEFE: NO':'ESQUIVAR AL JEFE: SÍ',AJ.nocamino?'CAMINO ENTRE NIVELES: NO':'CAMINO ENTRE NIVELES: SÍ'];
  const mk=(y,k,fn)=>btn(P,180,y,270,38,f()[k],0x2e2552,o=>{fn();guardarAJ();sfx.click();o.set(f()[k])},'9px');
  const b1=mk(194,0,()=>{AJ.letra=AJ.letra?0:1}),b2=mk(240,1,()=>{AJ.dalto=AJ.dalto?0:1});
  const b4=btn(P,180,286,270,38,f()[2],0x2e2552,o=>{silenciar(!silenciado());sfx.click();o.set(f()[2])},'9px');
  const b5=mk(332,3,()=>{AJ.noesq=AJ.noesq?0:1}),b6=mk(378,4,()=>{AJ.nocamino=AJ.nocamino?0:1});
  const cb=btn(P,180,462,160,34,'CERRAR',0x1b1630,()=>c.destroy(),'8px');
  c.add([bg,pa,t1,t2,b1.r,b1.t,b2.r,b2.t,b4.r,b4.t,b5.r,b5.t,b6.r,b6.t,cb.r,cb.t])
 }
 // Panel de «El Juicio»: un examen por libro (se abre con EXAMEN_MIN unidades completas de ese libro)
 juicio(){
  const P=this,c=P.add.container(0,0).setDepth(40),libros=CATALOGO.filter(e=>e.on&&unidades(e.id).length>0).concat([{id:GRAN,t:'EL GRAN JUICIO · TODOS LOS LIBROS',gran:1}]);
  const bg=P.add.rectangle(180,320,360,640,0x0d0a1c,.97).setInteractive();
  const pa=P.add.rectangle(180,320,330,70+libros.length*84+56,0x251d44).setStrokeStyle(4,0xf2b632);
  const y0=320-(70+libros.length*84+56)/2;
  const t1=T(P,180,y0+26,'EL JUICIO',{fontSize:'12px',color:'#f2b632'});
  const t2=T(P,180,y0+50,'Elige el libro con el que te examinas',{fontSize:'7px',color:'#c9b98f',wordWrap:{width:300}});
  c.add([bg,pa,t1,t2]);
  libros.forEach((e,k)=>{
   const y=y0+104+k*84,n=e.gran?completasTodos():unidadesCompletas(e.id).length,ok=n>=EXAMEN_MIN,et=e.gran?'unidades':ETQ[e.id]==='creencia'?'creencias':'capítulos';
   const b=btn(P,180,y,290,70,e.t,ok?(e.gran?0x4a2f78:0x2e2552):0x15112a,()=>{
    if(!ok){P.info.setText('EL JUICIO · '+e.t+': completa '+EXAMEN_MIN+' '+et+' para abrirlo (llevas '+n+').');c.destroy();return}
    c.destroy();P.scene.start('Preparacion',{exam:1,libro:e.id})},e.t.length>24?'7px':'9px');
   b.t.setY(y-12);
   const s=T(P,180,y+14,ok?'LISTO · '+n+' '+et+(e.gran?' completas (mezcla)':' completos'):'Faltan '+(EXAMEN_MIN-n)+' '+et+' ('+n+'/'+EXAMEN_MIN+')',{fontSize:'7px',color:ok?'#3fd1b0':'#a79bd6'});
   c.add([b.r,b.t,s])});
  const cb=btn(P,180,y0+70+libros.length*84+12,160,30,'CERRAR',0x1b1630,()=>c.destroy(),'8px');
  c.add([cb.r,cb.t])
 }
}

export class Biblioteca extends Phaser.Scene{
 constructor(){super('Biblioteca')}
 init(d){const i=CATALOGO.findIndex(e=>e.id===NAV.libro);this.pg=d&&d.pg!=null?d.pg:(i>=0?Math.floor(i/4):0)}
 create(){
  const P=this;stars(P);
  btn(P,50,24,84,26,'< INICIO',0x251d44,()=>{sfx.click();P.scene.start('Inicio')},'8px');
  T(P,180,70,'BIBLIOTECA',{fontSize:'16px',color:'#f2b632'});
  T(P,180,100,'Elige un libro',{fontSize:'8px',color:'#c9b98f'});
  P.info=T(P,180,584,'',{fontSize:'8px',wordWrap:{width:320},lineSpacing:6,color:'#c9b98f'});
  // paginación: máximo 4 libros por vista, con el tamaño de tarjeta más grande
  const PER=4,NP=Math.max(1,Math.ceil(CATALOGO.length/PER)),paso=112,alto=100,y0=176,dy=[-28,-4,24,40,-40,-41];
  CATALOGO.slice(P.pg*PER,P.pg*PER+PER).forEach((e,k)=>{
   const y=y0+k*paso,av=avanceLibro(e.id),on=e.on&&unidades(e.id).length>0;
   const r=P.add.rectangle(180,y,330,alto,on?0x251d44:0x15112a).setStrokeStyle(3,on?e.col:0x4a3f78).setInteractive({useHandCursor:true});
   P.add.rectangle(30,y,16,alto,e.col).setAlpha(on?1:.3);
   const t=T(P,190,y+dy[0],e.t,{fontSize:e.t.length>24?'7px':'9px',color:on?'#f4e4bc':'#8a86a0',wordWrap:{width:290},lineSpacing:4});
   const s=T(P,190,y+dy[1],e.sub,{fontSize:'6px',color:on?'#c9b98f':'#6a6c80',wordWrap:{width:290},lineSpacing:4});
   T(P,340,y+dy[4],e.tag||'',{fontSize:'5px',color:on?'#a79bd6':'#4a4468'}).setOrigin(1,.5);
   if(on&&NAV.libro===e.id)T(P,48,y+dy[5],'ÚLTIMO: '+(ETQ[e.id]==='creencia'?'CREENCIA ':'CAP. ')+(NAV.b+1),{fontSize:'6px',color:'#f2b632'}).setOrigin(0,.5);
   if(on){
    T(P,190,y+dy[2],av.c+'/'+e.total+' '+(ETQ[e.id]==='creencia'?'creencias':'capítulos')+' · '+av.s+' estrellas',{fontSize:'7px',color:'#3fd1b0'});
    const w=290,x0=45;P.add.rectangle(x0+w/2,y+dy[3],w,6,0x4a3f78);if(av.c>0)P.add.rectangle(x0+(w*av.c/e.total)/2,y+dy[3],w*av.c/e.total,6,e.col)
   }else T(P,190,y+dy[2]+6,'PRÓXIMAMENTE',{fontSize:'8px',color:'#6a6c80'});
   r.on('pointerdown',()=>{sfx.click();if(!on){P.info.setText(e.t+': próximamente.');return}P.scene.start('Unidades',{libro:e.id})})});
  if(NP>1){
   btn(P,60,616,64,22,'<',P.pg>0?0x251d44:0x15112a,()=>{if(P.pg>0){sfx.click();P.scene.start('Biblioteca',{pg:P.pg-1})}},'9px');
   T(P,180,616,'PÁGINA '+(P.pg+1)+' / '+NP,{fontSize:'7px',color:'#c9b98f'});
   btn(P,300,616,64,22,'>',P.pg<NP-1?0x251d44:0x15112a,()=>{if(P.pg<NP-1){sfx.click();P.scene.start('Biblioteca',{pg:P.pg+1})}},'9px')
  }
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
