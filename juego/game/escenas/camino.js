import Phaser from 'phaser'
import {BIBLIOTECA,ETQ,sfx} from '../base.js'
import {AJ,T,btn,fz,stars} from '../ui.js'
// Escena Camino: un tramo corto entre el mapa y la batalla de un nivel. Cada vez toca un suceso distinto
// (caminante, bifurcación o carrera de luces) que da una ventaja para la batalla (d.bono, ver Batalla.create).
// bono = {luz, hp, escudo, golpe, txt}. Siempre se puede saltar.
const EVENTOS=['caminante','bifurcacion','carrera'];
let ultimo='';
export class Camino extends Phaser.Scene{
 constructor(){super('Camino')}
 init(d){this.fin=false;this.listo=false;this.d=d;this.LB=d.libro||'creencias';this.B=BIBLIOTECA[this.LB][d.b];this.lv=d.level||0;this.bono={luz:0,hp:0,escudo:false,golpe:false,txt:''}}
 create(){
  const P=this,d=P.d;stars(P);
  const pool=EVENTOS.filter(e=>e!==ultimo);P.ev=d.ev||Phaser.Utils.Array.GetRandom(pool);ultimo=P.ev;
  T(P,180,28,(ETQ[P.LB]||'unidad').toUpperCase()+' '+(d.b+1)+' · NIVEL '+(P.lv+1),{fontSize:'9px',color:'#f2b632'});
  P.suelo=P.add.rectangle(180,362,360,4,0x4a3f78);
  P.hero=P.add.image(-30,336,d.hero.k).setDepth(5);
  P.tweens.add({targets:P.hero,x:70,duration:1400,onComplete:()=>P[P.ev]()});
  btn(P,180,610,140,26,'SALTAR >',0x251d44,()=>P.ir(),'8px');
  P.tit=T(P,180,70,'',{fontSize:'11px',color:'#f4e4bc',wordWrap:{width:330}});
  P.cuerpo=T(P,180,200,'',{fontSize:fz(8),wordWrap:{width:320},lineSpacing:6});
 }
 // termina el tramo: aplica el bono y entra a la batalla
 ir(b){
  const P=this;if(P.fin)return;P.fin=true;if(b)Object.assign(P.bono,b);
  P.scene.start('Batalla',Object.assign({},P.d,{bono:P.bono}))
 }
 // Un caminante que cuenta cómo es el jefe (la misma ficha que sale al tocarlo en la batalla)
 caminante(){
  const P=this,t=P.B.tiers[P.lv];
  P.add.image(250,336,'moi').setScale(1).setTint(0xb8a888).setDepth(4);
  P.tit.setText('UN CAMINANTE TE DETIENE');
  P.cuerpo.setY(210).setText('«Cuidado con lo que viene: '+t.e+'.»\n\n'+(t.ef||'')).setAlign('left').setOrigin(.5,.5);
  const b=btn(P,180,500,280,44,'ESCUCHAR Y SEGUIR  (+10 LUZ)',0x2e2552,()=>{sfx.ok();P.ir({luz:10,txt:'+10 LUZ del caminante'})},'8px');
  P.tweens.add({targets:b.r,alpha:.75,yoyo:true,repeat:-1,duration:600})
 }
 // Tres sendas: seguro, atajo con riesgo u ofrenda
 bifurcacion(){
  const P=this;P.tit.setText('EL CAMINO SE DIVIDE');P.hero.setVisible(false);P.suelo.setVisible(false);P.cuerpo.setY(140).setText('Elige por dónde seguir.\nLo que elijas te acompaña a la batalla.');
  const op=[
   ['SENDA SEGURA\n+15 LUZ',{luz:15,txt:'+15 LUZ'}],
   ['ATAJO PELIGROSO\n+35 LUZ, pero empiezas con 4 vidas',{luz:35,hp:-1,txt:'+35 LUZ, −1 vida'}],
   ['SENDA DEL SANTUARIO\nEmpiezas con ESCUDO listo',{escudo:true,txt:'Escudo listo'}]];
  op.forEach((o,i)=>btn(P,180,250+i*84,300,68,o[0],0x2e2552,()=>{sfx.ok();P.ir(o[1])},'8px'))
 }
 // Carrera de luces: toca para saltar las piedras y recoger luces (8 s)
 carrera(){
  const P=this,G=336;let luces=0,tropiezos=0,saltando=false,t=0;
  P.tit.setText('CARRERA DE LUCES');P.cuerpo.setY(120).setText('Toca la pantalla para saltar.\nRecoge luces y esquiva las piedras.');
  const tx=T(P,180,420,'LUCES 0',{fontSize:'10px',color:'#f2b632'});
  const saltar=()=>{if(saltando||P.fin||P.listo)return;saltando=true;sfx.click();P.tweens.add({targets:P.hero,y:G-78,duration:260,yoyo:true,ease:'Sine.easeOut',onComplete:()=>{saltando=false}})};
  const zona=P.add.rectangle(180,500,360,260,0xffffff,.04).setInteractive().setDepth(2);zona.on('pointerdown',saltar);
  if(P.input.keyboard)P.input.keyboard.on('keydown-SPACE',saltar);
  const objs=[];
  const lanzar=()=>{
   const luz=Math.random()<.5;
   const o=luz?P.add.rectangle(400,G-(Math.random()<.5?70:0),14,14,0xf2b632).setAngle(45):P.add.rectangle(400,G+6,22,26,0x8a5a2b).setStrokeStyle(2,0x4a3f78);
   o.luz=luz;o.dead=false;objs.push(o);
   P.tweens.add({targets:o,x:-40,duration:2000,onComplete:()=>o.destroy()})};
  const sp=P.time.addEvent({delay:620,loop:true,callback:lanzar});
  const col=P.time.addEvent({delay:30,loop:true,callback:()=>{
   objs.forEach(o=>{if(o.dead||!o.active)return;
    if(Math.abs(o.x-P.hero.x)<22&&Math.abs(o.y-P.hero.y)<(o.luz?30:28)){o.dead=true;o.setVisible(false);
     if(o.luz){luces++;sfx.ok();tx.setText('LUCES '+luces)}else{tropiezos++;sfx.bad();P.cameras.main.shake(120,.01)}}})}});
  P.time.delayedCall(8000,()=>{
   sp.remove();col.remove();P.listo=true;zona.destroy();objs.forEach(o=>o.destroy());
   const luz=Math.max(0,luces*3-tropiezos*2),limpio=tropiezos===0&&luces>=4;
   P.cuerpo.setText('Recogiste '+luces+' luces y tropezaste '+tropiezos+' vez'+(tropiezos===1?'':'es')+'.\n\n+'+luz+' LUZ'+(limpio?'\n¡Camino limpio! Empiezas con GOLPE FUERTE\n(tu primer acierto es crítico)':''));
   btn(P,180,500,280,44,'SEGUIR A LA BATALLA',0xf2b632,()=>P.ir({luz,golpe:limpio,txt:'+'+luz+' LUZ'+(limpio?' · golpe fuerte':'')}),'9px').t.setColor('#1b1630')})
 }
}
