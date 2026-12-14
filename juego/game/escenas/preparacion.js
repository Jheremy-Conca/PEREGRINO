// Migrado de prototipo/js/escenas/preparacion.js (módulo ES). No cambia la lógica del juego.
import Phaser from 'phaser'
import {BIBLIOTECA,ETQ,ctx,music,sfx} from '../base.js'
import {HEROES,howUnlock,unlocked} from '../personajes.js'
import {mkHeroes} from '../graficos.js'
import {T,btn,recordarNav,stars} from '../ui.js'
import {crearExamen} from './examen.js'
import {aspectoJesus,jesusDtg,tarjetaJesus,yaVisto} from '../jesus_ui.js'
import {CATALOGO} from './biblioteca.js'
// Escena Preparación: elegir personaje y modo antes de jugar una unidad (o El Juicio).
// SEL recuerda el personaje y el modo elegidos mientras dura la sesión.
export const SEL={hero:null,studio:false,fl:'todos',fh:'todas',solo:false};
const HABS=['todas','pista','doble','golpe','escudo','segunda','estrella','abierto','luzx','paz'];
const NHAB={todas:'TODAS',pista:'PISTA',golpe:'GOLPE',escudo:'ESCUDO',segunda:'2.ª CHANCE',doble:'DOBLE',estrella:'ESTRELLA',abierto:'LEER',luzx:'LUZ',paz:'PAZ'};
export class Preparacion extends Phaser.Scene{
 constructor(){super('Preparacion')}
 init(d){this.d=d||{};this.EXM=!!this.d.exam}
 create(){
  const P=this,d=P.d;stars(P);mkHeroes(P);
  if(SEL.hero&&!unlocked(SEL.hero))SEL.hero=null;
  btn(P,50,24,84,26,'< VOLVER',0x251d44,()=>{sfx.click();P.scene.start(P.EXM?'Inicio':'Unidades',{libro:d.libro,pg:Math.floor((d.b||0)/28)})},'8px');
  if(!P.EXM)recordarNav(d.libro||'creencias',d.b);
  const B=P.EXM?null:BIBLIOTECA[d.libro||'creencias'][d.b];
  T(P,180,62,P.EXM?(d.libro==='todos'?'EL GRAN JUICIO':'EL JUICIO FINAL'):(ETQ[d.libro]||'unidad').toUpperCase()+' '+(d.b+1),{fontSize:'12px',color:'#f2b632'});
  T(P,180,86,P.EXM?'20 acusaciones · '+(d.libro==='todos'?'TODOS LOS LIBROS':(CATALOGO.find(e=>e.id===d.libro)||CATALOGO[0]).t.replace('EL CAMINO A CRISTO','CAMINO A CRISTO')):B.n,{fontSize:'8px',color:'#c9b98f',wordWrap:{width:330}});
  // Filtros: por libro, por habilidad y «solo desbloqueados». Los desbloqueados salen primero.
  const libros=['todos'].concat(Object.keys(BIBLIOTECA).filter(k=>BIBLIOTECA[k].some(Boolean)));
  const nl=k=>k==='todos'?'TODOS':(CATALOGO.find(e=>e.id===k)||{t:k}).t.replace('EL CAMINO A CRISTO','CAMINO A CRISTO').replace('LAS 28 CREENCIAS','28 CREENCIAS');
  const lista=()=>HEROES.filter(h=>(SEL.fl==='todos'||(h.u&&h.u.libro||'creencias')===SEL.fl)&&(SEL.fh==='todas'||h.t===SEL.fh)&&(!SEL.solo||unlocked(h)))
   .map((h,i)=>[h,i]).sort((a,b)=>(unlocked(b[0])-unlocked(a[0]))||(a[1]-b[1])).map(x=>x[0]);
  P.hpg=0;P.cards=[];let LS=lista(),HP=1;
  const fL=btn(P,65,126,112,22,'',0x251d44,o=>{sfx.click();SEL.fl=libros[(libros.indexOf(SEL.fl)+1)%libros.length];P.hpg=0;drawH()},'6px');
  const fH=btn(P,180,126,104,22,'',0x251d44,o=>{sfx.click();SEL.fh=HABS[(HABS.indexOf(SEL.fh)+1)%HABS.length];P.hpg=0;drawH()},'6px');
  const fS=btn(P,288,126,104,22,'',0x251d44,o=>{sfx.click();SEL.solo=!SEL.solo;P.hpg=0;drawH()},'6px');
  const drawH=()=>{P.cards.forEach(o=>o.forEach(x=>x.destroy()));P.cards=[];
   LS=lista();HP=Math.max(1,Math.ceil(LS.length/3));if(P.hpg>=HP)P.hpg=HP-1;
   fL.set(nl(SEL.fl));fH.set('HAB: '+NHAB[SEL.fh]);fS.set(SEL.solo?'SOLO MÍOS':'VER TODOS');
   if(!LS.length)P.cards.push([T(P,180,246,'Ningún personaje con ese filtro',{fontSize:'8px',color:'#a79bd6'})]);
   LS.slice(P.hpg*3,P.hpg*3+3).forEach((h,i)=>{
    const ok=unlocked(h),x=65+i*115,sel=SEL.hero===h;
    const r=P.add.rectangle(x,246,104,182,sel?0x3a2f66:0x251d44).setStrokeStyle(sel?4:3,sel?0xf2b632:0x4a3f78).setInteractive({useHandCursor:true});
    const s=P.add.image(x,204,h.k).setScale(1.6);if(!ok)s.setTintFill(0x0e0a1c);
    const n=T(P,x,276,ok?h.n:'???',{fontSize:h.n.length>10&&ok?'7px':'9px',wordWrap:{width:96},lineSpacing:4});
    const dd=T(P,x,312,ok?h.d:'BLOQUEADO',{fontSize:'8px',color:ok?'#3fd1b0':'#6a6c80',lineSpacing:6});
    const tw=P.tweens.add({targets:s,y:202,duration:500+i*80,yoyo:true,repeat:-1});
    r.on('pointerdown',()=>{const a=ctx();if(a&&a.resume)a.resume();sfx.click();
     if(!ok){P.info.setText('Bloqueado. '+howUnlock(h)+' para desbloquear a este personaje.');return}
     SEL.hero=h;P.info.setText(h.info);drawH()});
    P.cards.push([r,s,n,dd,{destroy:()=>tw.remove()}])});
   const nu=HEROES.filter(unlocked).length;
   P.hl.setText('PERSONAJES '+nu+'/'+HEROES.length+' · PÁG '+(P.hpg+1)+'/'+HP);P.hpgrev.r.setAlpha(P.hpg>0?1:.35);P.hnext.r.setAlpha(P.hpg<HP-1?1:.35);
   P.go.r.setAlpha(SEL.hero?1:.4)};
  P.hl=T(P,180,356,'',{fontSize:'7px',color:'#c9b98f'});
  P.hpgrev=btn(P,30,356,44,20,'<',0x251d44,()=>{if(P.hpg>0){sfx.click();P.hpg--;drawH()}},'9px');
  P.hnext=btn(P,330,356,44,20,'>',0x251d44,()=>{if(P.hpg<HP-1){sfx.click();P.hpg++;drawH()}},'9px');
  P.info=T(P,180,404,SEL.hero?SEL.hero.info:'Toca un personaje',{fontSize:'8px',wordWrap:{width:300},lineSpacing:6,color:'#c9b98f'});
  btn(P,180,462,250,28,SEL.studio?'MODO ESTUDIO (SIN VIDAS)':'MODO: NORMAL',0x251d44,o=>{SEL.studio=!SEL.studio;o.set(SEL.studio?'MODO ESTUDIO (SIN VIDAS)':'MODO: NORMAL')},'8px');
  P.go=btn(P,180,534,260,48,'EMPEZAR',0xf2b632,()=>{
   if(!SEL.hero){P.info.setText('Elige primero un personaje.');return}
   music(true,d.libro||'creencias');
   if(P.EXM)P.scene.start('Batalla',{hero:SEL.hero,studio:SEL.studio,exam:crearExamen(d.libro)});
   else{const sig=()=>P.scene.start('Mapa',{hero:SEL.hero,libro:d.libro||'creencias',b:d.b,studio:SEL.studio}),j=d.libro==='dtg'?jesusDtg(d.b):null,k='dtg'+d.b;
    if(j&&!yaVisto(k))tarjetaJesus(P,j,k,sig,aspectoJesus('dtg',d.b));else sig()}},'11px');
  P.go.t.setColor('#1b1630');
  drawH()
 }
}
