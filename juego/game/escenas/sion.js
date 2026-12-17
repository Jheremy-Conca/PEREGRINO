// Migrado de prototipo/js/escenas/sion.js (módulo ES). No cambia la lógica del juego.
import Phaser from 'phaser'
import {BEL,BIBLIOTECA,ETQ,H,R,W,sfx,unidades} from '../base.js'
import {BPAL} from '../graficos.js'
import {PG,T,btn} from '../ui.js'
import {CATALOGO} from './biblioteca.js'
// Escena Sion: la Ciudad de Sion. Cada unidad completada construye una pieza (campo piece); cada libro tiene su barrio.
// Las piezas aún no construidas se ven como una sombra. Al tocar una, se lee su pergamino.
// Iconos de 10 x 10 píxeles; cada letra es un color de BPAL (graficos.js). El icono de cada pieza
// se elige con el campo "piezaIcono" del JSON. «alias» reutiliza un dibujo cambiando colores.
export const SPICO={
 muralla:["..........","S.SS.SS.SS","SSSSSSSSSS","SsSSsSSsSS","SSSSSSSSSS","ssssssssss","SSsSSSsSSS","SSSSSSSSSS","ssssssssss","ssssssssss"],
 puerta:["SSSSSSSSSS","SGGSGGSGGS","SNNSNNSNNS","SNNSNNSNNS","SNNSNNSNNS","SNNSNNSNNS","SNNSNNSNNS","SNNSNNSNNS","SNNSNNSNNS","ssssssssss"],
 fuente:["....CC....","...CCCC...","..C.CC.C..","....CC....","....SS....","..SSSSSS..",".SCCCCCCS.",".SSSSSSSS.","..ssssss..",".........."],
 trono:["..GGGGGG..","..GggggG..","..GggggG..","..GrrrrG..","GGGrrrrGGG","GgGrrrrGgG","GGGGGGGGGG",".GgG..GgG.",".GG....GG.",".gg....gg."],
 candelabro:["Y.Y.YY.Y.Y","G.G.GG.G.G","G.G.GG.G.G","G.GGGGGG.G",".GGGGGGGG.","....GG....","....GG....","....gG....","..GGGGGG..",".gggggggg."],
 arbol:["...EEEE...","..EEErEE..",".EErEEEEE.",".EEEEEErE.","..EEEEEE..","...eEEe...","....BB....","....BB....","....Bb....","EEEEBbEEEE"],
 arbol2:["...EEEE...","..EEEEEE..",".EEeEEEEE.",".EEEEeEEE.","..EEEEEE..","...eEEe...","....BB....","....BB....","....Bb....","CCCCBbCCCC"],
 vasija:["...LLLL...","....LL....","...LLLL...","..LLllLL..",".LLLllLLL.",".LLLllLLL.",".LLllllLL.","..LLllLL..","...llll...",".........."],
 torre:["..S.SS.S..","..SSSSSS..","..SssssS..","..SSSSSS..","..SsNNsS..","..SSSSSS..","..SSsSSS..","..SSSSSS..",".SSSSSSSS.",".ssssssss."],
 tumba:["...aaaa...","..aaaaaa..",".aaaaaaaa.",".aaNNNNaa.",".aaNNNNaaS",".aaNNNNaSS",".aaNNNNaSS",".aaNNNNaSS",".aaaaaaaSS","aaaaaaaaaa"],
 manantial:["....CC....","...CCCC...","...CcCC...","..SCcCCS..",".SSScCSSS.","SSSSccSSSS","SsSSccSsSS",".ssSccSss.","..CCCCCC..",".CCCCCCCC."],
 piedra:["..........","..........",".SSSSSSSS.","SSSSSSSSSs","SSSSGGSSSs","SSSGGGGSSs","SSSSGGSSSs","SSSSGGSSSs","SSSSSSSSSs","ssssssssss"],
 plaza:["brrbUUbEE.","brrbUUbEE.","b..b..b...","b..b..b...","b..b..b...","b..b..b...","b..b..b...","SSSSSSSSSS","SsSsSsSsSs","ssssssssss"],
 rio:["EEEEEEEEEE","EEECCEEEEE","EECCCCEEEE","ECCcCCCEEE","ECCCCCCCEE","EEECCcCCCE","EEEECCCCCE","EEEEECCCEE","EEEEECCCEE","EEEEECCEEE"],
 mesa:["..........","..........","..G...W...","..GG.WWW..","PPPPPPPPPP","PPPPPPPPPP","PpPPPPPPpP",".b......b.",".b......b.",".b......b."],
 taller:["....rr....","...rrrr...","..rrrrrr..",".rrrrrrrr.","..PPPPPP..","..PGPPUP..","..PPPPPP..","..PPbbPP..","..PPbbPP..","..PPbbPP.."],
 antorcha:["....YY....","...YOOY...","...OOOY...","..YOOOOY..","...OOOO...","....bb....","....bb....","....bb....","....bb....","....bb...."],
 arca:[".G......G.","GGG....GGG",".GGGGGGGG.","GGGGGGGGGG","GgGGGGGGgG","GGGGGGGGGG","gggggggggg","..G....G..","..G....G..","..G....G.."],
 templo:["....SS....","..SSSSSS..",".SSSSSSSS.","PPPPPPPPPP",".P.P..P.P.",".P.P..P.P.",".P.P..P.P.",".P.P..P.P.","PPPPPPPPPP","pppppppppp"],
 ventana:[".Y..YY..Y.","..SSSSSS..",".SSuuuuSS.",".SSuWWuSS.",".SSuuuuSS.",".SSuWWuSS.",".SSuuuuSS.",".SSSSSSSS.",".ssssssss.",".........."],
 vestidura:["...WWWW...","WWWWPPWWWW","WWWWPPWWWW",".WWWWWWWW.","..WWWWWW..","..WWPPWW..","..WWWWWW..",".WWWWWWWW.",".WWWWWWWW.",".GGGGGGGG."],
 altar:["....OO....","...OYYO...","...OYYO...","....OO....","..SSSSSS..","..SSSSSS..","..SssssS..","..SSSSSS..",".SSSSSSSS.","ssssssssss"],
 incienso:["...a..a...","....a..a..","...a.a....","..GGGGGG..","..GGGGGG..","...GggG...","...GggG...","...GGGG...",".GGGGGGGG.","gggggggggg"],
 trompeta:["..........","..........","........GG",".......GGG","YYGGGGGGGG","gggggggGGG",".......GGG","........GG","..........",".........."],
 llave:["...GGGG...","..GG..GG..","..G....G..","..GG..GG..","...GGGG...","....GG....","....GG....","....GGGG..","....GG....","....GGGG.."],
 perla:["..GGGGGG..",".GWWWWWWG.","GWWWWWWWWG","GWWYYYYWWG","GWYYYYYYWG","GWYYYYYYWG","GWYYYYYYWG","GWYYYYYYWG","GWYYYYYYWG","GGGGGGGGGG"],
 torre2:{de:'torre',m:{S:'A',s:'a'}},
 tronoB:{de:'trono',m:{G:'W',g:'A',r:'u'}}
};
export const SPRI=5; // tamaño de cada píxel del icono
// Textura de la pieza de una unidad: 'sp<i>' en creencias (nombre histórico) y 'sp<libro>_<i>' en los demás libros
export const SPK=(libro,i)=>libro==='creencias'?'sp'+i:'sp'+libro+'_'+i;
// nombre del barrio de cada libro (CATALOGO está en biblioteca.js)
export const BARRIO={creencias:'BARRIO DE LAS MURALLAS',cc:'BARRIO DEL CAMINO',gc:'BARRIO DE LA GRAN MURALLA',dtg:'BARRIO DE GALILEA Y JERUSALÉN',pp:'BARRIO DE LOS PATRIARCAS',hch:'BARRIO DE LA IGLESIA PRIMITIVA',pv:'BARRIO DE LAS PARÁBOLAS'};
export function mkSion(sc){
 Object.keys(BIBLIOTECA).forEach(L=>BIBLIOTECA[L].forEach((b,bi)=>{if(!b||!b.ok)return;
  const k=SPK(L,bi);if(sc.textures.exists(k))return;
  let d=SPICO[b.pi]||SPICO.muralla,m={};
  if(!Array.isArray(d)){m=d.m;d=SPICO[d.de]}
  const g=sc.make.graphics({x:0,y:0,add:false});
  d.forEach((r,y)=>[...r].forEach((ch,x)=>{if(ch!=='.'){g.fillStyle(BPAL[m[ch]||ch],1);g.fillRect(x*SPRI,y*SPRI,SPRI,SPRI)}}));
  g.generateTexture(k,10*SPRI,10*SPRI);g.destroy()}))
}
export const sionOk=(bi,libro)=>((PG(libro||'creencias')[bi]||[])[3]||0)>0;
// piezas construidas y posibles de un libro
export function piezasLibro(libro){const L=libro==='creencias'?BEL:unidades(libro);return {n:L.filter((b,i)=>b.ok&&sionOk(i,libro)).length,t:Math.max(L.length,(CATALOGO.find(e=>e.id===libro)||{}).total||0)}}
export class Sion extends Phaser.Scene{
 constructor(){super('Sion')}
 init(d){this.d=d||{}}
 create(){
  const P=this,d=P.d;P.ovl=null;mkSion(P);
  // El cielo se aclara a medida que se construye la ciudad (todas las piezas de todos los libros)
  const tot=CATALOGO.reduce((a,e)=>a+piezasLibro(e.id).n,0);
  const lerp=(a,b,t)=>Phaser.Display.Color.Interpolate.ColorWithColor(Phaser.Display.Color.ValueToColor(a),Phaser.Display.Color.ValueToColor(b),28,Math.min(28,t));
  const sk=lerp(0x1b1630,0x4a3f78,tot),c=Phaser.Display.Color.GetColor(sk.r,sk.g,sk.b);
  P.cameras.main.setBackgroundColor(c);
  for(let i=0;i<30;i++)P.add.rectangle(R(0,W),R(50,120),2,2,0xf4e4bc,.3);
  if(d.libro)P.barrio();else P.ciudad(tot)
 }
 // Vista general: un barrio por libro
 ciudad(tot){
  const P=this,d=P.d;
  T(P,180,26,'LA CIUDAD DE SION',{fontSize:'12px',color:'#f2b632'});
  T(P,180,50,'PIEZAS '+tot+' · '+CATALOGO.filter(e=>e.on).length+' barrios abiertos',{fontSize:'8px',color:'#c9b98f'});
  P.add.rectangle(180,64,352,6,0x8a5a2b);
  P.info=T(P,180,566,'Toca un barrio para entrar. Cada unidad completada levanta una pieza en el barrio de su libro.',{fontSize:'7px',wordWrap:{width:330},lineSpacing:5,color:'#c9b98f'});
  CATALOGO.forEach((e,k)=>{
   const y=122+k*108,av=piezasLibro(e.id),on=e.on&&unidades(e.id).length>0;
   const r=P.add.rectangle(180,y,336,98,on?0x2a2150:0x15112a).setStrokeStyle(3,on?e.col:0x4a3f78).setInteractive({useHandCursor:true});
   T(P,180,y-38,BARRIO[e.id],{fontSize:'8px',color:on?'#f4e4bc':'#6a6c80'});
   if(on){
    const L=e.id==='creencias'?BEL:unidades(e.id),den=L.length>28,per=den?Math.ceil(L.length/3):14,sp=den?316/per:23.5,rh=den?sp:22,esc=den?sp*.9/(10*SPRI):.36;
    // si el libro tiene muchas piezas (ej. 87) se dibujan en miniatura, en 3 filas, para que quepan en la tarjeta
    L.forEach((b,i)=>{if(!b.ok)return;const ok=sionOk(i,e.id),x=(den?20:26)+(i%per)*sp,yy=y-(den?18:12)+Math.floor(i/per)*rh;
     const im=P.add.image(x,yy,SPK(e.id,i)).setScale(esc);if(!ok)im.setTintFill(0x0e0a1c).setAlpha(.8)});
    T(P,180,y+36,av.n+'/'+av.t+' piezas',{fontSize:'7px',color:av.n===av.t?'#f2b632':'#3fd1b0'})
   }else T(P,180,y+6,'PRÓXIMAMENTE',{fontSize:'8px',color:'#6a6c80'});
   r.on('pointerdown',()=>{sfx.click();if(!on){P.info.setText(BARRIO[e.id]+': se abrirá cuando llegue el libro.');return}P.scene.start('Sion',{libro:e.id,ov:1,back:d.back})})});
  btn(P,180,606,220,34,'VOLVER',0x251d44,()=>{sfx.click();const bk=d.back||{s:'Inicio'};P.scene.start(bk.s,bk.d)},'9px')
 }
 // Un barrio: cuadrícula con las piezas de un libro
 barrio(){
  const P=this,d=P.d,LB=d.libro,E=CATALOGO.find(e=>e.id===LB)||CATALOGO[0],L=LB==='creencias'?BEL:unidades(LB),av=piezasLibro(LB),N=Math.max(L.length,av.t),PER=28;
  P.pg=d.pg||0;const NP=Math.max(1,Math.ceil(N/PER));
  T(P,180,26,BARRIO[LB]||'BARRIO',{fontSize:'10px',color:'#'+('000000'+E.col.toString(16)).slice(-6)});
  T(P,180,50,'PIEZAS '+av.n+'/'+av.t,{fontSize:'8px',color:'#c9b98f'});
  P.add.rectangle(180,296,352,448,0x2a2150).setStrokeStyle(4,0x8a5a2b);
  P.add.rectangle(180,64,352,6,0x8a5a2b);
  for(let k=0;k<PER;k++){
   const i=P.pg*PER+k;if(i>=N)break;
   const col=k%4,row=Math.floor(k/4),x=48+col*88,y=102+row*62,b=L[i],ok=b&&b.ok&&sionOk(i,LB);
   const r=P.add.rectangle(x,y,80,56,ok?0x3a2f66:0x201a3d).setStrokeStyle(2,ok?0xf2b632:0x3a3260);
   if(b&&b.ok){
    const im=P.add.image(x,y-6,SPK(LB,i)).setScale(.8);if(!ok)im.setTintFill(0x0e0a1c).setAlpha(.8);
    if(ok)P.tweens.add({targets:im,y:y-8,duration:900+(i%5)*120,yoyo:true,repeat:-1,ease:'Sine.easeInOut'});
    r.setInteractive({useHandCursor:true}).on('pointerdown',()=>P.show(i))}
   T(P,x,y+22,String(i+1),{fontSize:'7px',color:ok?'#f4e4bc':'#6a6c80'})}
  P.info=T(P,180,552,av.n===av.t?'¡El barrio está completo!':'Cada '+(ETQ[LB]||'unidad')+' que completes construye una pieza.',{fontSize:'7px',wordWrap:{width:330},lineSpacing:5,color:'#c9b98f'});
  if(NP>1){
   btn(P,40,580,50,20,'<',0x251d44,()=>{if(P.pg>0){sfx.click();P.scene.start('Sion',{libro:LB,pg:P.pg-1,ov:d.ov,back:d.back})}},'8px');
   btn(P,320,580,50,20,'>',0x251d44,()=>{if(P.pg<NP-1){sfx.click();P.scene.start('Sion',{libro:LB,pg:P.pg+1,ov:d.ov,back:d.back})}},'8px')}
  btn(P,180,606,220,34,'VOLVER',0x251d44,()=>{sfx.click();
   if(d.ov)P.scene.start('Sion',{back:d.back});else{const bk=d.back||{s:'Inicio'};P.scene.start(bk.s,bk.d)}},'9px');
  if(d.open!==undefined)P.show(d.open)
 }
 show(i){
  const P=this,LB=P.d.libro;if(P.ovl)return;sfx.click();
  const B=(LB==='creencias'?BEL:unidades(LB))[i],ok=sionOk(i,LB),et=(ETQ[LB]||'unidad'),c=P.ovl=P.add.container(0,0).setDepth(40),it=[];
  it.push(P.add.rectangle(W/2,H/2,W,H,0x000000,.7).setInteractive());
  it.push(P.add.rectangle(180,300,336,440,0xf4e4bc).setStrokeStyle(4,0x8a5a2b));
  const im=P.add.image(180,130,SPK(LB,i)).setScale(1.6);if(!ok)im.setTintFill(0x6b4a2b).setAlpha(.5);it.push(im);
  it.push(T(P,180,210,ok?B.piece.toUpperCase():'???',{fontSize:'10px',color:'#8a2b2b',wordWrap:{width:300},lineSpacing:4}));
  it.push(T(P,180,236,et.toUpperCase()+' '+(i+1)+' · '+B.n,{fontSize:'7px',color:'#6b4a2b',wordWrap:{width:300}}));
  const body=ok?B.pt+'\n\n'+B.pr:'Aún no está construida. Completa los 4 niveles del '+et+' '+(i+1)+' ('+B.n+') para levantar esta pieza de Sion.';
  it.push(T(P,180,300,body,{fontSize:'8px',color:'#1b1630',wordWrap:{width:290},lineSpacing:7}).setOrigin(.5,0));
  const cb=btn(P,180,480,160,38,'CERRAR',0x1b1630,()=>{c.destroy();P.ovl=null});
  it.push(cb.r,cb.t);c.add(it)
 }
}
