// Migrado de prototipo/js/escenas/libro.js (módulo ES). No cambia la lógica del juego.
import Phaser from 'phaser'
import {BIBLIOTECA,ETQ,H,JK,W,sfx} from '../base.js'
import {ABD,HEROES,howUnlock,unlocked} from '../personajes.js'
import {mkHeroes} from '../graficos.js'
import {PG,T,btn,stars} from '../ui.js'
import {JESUS} from '../jesus.js'
// Escena Libro: «El Libro del Peregrino». Guarda el pergamino de cada figura ya descubierta:
// héroes desbloqueados, jefes transformados y jefes derrotados, por secciones.
// Un jefe se descubre al vencer su nivel; un héroe, al desbloquearlo.
// Las entradas ya leídas se guardan en localStorage "pgl" (para marcar las nuevas).
export const LIBRO_SECC=[
 {k:'heroe',tab:'HÉROES',n:'HÉROES DE LA FE'},
 {k:'trans',tab:'TRANSFORMADOS',n:'TRANSFORMADOS POR DIOS'},
 {k:'persona',tab:'PERSONAS',n:'PERSONAS DE LA BIBLIA'},
 {k:'espiritu',tab:'DIOSES FALSOS',n:'DIOSES FALSOS Y ESPÍRITUS DEL MAL'},
 {k:'figura',tab:'PARÁBOLAS',n:'FIGURAS DE PARÁBOLAS Y PROFECÍAS'},
 {k:'idea',tab:'MENTIRAS',n:'IDEAS Y MENTIRAS'}
];
export const LEIDO={};try{Object.assign(LEIDO,JSON.parse(localStorage.getItem('pgl')||'{}'))}catch(e){}
// Arma las entradas de cada sección. id: 'h_<héroe>' o 'b<creencia>_<nivel>' (como la textura del jefe).
export function libroEntradas(){
 const E={};LIBRO_SECC.forEach(s=>E[s.k]=[]);
 HEROES.forEach(h=>{if(!h.tr)E.heroe.push({tipo:'heroe',h:h,id:'h_'+h.k,ok:unlocked(h)})});
 Object.keys(BIBLIOTECA).forEach(L=>BIBLIOTECA[L].forEach((B,bi)=>{if(!B)return;B.tiers.forEach((t,lv)=>{
  const e={tipo:'jefe',L:L,B:B,bi:bi,lv:lv,t:t,id:JK(L,bi,lv),ok:(PG(L)[bi]||[])[lv]>0};
  if(t.tr)e.h=HEROES.find(h=>h.tr&&h.u.b===bi&&h.u.lv===lv&&(h.u.libro||'creencias')===L);
  E[t.tr?'trans':(t.k||'idea')].push(e)})}));
 return E
}
export class Libro extends Phaser.Scene{
 constructor(){super('Libro')}
 init(d){this.d=d||{}}
 create(){
  const P=this,d=P.d;P.ovl=null;stars(P);mkHeroes(P);
  P.E=libroEntradas();
  const all=[].concat(...LIBRO_SECC.map(s=>P.E[s.k])),nok=all.filter(e=>e.ok).length;
  T(P,180,26,'EL LIBRO DEL PEREGRINO',{fontSize:'11px',color:'#f2b632'});
  T(P,180,48,'DESCUBIERTOS '+nok+'/'+all.length,{fontSize:'7px',color:'#c9b98f'});
  // Pestañas de secciones (2 filas de 3)
  P.sec=0;P.pg=0;P.tabs=LIBRO_SECC.map((s,i)=>btn(P,63+(i%3)*117,78+Math.floor(i/3)*30,111,24,s.tab,0x251d44,()=>{sfx.click();P.sec=i;P.pg=0;P.draw()},'7px'));
  P.st=T(P,180,138,'',{fontSize:'8px',color:'#f2b632',wordWrap:{width:340}});
  P.cells=[];
  P.pl=T(P,180,520,'',{fontSize:'8px',color:'#c9b98f'});
  P.prev=btn(P,62,520,64,24,'<',0x251d44,()=>{if(P.pg>0){sfx.click();P.pg--;P.draw()}},'10px');
  P.next=btn(P,298,520,64,24,'>',0x251d44,()=>{if(P.pg<P.np-1){sfx.click();P.pg++;P.draw()}},'10px');
  P.info=T(P,180,558,'Toca una figura para leer su pergamino.',{fontSize:'7px',wordWrap:{width:330},lineSpacing:5,color:'#c9b98f'});
  const bk=d.back||{s:'Inicio'};
  btn(P,180,606,220,36,'VOLVER',0x251d44,()=>{sfx.click();P.scene.start(bk.s,bk.d)},'9px');
  // Si se llegó desde una victoria, se abre directo la entrada de ese jefe
  if(d.open){const i=LIBRO_SECC.findIndex(s=>P.E[s.k].some(e=>e.id===d.open));
   if(i>=0){P.sec=i;P.pg=Math.floor(P.E[LIBRO_SECC[i].k].findIndex(e=>e.id===d.open)/9)}}
  P.draw();
  if(d.open){const e=all.find(x=>x.id===d.open);if(e&&e.ok)P.show(e)}
 }
 draw(){
  const P=this,s=LIBRO_SECC[P.sec],L=P.E[s.k];
  P.tabs.forEach((b,i)=>{b.color(i===P.sec?0xf2b632:0x251d44);b.t.setColor(i===P.sec?'#1b1630':'#f4e4bc')});
  P.np=Math.max(1,Math.ceil(L.length/9));
  P.st.setText(s.n+' · '+L.filter(e=>e.ok).length+'/'+L.length);
  P.cells.forEach(o=>o.destroy());P.cells=[];
  L.slice(P.pg*9,P.pg*9+9).forEach((e,i)=>{
   const x=65+(i%3)*115,y=208+Math.floor(i/3)*112;
   const r=P.add.rectangle(x,y,104,104,e.ok?0x251d44:0x15112a).setStrokeStyle(3,e.ok?0x8d82c4:0x4a3f78).setInteractive({useHandCursor:true});
   const im=e.tipo==='heroe'?P.add.image(x,y-14,e.h.k).setScale(1.1):P.add.image(x,y-14,e.id).setScale(.7);
   if(!e.ok)im.setTintFill(0x0e0a1c);
   const nm=e.tipo==='heroe'?e.h.n:e.t.e;
   const tx=T(P,x,y+32,e.ok?nm:'???',{fontSize:'7px',wordWrap:{width:96},lineSpacing:3,color:e.ok?'#f4e4bc':'#6a6c80'});
   P.cells.push(r,im,tx);
   if(e.ok&&!LEIDO[e.id])P.cells.push(P.add.rectangle(x+42,y-42,8,8,0xf2b632));
   r.on('pointerdown',()=>{
    if(e.ok){P.show(e);return}
    sfx.click();
    P.info.setText(e.tipo==='heroe'?'Aún no descubierto. '+howUnlock(e.h)+' para desbloquear a este héroe.':
     'Aún no descubierto. Vence al jefe del nivel '+(e.lv+1)+' de la '+(ETQ[e.L]||'unidad')+' '+(e.bi+1)+' ('+e.B.n+').')});
  });
  P.pl.setText('PÁGINA '+(P.pg+1)+' / '+P.np);P.prev.r.setAlpha(P.pg>0?1:.35);P.next.r.setAlpha(P.pg<P.np-1?1:.35)
 }
 // Pergamino de una entrada descubierta
 show(e){
  const P=this;if(P.ovl)return;sfx.click();
  if(!LEIDO[e.id]){LEIDO[e.id]=1;try{localStorage.setItem('pgl',JSON.stringify(LEIDO))}catch(x){}}
  const c=P.ovl=P.add.container(0,0).setDepth(40),it=[];
  it.push(P.add.rectangle(W/2,H/2,W,H,0x000000,.7).setInteractive());
  it.push(P.add.rectangle(180,316,336,592,0xf4e4bc).setStrokeStyle(4,0x8a5a2b));
  let nm,sub,body;
  if(e.tipo==='heroe'){const h=e.h;
   it.push(P.add.image(180,84,h.k).setScale(1.7));
   nm=h.n;sub=h.k==='jes'?'EL PROTAGONISTA · HABILIDAD: '+h.ab.replace('\n',' '):'HÉROE · '+h.ab.replace('\n',' ');
   body=h.k==='jes'?h.why+'\n\nSiete veces dijo «Yo soy» en el evangelio de Juan:\n'+JESUS.yosoy.map(x=>'· '+x.t.replace('.','')+' ('+x.r+')').join('\n')+'\n\nHabilidad: '+ABD[h.t]+' (una vez por nivel).\n\nTe acompaña desde el inicio del camino.':h.why+'\n\nHabilidad: '+ABD[h.t]+' (una vez por nivel).\n\n'+(h.u?'Se une a ti al completar la creencia '+(h.u.b+1)+' ('+BIBLIOTECA[h.u.libro||'creencias'][h.u.b].n+').':'Te acompaña desde el inicio del camino.')}
  else{const t=e.t;
   const ajusta=im=>im.setScale(Math.min(.9,90/im.height));
   if(t.tr){it.push(ajusta(P.add.image(110,84,e.id)).setScale(Math.min(.75,90/P.textures.get(e.id).getSourceImage().height)),ajusta(P.add.image(250,84,e.id+'t')).setScale(Math.min(.75,90/P.textures.get(e.id+'t').getSourceImage().height)));
    it.push(T(P,180,84,'>',{fontSize:'14px',color:'#8a5a2b'}))}
   else it.push(ajusta(P.add.image(180,84,e.id)));
   nm=t.e;sub=(ETQ[e.L]||'unidad').toUpperCase()+' '+(e.bi+1)+' · NIVEL '+(e.lv+1)+' · '+t.s.toUpperCase();
   body=t.ef+(t.tr?'\n\n'+t.tr+(e.h?' Ahora juega contigo: '+e.h.n+' ('+e.h.ab.replace('\n',' ')+').':''):'')}
  it.push(T(P,180,142,nm,{fontSize:'10px',color:'#8a2b2b',wordWrap:{width:300},lineSpacing:4}));
  it.push(T(P,180,166,sub,{fontSize:'7px',color:'#6b4a2b',wordWrap:{width:300},lineSpacing:4}).setOrigin(.5,0));
  const tb=T(P,180,0,body,{fontSize:'8px',color:'#1b1630',wordWrap:{width:300},lineSpacing:7,align:'left'}).setOrigin(.5,0);
  tb.y=Math.max(196,174+it[it.length-1].height);it.push(tb);
  const cb=btn(P,180,580,160,38,'CERRAR',0x1b1630,()=>{c.destroy();P.ovl=null;P.draw()});
  it.push(cb.r,cb.t);c.add(it)
 }
}
