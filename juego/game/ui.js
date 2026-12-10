// Migrado de prototipo/js/ui.js (módulo ES). No cambia la lógica del juego.
import {F,R,W} from './base.js'
// ui.js: textos, botones, fondo de estrellas y progreso guardado (localStorage "pgs2").
// Las mayúsculas con tilde (fuente «Peregrino Tildes») suben 3 píxeles sobre la letra, y
// Phaser las cortaría arriba. Por eso cada texto lleva un margen arriba (PADT) y su origen
// se calcula sin contar ese margen: el texto queda en el mismo sitio de siempre.
export function PADT(t){
 const p=Math.ceil(parseFloat(t.style.fontSize)*0.4);
 t.updateDisplayOrigin=function(){const q=this.padding.top;this._displayOriginX=this.originX*this.width;this._displayOriginY=this.originY*(this.height-q)+q;return this};
 t.setPadding(t.padding.left,p,t.padding.right,t.padding.bottom);return t}
export const T=(sc,x,y,s,o)=>PADT(sc.add.text(x,y,s,Object.assign({fontFamily:F,fontSize:'10px',color:'#f4e4bc',align:'center'},o||{}))).setOrigin(.5);
export function btn(sc,x,y,w,h,label,fill,cb,fs){
 const r=sc.add.rectangle(x,y,w,h,fill).setStrokeStyle(3,0x8d82c4).setInteractive({useHandCursor:true});
 const t=T(sc,x,y,label,{fontSize:fs||'9px',wordWrap:{width:w-16}});
 const o={r:r,t:t,set:l=>t.setText(l),color:c=>r.setFillStyle(c),show:v=>{r.setVisible(v);t.setVisible(v);r.input.enabled=v}};
 r.on('pointerdown',()=>cb(o));return o
}
export function stars(sc){
 sc.cameras.main.setBackgroundColor('#1b1630');
 for(let i=0;i<30;i++)sc.add.rectangle(R(0,W),R(60,340),2,2,0xf4e4bc,.3)
}


// Progreso: PROG = {libro: {unidad: [estrellas del nivel 1..4]}}, guardado en localStorage «pgs2».
// El formato anterior («pgs», solo creencias) se migra la primera vez y se deja sin tocar.
export const PROG={};
try{Object.assign(PROG,JSON.parse(localStorage.getItem('pgs2')||'{}'))}catch(e){}
try{const v=localStorage.getItem('pgs');if(v&&!localStorage.getItem('pgs2')){PROG.creencias=JSON.parse(v);localStorage.setItem('pgs2',JSON.stringify(PROG))}}catch(e){}
export const PG=libro=>PROG[libro]||(PROG[libro]={});
export function guardarProg(){try{localStorage.setItem('pgs2',JSON.stringify(PROG))}catch(e){}}
