// Escena Select: elegir personaje, modo y creencia.
class Select extends Phaser.Scene{
 constructor(){super('Select')}
 create(){
  const P=this;stars(P);mkHeroes(P);P.pick=null;
  T(P,180,60,'EL PEREGRINO',{fontSize:'18px',color:'#f2b632'});
  T(P,180,100,'Elige tu personaje',{fontSize:'9px'});
  btn(P,138,22,80,24,'JUICIO',0x251d44,()=>{sfx.click();const n=creenciasCompletas().length;
   if(!P.pick){P.info.setText('Elige primero un personaje para el Juicio final.');return}
   if(n<EXAMEN_MIN){P.info.setText('EL JUICIO: examen final con las objeciones de tus creencias. Completa '+EXAMEN_MIN+' creencias (llevas '+n+').');return}
   music(true);P.scene.start('Batalla',{hero:P.pick,studio:P.studio,exam:crearExamen()})},'8px');
  btn(P,226,22,80,24,'CIUDAD',0x251d44,()=>{sfx.click();P.scene.start('Sion')},'8px');
  btn(P,314,22,80,24,'LIBRO',0x251d44,()=>{sfx.click();P.scene.start('Libro')},'8px');
  // Personajes por páginas (3 por página). Los bloqueados se ven como sombra con su condición.
  P.hpg=0;P.cards=[];const HP=Math.ceil(HEROES.length/3);
  const drawH=()=>{P.cards.forEach(o=>o.forEach(x=>x.destroy()));P.cards=[];
   HEROES.slice(P.hpg*3,P.hpg*3+3).forEach((h,i)=>{
    const ok=unlocked(h),x=65+i*115,sel=P.pick===h;
    const r=P.add.rectangle(x,226,104,182,sel?0x3a2f66:0x251d44).setStrokeStyle(sel?4:3,sel?0xf2b632:0x4a3f78).setInteractive({useHandCursor:true});
    const s=P.add.image(x,184,h.k).setScale(1.6);if(!ok)s.setTintFill(0x0e0a1c);
    const n=T(P,x,256,ok?h.n:'???',{fontSize:h.n.length>10&&ok?'7px':'9px',wordWrap:{width:96},lineSpacing:4});
    const d=T(P,x,292,ok?h.d:'BLOQUEADO',{fontSize:'8px',color:ok?'#3fd1b0':'#6a6c80',lineSpacing:6});
    const tw=P.tweens.add({targets:s,y:182,duration:500+i*80,yoyo:true,repeat:-1});
    r.on('pointerdown',()=>{const a=ctx();if(a&&a.resume)a.resume();sfx.click();
     if(!ok){P.info.setText('Bloqueado. '+howUnlock(h)+' para desbloquear a este personaje.');return}
     P.pick=h;P.info.setText(h.info);drawH()});
    P.cards.push([r,s,n,d,{destroy:()=>tw.remove()}])});
   const nu=HEROES.filter(unlocked).length;
   P.hl.setText('PERSONAJES '+nu+'/'+HEROES.length+' · '+(P.hpg+1)+'/'+HP);P.hpgrev.r.setAlpha(P.hpg>0?1:.35);P.hnext.r.setAlpha(P.hpg<HP-1?1:.35)};
  P.hl=T(P,180,336,'',{fontSize:'7px',color:'#c9b98f'});
  P.hpgrev=btn(P,30,336,44,20,'<',0x251d44,()=>{if(P.hpg>0){sfx.click();P.hpg--;drawH()}},'9px');
  P.hnext=btn(P,330,336,44,20,'>',0x251d44,()=>{if(P.hpg<HP-1){sfx.click();P.hpg++;drawH()}},'9px');
  P.info=T(P,180,372,'Toca un personaje',{fontSize:'8px',wordWrap:{width:300},lineSpacing:6,color:'#c9b98f'});
  drawH();
  P.studio=false;
  btn(P,180,405,250,28,'MODO: NORMAL',0x251d44,o=>{P.studio=!P.studio;o.set(P.studio?'MODO ESTUDIO (SIN VIDAS)':'MODO: NORMAL')},'8px');
  // Menú de creencias por páginas (5 por página) para que entren las 28
  // Estantería: libros de la biblioteca. Los que no tienen contenido aún se ven apagados (próximamente).
  const ESTANTE=[{id:'creencias',t:'CREENCIAS',on:1},
   {id:'cc',t:'CAMINO A CRISTO',on:1},
   {id:'gc',t:'CONFLICTO DE LOS SIGLOS',on:0,i:'EL CONFLICTO DE LOS SIGLOS · próximamente.'},
   {id:'dtg',t:'DESEADO DE TODAS LAS GENTES',on:0,i:'EL DESEADO DE TODAS LAS GENTES · próximamente.'}];
  P.libro='creencias';P.pg=0;P.bb=[];P.shelf=[];
  const lista=()=>P.libro==='creencias'?BEL:unidades(P.libro);
  const PER=4,NP=()=>Math.max(1,Math.ceil(lista().length/PER));
  const draw=()=>{P.bb.forEach(g=>{g.r.destroy();g.t.destroy()});P.bb=[];
   const L=lista(),et=(ETQ[P.libro]||'unidad').toUpperCase();
   L.slice(P.pg*PER,P.pg*PER+PER).forEach((b,k)=>{const i=P.pg*PER+k;const g=btn(P,180,478+k*28,300,24,et+' '+(i+1)+': '+(b.ok?b.n:'PRÓXIMAMENTE'),b.ok?0xf2b632:0x251d44,()=>{if(!P.pick||!b.ok)return;music(true);P.scene.start('Mapa',{hero:P.pick,libro:P.libro,b:i,studio:P.studio})},'8px');if(b.ok)g.t.setColor('#1b1630');else g.t.setAlpha(.5);P.bb.push(g)});
   P.pl.setText('PÁGINA '+(P.pg+1)+' / '+NP());P.prev.r.setAlpha(P.pg>0?1:.35);P.next.r.setAlpha(P.pg<NP()-1?1:.35)};
  const pintaEstante=()=>P.shelf.forEach((g,k)=>{const e=ESTANTE[k],sel=e.id===P.libro;
   g.r.setFillStyle(sel?0xf2b632:0x251d44).setAlpha(e.on?1:.55);g.r.setStrokeStyle(3,e.on?(sel?0xfff1b8:0x8d82c4):0x4a3f78);g.t.setColor(sel?'#1b1630':'#f4e4bc').setAlpha(e.on?1:.45)});
  ESTANTE.forEach((e,k)=>{P.shelf.push(btn(P,52+k*85,437,80,30,e.t,0x251d44,()=>{sfx.click();
   if(!e.on){P.info.setText(e.i);return}
   if(P.libro!==e.id){P.libro=e.id;P.pg=0;pintaEstante();draw();P.info.setText(e.id==='cc'?'EL CAMINO A CRISTO: 13 capítulos. Elige uno abajo.':'LAS 28 CREENCIAS: elige una creencia abajo.')}},'6px'))});
  P.pl=T(P,180,592,'',{fontSize:'8px',color:'#c9b98f'});
  P.prev=btn(P,62,592,64,24,'<',0x251d44,()=>{if(P.pg>0){sfx.click();P.pg--;draw()}},'10px');
  P.next=btn(P,298,592,64,24,'>',0x251d44,()=>{if(P.pg<NP()-1){sfx.click();P.pg++;draw()}},'10px');
  pintaEstante();
  draw();
  T(P,180,626,'Versión beta · contenido en revisión doctrinal',{fontSize:'7px',color:'#a79bd6'})
 }
}
