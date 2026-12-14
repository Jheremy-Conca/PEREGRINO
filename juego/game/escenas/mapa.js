// Migrado de prototipo/js/escenas/mapa.js (módulo ES). No cambia la lógica del juego.
import Phaser from 'phaser'
import {BIBLIOTECA,ETQ,JK,music,sfx} from '../base.js'
import {AJ,PG,T,btn,stars} from '../ui.js'
import {aspectoJesus,jesusDtg,jesusVictoria,tarjetaJesus} from '../jesus_ui.js'
// Escena Mapa: el camino con los 4 niveles de una creencia.
export class Mapa extends Phaser.Scene{
 constructor(){super('Mapa')}
 init(d){this.d=d;this.LB=d.libro||'creencias';this.B=BIBLIOTECA[this.LB][d.b]}
 create(){
  const P=this,d=P.d,B=P.B,S=PG(P.LB)[d.b]||[0,0,0,0];stars(P);
  T(P,180,28,(ETQ[P.LB]||'unidad').toUpperCase()+' '+(d.b+1)+' · '+B.n,{fontSize:'9px',color:'#f2b632'});
  btn(P,52,58,86,26,'CAMBIAR',0x251d44,()=>P.scene.start('Unidades',{libro:P.LB,pg:Math.floor(d.b/28)}),'8px');
  btn(P,160,58,64,26,'LIBRO',0x251d44,()=>{sfx.click();P.scene.start('Libro',{back:{s:'Mapa',d:d}})},'8px');
  btn(P,264,58,76,26,'CIUDAD',0x251d44,()=>{sfx.click();P.scene.start('Sion',{libro:P.LB,back:{s:'Mapa',d:d}})},'8px');
  T(P,180,92,'ESTRELLAS '+S.reduce((a,b)=>a+b,0)+'/20',{fontSize:'8px',color:'#f2b632'});
  P.pos=[[110,476],[250,364],[110,252],[250,140]];
  for(let i=0;i<3;i++){const a=P.pos[i],b=P.pos[i+1];for(let k=1;k<9;k++)P.add.rectangle(a[0]+(b[0]-a[0])*k/9,a[1]+(b[1]-a[1])*k/9,5,5,S[i]>0?0xf2b632:0x4a3f78)}
  P.sel=-1;
  P.pos.forEach((p,i)=>{
   const ok=i===0||S[i-1]>0;
   const r=P.add.rectangle(p[0],p[1],74,74,ok?0x251d44:0x15112a).setStrokeStyle(3,S[i]>0?0x3fd1b0:(ok?0xf2b632:0x4a3f78));
   const im=P.add.image(p[0],p[1]-2,JK(P.LB,d.b,i)).setScale(.6);if(!ok)im.setTint(0x333344);
   T(P,p[0],p[1]+48,'NIVEL '+(i+1),{fontSize:'8px',color:ok?'#f4e4bc':'#a79bd6'});
   for(let k=0;k<5;k++)P.add.rectangle(p[0]-32+k*16,p[1]+62,12,6,k<S[i]?0xf2b632:0x4a3f78);
   if(ok){r.setInteractive({useHandCursor:true}).on('pointerdown',()=>P.walk(i))}
  });
  const st=Math.max(0,S.findIndex(v=>v===0)),p0=P.pos[st<0?3:st];
  // Jesús espera al final del camino; al tocarlo, repite su palabra para esta unidad
  if(d.hero.k!=='jes'){
   const asp=aspectoJesus(P.LB,d.b),j=P.add.image(326,150,asp.tex).setScale(.8).setDepth(4),jr=P.add.circle(326,150,30,asp.ring,.1).setStrokeStyle(2,asp.ring,.6).setDepth(3);
   T(P,326,188,'JESÚS',{fontSize:'7px',color:'#f2b632'});
   P.tweens.add({targets:jr,alpha:.4,scale:1.12,duration:900,yoyo:true,repeat:-1});
   P.tweens.add({targets:j,y:147,duration:900,yoyo:true,repeat:-1,ease:'Sine.easeInOut'});
   jr.setInteractive({useHandCursor:true}).on('pointerdown',()=>{if(P.jv)return;P.jv=true;sfx.click();
    tarjetaJesus(P,(P.LB==='dtg'?jesusDtg(d.b):null)||jesusVictoria(P.LB,d.b,false),'mapa',()=>{P.jv=false},asp)})
  }
  P.hero=P.add.image(p0[0]-52,p0[1]+10,d.hero.k).setScale(.7).setDepth(5);
  P.tweens.add({targets:P.hero,scaleY:.74,duration:500,yoyo:true,repeat:-1});
  P.info=T(P,180,566,'Toca un nivel para caminar hasta él',{fontSize:'8px',wordWrap:{width:340},lineSpacing:6,color:'#c9b98f'});
  P.play=btn(P,180,612,260,40,'JUGAR NIVEL',0xf2b632,()=>{if(P.sel<0)return;music(true,P.LB);P.scene.start(AJ.nocamino?'Batalla':'Camino',{hero:d.hero,libro:P.LB,b:d.b,level:P.sel,studio:d.studio})},'9px');
  P.play.t.setColor('#1b1630');P.play.show(false);
  if(S.findIndex(v=>v===0)>=0)P.walk(Math.max(0,S.findIndex(v=>v===0)));
 }
 walk(i){
  const P=this,p=P.pos[i],t=P.B.tiers[i];P.sel=i;sfx.click();
  P.tweens.add({targets:P.hero,x:p[0]-52,y:p[1]+10,duration:550,ease:'Sine.easeInOut'});
  P.info.setText(t.n+'\n'+t.s+'\nJefe: '+t.e);P.play.set('JUGAR NIVEL '+(i+1));P.play.show(true)
 }
}
