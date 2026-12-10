// Migrado de prototipo/js/arte_jefes.js (módulo ES). No cambia la lógica del juego.
import {BIBLIOTECA,JK} from './base.js'
import {HEROES} from './personajes.js'
import {HH,HW,dibujarHeroe} from './arte_heroes.js'
import {BPAL} from './graficos.js'
import {T} from './ui.js'
// arte_jefes.js: dibujos de los jefes.
// 1) Jefes que son PERSONAS de la Biblia: se arman con el mismo sistema que los héroes (arte_heroes.js),
//    pero con ojos rojos y cejas fruncidas (mal:1). JEFEV lo describe por nombre; «dos» dibuja a dos personas
//    y «T» dice qué héroe aparece cuando el jefe se transforma.
// 2) El resto de los jefes: se usan sus dibujos de 18 x 14 (contenido/libros/creencias/unidades.json), pero se
//    suavizan (Scale2x, queda de 36 x 28), se les pone contorno oscuro y luz arriba / sombra abajo.
export const JEFEV={
 'EL REY SAÚL':{v:{sk:'media',hair:'corto',hc:0x1b1630,head:'corona',hd:0xf2b632,hd2:0xc8323c,beard:'corta',bc:0x1b1630,body:'larga',c1:0x8a2b2b,c2:0xf2b632,c3:0x4a3220,item:'lanza',mal:1}},
 'SIMÓN EL MAGO':{v:{sk:'clara',hair:'corto',hc:0x1b1630,head:'turbante',hd:0x5a3b6b,hd2:0xf2b632,beard:'corta',bc:0x1b1630,body:'larga',c1:0x3a2a5a,c2:0x9a6bd0,c3:0xf2b632,item:'orbe',ic:{p:0xb08af0,w:0xffffff},mal:1}},
 'SAULO DE TARSO':{v:{sk:'media',hair:'corto',hc:0x1b1630,head:'tela',hd:0xf4e4bc,hd2:0x2d4f9c,beard:'corta',bc:0x1b1630,body:'larga',c1:0xf4e4bc,c2:0x2d4f9c,c3:0x4a3220,item:'cadenas',mal:1},T:'pab'},
 'NABUCODONOSOR':{v:{sk:'media',hair:'rizado',hc:0x1b1630,head:'coronaAlta',hd:0xf2b632,hd2:0xc8323c,beard:'rizada',bc:0x1b1630,bc2:0x4a3220,body:'larga',c1:0x5a3b6b,c2:0xf2b632,c3:0xf2b632,item:'cetro',mal:1},T:'nab',alza:1},
 'SANBALAT':{v:{sk:'media',hair:'corto',hc:0x2a1a10,head:'turbante',hd:0x2f4a34,hd2:0x6f9a4a,beard:'corta',bc:0x2a1a10,body:'larga',c1:0x2f4a34,c2:0x6f9a4a,c3:0x4a3220,item:'pergamino',mal:1}},
 'GOLIAT':{v:{sk:'oscura',hair:'corto',hc:0x1b1630,head:'casco',hd:0xb07a52,hd2:0x6b4a2b,beard:'corta',bc:0x1b1630,body:'armadura',c1:0x8a5a2b,c2:0xb07a52,c3:0x4a3220,item:'lanzaC',mal:1},p:6}, // gigante: píxeles más grandes
 'EL FARAÓN':{v:{sk:'media',hair:'calvo',hc:0x1b1630,head:'tela',hd:0xf2b632,hd2:0x2d4f9c,beard:'corta',bc:0x2d4f9c,body:'larga',c1:0xf4e4bc,c2:0xf2b632,c3:0xf2b632,item:'cetro',mal:1}},
 'DIÓTREFES':{v:{sk:'media',hair:'corto',hc:0x6a6c80,head:'gorro',hd:0x5a3b6b,hd2:0xf2b632,beard:'corta',bc:0x6a6c80,body:'larga',c1:0x5a3b6b,c2:0xf2b632,c3:0xf2b632,alza:1,mal:1}},
 'ANÁS Y CAIFÁS':{dos:[{sk:'media',hair:'corto',hc:0xe8e8e8,head:'mitra',beard:'larga',bc:0xe8e8e8,body:'sacerdote',c1:0x2d4f9c,c2:0xf2b632,c3:0x2d4f9c,mal:1},{sk:'media',hair:'corto',hc:0x1b1630,head:'mitra',beard:'corta',bc:0x1b1630,body:'sacerdote',c1:0x8a2b2b,c2:0xf2b632,c3:0x8a2b2b,mal:1}]},
 'CORÉ':{v:{sk:'oscura',hair:'salvaje',hc:0x1b1630,head:'turbante',hd:0x6b4a2b,hd2:0xc9b98f,beard:'larga',bc:0x1b1630,body:'tunica',c1:0x8a5a2b,c2:0xf4e4bc,c3:0xc8323c,item:'incensario',mal:1}},
 'JEZABEL':{v:{sk:'clara',hair:'largo',hc:0x1b1630,head:'corona',hd:0xf2b632,hd2:0x9a6bd0,body:'vestido',c1:0x5a3b6b,c2:0xf2b632,c3:0xc8323c,item:'espejo',mal:1}},
 'ABSALÓN':{v:{sk:'clara',hair:'largo',hc:0x6b4a2b,head:'diadema',hd:0xf2b632,body:'larga',c1:0xc8323c,c2:0xf2b632,c3:0xf2b632,item:'lanza',mal:1}},
 'NAAMÁN':{v:{sk:'media',hair:'corto',hc:0x1b1630,head:'casco',hd:0x9aa0b4,hd2:0xc8323c,beard:'corta',bc:0x1b1630,body:'armadura',c1:0xc8323c,c2:0x9aa0b4,c3:0x4a3220,item:'espada',mal:1,lepra:1},T:'naa'},
 'JUDAS ISCARIOTE':{v:{sk:'media',hair:'corto',hc:0x8a3a1a,head:'velo',hd:0x2a2a3a,hd2:0x4a4a5a,beard:'corta',bc:0x8a3a1a,body:'tunica',c1:0x3a3a4a,c2:0x6a6c80,c3:0x1b1630,item:'bolsa',mal:1}},
 'LOS HIJOS DE ESCEVA':{dos:[{sk:'media',hair:'corto',hc:0x2a1a10,head:'turbante',hd:0xf4e4bc,hd2:0x2d4f9c,beard:'corta',bc:0x2a1a10,body:'larga',c1:0xf4e4bc,c2:0x2d4f9c,c3:0x2d4f9c,mal:1},{sk:'media',hair:'rizado',hc:0x6b4a2b,head:'gorro',hd:0xf4e4bc,hd2:0xc8323c,beard:'corta',bc:0x6b4a2b,body:'larga',c1:0xf4e4bc,c2:0xc8323c,c3:0xc8323c,alza:1,mal:1}]},
 'HANANÍAS':{v:{sk:'media',hair:'corto',hc:0x2a1a10,head:'turbante',hd:0x2d4f9c,hd2:0xf2b632,beard:'corta',bc:0x2a1a10,body:'larga',c1:0x2d4f9c,c2:0xf2b632,c3:0xf2b632,item:'yugo',mal:1}},
 'GIEZI':{v:{sk:'clara',hair:'calvo',hc:0x4a3220,body:'tunica',c1:0xb07a52,c2:0x8a5a2b,c3:0x6b4a2b,item:'bolsa',mal:1,lepra:1}},
 'BELSASAR':{v:{sk:'media',hair:'rizado',hc:0x1b1630,head:'corona',hd:0xf2b632,hd2:0x3fd1b0,beard:'rizada',bc:0x1b1630,bc2:0x4a3220,body:'larga',c1:0x5a3b6b,c2:0xf2b632,c3:0xf2b632,item:'copa',mal:1}},
 'ACÁN':{v:{sk:'media',hair:'corto',hc:0x2a1a10,head:'tela',hd:0x6b4a2b,hd2:0x4a3220,beard:'corta',bc:0x2a1a10,body:'tunica',c1:0x6b4a2b,c2:0x4a3220,c3:0x2a1a10,item:'lingote',mal:1}},
 'DALILA':{v:{sk:'clara',hair:'largo',hc:0x3a2414,head:'diadema',hd:0xf2b632,hd2:0xc8323c,body:'vestido',c1:0xc8323c,c2:0xf2b632,c3:0x6b4a2b,item:'tijeras',mal:1}},
 'LOS HIJOS DE ELÍ':{dos:[{sk:'media',hair:'corto',hc:0x4a2e1b,head:'gorro',hd:0x8a2b2b,hd2:0xf2b632,beard:'corta',bc:0x4a2e1b,body:'larga',c1:0x8a2b2b,c2:0xf2b632,c3:0x8a2b2b,item:'tenedor',mal:1},{sk:'media',hair:'rizado',hc:0x2a1a10,head:'turbante',hd:0xf4e4bc,hd2:0x8a2b2b,body:'larga',c1:0x6b4a2b,c2:0xf2b632,c3:0x6b4a2b,item:'tenedor',mal:1}]},
 'EL FARISEO':{v:{sk:'media',hair:'corto',hc:0x1b1630,head:'turbante',hd:0xf4e4bc,hd2:0x2d4f9c,beard:'larga',bc:0x1b1630,body:'larga',c1:0xf4e4bc,c2:0x2d4f9c,c3:0x4a3220,item:'pergamino',mal:1}},
 'EL JOVEN RICO':{v:{sk:'clara',hair:'rizado',hc:0x4a2e1b,head:'diadema',hd:0xf2b632,body:'larga',c1:0x9a6bd0,c2:0xf2b632,c3:0xf2b632,item:'bolsa',mal:1}},
 'EL REY MANASÉS':{v:{sk:'media',hair:'corto',hc:0x4a3220,head:'corona',hd:0xf2b632,hd2:0x5a3b6b,beard:'corta',bc:0x4a3220,body:'larga',c1:0x3a2a5a,c2:0xf2b632,c3:0x1b1630,item:'cadenas',mal:1},T:'man',alza:1},
 'EL CARCELERO DE FILIPOS':{v:{sk:'media',hair:'corto',hc:0x2a1a10,beard:'corta',bc:0x2a1a10,body:'armadura',c1:0x4a3a2a,c2:0x6a6c80,c3:0x1b1630,item:'espada',mal:1},T:'car'},
 'EL SIERVO PEREZOSO':{v:{sk:'clara',hair:'corto',hc:0x6b4a2b,body:'tunica',c1:0x6b5a3a,c2:0x4a3f28,c3:0x2a1a10,item:'bolsa',mal:1}},
 'JONÁS EL FUGITIVO':{v:{sk:'media',hair:'corto',hc:0x1b1630,head:'velo',hd:0x2a2a3a,hd2:0x4a4a5a,beard:'corta',bc:0x1b1630,body:'tunica',c1:0x2a2a3a,c2:0x4a4a5a,c3:0x1b1630,item:'caña',mal:1},T:'jon'},
 'TOMÁS EL INCRÉDULO':{v:{sk:'oscura',hair:'rizado',hc:0x1b1630,beard:'corta',bc:0x1b1630,body:'tunica',c1:0x3a3a4a,c2:0x6a6c80,c3:0x1b1630,mal:1},T:'tom'},
 'LA PITONISA DE ENDOR':{v:{sk:'clara',hair:'largo',hc:0x9a9aae,head:'velo',hd:0x3a2a5a,hd2:0x5a3b6b,body:'vestido',c1:0x2a2a3a,c2:0x5a3b6b,c3:0x1b1630,item:'orbe',ic:{p:0x6fd16a,w:0xe0ffd0},mal:1}}
};
export const OUTC=0x120d22;
export function mulC(c,f){const r=Math.min(255,Math.round((c>>16&255)*f)),g=Math.min(255,Math.round((c>>8&255)*f)),b=Math.min(255,Math.round((c&255)*f));return (r<<16)|(g<<8)|b}
// Añade un píxel de contorno oscuro alrededor de la figura (la cuadrícula crece 1 por lado) y da luz arriba / sombra abajo.
export function contorno(G){
 const h=G.length,w=G[0].length,N=Array.from({length:h+2},()=>Array(w+2).fill(null));
 const at=(x,y)=>(x<0||y<0||x>=w||y>=h)?null:G[y][x];
 for(let y=-1;y<=h;y++)for(let x=-1;x<=w;x++){const c=at(x,y);
  if(c!=null){N[y+1][x+1]=at(x,y-1)==null?mulC(c,1.18):at(x,y+1)==null?mulC(c,.8):c}
  else if(at(x-1,y)!=null||at(x+1,y)!=null||at(x,y-1)!=null||at(x,y+1)!=null)N[y+1][x+1]=OUTC}
 return N
}
// Scale2x: dobla la resolución suavizando las diagonales (null = transparente)
export function scale2x(G){
 const h=G.length,w=G[0].length,N=Array.from({length:h*2},()=>Array(w*2).fill(null));
 const at=(x,y)=>(x<0||y<0||x>=w||y>=h)?null:G[y][x];
 for(let y=0;y<h;y++)for(let x=0;x<w;x++){
  const P=G[y][x],A=at(x,y-1),B=at(x+1,y),C=at(x-1,y),D=at(x,y+1);
  N[2*y][2*x]=(C===A&&C!==D&&A!==B)?A:P;
  N[2*y][2*x+1]=(A===B&&A!==C&&B!==D)?B:P;
  N[2*y+1][2*x]=(D===C&&D!==B&&C!==A)?C:P;
  N[2*y+1][2*x+1]=(B===D&&B!==A&&D!==C)?D:P}
 return N
}
// Recorta las filas y columnas vacías de la cuadrícula
export function recortar(G){
 let y0=G.length,y1=-1,x0=G[0].length,x1=-1;
 G.forEach((r,y)=>r.forEach((c,x)=>{if(c!=null){y0=Math.min(y0,y);y1=Math.max(y1,y);x0=Math.min(x0,x);x1=Math.max(x1,x)}}));
 return G.slice(y0,y1+1).map(r=>r.slice(x0,x1+1))
}
export function pintar(sc,key,G,p){
 if(sc.textures.exists(key))return;
 const g=sc.make.graphics({x:0,y:0,add:false});
 G.forEach((r,y)=>r.forEach((c,x)=>{if(c!=null){g.fillStyle(c,1);g.fillRect(x*p,y*p,p,p)}}));
 g.generateTexture(key,G[0].length*p,G.length*p);g.destroy()
}
// Dibujo de 18 x 14 (filas de letras de BPAL) -> cuadrícula de colores
export function filasAColores(rows){return rows.map(r=>[...r].map(ch=>ch==='.'?null:BPAL[ch]))}
export function jefeComun(sc,key,rows){pintar(sc,key,contorno(scale2x(filasAColores(rows))),3)}
// Persona: una o dos figuras. h = {v} | {dos:[v,v]}; para el jefe transformado, h = héroe
export function jefePersona(sc,key,e,heroeT){
 if(sc.textures.exists(key))return;
 if(heroeT){const v=Object.assign({},heroeT.v,{alza:1});pintar(sc,key,recortar(contorno(dibujarHeroe({v}))),5);return}
 if(e.dos){ // dos figuras lado a lado
  const a=dibujarHeroe({v:e.dos[0]}),b=dibujarHeroe({v:e.dos[1]}),G=Array.from({length:HH},()=>Array(HW*2+2).fill(null));
  a.forEach((r,y)=>r.forEach((c,x)=>{if(c!=null)G[y][x]=c}));
  b.forEach((r,y)=>r.forEach((c,x)=>{if(c!=null)G[y][x+HW+2]=c}));
  pintar(sc,key,recortar(contorno(G)),4);return}
 pintar(sc,key,recortar(contorno(dibujarHeroe({v:e.v}))),e.p||5)
}
export function mkBosses(sc){
 Object.keys(BIBLIOTECA).forEach(L=>BIBLIOTECA[L].forEach((b,bi)=>{if(!b)return;
  b.tiers.forEach((t,lv)=>{
   const k=JK(L,bi,lv),e=JEFEV[t.e];
   if(e)jefePersona(sc,k,e);else jefeComun(sc,k,t.dib);
   if(t.dibT){if(e&&e.T)jefePersona(sc,k+'t',e,HEROES.find(h=>h.k===e.T));else jefeComun(sc,k+'t',t.dibT)}
  })}))
}
