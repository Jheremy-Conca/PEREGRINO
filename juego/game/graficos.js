// Migrado de prototipo/js/graficos.js (módulo ES). No cambia la lógica del juego.
import {F,R,W} from './base.js'
import {HEROES,JESUS_ASPECTOS} from './personajes.js'
import {HH,HW,dibujarHeroe} from './arte_heroes.js'
import {mkBosses} from './arte_jefes.js'
// graficos.js: dibujos hechos en código (personajes y jefes).
export function sprite(sc,key,p,w,h,rects){
 if(sc.textures.exists(key))return;
 const g=sc.make.graphics({x:0,y:0,add:false});
 rects.forEach(r=>{g.fillStyle(r[4],1);g.fillRect(r[0]*p,r[1]*p,r[2]*p,r[3]*p)});
 g.generateTexture(key,w*p,h*p);g.destroy()
}
// Jefes: cada uno tiene su propio dibujo (18 x 14 píxeles; «.» es transparente)
export const BPAL={K:0x1b1630,R:0xff8a7a,r:0xc8323c,W:0xffffff,P:0xf4e4bc,p:0xc9b98f,G:0xf2b632,g:0xa8751a,B:0x6b4a2b,b:0x4a3220,S:0x9aa0b4,s:0x5f6478,V:0x5a3b6b,v:0x3a2a5a,N:0x2b1b4a,O:0xff6a3d,Y:0xffd34d,C:0x8fd6e8,c:0x2d6c8f,E:0x6f9a4a,e:0x2f4a34,A:0x9a9aae,a:0x6a6c80,L:0xb07a52,l:0x8a5a3a,U:0x2d4f9c,u:0x7fb7ff,F:0xf0c08a};
export function pix(sc,key,rows){
 if(sc.textures.exists(key))return;
 const g=sc.make.graphics({x:0,y:0,add:false}),p=6;
 rows.forEach((r,y)=>[...r].forEach((ch,x)=>{if(ch!=='.'){g.fillStyle(BPAL[ch],1);g.fillRect(x*p,y*p,p,p)}}));
 g.generateTexture(key,18*p,14*p);g.destroy()
}
// Crea las texturas de todos los jefes a partir de los dibujos de cada creencia
// (campo "dibujo" de cada nivel en contenido/libros/creencias/unidades.json; "dibujoTransformado" si el jefe se transforma).
// mkBosses (los dibujos de los jefes) está en arte_jefes.js
export function mkHeroes(sc){
 // Cada héroe se dibuja en 16 x 20 píxeles de 3 (48 x 60), ver arte_heroes.js
 HEROES.concat(JESUS_ASPECTOS).forEach(h=>{
  if(sc.textures.exists(h.k))return;
  const G=dibujarHeroe(h),g=sc.make.graphics({x:0,y:0,add:false});
  G.forEach((r,y)=>r.forEach((c,x)=>{if(c!=null){g.fillStyle(c,1);g.fillRect(x*3,y*3,3,3)}}));
  g.generateTexture(h.k,HW*3,HH*3);g.destroy()
 });
 mkBosses(sc)
}
