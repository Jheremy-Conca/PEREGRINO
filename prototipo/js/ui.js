// ui.js: textos, botones, fondo de estrellas y progreso guardado (localStorage "pgs").
const T=(sc,x,y,s,o)=>sc.add.text(x,y,s,Object.assign({fontFamily:F,fontSize:'10px',color:'#f4e4bc',align:'center'},o||{})).setOrigin(.5);
function btn(sc,x,y,w,h,label,fill,cb,fs){
 const r=sc.add.rectangle(x,y,w,h,fill).setStrokeStyle(3,0x8d82c4).setInteractive({useHandCursor:true});
 const t=T(sc,x,y,label,{fontSize:fs||'9px',wordWrap:{width:w-16}});
 const o={r:r,t:t,set:l=>t.setText(l),color:c=>r.setFillStyle(c),show:v=>{r.setVisible(v);t.setVisible(v);r.input.enabled=v}};
 r.on('pointerdown',()=>cb(o));return o
}
function stars(sc){
 sc.cameras.main.setBackgroundColor('#1b1630');
 for(let i=0;i<30;i++)sc.add.rectangle(R(0,W),R(60,340),2,2,0xf4e4bc,.3)
}


const SAVE={};try{Object.assign(SAVE,JSON.parse(localStorage.getItem('pgs')||'{}'))}catch(e){}
