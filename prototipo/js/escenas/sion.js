// Escena Sion: la Ciudad de Sion. Cada creencia completada construye una pieza (campo piece de la creencia).
// Las piezas aún no construidas se ven como una sombra. Al tocar una, se lee su pergamino.
// Iconos de 10 x 10 píxeles; cada letra es un color de BPAL (graficos.js). El icono de cada pieza
// se elige con el campo "piezaIcono" del JSON. «alias» reutiliza un dibujo cambiando colores.
const SPICO={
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
const SPRI=5; // tamaño de cada píxel del icono
function mkSion(sc){
 BEL.forEach((b,bi)=>{if(!b.ok)return;
  const k='sp'+bi;if(sc.textures.exists(k))return;
  let d=SPICO[b.pi]||SPICO.muralla,m={};
  if(!Array.isArray(d)){m=d.m;d=SPICO[d.de]}
  const g=sc.make.graphics({x:0,y:0,add:false});
  d.forEach((r,y)=>[...r].forEach((ch,x)=>{if(ch!=='.'){g.fillStyle(BPAL[m[ch]||ch],1);g.fillRect(x*SPRI,y*SPRI,SPRI,SPRI)}}));
  g.generateTexture(k,10*SPRI,10*SPRI);g.destroy()})
}
const sionOk=bi=>((PG('creencias')[bi]||[])[3]||0)>0;
class Sion extends Phaser.Scene{
 constructor(){super('Sion')}
 init(d){this.d=d||{}}
 create(){
  const P=this,d=P.d;P.ovl=null;mkSion(P);
  const all=BEL.map((b,i)=>i).filter(i=>BEL[i].ok),n=all.filter(sionOk).length;
  // El cielo se aclara a medida que se construye la ciudad
  const lerp=(a,b,t)=>Phaser.Display.Color.Interpolate.ColorWithColor(Phaser.Display.Color.ValueToColor(a),Phaser.Display.Color.ValueToColor(b),28,Math.min(28,t));
  const sk=lerp(0x1b1630,0x4a3f78,n),c=Phaser.Display.Color.GetColor(sk.r,sk.g,sk.b);
  P.cameras.main.setBackgroundColor(c);
  for(let i=0;i<30;i++)P.add.rectangle(R(0,W),R(50,120),2,2,0xf4e4bc,.3);
  T(P,180,26,'LA CIUDAD DE SION',{fontSize:'12px',color:'#f2b632'});
  T(P,180,50,'PIEZAS '+n+'/28',{fontSize:'8px',color:'#c9b98f'});
  // Muralla de la ciudad y suelo
  P.add.rectangle(180,296,352,448,0x2a2150).setStrokeStyle(4,0x8a5a2b);
  P.add.rectangle(180,64,352,6,0x8a5a2b);
  P.cells=[];
  for(let i=0;i<28;i++){
   const col=i%4,row=Math.floor(i/4),x=48+col*88,y=102+row*62,b=BEL[i],ok=b&&b.ok&&sionOk(i);
   const r=P.add.rectangle(x,y,80,56,ok?0x3a2f66:0x201a3d).setStrokeStyle(2,ok?0xf2b632:0x3a3260);
   if(b&&b.ok){
    const im=P.add.image(x,y-6,'sp'+i).setScale(.8);if(!ok)im.setTintFill(0x0e0a1c).setAlpha(.8);
    if(ok)P.tweens.add({targets:im,y:y-8,duration:900+(i%5)*120,yoyo:true,repeat:-1,ease:'Sine.easeInOut'});
    r.setInteractive({useHandCursor:true}).on('pointerdown',()=>P.show(i))}
   T(P,x,y+22,String(i+1),{fontSize:'7px',color:ok?'#f4e4bc':'#6a6c80'})}
  P.info=T(P,180,552,n===28?'¡La ciudad está completa!':'Cada creencia que completes construye una pieza.',{fontSize:'7px',wordWrap:{width:330},lineSpacing:5,color:'#c9b98f'});
  btn(P,180,604,220,36,'VOLVER',0x251d44,()=>{sfx.click();const bk=d.back||{s:'Inicio'};P.scene.start(bk.s,bk.d)},'9px');
  if(d.open!==undefined)P.show(d.open)
 }
 show(i){
  const P=this;if(P.ovl)return;sfx.click();
  const B=BEL[i],ok=sionOk(i),c=P.ovl=P.add.container(0,0).setDepth(40),it=[];
  it.push(P.add.rectangle(W/2,H/2,W,H,0x000000,.7).setInteractive());
  it.push(P.add.rectangle(180,300,336,440,0xf4e4bc).setStrokeStyle(4,0x8a5a2b));
  const im=P.add.image(180,130,'sp'+i).setScale(1.6);if(!ok)im.setTintFill(0x6b4a2b).setAlpha(.5);it.push(im);
  it.push(T(P,180,210,ok?B.piece.toUpperCase():'???',{fontSize:'10px',color:'#8a2b2b',wordWrap:{width:300},lineSpacing:4}));
  it.push(T(P,180,236,'CREENCIA '+(i+1)+' · '+B.n,{fontSize:'7px',color:'#6b4a2b',wordWrap:{width:300}}));
  const body=ok?B.pt+'\n\n'+B.pr:'Aún no está construida. Completa los 4 niveles de la creencia '+(i+1)+' ('+B.n+') para levantar esta pieza de Sion.';
  it.push(T(P,180,300,body,{fontSize:'8px',color:'#1b1630',wordWrap:{width:290},lineSpacing:7}).setOrigin(.5,0));
  const cb=btn(P,180,480,160,38,'CERRAR',0x1b1630,()=>{c.destroy();P.ovl=null});
  it.push(cb.r,cb.t);c.add(it)
 }
}
