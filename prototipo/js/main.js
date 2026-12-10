// main.js: arma la lista de creencias y arranca el juego. Se carga al final.
// unidades(libro) = las unidades registradas de un libro.
// BEL = creencias registradas + una entrada vacía que se muestra como «Próximamente»
// (solo mientras falten creencias de las 28).
const unidades=libro=>(BIBLIOTECA[libro]||[]).filter(Boolean);
const BEL=unidades('creencias');
if(BEL.length<28)BEL.push({n:"",ok:0});
// También se espera la letra de las mayúsculas con tilde (css/estilo.css).
Promise.all([document.fonts.load('10px "Press Start 2P"'),document.fonts.load('10px "Peregrino Tildes"','ÁÉÍÓÚÜÑ')]).catch(()=>{}).then(()=>{
 window.__g=new Phaser.Game({type:Phaser.AUTO,parent:'game',width:W,height:H,pixelArt:true,backgroundColor:'#1b1630',
  scale:{mode:Phaser.Scale.FIT,autoCenter:Phaser.Scale.CENTER_BOTH},scene:[Inicio,Biblioteca,Unidades,Preparacion,Mapa,Batalla,Libro,Sion]})
});
