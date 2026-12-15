// Migrado de prototipo/js/escenas/examen.js (módulo ES). No cambia la lógica del juego.
import Phaser from 'phaser'
import {BEL,ETQ,BIBLIOTECA,unidades} from '../base.js'
import {PG} from '../ui.js'
// Examen final: «El Juicio». 20 preguntas del nivel 4 (las objeciones) de las creencias que ya completaste,
// repartidas en 4 rondas contra cuatro acusadores. Se arma con el mismo motor de la Batalla.
export const EXAMEN_MIN=4; // unidades completas necesarias (en cualquier libro)
// índices de las unidades de un libro cuyo nivel 4 ya está superado
export function unidadesCompletas(libro){
 const L=libro==='creencias'?BEL:unidades(libro);
 return L.map((b,i)=>b&&b.ok&&(PG(libro)[i]||[])[3]>0?i:-1).filter(i=>i>=0)}
export const creenciasCompletas=()=>unidadesCompletas('creencias');
// Juicio de un libro: mezcla las preguntas del nivel 4 de sus unidades completas
export const GRAN='todos'; // «El Gran Juicio»: mezcla las preguntas de todos los libros
export const libroDeJuicio=()=>Object.keys(BIBLIOTECA).filter(k=>unidadesCompletas(k).length>0);
export const completasTodos=()=>libroDeJuicio().reduce((n,k)=>n+unidadesCompletas(k).length,0);
function crearGranJuicio(){
 if(completasTodos()<EXAMEN_MIN)return null;
 const sh=a=>Phaser.Utils.Array.Shuffle(a.slice());
 // un montón por libro, intercalando sus unidades completas; luego se toma una pregunta de cada libro por turno
 const libros=sh(libroDeJuicio()).map(lb=>{const L=lb==='creencias'?BEL:unidades(lb);
  const pool=sh(unidadesCompletas(lb)).map(i=>sh(L[i].Q.filter(q=>q.tier===3)).map(q=>Object.assign({},q,{cn:i+1,lb})));
  const m=[];while(pool.some(p=>p.length))pool.forEach(p=>{if(p.length)m.push(p.pop())});return m});
 const Q=[];
 while(Q.length<28&&libros.some(l=>l.length))libros.forEach(l=>{if(l.length&&Q.length<28)Q.push(l.shift())});
 // «Unir pares»: una por ronda (4), de libros distintos si se puede, de cualquier nivel de las unidades completas
 const U=[];
 sh(libroDeJuicio()).forEach(lb=>{const L=lb==='creencias'?BEL:unidades(lb);
  sh(unidadesCompletas(lb)).forEach(i=>sh(L[i].Q.filter(q=>q.t==='unir')).forEach(q=>U.push(Object.assign({},q,{cn:i+1,lb}))))});
 const un=[],vistos={};
 U.forEach(q=>{if(un.length<4&&!vistos[q.lb]){vistos[q.lb]=1;un.push(q)}});
 U.forEach(q=>{if(un.length<4&&!un.includes(q))un.push(q)});
 const resto=sh(Q.filter(q=>q.t!=='unir'&&!un.some(u=>u.a===q.a)));
 const out=[];
 for(let r=0;r<4;r++){const g=resto.splice(0,4);const u=un[r];if(u)g.splice(3,0,u);else if(resto.length)g.push(resto.shift());out.push(...g)}
 return out}
export function crearExamen(libro){
 libro=libro||'creencias';const L=libro==='creencias'?BEL:unidades(libro);
 const sh=a=>Phaser.Utils.Array.Shuffle(a.slice());
 let Q;
 if(libro===GRAN){Q=crearGranJuicio();if(!Q)return null}
 else{
  const ok=unidadesCompletas(libro);if(ok.length<EXAMEN_MIN)return null;
  const pool=sh(ok).map(i=>sh(L[i].Q.filter(q=>q.tier===3)).map(q=>Object.assign({},q,{cn:i+1})));
  Q=[];
  while(Q.length<20&&pool.some(p=>p.length))pool.forEach(p=>{if(p.length&&Q.length<20)Q.push(p.pop())})}
 const R4=[
  {n:'RONDA 1',s:'«¿Con que Dios ha dicho…?»',e:'LA DUDA',ef:'Una sombra sin rostro que susurra al oído.\n\nSu mentira: «¿De verdad dice eso la Biblia? Nadie podría estar seguro.»\n\nCómo vencerla: con «Escrito está» (Mt 4:4).',hc:10,tex:'b24_3'},
  {n:'RONDA 2',s:'«Se disfraza de ángel de luz»',e:'EL ENGAÑADOR',ef:'Un ángel falso, hermoso por fuera.\n\nSu mentira: «Es solo otra interpretación; todas valen igual.»\n\nCómo vencerlo: «A la ley y al testimonio» (Is 8:20).',hc:15,tex:'b23_3'},
  {n:'RONDA 3',s:'«El acusador de nuestros hermanos»',e:'EL ACUSADOR',ef:'Un fiscal de ojos rojos con un rollo de culpas.\n\nSu mentira: «Nunca serás digno; la gracia no alcanza para ti.»\n\nCómo vencerlo: «Ninguna condenación hay para los que están en Cristo» (Ro 8:1).',hc:20,tex:'b26_3'},
  {n:'RONDA 4',s:'«Anda como león rugiente»',e:'EL ADVERSARIO',ef:'El que lo engaña todo, vencido en la cruz, pero aún furioso.\n\nSu mentira: «Todavía puedo contigo.»\n\nCómo vencerlo: «Resistid al diablo, y de vosotros huirá» (Stg 4:7).',hc:30,tex:'b27_3'}];
 return {n:'EL JUICIO',tiers:R4,Q:(libro===GRAN?Q:sh(Q)).slice(0,20),exam:1,libro}
}
