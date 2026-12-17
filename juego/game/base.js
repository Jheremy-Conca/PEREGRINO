// Migrado de prototipo/js/base.js (módulo ES). No cambia la lógica del juego.
import Phaser from 'phaser'
// base.js: constantes de la pantalla, sonido (efectos y música) y el registro de creencias.
// Se carga primero: los demás archivos usan lo que se define aquí.
export const W=360,H=640,F="'Peregrino Tildes', 'Press Start 2P', monospace";
export const R=(a,b)=>Phaser.Math.Between(a,b);export const FT="Georgia,'Times New Roman',serif";
let ac=null,muted=false,mt=null;
export function silenciado(){return muted}
export function silenciar(v){muted=v}
export function ctx(){if(!ac){try{ac=new(window.AudioContext||window.webkitAudioContext)()}catch(e){}}return ac}
export function beep(f,d,t,v,dl){if(muted)return;const a=ctx();if(!a)return;t=t||'square';v=v||.08;dl=dl||0;
 const o=a.createOscillator(),g=a.createGain(),s=a.currentTime+dl;o.type=t;o.frequency.value=f;
 g.gain.setValueAtTime(v,s);g.gain.exponentialRampToValueAtTime(.0001,s+d);o.connect(g);g.connect(a.destination);o.start(s);o.stop(s+d)}
export const sfx={
 click:()=>beep(440,.05),
 ok:()=>{beep(520,.1);beep(780,.18,'square',.08,.1)},
 bad:()=>beep(110,.3,'sawtooth',.1),
 hit:()=>beep(200,.12,'square',.1),
 crit:()=>[660,880,1100,1320].forEach((f,i)=>beep(f,.1,'square',.08,i*.05)),
 boom:()=>{beep(80,.6,'sawtooth',.14);beep(55,.8,'square',.12,.05)},
 heal:()=>{beep(660,.1,'sine');beep(880,.2,'sine',.08,.1)},
 up:()=>[330,440,554,660].forEach((f,i)=>beep(f,.12,'square',.07,i*.08)),
 win:()=>[523,659,784,1046,1318].forEach((f,i)=>beep(f,.22,'square',.08,i*.12)),
 lose:()=>[392,330,262,196].forEach((f,i)=>beep(f,.25,'triangle',.1,i*.18))
};
// Una melodía por libro (notas en Hz, 0 = silencio). Cada libro suena distinto para que se sienta su ambiente.
export const MELS={
 creencias:[220,0,262,0,330,0,262,0,196,0,247,0,294,0,247,0],
 cc:[262,0,330,392,330,0,294,0,262,0,330,0,392,440,392,0],
 gc:[196,0,196,233,0,196,0,175,0,175,208,0,175,0,147,0],
 dtg:[294,0,349,0,440,0,392,349,0,294,0,330,0,349,0,0],
 pp:[247,0,294,0,330,370,330,0,294,0,247,0,220,0,247,0],
 hch:[262,0,330,0,392,0,440,392,0,330,0,294,0,330,0,262],
 pv:[330,0,392,0,440,0,392,330,0,294,0,262,0,294,0,330]};
export const mel=MELS.creencias;
let libroMusica='creencias';
export function music(on,libro){clearInterval(mt);if(libro)libroMusica=libro;if(!on||muted)return;const m=MELS[libroMusica]||mel;let i=0;mt=setInterval(()=>{const n=m[i++%m.length];if(n)beep(n,.18,'triangle',.035)},libroMusica==='gc'?290:230)}

// r = 1 si el pergamino es el texto bíblico real (Reina-Valera 1909); 0 si es paráfrasis
export const op=(a,ok,bad,ref,ex,p,r)=>({t:'op',a,ok,bad,ref,ex,p,r}),oc=(a,ok,bad,ref,ex,p,r)=>({t:'completa',a,ok,bad,ref,ex,p,r}),oq=(a,ok,bad,ref,ex,p,r)=>({t:'quien',a,ok,bad,ref,ex,p,r}),od=(a,seq,ref,ex,p,r)=>({t:'orden',a,seq,ref,ex,p,r}),ou=(a,pares,ref,ex,p,r)=>({t:'unir',a,pares,seq:pares.map(x=>x[1]),ref,ex,p,r});

// Registro de unidades por libro. Cada archivo de js/libros/<libro>/ llama a registrarUnidad(libro, {...}).
// Esos archivos se generan con herramientas/generar_unidades.py a partir de contenido/libros/<libro>/unidades.json.
// En el libro «creencias», cada unidad es una creencia. Ver docs/diseno-multilibro.md.
export const BIBLIOTECA={};
export function registrarUnidad(libro,c){
 c.ok=1;c.libro=libro;c.Q=[];
 c.tiers.forEach((t,i)=>t.items.forEach(x=>{x.tier=i;c.Q.push(x)}));
 (BIBLIOTECA[libro]||(BIBLIOTECA[libro]=[]))[c.num-1]=c
}
// Nombre de cada unidad en pantalla, por libro
export const ETQ={creencias:'creencia',cc:'capítulo',dtg:'capítulo',gc:'capítulo',pp:'capítulo',hch:'capítulo',pv:'capítulo'};
// Id del jefe de un nivel (también es el nombre de su textura). En «creencias» se conserva el formato antiguo b<n>_<nivel>.
export const JK=(libro,bi,lv)=>(libro==='creencias'?'b':libro+'_')+bi+'_'+lv;

// unidades(libro) = las unidades registradas de un libro.
// BEL = las creencias registradas + una entrada vacía «Próximamente» (solo mientras falten creencias de las 28).
export const unidades=libro=>(BIBLIOTECA[libro]||[]).filter(Boolean);
export const BEL=[];
export function armarBEL(){BEL.length=0;BEL.push(...unidades('creencias'));if(BEL.length<28)BEL.push({n:"",ok:0})}
