// main.js: arranca el juego dentro de un elemento de la página (lo llama pages/index.vue).
import Phaser from 'phaser'
import './libros/index.js' // registra todas las unidades de todos los libros
import {W,H,armarBEL} from './base.js'
import {Inicio,Biblioteca,Unidades} from './escenas/biblioteca.js'
import {Preparacion} from './escenas/preparacion.js'
import {Mapa} from './escenas/mapa.js'
import {Camino} from './escenas/camino.js'
import {Defensa} from './escenas/defensa.js'
import {Batalla} from './escenas/batalla.js'
import {Libro} from './escenas/libro.js'
import {Sion} from './escenas/sion.js'

export async function iniciarJuego(parent){
 armarBEL() // lista de las 28 creencias (+ «Próximamente» si faltan)
 // Se espera a las fuentes (la de las mayúsculas con tilde y Press Start 2P) antes de dibujar texto.
 try{await Promise.all([document.fonts.load('10px "Press Start 2P"'),document.fonts.load('10px "Peregrino Tildes"','ÁÉÍÓÚÜÑ')])}catch(e){/* sigue sin ellas */}
 const g=new Phaser.Game({type:Phaser.AUTO,parent,width:W,height:H,pixelArt:true,backgroundColor:'#1b1630',
  scale:{mode:Phaser.Scale.FIT,autoCenter:Phaser.Scale.CENTER_BOTH},
  scene:[Inicio,Biblioteca,Unidades,Preparacion,Mapa,Camino,Defensa,Batalla,Libro,Sion]})
 if(typeof window!=='undefined')window.__g=g // para las pruebas automáticas
 return g
}
