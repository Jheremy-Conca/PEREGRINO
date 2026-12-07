// main.js: arma la lista de creencias y arranca el juego. Se carga al final.
// BEL = creencias registradas + una entrada vacía que se muestra como «Próximamente».
const BEL=CREENCIAS.filter(Boolean).concat([{n:"",ok:0}]);
document.fonts.load('10px "Press Start 2P"').catch(()=>{}).then(()=>{
 window.__g=new Phaser.Game({type:Phaser.AUTO,parent:'game',width:W,height:H,pixelArt:true,backgroundColor:'#1b1630',
  scale:{mode:Phaser.Scale.FIT,autoCenter:Phaser.Scale.CENTER_BOTH},scene:[Select,Mapa,Batalla]})
});
