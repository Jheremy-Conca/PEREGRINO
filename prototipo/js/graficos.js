// graficos.js: dibujos hechos en código (personajes y jefes).
function sprite(sc,key,p,w,h,rects){
 if(sc.textures.exists(key))return;
 const g=sc.make.graphics({x:0,y:0,add:false});
 rects.forEach(r=>{g.fillStyle(r[4],1);g.fillRect(r[0]*p,r[1]*p,r[2]*p,r[3]*p)});
 g.generateTexture(key,w*p,h*p);g.destroy()
}
// Jefes: cada uno tiene su propio dibujo (18 x 14 píxeles; «.» es transparente)
const BPAL={K:0x1b1630,R:0xff8a7a,r:0xc8323c,W:0xffffff,P:0xf4e4bc,p:0xc9b98f,G:0xf2b632,g:0xa8751a,B:0x6b4a2b,b:0x4a3220,S:0x9aa0b4,s:0x5f6478,V:0x5a3b6b,v:0x3a2a5a,N:0x2b1b4a,O:0xff6a3d,Y:0xffd34d,C:0x8fd6e8,c:0x2d6c8f,E:0x6f9a4a,e:0x2f4a34,A:0x9a9aae,a:0x6a6c80,L:0xb07a52,l:0x8a5a3a,U:0x2d4f9c,u:0x7fb7ff,F:0xf0c08a};
function pix(sc,key,rows){
 if(sc.textures.exists(key))return;
 const g=sc.make.graphics({x:0,y:0,add:false}),p=6;
 rows.forEach((r,y)=>[...r].forEach((ch,x)=>{if(ch!=='.'){g.fillStyle(BPAL[ch],1);g.fillRect(x*p,y*p,p,p)}}));
 g.generateTexture(key,18*p,14*p);g.destroy()
}
// Crea las texturas de todos los jefes a partir de los dibujos de cada creencia
// (campo "dibujo" de cada nivel en contenido/creencias.json; "dibujoTransformado" si el jefe se transforma).
function mkBosses(sc){
 BEL.forEach((b,bi)=>{if(!b.ok)return;
  b.tiers.forEach((t,lv)=>{pix(sc,'b'+bi+'_'+lv,t.dib);if(t.dibT)pix(sc,'b'+bi+'_'+lv+'t',t.dibT)})})
}
function mkHeroes(sc){
 HEROES.forEach(h=>{
  const r=[[2,1,4,3,0xf0c08a],[2,0,4,1.5,h.hair],[1.5,1,1,1.5,h.hair],[5.5,1,1,1.5,h.hair],[3,2.2,.7,.7,0x1b1630],[4.4,2.2,.7,.7,0x1b1630],[1,4,6,4,h.shirt],[0,4.5,1,2.5,0xf0c08a],[7,4.5,1,2.5,0xf0c08a],[2,8,1.7,2,0x3a2a1c],[4.3,8,1.7,2,0x3a2a1c],h.extra];
  if(h.long)r.push([1.5,1,1,4,h.hair],[5.5,1,1,4,h.hair]);
  if(h.beard)r.push([2.5,3,3,1.3,h.bc||0xe9e4d6]);
  sprite(sc,h.k,6,8,10,r)
 });
 mkBosses(sc)
}
