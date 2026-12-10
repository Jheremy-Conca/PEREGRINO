// Migrado de prototipo/js/arte_heroes.js (módulo ES). No cambia la lógica del juego.
import {H} from './base.js'
// arte_heroes.js: dibuja a cada héroe en una cuadrícula de 16 x 20 píxeles a partir de su descripción (h.v).
// Cada héroe se arma con piezas: tono de piel, peinado, tocado, barba, ropa y objeto en la mano.
// Así cada uno tiene su silueta propia. Para cambiar a un héroe se edita su campo v en personajes.js.
export const HW=16,HH=20;
export const HI={ // colores de los objetos (letras de los dibujos de objetos)
 a:0xf2b632,b:0x6b4a2b,B:0x4a3220,y:0xf2b632,Y:0xffe27a,w:0xffffff,k:0x1b1630,r:0xc8323c,g:0x6f9a4a,G:0x2f4a34,s:0x9aa0b4,S:0x5f6478,
 p:0xf08fb0,o:0xff6a3d,c:0x8fd6e8,l:0xe8d9a8,n:0x8a5a2b,u:0x2d4f9c};
// Objetos: [x, y, filas]. Se dibujan encima del cuerpo; la mano derecha está en (12,14).
export const OBJ={
 baculo:[13,1,["bb",...Array(17).fill("b.")]],
 caña:[13,2,["l.","bl","b.","b.",...Array(14).fill("b.")]],
 arpa:[12,6,[".yy.","yw.y","ywyy","y.wy","yywy","yyyy","y.b."]],
 llaves:[12,10,["ys..","y.s.","yyys",".b.."]],
 pergamino:[12,9,["wwww","lllw","lklw","lllw","wwww"]],
 pluma:[12,5,["..ww",".ww.","kw..","k..."]],
 estrellas:[11,2,[".Y.Y.","YYYYY",".YYY.","Y.Y.Y"]],
 martillo:[12,9,["sss.","sssb",".b..",".b..",".b.."]],
 vasija:[12,11,[".nn.","nnnn","nBBn","nnnn",".nn."]],
 hoja:[12,10,["g.gg","ggGg",".gGg","..g."]],
 fuego:[12,7,["..o.",".oYo","oYYo","oYYo",".oo."]],
 frasco:[12,10,[".ww.","wppw","wppw","wppw",".ww."]],
 frasco2:[12,9,["..pp",".ww.","wppw","wp.w",".ww."]],
 bolsa:[12,10,[".bb.","bbbb","byyb","byyb",".bb."]],
 moneda:[12,9,[".yy.","yYYy","yYYy",".yy."]],
 cetro:[13,3,["yy","yy","b.","b.","b.","b.","b.","b.","b.","b.","b.","b.","b.","b."]],
 tela:[12,9,["rrrr","rwwr","rrrr","rr.r","r..r"]],
 tienda:[12,10,["..w.",".www","wwww","wkkw","wkkw"]],
 espigas:[12,5,["y.y.","yyy.","yyyy",".bb.",".b..",".b..",".b..",".b..",".b.."]],
 paloma:[12,6,[".ww.","wwww","kww.","gg..",".g.."]],
 ladrillo:[12,11,["nnnn","nbnn","nnnb"]],
 lampara:[12,8,["..y.",".yYy",".nn.","nnnn","nYYn",".nn."]],
 incensario:[12,9,["a..a",".a.a","..aa",".yy.","yyyy","yyyy",".yy."]],
 brasa:[12,10,["ss..",".sss",".sso","..oY"]],
 copa:[12,9,["yyyy","yYYy",".yy.",".yy.","yyyy"]],
 espada:[13,4,["s","s","s","s","s","s","s","s","y","yk","b"]],
 lanza:[13,0,["S","s",...Array(18).fill("b")]],
 lanzaC:[13,4,["S","s",...Array(14).fill("b")]],
 orbe:[12,8,[".pp.","pwpp","pppp",".pp."]],
 cadenas:[12,10,["s.s.",".s.s","s.s.",".s.s"]],
 yugo:[11,8,["bbbbbb","b....b"]],
 lingote:[12,11,[".yyy","yYYy","yyyy"]],
 tijeras:[12,9,["s..s",".ss.",".ss.","b..b","b..b"]],
 tenedor:[11,6,["s.s.s","s.s.s","sssss","..b..","..b..","..b..","..b..","..b.."]],
 espejo:[12,8,[".ss.","sccs","sccs",".ss.","..b."]],
 antorcha:[13,4,[".o","oY","oY","bo","b.","b.","b.","b.","b.","b."]],
 cayado:[12,1,["bbb.","b..b","b...",...Array(15).fill("b...")]],
 red:[11,6,["wkwkw","kwkwk","wkwkw","kwkwk",".wkw.","..b..","..b..","..b..","..b..","..b.."]],
 trompeta:[11,8,["yyyy.","yYYyy","yyyyYY","....yY"]],
 libro:[12,9,["nnnn","nlln","nlln","nnnn"]]
};
// Objetos de la mano izquierda (campo item2 del héroe)
export const OBJ2={
 escudo:[0,10,["ssss","sSSs","sSSs",".ss."]],
 escudoR:[0,10,["rrrr","ryyr","ryyr",".rr."]],
 libro:[0,11,["nnnn","nlln","nlln","nnnn"]],
 trompeta:[0,10,[".yyyy","yYYyyY","yyyyYY"]]
};
// Piel
export const PIEL={clara:0xf0c08a,media:0xd9a066,oscura:0xa8714a,negra:0x7a4a2c};
export function dibujarHeroe(h){
 const v=h.v,G=Array.from({length:HH},()=>Array(HW).fill(null));
 const set=(x,y,c)=>{if(x>=0&&x<HW&&y>=0&&y<HH&&c!=null)G[y][x]=c};
 const rect=(x,y,w,hh,c)=>{for(let j=0;j<hh;j++)for(let i=0;i<w;i++)set(x+i,y+j,c)};
 const sk=PIEL[v.sk||'media'],dk=0x1b1630,c1=v.c1,c2=v.c2!=null?v.c2:c1,c3=v.c3!=null?v.c3:0x6b4a2b;
 // aura (resplandor detrás del héroe)
 if(v.aura){for(let y=2;y<19;y++)for(let x=1;x<15;x++)if((x+y)%2===0&&(x<4||x>11||y<3))set(x,y,v.aura)}
 // capa o manto detrás de los brazos
 if(v.cape!=null){rect(3,9,10,9,v.cape)}
 // pelo largo detrás del cuerpo
 if(v.hair==='largo'||v.head==='velo'&&v.hair==='largo'){rect(4,3,8,9,v.hc)}
 // cuerpo
 const b=v.body,legs=()=>{rect(5,17,2,2,sk);rect(9,17,2,2,sk);rect(5,19,2,1,c3);rect(9,19,2,1,c3)};
 const arms=(c)=>{rect(3,10,1,4,c);rect(12,10,1,4,c);set(3,14,sk);set(12,14,sk);set(3,13,sk);set(12,13,sk)};
 if(b==='tunica'||b==='piel'||b==='armadura'){
  rect(4,9,8,7,c1);arms(b==='armadura'?c2:c1);legs();rect(4,12,8,1,c3);
  if(b==='tunica'){rect(5,16,6,1,c1);rect(4,15,8,2,c1)}
  if(b==='piel'){for(let x=4;x<12;x++){if(x%2)set(x,16,c1);else set(x,16,c2);set(x,10+(x%3),c2)}rect(4,15,8,1,c1)}
  if(b==='armadura'){rect(5,10,6,3,c2);rect(7,10,2,3,c1);for(let x=4;x<12;x++)set(x,15,x%2?c2:c1),set(x,16,x%2?c1:c2);rect(4,15,8,2,c1);for(let x=4;x<12;x+=2){set(x,15,c2);set(x,16,c2)}}
  if(b==='tunica'){rect(4,9,8,1,c2)} // cuello
 }
 if(b==='larga'||b==='sacerdote'||b==='vendas'||b==='multicolor'){
  rect(4,9,8,6,c1);rect(3,15,10,4,c1);arms(c1);rect(5,19,2,1,c3);rect(9,19,2,1,c3);
  rect(4,12,8,1,c3);rect(3,18,10,1,c2);
  if(b==='sacerdote'){rect(5,10,6,3,c2);set(6,11,0xc8323c);set(7,11,0x2d4f9c);set(8,11,0x3fd1b0);set(9,11,0xff6a3d);for(let x=3;x<13;x++)set(x,18,x%2?0xf2b632:0xc8323c);rect(4,12,8,1,0x2d4f9c)}
  if(b==='vendas'){for(let y=9;y<19;y+=2)for(let x=3;x<13;x++)set(x,y,c2);for(let y=10;y<14;y+=2){set(3,y,c1);set(12,y,c1)}set(3,14,sk);set(12,14,sk);set(3,13,sk);set(12,13,sk)}
  if(b==='multicolor'){const col=[0xc8323c,0xf2b632,0x3fd1b0,0x2d4f9c,0x9a6bd0];for(let y=9;y<19;y++)for(let x=3;x<13;x++){if(y>14||x>3&&x<12)set(x,y,col[(x+Math.floor(y/3))%5])}rect(3,15,1,3,sk);rect(12,15,1,0,sk);set(3,14,sk);set(12,14,sk);set(3,13,sk);set(12,13,sk)}
 }
 if(b==='vestido'){
  rect(5,9,6,5,c1);for(let y=14;y<19;y++){const w=Math.min(10,6+(y-13));rect(8-w/2,y,w,1,c1)}rect(3,18,10,1,c2);rect(5,12,6,1,c3);
  rect(4,10,1,4,c1);rect(11,10,1,4,c1);set(4,14,sk);set(11,14,sk);set(4,13,sk);set(11,13,sk);rect(5,19,2,1,c3);rect(9,19,2,1,c3);rect(5,9,6,1,c2)
 }
 if(b==='hojas'){
  rect(4,9,8,6,sk);rect(3,10,1,4,sk);rect(12,10,1,4,sk);legs();rect(4,9,8,1,sk);
  for(let y=14;y<17;y++)for(let x=5+(y-14);x<11-(y-14);x++)set(x,y,(x+y)%2?0x6f9a4a:0x2f4a34);
 }
 // cabeza
 rect(5,3,6,6,sk);set(7,9,sk);set(8,9,sk);
 set(6,6,dk);set(9,6,dk);
 if(!v.beard)rect(7,8,2,1,0xa8523a);
 // jefes: ojos rojos y cejas fruncidas; lepra: manchas blancas
 if(v.mal){set(6,6,0xff4a3a);set(9,6,0xff4a3a);set(5,5,dk);set(6,5,dk);set(9,5,dk);set(10,5,dk)}
 if(v.lepra){[[6,4],[9,3],[5,7],[10,6],[8,4],[3,11],[12,12],[7,9]].forEach(p=>set(p[0],p[1],0xffffff))}
 // peinado
 const hc=v.hc;
 if(v.hair==='corto'){rect(5,2,6,2,hc);set(5,4,hc);set(10,4,hc)}
 if(v.hair==='largo'){rect(5,2,6,2,hc);rect(4,3,1,9,hc);rect(11,3,1,9,hc);set(5,4,hc);set(10,4,hc);rect(5,4,1,3,hc);rect(10,4,1,3,hc)}
 if(v.hair==='trenza'){rect(5,2,6,2,hc);rect(4,3,1,5,hc);rect(11,3,1,5,hc);set(5,4,hc);set(10,4,hc);for(let y=8;y<15;y++)set(11+(y%2),y,hc)}
 if(v.hair==='moño'){rect(5,2,6,2,hc);rect(7,0,2,2,hc);set(5,4,hc);set(10,4,hc)}
 if(v.hair==='melena'){rect(5,2,6,2,hc);rect(4,3,1,7,hc);rect(11,3,1,7,hc);set(5,4,hc);set(10,4,hc)}
 if(v.hair==='calvo'){rect(5,5,1,2,hc);rect(10,5,1,2,hc);set(5,4,hc);set(10,4,hc)}
 if(v.hair==='rizado'){rect(4,2,8,2,hc);set(4,4,hc);set(11,4,hc);set(4,1,hc);set(11,1,hc);rect(6,1,4,1,hc)}
 if(v.hair==='salvaje'){for(let x=4;x<12;x+=2)set(x,0,hc),set(x+1,1,hc);rect(4,1,8,1,hc);rect(4,2,8,2,hc);rect(4,4,1,5,hc);rect(11,4,1,5,hc);set(5,4,hc);set(10,4,hc);set(5,5,hc);set(10,5,hc)}
 // tocado
 const hd=v.hd,hd2=v.hd2!=null?v.hd2:hd,H=v.head;
 if(H==='turbante'){rect(4,1,8,3,hd);rect(5,0,6,1,hd);for(let x=4;x<12;x+=2)set(x,2,hd2);rect(5,4,6,1,hd2)}
 if(H==='corona'){rect(5,2,6,1,hd);for(const x of[5,7,8,10])set(x,1,hd);set(7,2,hd2);set(8,2,hd2);rect(5,3,6,1,hd)}
 if(H==='coronaAlta'){rect(5,2,6,2,hd);rect(5,1,6,1,hd);for(const x of[5,7,8,10])set(x,0,hd);set(6,1,hd2);set(9,1,hd2);set(7,2,hd2);set(8,2,hd2)}
 if(H==='casco'){rect(5,1,6,3,hd);rect(7,0,2,1,hd2);rect(4,3,1,2,hd);rect(11,3,1,2,hd);rect(7,4,2,2,hd2);rect(5,3,6,1,hd2)}
 if(H==='velo'){rect(4,1,8,3,hd);rect(4,4,2,7,hd);rect(10,4,2,7,hd);rect(5,3,6,1,hd2)}
 if(H==='tela'){rect(4,1,8,3,hd);rect(4,4,1,3,hd);rect(11,4,1,3,hd);for(let x=4;x<12;x+=2)set(x,2,hd2);rect(5,3,6,1,hd2)}
 if(H==='gorro'){rect(5,0,6,3,hd);rect(4,3,8,1,hd2)}
 if(H==='mitra'){rect(5,0,6,3,hd);rect(6,1,4,1,0xf2b632);rect(5,3,6,1,0x2d4f9c);rect(7,0,2,1,0xf2b632)}
 if(H==='capucha'){rect(4,1,8,3,hd);rect(4,4,1,5,hd);rect(11,4,1,5,hd);rect(5,3,6,1,hd2);rect(4,9,1,1,hd2);rect(11,9,1,1,hd2)}
 if(H==='laurel'){rect(5,2,6,1,hd);set(4,3,hd2);set(11,3,hd2);set(5,3,hd);set(10,3,hd);set(6,1,hd2);set(9,1,hd2)}
 if(H==='sombrero'){rect(5,0,6,3,hd);rect(2,3,12,1,hd);rect(5,2,6,1,hd2)}
 if(H==='pañuelo'){rect(4,1,8,3,hd);rect(4,4,1,3,hd);rect(11,4,1,6,hd);set(12,5,hd);set(12,6,hd2);set(12,7,hd2);rect(5,3,6,1,hd2)}
 if(H==='diadema'){rect(5,3,6,1,hd);set(8,3,hd2)}
 // barba
 const bc=v.bc;
 if(v.beard==='corta'){rect(5,7,6,3,bc);rect(7,8,2,1,0xa8523a)}
 if(v.beard==='larga'||v.beard==='rizada'){
  rect(5,7,6,3,bc);rect(5,10,6,1,bc);rect(6,11,4,2,bc);rect(7,13,2,1,bc);rect(7,8,2,1,0xa8523a);
  if(v.beard==='rizada'){for(let y=9;y<14;y++)for(let x=5;x<11;x++)if((x+y)%2&&G[y][x]===bc)set(x,y,v.bc2||0x1b1630)}
 }
 if(v.beard==='canosa'){rect(5,7,6,3,bc);rect(5,10,6,1,bc);rect(6,11,4,3,bc);rect(7,14,2,1,bc);rect(7,8,2,1,0xa8523a)}
 // cinturón y detalles de ropa visibles sobre la barba
 // objeto en la mano
 if(v.item){const o=OBJ[v.item];o[2].forEach((row,j)=>[...row].forEach((ch,i)=>{if(ch!=='.')set(o[0]+i,o[1]+j,(v.ic&&v.ic[ch]!=null)?v.ic[ch]:HI[ch])}));set(12,13,sk);set(12,14,sk)}
 // objeto en la mano izquierda
 if(v.item2){const o=OBJ2[v.item2];o[2].forEach((row,j)=>[...row].forEach((ch,i)=>{if(ch!=='.')set(o[0]+i,o[1]+j,HI[ch])}))}
 // collar
 if(v.acc==='collar'){for(let x=6;x<10;x++)set(x,10,x%2?0xf2b632:0xffe27a)}
 // mano levantada
 if(v.alza){rect(12,6,1,5,c1);set(12,5,sk);set(12,6,sk)}
 return G
}
