// Migrado de prototipo/js/escenas/batalla.js (módulo ES). No cambia la lógica del juego.
import Phaser from 'phaser'
import {BIBLIOTECA,ETQ,H,JK,R,W,music,sfx,silenciado,silenciar} from '../base.js'
import {HEROES,unlocked} from '../personajes.js'
import {AJ,COL,PG,T,btn,fz,guardarProg,stars} from '../ui.js'
import {BARRIO,SPK,mkSion} from './sion.js'
import {crearExamen} from './examen.js'
import {fiestaJesus,jesusVictoria} from '../jesus_ui.js'
// Escena Batalla: los 5 retos de un nivel contra su jefe.
export class Batalla extends Phaser.Scene{
 constructor(){super('Batalla')}
 init(d){this.d0=d;this.H=d.hero;this.st=d.level||0;this.lv=this.st;this.bi=d.b||0;this.LB=d.exam&&d.exam.libro||d.libro||'creencias';this.B=d.exam?d.exam:BIBLIOTECA[this.LB][this.bi];this.TI=this.B.tiers;this.Q=this.B.Q;this.studio=!!d.studio;this.EX=d.exam||null;if(this.EX){this.B=this.EX;this.TI=this.B.tiers;this.Q=this.B.Q}}
 tex(t){return this.EX?this.TI[t].tex:JK(this.LB,this.bi,t)}
 create(){
  const P=this,d0=P.d0;stars(P);
  P.add.rectangle(W/2,348,W,2,0x4a3f78);
  P.hero=P.add.image(180,296,P.H.k);
  P.enemy=P.add.image(180,132,P.tex(0)).setScale(0);
  P.tweens.add({targets:P.hero,y:292,duration:600,yoyo:true,repeat:-1});
  P.tweens.add({targets:P.enemy,scale:1,duration:600,ease:'Back.easeOut',onComplete:()=>P.tweens.add({targets:P.enemy,y:126,duration:800,yoyo:true,repeat:-1})});
  T(P,6,12,P.EX?(P.LB==='todos'?'EL GRAN JUICIO':'EL JUICIO FINAL'):(ETQ[P.LB]||'unidad').toUpperCase()+' '+(P.bi+1)+' · '+P.B.n,{fontSize:'7px'}).setOrigin(0,.5);
  btn(P,310,12,80,20,silenciado()?'SON: NO':'SON: SI',0x251d44,o=>{silenciar(!silenciado());o.set(silenciado()?'SON: NO':'SON: SI');music(!silenciado(),P.LB)},'8px');
  P.tierT=T(P,180,30,'',{fontSize:'8px',color:'#f2b632'});
  P.ename=T(P,180,45,'',{fontSize:'8px',color:'#ff8a7a'});
  P.ename.setInteractive({useHandCursor:true}).on('pointerdown',()=>P.bossInfo());
  P.enemy.setInteractive({useHandCursor:true}).on('pointerdown',()=>P.bossInfo());
  P.add.rectangle(180,60,244,14,0x251d44).setStrokeStyle(3,0x4a3f78);
  P.ebar=P.add.rectangle(60,60,240,10,0xff8a7a).setOrigin(0,.5);
  P.trail=[];for(let i=0;i<5;i++)P.trail.push(P.add.rectangle(120+i*30,78,22,12,0x4a3f78));
  P.speech=T(P,180,214,'',{fontSize:fz(8),color:'#ff8a7a',wordWrap:{width:330},lineSpacing:5});
  P.msgT=T(P,180,356,'',{fontSize:'8px',wordWrap:{width:340},lineSpacing:4});
  P.streakT=T(P,322,78,'',{fontSize:'8px',color:'#f2b632'});
  P.btns=[0,1,2,3].map(i=>btn(P,180,392+i*46,314,40,'',0x2e2552,o=>P.answer(o),fz(8)));
  P.hintB=btn(P,45,586,82,40,'',0x251d44,()=>P.hint(false),'8px');
  P.prayB=btn(P,135,586,82,40,'ORAR +1',0x251d44,()=>P.pray(),'8px');
  P.abB=btn(P,225,586,82,40,P.H.ab,0x2e2552,()=>P.ability(),'8px');
  P.readB=btn(P,315,586,82,40,'LEER PERGAMINO',0x2d4f9c,()=>P.readP(),'8px');
  P.hearts=[0,1,2,3,4].map(i=>P.add.rectangle(22+i*18,628,12,12,0xff8a7a));
  P.coinT=T(P,276,628,'',{fontSize:'8px',color:'#f2b632'});
  Object.assign(P,{ovl:null,exArr:null,salta:null,cq:null,cqn:-1,dodN:-1,ttw:null,tbar:null,errors:0,fails:0,hintsUsed:false,second:false,guard:false,luzx:false,hp:5,coins:20,n:P.st*5,streak:0,hinted:false,healed:false,abUsed:false,power:false,shield:false,lock:true});
  const bo=d0.bono;
  if(bo){P.coins+=bo.luz||0;P.hp=Math.max(1,P.hp+(bo.hp||0));if(bo.escudo)P.shield=true;if(bo.golpe)P.streak=2;
   if(bo.txt)P.time.delayedCall(300,()=>P.float(180,300,bo.txt,'#f2b632','10px'))}
  P.tierSetup();P.time.delayedCall(1000,()=>P.ask())
 }
 tier(){return Math.floor(this.n/5)}
 tierSetup(){
  const P=this,t=this.TI[P.tier()];
  P.ehp=5;P.hc=t.hc;P.ename.setText(t.e+' [?]');P.enemy.setTexture(P.tex(P.tier()));
  P.healed=false;P.abUsed=false;P.second=false;P.guard=false;P.luzx=false;P.prayB.t.setAlpha(1);P.abB.t.setAlpha(1);P.abB.r.setAlpha(1);
  P.hintB.set('PISTA -'+P.hc);P.upd();
  const a=T(P,180,222,t.n,{fontSize:'12px',color:'#f2b632'}).setDepth(25).setAlpha(0),b=T(P,180,246,t.s,{fontSize:'8px'}).setDepth(25).setAlpha(0);
  P.tweens.add({targets:[a,b],alpha:1,duration:300,hold:1300,yoyo:true,onComplete:()=>{a.destroy();b.destroy()}})
 }
 // Reto actual. Algunas preguntas de opción se juegan como «relámpago» (verdadero o falso con tiempo):
 // se muestra la pregunta con UNA respuesta propuesta (la buena o una mala) y se decide SÍ o NO.
 cur(){
  const P=this;if(P.cq&&P.cqn===P.n)return P.cq;
  const q=P.Q[P.n];P.cqn=P.n;P.cq=q;
  if(q&&q.bad&&q.t!=='orden'&&q.t!=='unir'&&q.t!=='completa'&&q.t!=='quien'&&P.esRelampago()){
   const buena=Math.random()<.5,o=buena?q.ok:Phaser.Utils.Array.GetRandom(q.bad);
   P.cq=Object.assign({},q,{t:'vf',a:q.a+'\n\n«'+o+'»\n¿Es la respuesta correcta?',ok:buena?'SÍ':'NO',bad:[buena?'NO':'SÍ']})}
  return P.cq}
 esRelampago(){const i=this.n%5;return this.tier()<2?i===2:(i===1||i===3)}
 // Embestida: antes de algunos retos el jefe lanza proyectiles por 3 carriles y hay que esquivarlos
 embiste(){const i=this.n%5,t=this.tier();return !AJ.noesq&&((t>=1&&i===4)||(t===3&&i===2))}
 esquiva(fin){
  const P=this,X=[70,180,290],ob=[];let lane=1,hits=0;P.lock=true;P.dodN=P.n;P.speech.setText('');
  P.btns.forEach(b=>{b.show(false);b.dis=true});P.stopT();
  P.msg('¡EMBESTIDA! Toca izquierda, centro o derecha para esquivar','#ff8a7a');sfx.boom();P.cameras.main.shake(200,.01);
  const mover=l=>{lane=Phaser.Math.Clamp(l,0,2);P.tweens.add({targets:P.hero,x:X[lane],duration:90})};
  X.forEach((x,i)=>{const z=P.add.rectangle(x,470,116,260,0xffffff,.05).setStrokeStyle(2,0x4a3f78).setDepth(30).setInteractive();z.on('pointerdown',()=>mover(i));ob.push(z);
   ob.push(T(P,x,470,['<','·','>'][i],{fontSize:'20px',color:'#4a3f78'}).setDepth(31))});
  const kl=()=>mover(lane-1),kr=()=>mover(lane+1);
  if(P.input.keyboard){P.input.keyboard.on('keydown-LEFT',kl);P.input.keyboard.on('keydown-RIGHT',kr)}
  const W4=4,PASO=850,INI=700;
  for(let w=0;w<W4;w++)P.time.delayedCall(INI+w*PASO,()=>{
   const safe=Phaser.Math.Between(0,2);
   [0,1,2].filter(l=>l!==safe).forEach(l=>{
    const p=P.add.rectangle(X[l],150,22,22,0xff8a7a).setDepth(12).setAngle(45);ob.push(p);
    P.tweens.add({targets:p,y:P.hero.y-6,duration:650,onComplete:()=>{
     if(lane===l){hits++;P.flash(P.hero,0xff8a7a);P.cameras.main.shake(140,.012);
      if(P.shield){P.shield=false;sfx.heal();P.float(P.hero.x,P.hero.y-44,'¡BLOQUEO!','#7fb7ff','10px')}
      else{sfx.hit();if(!P.studio)P.hp--;P.float(P.hero.x,P.hero.y-44,'-1','#ff8a7a');P.upd()}}
     p.destroy()}})})});
  P.time.delayedCall(INI+(W4-1)*PASO+900,()=>{
   ob.forEach(o=>o.destroy());if(P.input.keyboard){P.input.keyboard.off('keydown-LEFT',kl);P.input.keyboard.off('keydown-RIGHT',kr)}
   P.tweens.add({targets:P.hero,x:180,duration:150});
   if(P.hp<=0){P.end(false);return}
   if(!hits){P.streak=Math.max(P.streak,2);sfx.up();P.ring(180,296,0xf2b632);P.msg('¡Esquivaste todo! Tu próximo acierto es crítico','#f2b632')}
   else P.msg('Te alcanzaron '+hits+' vez'+(hits>1?'es':''),'#ff8a7a');
   P.upd();P.time.delayedCall(1300,fin)})
 }
 // Cuenta atrás de los retos relámpago
 startT(ms){
  const P=this;P.stopT();
  P.tbar=P.add.rectangle(30,368,300,3,0xf2b632).setOrigin(0,.5);
  P.ttw=P.tweens.add({targets:P.tbar,scaleX:0,duration:ms,onComplete:()=>P.tiempo()})}
 stopT(){const P=this;if(P.ttw){P.ttw.remove();P.ttw=null}if(P.tbar){P.tbar.destroy();P.tbar=null}}
 tiempo(){
  const P=this,q=P.cur();P.ttw=null;if(P.lock)return;
  P.lock=true;const c=P.btns.find(x=>x.ref===q.ok);if(c)c.color(COL.ok);P.msg('¡Se acabó el tiempo!','#ff8a7a');P.wrong()}
 upd(){const P=this,t=P.tier();P.ebar.width=240*(P.ehp/5);P.hearts.forEach((h,i)=>h.setAlpha(i<P.hp?1:.15));P.coinT.setText('LUZ '+P.coins);P.streakT.setText(P.streak>0?'RACHA x'+P.streak:'');
  P.tierT.setText(this.TI[Math.min(t,3)].n+'  '+Math.min(P.n%5+1,5)+'/5'+(P.EX&&P.Q[Math.min(P.n,19)]?' · '+(P.Q[Math.min(P.n,19)].lb==='cc'?'CAMINO CAP. ':P.Q[Math.min(P.n,19)].lb==='dtg'?'DESEADO CAP. ':(ETQ[P.Q[Math.min(P.n,19)].lb||P.LB]||'unidad').toUpperCase()+' ')+P.Q[Math.min(P.n,19)].cn:''));
  P.trail.forEach((s,i)=>{const m=P.EX?P.n%5:P.n-P.lv*5;s.setFillStyle(i<m?0x3fd1b0:(i===m?0xf2b632:0x4a3f78))})}
 msg(t,c){this.msgT.setText(t).setColor(c||'#f4e4bc')}
 flash(o,c){o.setTintFill(c||0xffffff);this.time.delayedCall(90,()=>o.clearTint())}
 float(x,y,s,c,sz){const f=T(this,x,y,s,{fontSize:sz||'14px',color:c}).setDepth(20);this.tweens.add({targets:f,y:y-40,alpha:0,duration:800,onComplete:()=>f.destroy()})}
 burst(x,y,cols,n,spd){const P=this;for(let i=0;i<n;i++){const s=R(4,9),r=P.add.rectangle(x,y,s,s,Phaser.Utils.Array.GetRandom(cols)).setDepth(15);
  P.tweens.add({targets:r,x:x+R(-spd,spd),y:y+R(-spd,spd),alpha:0,angle:R(-180,180),duration:R(300,600),onComplete:()=>r.destroy()})}}
 shatter(x,y,n,cols,big){const P=this;for(let i=0;i<n;i++){const s=R(6,big?20:12),r=P.add.rectangle(x+R(-30,30),y+R(-20,20),s,s,Phaser.Utils.Array.GetRandom(cols)).setDepth(15);
  P.tweens.add({targets:r,x:r.x+R(-170,170),y:r.y+R(-120,200),angle:R(-360,360),alpha:0,duration:R(600,1100),ease:'Quad.easeOut',onComplete:()=>r.destroy()})}}
 ring(x,y,c){const r=this.add.circle(x,y,10).setStrokeStyle(4,c).setFillStyle(c,0).setDepth(15);this.tweens.add({targets:r,scale:11,alpha:0,duration:700,onComplete:()=>r.destroy()})}
 // «Unir pares»: enunciado + lista de los elementos de la izquierda; el marcado con > es el que toca unir
 unirTxt(q,pos){return q.a+'\n\n'+q.pares.map((x,i)=>(i<pos?'OK ':i===pos?'> ':'   ')+x[0]).join('\n')}
 ask(){
  const P=this;
  if(P.embiste()&&P.dodN!==P.n){P.esquiva(()=>P.ask());return}
  const q=P.cur();
  P.cierraExpl();P.speech.setText(q.t==='unir'?P.unirTxt(q,0):q.a);P.hintB.set(P.fails>=2?'PISTA GRATIS':'PISTA -'+P.hc);P.msg(q.t==='vf'?'RELÁMPAGO: ¿sí o no? ¡Rápido!':q.t==='unir'?'Toca lo que corresponde al marcado con >':q.t==='orden'?'Toca los pasos en el orden correcto':q.t==='completa'?'Completa el versículo: elige lo que falta':q.t==='quien'?'¿Quién habla? Elige a la persona':'Elige la mejor respuesta');P.hinted=false;P.lock=false;P.pos=0;P.read=false;
  const o=q.t==='vf'?['SÍ','NO']:Phaser.Utils.Array.Shuffle((q.t==='orden'||q.t==='unir')?q.seq.slice():[q.ok].concat(q.bad));
  P.btns.forEach((b,i)=>{const v=i<o.length;b.show(v);b.dis=!v;b.ref=v?o[i]:null;if(v){b.set(o[i]);b.color(0x2e2552);b.t.setAlpha(1)}});
  if(q.t==='vf')P.startT(9000);else P.stopT();
  P.tweens.add({targets:P.enemy,scale:P.enemy.scale*1.1,duration:140,yoyo:true})
 }
 answer(b){
  const P=this,q=P.cur();if(P.lock||b.dis)return;sfx.click();P.stopT();
  if((q.t==='orden'||q.t==='unir')){
   if(b.ref===q.seq[P.pos]){b.dis=true;b.color(COL.ok);P.pos++;b.set(q.t==='unir'?'OK '+b.ref:P.pos+'. '+b.ref);if(q.t==='unir')P.speech.setText(P.unirTxt(q,P.pos));
    if(P.pos<q.seq.length){P.msg('Bien, sigue...');return}
    P.lock=true;P.right()}
   else if(P.second){P.second=false;b.color(COL.mal);P.msg('Segunda chance: sigue, ese paso no era','#7fb7ff')}
   else{P.lock=true;b.color(COL.mal);if(AJ.dalto)b.set('X '+b.ref);P.wrong()}
   return}
  if(P.second&&b.ref!==q.ok){P.second=false;b.dis=true;b.color(COL.mal);b.t.setAlpha(.4);if(AJ.dalto)b.set('X '+b.ref);P.msg('Segunda chance: elige otra respuesta','#7fb7ff');return}
  P.lock=true;
  if(b.ref===q.ok){b.color(COL.ok);if(AJ.dalto)b.set('OK '+b.ref);P.right()}
  else{b.color(COL.mal);if(AJ.dalto)b.set('X '+b.ref);const c=P.btns.find(x=>x.ref===q.ok);if(c){c.color(COL.ok);if(AJ.dalto)c.set('OK '+c.ref)}P.wrong()}
 }
 right(){
  const P=this,q=P.cur();sfx.ok();P.expl(true,q);
  let crit=false;P.streak++;if(P.streak>=3){crit=true;P.streak=0}
  P.coins+=(P.read?2:0)+(P.luzx?3:0);P.fails=0;
  if(crit){P.coins+=10;P.upd()}
  P.attack(crit)
 }
 wrong(){
  const P=this,q=P.cur();sfx.bad();P.streak=0;P.fails=(P.fails||0)+1;if(P.guard){P.guard=false}else P.errors=(P.errors||0)+1;if(P.fails>=2)P.hintB.set('PISTA GRATIS');P.upd();P.expl(false,q);P.enemyHit()
 }
 attack(crit){
  const P=this;
  P.tweens.add({targets:P.hero,y:P.hero.y-26,duration:120,yoyo:true});
  const pr=P.add.rectangle(P.hero.x,P.hero.y-30,crit?18:10,crit?18:10,crit?0xffffff:0xf2b632);
  P.tweens.add({targets:pr,x:P.enemy.x,y:P.enemy.y,duration:260,onComplete:()=>{
   pr.destroy();sfx.hit();P.flash(P.enemy);P.cameras.main.shake(120,.01);
   P.burst(P.enemy.x,P.enemy.y,[0xf2b632,0xffffff,0x3fd1b0],crit?24:10,crit?110:60);
   if(crit){sfx.crit();P.cameras.main.flash(160,255,220,120);P.ring(P.enemy.x,P.enemy.y,0xf2b632);P.float(P.enemy.x,P.enemy.y-60,'¡CRÍTICO! +10 LUZ','#ffffff','10px')}
   P.float(P.enemy.x,P.enemy.y-34,'-1','#f2b632');
   P.n++;P.ehp=P.n%5===0?0:5-(P.n%5);P.upd();
   P.espera(2000,()=>{if(P.n%5===0){if(P.EX?P.n>=20:P.lv===3)P.bossDown();else if(P.EX)P.tierUp();else P.levelDone()}else P.ask()})
  }})
 }
 // Explicación tras responder: una tarjeta cubre las respuestas (ahí cabe el texto completo)
 expl(ok,q){
  const P=this;P.cierraExpl();const col=ok?0x3fd1b0:0xff8a7a,css=ok?'#3fd1b0':'#ff8a7a';
  const r=P.add.rectangle(180,466,336,190,0x161029,.98).setStrokeStyle(3,col).setDepth(12).setInteractive();
  const h=T(P,180,388,ok?'¡CORRECTO!':'REVISA ESTO',{fontSize:'9px',color:css}).setDepth(13);
  const rf=T(P,180,402,q.ref||'',{fontSize:'7px',color:'#c9b98f',wordWrap:{width:316}}).setOrigin(.5,0).setDepth(13);
  const by=402+(rf.height-rf.padding.top)+8;
  const cor=q.t==='unir'?'\n\n'+q.pares.map(x=>x[0]+' = '+x[1]).join('\n'):ok||q.t==='orden'?'':'\n\nRespuesta correcta:\n'+q.ok;
  const bd=T(P,180,by,(q.ex||'')+cor,{fontSize:fz(8),color:'#f4e4bc',wordWrap:{width:316},lineSpacing:5}).setOrigin(.5,0).setDepth(13);
  let fs=AJ.letra?10:8;while(by+bd.height-bd.padding.top>538&&fs>6){fs--;bd.setFontSize(fs+'px')}
  const tp=T(P,180,550,'TOCA PARA SEGUIR',{fontSize:'6px',color:'#a79bd6'}).setDepth(13);
  r.on('pointerdown',()=>{if(P.salta)P.salta()});P.exArr=[r,h,rf,bd,tp]
 }
 cierraExpl(){const P=this;if(P.exArr){P.exArr.forEach(o=>o.destroy());P.exArr=null}P.salta=null}
 // Espera tras responder: lo bastante para leer la explicación (hasta 7 s); tocar la tarjeta la salta
 espera(base,fn){
  const P=this,q=P.cur(),t0=Date.now();let hecho=false;
  const go=()=>{if(hecho)return;hecho=true;P.cierraExpl();fn()};
  P.time.delayedCall(Math.max(base,Math.min(7000,1800+((q&&q.ex)||'').length*20)),go);
  P.salta=()=>{if(Date.now()-t0>900)go()}
 }
 enemyHit(){
  const P=this;
  P.tweens.add({targets:P.enemy,y:P.enemy.y+40,duration:140,yoyo:true,onComplete:()=>{
   if(P.shield){P.shield=false;sfx.heal();P.flash(P.hero,0x3f8fd1);P.ring(P.hero.x,P.hero.y,0x3f8fd1);P.float(P.hero.x,P.hero.y-44,'¡BLOQUEO!','#7fb7ff','10px');P.espera(2600,()=>P.ask());return}
   sfx.hit();P.cameras.main.shake(160,.015);P.flash(P.hero,0xff8a7a);if(!P.studio)P.hp--;P.upd();
   P.float(P.hero.x,P.hero.y-44,'-1','#ff8a7a');
   if(P.hp<=0)P.time.delayedCall(900,()=>P.end(false));else P.espera(2600,()=>P.ask())
  }})
 }
 tierUp(){
  const P=this,e=P.enemy;sfx.boom();P.speech.setText('');
  P.cameras.main.shake(300,.02);P.cameras.main.flash(200,255,255,255);
  P.shatter(e.x,e.y,32,[0x5b3a8c,0xff8a7a,0xffffff],0);P.ring(e.x,e.y,0xff8a7a);
  e.setVisible(false);P.hp=Math.min(5,P.hp+2);P.upd();P.msg('Nivel superado · +2 vidas · habilidades renovadas','#f2b632');
  P.time.delayedCall(1100,()=>{P.tierSetup();sfx.up();e.setVisible(true).setScale(0);
   P.tweens.add({targets:e,scale:1+P.tier()*.12,duration:500,ease:'Back.easeOut',onComplete:()=>P.time.delayedCall(1300,()=>P.ask())})})
 }
 bossDown(){
  const P=this,e=P.enemy;P.lock=true;music(false);P.speech.setText('');
  P.tweens.timeScale=.35;P.time.timeScale=.35;sfx.boom();
  P.cameras.main.flash(300,255,255,255);P.cameras.main.shake(800,.025);
  P.shatter(e.x,e.y,70,[0x5b3a8c,0xff8a7a,0xf2b632,0xffffff],1);
  P.ring(e.x,e.y,0xffffff);P.ring(e.x,e.y,0xf2b632);P.time.delayedCall(300,()=>P.ring(e.x,e.y,0xff8a7a));
  e.setVisible(false);P.ename.setText('¡DERROTADA!').setColor('#f2b632');P.msg('','#fff');
  P.time.delayedCall(650,()=>{P.tweens.timeScale=1;P.time.timeScale=1;P.end(true)})
 }
 hint(free){
  const P=this,q=P.cur();free=free||P.fails>=2;if(P.lock||P.hinted)return false;
  if(!free&&P.coins<P.hc){P.msg('No tienes Luz suficiente','#ff8a7a');return false}
  const t=(q.t==='orden'||q.t==='unir')?P.btns.find(b=>b.ref===q.seq[P.pos]&&!b.dis):P.btns.find(b=>b.ref!==q.ok&&!b.dis);
  if(!t)return false;
  if((q.t==='orden'||q.t==='unir'))t.color(0x2d4f9c);else{t.dis=true;t.color(0x1b1630);t.t.setAlpha(.3)}
  if(!free)P.coins-=P.hc;P.hinted=true;P.hintsUsed=true;sfx.click();P.msg('Pista usada','#a79bd6');P.upd();return true
 }
 bossInfo(){
  const P=this,t=P.TI[P.tier()];if(P.ovl||P.ehp<=0)return;
  const c=P.ovl=P.add.container(0,0).setDepth(40);
  const bg=P.add.rectangle(W/2,H/2,W,H,0x000000,.93).setInteractive();
  const pa=P.add.rectangle(180,280,320,380,0xf4e4bc).setStrokeStyle(4,0x8a5a2b);
  const im=P.add.image(180,142,P.tex(P.tier()));im.setScale(Math.min(.8,100/im.height));
  const t1=T(P,180,204,'JEFE · '+t.e,{fontSize:'9px',color:'#8a2b2b',wordWrap:{width:290}});
  const t2=T(P,180,236,t.ef||'',{fontSize:'8px',color:'#1b1630',wordWrap:{width:290},lineSpacing:6}).setOrigin(.5,0);
  const cb=btn(P,180,436,160,40,'CERRAR',0x1b1630,()=>{c.destroy();P.ovl=null});
  c.add([bg,pa,im,t1,t2,cb.r,cb.t]);sfx.click()
 }
 readP(){
  const P=this,q=P.cur();if(P.lock||P.ovl)return;
  if(q.p)P.read=true;
  if(P.ttw)P.ttw.pause();
  const c=P.ovl=P.add.container(0,0).setDepth(40);
  const bg=P.add.rectangle(W/2,H/2,W,H,0x000000,.93).setInteractive();
  const pa=P.add.rectangle(180,296,330,452,0xf4e4bc).setStrokeStyle(4,0x8a5a2b);
  const t1=T(P,180,92,'PERGAMINO · '+q.ref,{fontSize:'8px',color:'#6b4a2b',wordWrap:{width:296},lineSpacing:4});
  // El texto se reparte en páginas de unos 520 caracteres (380 con letra grande); corta en palabras
  const PAGMAX=AJ.letra?380:520;
  const txt=q.p||'Este reto no tiene pergamino. Razona con lo que ya investigaste.',pg=[];
  let cur='';txt.split(/(\s+)/).forEach(w=>{if((cur+w).length>PAGMAX&&cur.trim()){pg.push(cur.trim());cur=w.trim()?w:''}else cur+=w});if(cur.trim())pg.push(cur.trim());
  P.pgi=0;
  const t2=T(P,180,118,'',{fontSize:fz(8),color:'#1b1630',wordWrap:{width:296},lineSpacing:6,align:'left'}).setOrigin(.5,0);
  const lab=T(P,180,462,'',{fontSize:'7px',color:'#6b4a2b'});
  const t3=T(P,180,430,q.r?'Reina-Valera 1909 (dominio público). Leer antes de responder da +2 Luz.':'Paráfrasis de prueba. Leer antes de responder da +2 Luz.',{fontSize:'7px',color:'#6b4a2b',wordWrap:{width:296},lineSpacing:4});
  const show=()=>{t2.setText(pg[P.pgi]||'');lab.setText(pg.length>1?'PÁGINA '+(P.pgi+1)+' / '+pg.length:'');
   pv.show(pg.length>1);nx.show(pg.length>1);pv.r.setAlpha(P.pgi>0?1:.35);nx.r.setAlpha(P.pgi<pg.length-1?1:.35)};
  const pv=btn(P,60,462,56,22,'<',0x251d44,()=>{if(P.pgi>0){P.pgi--;sfx.click();show()}},'9px');
  const nx=btn(P,300,462,56,22,'>',0x251d44,()=>{if(P.pgi<pg.length-1){P.pgi++;sfx.click();show()}},'9px');
  const cb=btn(P,180,496,160,34,'CERRAR',0x1b1630,()=>{c.destroy();P.ovl=null;if(P.ttw)P.ttw.resume()});
  c.add([bg,pa,t1,t2,t3,lab,pv.r,pv.t,nx.r,nx.t,cb.r,cb.t]);show();sfx.click()
 }
 ability(){
  const P=this;if(P.abUsed||P.lock)return;const k=P.H.t;
  if(k==='pista'){if(!P.hint(true))return}
  else if(k==='doble'){const q=P.cur();
   if((q.t==='orden'||q.t==='unir')){if(!P.hint(true))return}
   else{const malas=P.btns.filter(b=>b.ref!==q.ok&&!b.dis);if(!malas.length)return;
    Phaser.Utils.Array.Shuffle(malas).slice(0,2).forEach(t=>{t.dis=true;t.color(0x1b1630);t.t.setAlpha(.3)});P.hinted=true;P.hintsUsed=true;P.msg('Dos respuestas descartadas','#a79bd6')}}
  else if(k==='golpe'){P.streak=Math.max(P.streak,2);P.upd();P.msg('¡Golpe fuerte! Tu próximo acierto es crítico: +10 de Luz','#f2b632');P.ring(P.hero.x,P.hero.y,0xf2b632)}
  else if(k==='segunda'){P.second=true;P.msg('Segunda chance: si fallas esta pregunta, vuelves a elegir','#7fb7ff');P.ring(P.hero.x,P.hero.y,0x7fb7ff)}
  else if(k==='estrella'){P.guard=true;P.msg('Estrella segura: tu primer error de este nivel no cuenta','#f2b632');P.ring(P.hero.x,P.hero.y,0xf2b632)}
  else if(k==='abierto'){P.readP();if(!P.ovl)return}
  else if(k==='luzx'){P.luzx=true;P.msg('¡Luz extra! Cada acierto da +3 de Luz en este nivel','#f2b632');P.ring(P.hero.x,P.hero.y,0xf2b632)}
  else if(k==='paz'){P.shield=true;if(P.hp<5){P.hp++;P.upd()}P.msg('«Mi paz os doy»: cubre tu próximo error y recuperas 1 vida','#7fb7ff');P.ring(P.hero.x,P.hero.y,0xf4e4bc);P.ring(P.hero.x,P.hero.y,0x3fd1b0)}
  else{P.shield=true;P.msg('¡Escudo listo! Cubre tu próximo error','#7fb7ff');P.ring(P.hero.x,P.hero.y,0x3f8fd1)}
  sfx.up();P.abUsed=true;P.abB.t.setAlpha(.3);P.abB.r.setAlpha(.5)
 }
 pray(){
  const P=this;if(P.lock||P.healed||P.hp>=5)return;
  P.healed=true;P.hp++;sfx.heal();P.ring(P.hero.x,P.hero.y,0x3fd1b0);P.upd();P.msg('Recuperas 1 vida','#3fd1b0');P.prayB.t.setAlpha(.3)
 }
 levelDone(){
  const P=this,e=P.enemy,t=P.TI[P.lv];sfx.boom();P.speech.setText('');
  if(t.tr){ // jefe que se transforma (ej. Saulo -> Pablo): no se destruye
   P.cameras.main.flash(400,255,255,255);P.ring(e.x,e.y,0xf2b632);P.burst(e.x,e.y,[0xf2b632,0xffffff],30,90);
   e.setTexture(JK(P.LB,P.bi,P.lv)+'t');sfx.heal();
   P.ename.setText('¡TRANSFORMADO!').setColor('#f2b632');P.msg(t.tr,'#f2b632');
   P.time.delayedCall(3200,()=>P.end(true));return
  }
  P.cameras.main.shake(300,.02);P.cameras.main.flash(200,255,255,255);
  P.shatter(e.x,e.y,50,[0x5b3a8c,0xff8a7a,0xf2b632,0xffffff],1);P.ring(e.x,e.y,0xffffff);
  e.setVisible(false);P.ename.setText('¡DERROTADO!').setColor('#f2b632');P.msg('','#fff');
  P.time.delayedCall(1200,()=>P.end(true))
 }
 end(win){
  const P=this;P.cierraExpl();const full=P.EX||P.lv===3,st=Math.max(1,5-(P.errors||0)-(P.hintsUsed?1:0)),prm=P.EX?{hero:P.H,studio:P.studio,exam:1,libro:P.LB}:{hero:P.H,libro:P.LB,b:P.bi,studio:P.studio,level:P.lv};
  P.lock=true;music(false);win?sfx.win():sfx.lose();
  const had=HEROES.filter(unlocked),pAntes=((PG(P.LB)[P.bi]||[])[3]||0)>0;
  if(win&&P.EX){P.coins+=30;try{const k='pgx'+(P.LB==='creencias'?'':'_'+P.LB),v=Math.max(st,+localStorage.getItem(k)||0);localStorage.setItem(k,v)}catch(e){}guardarProg()}
  else if(win){P.coins+=10;const a=PG(P.LB)[P.bi]||(PG(P.LB)[P.bi]=[0,0,0,0]);a[P.lv]=Math.max(a[P.lv],st);guardarProg()}
  const nueH=HEROES.filter(h=>unlocked(h)&&!had.includes(h)),nue=nueH.map(h=>h.n),nt=nue.length?'¡Nuevo personaje!\n'+nue.join(', ')+'\n\n':'';
  const mostrar=()=>{
  P.add.rectangle(W/2,H/2,W,H,0x1b1630,.9).setInteractive().setDepth(5);
  const ti=T(P,180,150,win?(P.EX?(P.LB==='todos'?'¡EL GRAN JUICIO SUPERADO!':'¡EL JUICIO SUPERADO!'):full?'¡'+(ETQ[P.LB]||'UNIDAD').toUpperCase()+(ETQ[P.LB]==='capítulo'?' COMPLETO!':' COMPLETA!'):'¡NIVEL SUPERADO!'):'DERROTA',{fontSize:'14px',color:win?'#f2b632':'#ff8a7a',wordWrap:{width:330}}).setDepth(6);
  if(win)for(let k=0;k<5;k++)P.add.rectangle(100+k*40,210,28,14,k<st?0xf2b632:0x4a3f78).setDepth(6);
  T(P,180,win?330:260,win?(P.EX?''+(P.LB==='todos'?'Respondiste ante las 20 acusaciones\ncon lo aprendido en todos los libros.':'Respondiste ante las 20 acusaciones\ncon la Palabra.')+'\n\n':full?'Pieza de Sion:\n'+P.B.piece+'\n\n':'Nivel '+(P.lv+1)+' completado\n\n')+nt+'Estrellas: '+st+'/5\n+'+(P.EX?30:10)+' Luz\nLuz: '+P.coins:'Caíste en el '+(P.EX?'juicio, ronda '+(P.tier()+1):'nivel '+(P.lv+1))+'.\nRevisa las explicaciones\ny vuelve a intentarlo.',{fontSize:'9px',lineSpacing:8}).setDepth(6);
  const b=btn(P,180,500,280,48,win?(P.EX?'VOLVER AL INICIO':'VOLVER AL MAPA'):(P.EX?'NUEVO JUICIO':'REINTENTAR NIVEL'),0xf2b632,()=>win?P.scene.start(P.EX?'Inicio':'Mapa',prm):P.scene.start('Batalla',P.EX?{hero:P.H,studio:P.studio,exam:crearExamen(P.LB)}:prm));b.t.setColor('#1b1630');b.r.setDepth(6);b.t.setDepth(7);
  if(win&&full&&!P.EX){const c=btn(P,180,604,280,32,'VER MI CIUDAD DE SION',0x251d44,()=>P.scene.start('Sion',{libro:P.LB,open:P.bi,back:{s:'Mapa',d:prm}}),'8px');c.r.setDepth(6);c.t.setDepth(7)}
  if(win&&!P.EX){const c=btn(P,180,556,280,40,'VER EN EL LIBRO',0x251d44,()=>P.scene.start('Libro',{open:JK(P.LB,P.bi,P.lv),back:{s:'Mapa',d:prm}}));c.r.setDepth(6);c.t.setDepth(7)}
  if(!win){const c=btn(P,180,556,280,40,P.EX?'IR AL INICIO':'IR AL MAPA',0x251d44,()=>P.scene.start(P.EX?'Inicio':'Mapa',prm));c.r.setDepth(6);c.t.setDepth(7);P.cameras.main.shake(400,.02);P.tweens.add({targets:P.hero,angle:90,y:P.hero.y+20,duration:500})}
  else{
   P.tweens.add({targets:ti,scale:1.1,duration:500,yoyo:true,repeat:-1});
   const cols=[0xf2b632,0x3fd1b0,0xff8a7a,0xffffff,0x7fb7ff];
   P.time.addEvent({delay:full?70:140,loop:true,callback:()=>{const z=R(5,10),r=P.add.rectangle(R(0,W),-10,z,z,Phaser.Utils.Array.GetRandom(cols)).setDepth(30);
    P.tweens.add({targets:r,y:H+20,x:r.x+R(-40,40),angle:R(-360,360),duration:R(1800,3000),onComplete:()=>r.destroy()})}})
  }
  };
  const fiestas=nueH.map(h=>({tit:h.tr?'¡TRANSFORMADO!':'¡PERSONAJE DESBLOQUEADO!',tex:h.k,esc:3.4,nom:h.n,sub:'HABILIDAD: '+h.d.replace('\n',' '),txt:h.why}));
  if(win&&full&&!P.EX&&!pAntes){mkSion(P);fiestas.push({tit:'¡NUEVA PIEZA DE SION!',tex:SPK(P.LB,P.bi),esc:3.2,nom:String(P.B.piece||'').toUpperCase(),sub:(BARRIO[P.LB]||'TU CIUDAD'),txt:'Tu ciudad crece con cada '+(ETQ[P.LB]||'unidad')+' completado.\nMírala en CIUDAD DE SION.'})}
  if(win&&(P.EX||full))fiestas.push(fiestaJesus(jesusVictoria(P.LB,P.bi,P.EX)));
  if(win&&fiestas.length)P.celebrar(fiestas,mostrar);else mostrar()
 }
 // Animación de celebración (personaje desbloqueado, transformación, pieza de Sion): rayos giratorios, la imagen crece
 // desde el centro y se muestra el nombre. lista = [{tit,tex,esc,nom,sub,txt}]; se muestran uno por uno
 // (al tocar la pantalla pasa al siguiente) y al terminar se llama a fin().
 celebrar(lista,fin){
  const P=this,h=lista[0],resto=lista.slice(1),objs=[],D=10;
  const add=o=>{objs.push(o);return o};
  add(P.add.rectangle(W/2,H/2,W,H,0x0d0a1c,1).setInteractive().setDepth(D));
  const cy=250,rayos=add(P.add.container(W/2,cy).setDepth(D+1).setAlpha(0));
  for(let i=0;i<12;i++){const r=P.add.rectangle(0,0,420,14+(i%2)*10,i%2?0xf2b632:0xfff0b0,.28);r.setAngle(i*15);rayos.add(r)}
  P.tweens.add({targets:rayos,alpha:1,duration:500});P.tweens.add({targets:rayos,angle:360,duration:9000,repeat:-1});
  const aro=add(P.add.circle(W/2,cy,96,0x1b1630,1).setStrokeStyle(4,0xf2b632).setDepth(D+2).setScale(0));
  P.tweens.add({targets:aro,scale:1,duration:450,ease:'Back.easeOut',delay:200});
  const t1=add(T(P,180,64,h.tit,{fontSize:'11px',color:'#f2b632',wordWrap:{width:340}}).setDepth(D+3).setAlpha(0));
  P.tweens.add({targets:t1,alpha:1,y:72,duration:500,delay:100});P.tweens.add({targets:t1,scale:1.08,duration:500,yoyo:true,repeat:-1,delay:700});
  const sp=add(P.add.image(W/2,cy+8,h.tex).setDepth(D+4).setScale(0).setAngle(-12));
  P.tweens.add({targets:sp,scale:h.esc,angle:0,duration:700,ease:'Back.easeOut',delay:450});
  P.time.delayedCall(450,()=>{sfx.win();P.cameras.main.flash(300,255,240,180);P.burst(W/2,cy,[0xf2b632,0xffffff,0x3fd1b0,0xff8a7a],34,120)});
  P.time.delayedCall(1100,()=>sfx.up());
  const nm=add(T(P,180,372,h.nom,{fontSize:'14px',color:'#ffffff',wordWrap:{width:340}}).setDepth(D+3).setAlpha(0));
  const hb=add(T(P,180,404,h.sub,{fontSize:'9px',color:'#3fd1b0',wordWrap:{width:340}}).setDepth(D+3).setAlpha(0));
  const wy=add(T(P,180,452,h.txt,{fontSize:'8px',color:'#c9b98f',wordWrap:{width:320},lineSpacing:6}).setDepth(D+3).setAlpha(0));
  [nm,hb,wy].forEach((o,i)=>P.tweens.add({targets:o,alpha:1,duration:400,delay:1000+i*250}));
  const tap=add(T(P,180,560,'TOCA PARA CONTINUAR',{fontSize:'8px',color:'#a79bd6'}).setDepth(D+3).setAlpha(0));
  P.tweens.add({targets:tap,alpha:1,duration:400,delay:1900});P.tweens.add({targets:tap,alpha:.35,duration:700,yoyo:true,repeat:-1,delay:2300});
  let listo=false;P.time.delayedCall(1900,()=>{listo=true});
  const siguiente=()=>{if(!listo)return;listo=false;sfx.click();objs.forEach(o=>o.destroy());if(resto.length)P.celebrar(resto,fin);else fin()};
  objs[0].on('pointerdown',siguiente)
 }
}
