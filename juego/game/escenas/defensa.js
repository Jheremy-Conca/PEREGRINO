import Phaser from 'phaser'
import {BEL,ETQ,W,sfx,unidades} from '../base.js'
import {AJ,PG,T,btn,fz,stars} from '../ui.js'
import {CATALOGO} from './biblioteca.js'
import {SPK,mkSion,sionOk} from './sion.js'
// Defender Sion: las piezas que construiste son tus defensas. Cinco oleadas de mentiras avanzan por 4 carriles hacia
// el muro; colocas piezas detrás del muro (cuestan Luz) y entre oleadas respondes una pregunta de lo que ya estudiaste.
// Tipos de pieza según su icono: ATAQUE dispara, LUZ frena a los enemigos del carril, SANAR repara el muro.
export const DEF_MIN=3; // piezas construidas necesarias para abrirla
const TIPO={luz:['antorcha','candelabro','incienso','altar','ventana','trompeta','llave'],sanar:['fuente','manantial','rio','vasija','mesa','vestidura','perla']};
const INFO={ataque:['ATAQUE','Dispara a los enemigos de su carril.',20],luz:['LUZ','Frena a los enemigos de su carril.',15],sanar:['SANAR','Repara 1 de muro cada 8 segundos.',25]};
const tipoDe=pi=>TIPO.luz.includes(pi)?'luz':TIPO.sanar.includes(pi)?'sanar':'ataque';
const LX=[45,135,225,315],SY=[480,526],MURO=442,TOP=70,OLEADAS=5;
// piezas construidas (de todos los libros): [{libro,i,b,tipo,dmg}]
export function piezasConstruidas(){
 const out=[];CATALOGO.forEach(e=>{const L=e.id==='creencias'?BEL:unidades(e.id);
  L.forEach((b,i)=>{if(b&&b.ok&&sionOk(i,e.id)){const est=((PG(e.id)[i])||[]).reduce((a,c)=>a+c,0);out.push({libro:e.id,i,b,tipo:tipoDe(b.pi),dmg:1+Math.floor(est/8)})}})});
 return out}
// preguntas de opción de las unidades completas
function pozoPreguntas(){
 const out=[];CATALOGO.forEach(e=>{const L=e.id==='creencias'?BEL:unidades(e.id);
  L.forEach((b,i)=>{if(b&&b.ok&&sionOk(i,e.id)&&b.Q)b.Q.forEach(q=>{if(q.bad&&q.bad.length>=3&&q.t!=='orden'&&q.t!=='completa'&&q.t!=='quien')out.push(q)})})});
 return Phaser.Utils.Array.Shuffle(out)}
export class Defensa extends Phaser.Scene{
 constructor(){super('Defensa')}
 init(d){this.d=d||{};this.vel=1;this.fase='colocar';this.wave=0;this.muro=10;this.luz=80;this.enemigos=[];this.torres=[];this.cola=[];this.spT=0;this.sel=null;this.tpg=0;this.ovl=null;this.fin=false;this.muertos=0}
 create(){
  const P=this;stars(P);mkSion(P);P.piezas=piezasConstruidas();P.pozo=pozoPreguntas();
  T(P,180,16,'DEFENDER SION',{fontSize:'10px',color:'#f2b632'});
  P.hdr=T(P,100,40,'',{fontSize:'7px'});P.luzT=T(P,300,40,'',{fontSize:'7px',color:'#f2b632'});
  LX.forEach(x=>P.add.rectangle(x,(TOP+MURO)/2,86,MURO-TOP,0x251d44,.55));
  P.add.rectangle(180,MURO+6,360,12,0x8a5a2b).setDepth(3);for(let i=0;i<9;i++)P.add.rectangle(20+i*40,MURO-2,20,8,0x8a5a2b).setDepth(3);
  P.mbar=P.add.rectangle(20,56,320,6,0x3fd1b0).setOrigin(0,.5);
  P.slots=[];LX.forEach((x,l)=>SY.forEach((y,r)=>{const s=P.add.rectangle(x,y,70,40,0x1b1630).setStrokeStyle(2,0x4a3f78).setInteractive({useHandCursor:true});s.l=l;s.t=null;s.on('pointerdown',()=>P.poner(s));s.cx=x;s.cy=y;P.slots.push(s)}));
  P.msgT=T(P,180,552,'',{fontSize:'6px',wordWrap:{width:330},lineSpacing:4,color:'#c9b98f'});
  P.trayB=[];
  P.prev=btn(P,16,584,28,40,'<',0x251d44,()=>{if(P.tpg>0){P.tpg--;sfx.click();P.bandeja()}},'9px');
  P.next=btn(P,344,584,28,40,'>',0x251d44,()=>{if((P.tpg+1)*4<P.piezas.length){P.tpg++;sfx.click();P.bandeja()}},'9px');
  P.go=btn(P,180,622,260,30,'EMPEZAR OLEADA 1',0xf2b632,()=>P.empezar(),'8px');P.go.t.setColor('#1b1630');
  btn(P,326,622,56,30,'SALIR',0x251d44,()=>{sfx.click();P.scene.start('Inicio')},'7px');
  P.bandeja();P.upd();P.msg('Elige una pieza de abajo y toca un hueco detrás del muro.')
 }
 msg(s){this.msgT.setText(s)}
 upd(){const P=this;P.hdr.setText('OLEADA '+Math.min(P.wave+1,OLEADAS)+'/'+OLEADAS);P.luzT.setText('LUZ '+P.luz);P.mbar.width=320*Math.max(0,P.muro)/10;P.mbar.setFillStyle(P.muro<=3?0xff8a7a:0x3fd1b0)}
 bandeja(){
  const P=this;P.trayB.forEach(o=>o.forEach(x=>x.destroy()));P.trayB=[];
  P.piezas.slice(P.tpg*4,P.tpg*4+4).forEach((p,k)=>{
   const x=64+k*77,usada=P.torres.some(t=>t.p===p),sel=P.sel===p;
   const r=P.add.rectangle(x,584,70,40,sel?0x3a2f66:0x251d44).setStrokeStyle(sel?3:2,sel?0xf2b632:0x4a3f78).setInteractive({useHandCursor:true});
   const im=P.add.image(x-16,584,SPK(p.libro,p.i)).setScale(.5);if(usada)im.setAlpha(.3);
   const tx=T(P,x+17,584,p.tipo==='ataque'?'ATAQ':INFO[p.tipo][0],{fontSize:'6px',color:usada?'#6a6c80':'#3fd1b0'});
   r.on('pointerdown',()=>{sfx.click();if(usada){P.msg('Esa pieza ya está colocada.');return}P.sel=p;P.msg(p.b.piece+' · '+INFO[p.tipo][0]+': '+INFO[p.tipo][1]+' Cuesta '+INFO[p.tipo][2]+' LUZ.');P.bandeja()});
   P.trayB.push([r,im,tx])});
  P.prev.r.setAlpha(P.tpg>0?1:.35);P.next.r.setAlpha((P.tpg+1)*4<P.piezas.length?1:.35)
 }
 poner(s){
  const P=this;if(P.fin||P.ovl)return;
  if(s.t){ // quitar la pieza (devuelve la mitad)
   if(P.fase!=='colocar'){return}
   P.luz+=Math.floor(INFO[s.t.p.tipo][2]/2);s.t.im.destroy();P.torres=P.torres.filter(t=>t!==s.t);s.t=null;sfx.click();P.upd();P.bandeja();return}
  const p=P.sel;if(!p){P.msg('Primero elige una pieza de la bandeja.');return}
  const c=INFO[p.tipo][2];if(P.luz<c){P.msg('No tienes Luz suficiente.');return}
  P.luz-=c;const im=P.add.image(s.cx,s.cy,SPK(p.libro,p.i)).setScale(.6).setDepth(4);
  const t={p,l:s.l,im,cd:1,tipo:p.tipo};s.t=t;P.torres.push(t);P.sel=null;sfx.ok();P.upd();P.bandeja();P.msg('Colocada. Toca una pieza puesta para quitarla (devuelve la mitad).')
 }
 empezar(){
  const P=this;if(P.fase!=='colocar'||P.fin)return;
  if(!P.torres.length){P.msg('Coloca al menos una pieza antes de empezar.');return}
  P.fase='oleada';P.go.show(false);P.sel=null;P.bandeja();
  const n=3+P.wave*2,fuerte=P.wave>=2;P.cola=[];
  for(let i=0;i<n;i++)P.cola.push(fuerte&&i%4===3?'tanque':(P.wave>=1&&i%3===2?'rapido':'duda'));
  P.spT=.5;P.msg('Oleada '+(P.wave+1)+': '+n+' mentiras avanzan. ¡Que no pasen el muro!');sfx.boom()
 }
 nuevo(tipo){
  const P=this,x=LX[Phaser.Math.Between(0,3)],T0={duda:[3,22,0x5b3a8c,28,32],rapido:[2,38,0xb8503a,22,26],tanque:[8,16,0x7a2d2d,38,42]}[tipo];
  const c=P.add.container(x,TOP+10).setDepth(5);
  c.add([P.add.rectangle(0,0,T0[3],T0[4],T0[2]).setStrokeStyle(2,0x1b1630),P.add.rectangle(-6,-3,5,5,0xff8a7a),P.add.rectangle(6,-3,5,5,0xff8a7a)]);
  const bar=P.add.rectangle(-T0[3]/2,-T0[4]/2-6,T0[3],3,0xff8a7a).setOrigin(0,.5);c.add(bar);
  P.enemigos.push({c,bar,l:LX.indexOf(x),hp:T0[0],max:T0[0],v:T0[1]+P.wave*3,y:TOP+10,tipo,w:T0[3]})
 }
 update(t,dt){
  const P=this;if(P.fase!=='oleada'||P.fin)return;
  let s=Math.min(dt,100)/1000*P.vel;while(s>0&&P.fase==='oleada'){const h=Math.min(s,.05);P.paso(h);s-=h}
 }
 paso(h){
  const P=this;
  P.spT-=h;if(P.cola.length&&P.spT<=0){P.nuevo(P.cola.shift());P.spT=1.15}
  P.enemigos.forEach(e=>{
   const frena=P.torres.some(t=>t.tipo==='luz'&&t.l===e.l);
   e.y+=e.v*(frena?.55:1)*h;e.c.y=e.y;
   if(e.y>=MURO){e.dead=true;P.muro-=e.tipo==='tanque'?2:1;sfx.bad();P.cameras.main.shake(120,.008);P.float(e.c.x,MURO-14,'-'+(e.tipo==='tanque'?2:1),'#ff8a7a');e.c.destroy()}});
  P.enemigos=P.enemigos.filter(e=>!e.dead);
  P.torres.forEach(t=>{
   t.cd-=h;if(t.cd>0)return;
   if(t.tipo==='ataque'){
    let m=null;P.enemigos.forEach(e=>{if(e.l===t.l&&e.y>TOP+16&&(!m||e.y>m.y))m=e});
    if(m){t.cd=1;m.hp-=t.p.dmg;t.im.setScale(.7);P.tweens.add({targets:t.im,scale:.6,duration:120});
     const ln=P.add.rectangle(LX[t.l],(t.im.y+m.y)/2,3,Math.abs(t.im.y-m.y),0xf2b632).setDepth(6);P.tweens.add({targets:ln,alpha:0,duration:160,onComplete:()=>ln.destroy()});
     m.bar.width=m.w*Math.max(0,m.hp)/m.max;
     if(m.hp<=0){m.dead=true;P.luz+=4;P.muertos++;P.burst(m.c.x,m.y);m.c.destroy();P.upd()}}else t.cd=.15}
   else if(t.tipo==='sanar'){t.cd=8;if(P.muro<10){P.muro++;P.float(LX[t.l],MURO-14,'+1','#3fd1b0');sfx.heal()}}
   else t.cd=1});
  P.enemigos=P.enemigos.filter(e=>!e.dead);P.upd();
  if(P.muro<=0){P.terminar(false);return}
  if(!P.cola.length&&!P.enemigos.length)P.finOleada()
 }
 burst(x,y){for(let i=0;i<8;i++){const r=this.add.rectangle(x,y,5,5,0xf2b632).setDepth(8);this.tweens.add({targets:r,x:x+Phaser.Math.Between(-30,30),y:y+Phaser.Math.Between(-30,30),alpha:0,duration:350,onComplete:()=>r.destroy()})}}
 float(x,y,s,c){const f=T(this,x,y,s,{fontSize:'10px',color:c}).setDepth(20);this.tweens.add({targets:f,y:y-30,alpha:0,duration:700,onComplete:()=>f.destroy()})}
 finOleada(){
  const P=this;P.fase='pregunta';
  if(P.wave>=OLEADAS-1){P.terminar(true);return}
  P.time.delayedCall(500,()=>P.pregunta())
 }
 // Pregunta entre oleadas: acertar da Luz y repara 1 de muro; fallar daña el muro (no lo derriba)
 pregunta(){
  const P=this,q=P.pozo.pop()||null;
  if(!q){P.siguiente();return}
  const c=P.ovl=P.add.container(0,0).setDepth(40),it=[];
  it.push(P.add.rectangle(180,320,360,640,0x0d0a1c,.96).setInteractive());
  it.push(P.add.rectangle(180,320,340,520,0x251d44).setStrokeStyle(4,0xf2b632));
  it.push(T(P,180,88,'OLEADA '+(P.wave+1)+' SUPERADA',{fontSize:'10px',color:'#f2b632'}));
  it.push(T(P,180,112,'Responde para reforzar el muro (+25 LUZ y +1 de muro)',{fontSize:'7px',color:'#c9b98f',wordWrap:{width:310}}));
  const a=T(P,180,170,q.a,{fontSize:fz(8),wordWrap:{width:310},lineSpacing:5});it.push(a);
  const op=Phaser.Utils.Array.Shuffle([q.ok].concat(q.bad)).slice(0,4);let hecho=false;
  const res=T(P,180,470,'',{fontSize:'7px',wordWrap:{width:310},lineSpacing:5}),bt=[];it.push(res);
  op.forEach((o,i)=>{const b=btn(P,180,250+i*50,310,44,o,0x2e2552,()=>{
   if(hecho)return;hecho=true;P.stopHint=0;
   if(o===q.ok){b.color(0x1f6b57);P.luz+=25;P.muro=Math.min(10,P.muro+1);sfx.ok();res.setText('Correcto · '+q.ex).setColor('#3fd1b0')}
   else{b.color(0x7a2d2d);const g=bt.find(x=>x.ref===q.ok);if(g)g.b.color(0x1f6b57);P.muro=Math.max(1,P.muro-1);sfx.bad();res.setText('Revisa '+q.ref+': '+q.ex).setColor('#ff8a7a')}
   P.upd();cont.show(true)},fz(8));b.ref=o;bt.push({b,ref:o});it.push(b.r,b.t)});
  const cont=btn(P,180,548,200,34,'SEGUIR',0xf2b632,()=>{c.destroy();P.ovl=null;P.siguiente()},'9px');cont.t.setColor('#1b1630');cont.show(false);it.push(cont.r,cont.t);
  c.add(it)
 }
 siguiente(){
  const P=this;P.wave++;P.fase='colocar';P.go.set('EMPEZAR OLEADA '+(P.wave+1));P.go.show(true);P.upd();P.bandeja();P.msg('Refuerza tu defensa con la Luz que ganaste y empieza la siguiente oleada.')
 }
 terminar(win){
  const P=this;if(P.fin)return;P.fin=true;P.fase='fin';
  let mejor=0;try{mejor=+localStorage.getItem('pgd')||0;const v=win?OLEADAS:P.wave;if(v>mejor){mejor=v;localStorage.setItem('pgd',v)}}catch(e){}
  win?sfx.win():sfx.lose();
  const c=P.add.container(0,0).setDepth(50);
  c.add([P.add.rectangle(180,320,360,640,0x1b1630,.92).setInteractive(),
   T(P,180,200,win?'¡SION DEFENDIDA!':'EL MURO CAYÓ',{fontSize:'14px',color:win?'#f2b632':'#ff8a7a'}),
   T(P,180,300,(win?'Resististe las '+OLEADAS+' oleadas.':'Caíste en la oleada '+(P.wave+1)+'.')+'\nMentiras derribadas: '+P.muertos+'\nMuro: '+Math.max(0,P.muro)+'/10\nMejor marca: '+mejor+'/'+OLEADAS+' oleadas',{fontSize:'9px',lineSpacing:8})]);
  const b=btn(P,180,460,260,44,'VOLVER AL INICIO',0xf2b632,()=>P.scene.start('Inicio'),'9px');b.t.setColor('#1b1630');c.add([b.r,b.t]);
  const o=btn(P,180,516,260,40,win?'DEFENDER OTRA VEZ':'REINTENTAR',0x251d44,()=>P.scene.start('Defensa'),'9px');c.add([o.r,o.t])
 }
}
