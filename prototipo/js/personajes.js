// personajes.js: personajes jugables, sus habilidades y cómo se desbloquean.
// Personajes jugables. t = habilidad: pista, golpe, escudo, vida (+2 vidas) o luz (+15 Luz).
// u = cómo se desbloquea: {b: creencia (índice), lv: nivel (índice)}; sin u, disponible desde el inicio.
// tr = se desbloquea al transformarse un jefe (no al completar la creencia).
const AB={pista:'PISTA GRATIS',golpe:'GOLPE FUERTE',escudo:'ESCUDO',vida:'+2 VIDAS',luz:'+15 LUZ'};
const ABD={pista:'una pista gratis',golpe:'tu próximo acierto será crítico',escudo:'te cubre del próximo error',vida:'recuperas 2 vidas',luz:'ganas 15 de Luz'};
const HEROES=[
 {k:'moi',n:'MOISÉS',t:'pista',why:'Habló con Dios cara a cara (Éx 33:11).',hair:0xe9e4d6,shirt:0x8a5a2b,beard:1,extra:[7.1,3,.5,7,0x6b4a2b]},
 {k:'dav',n:'DAVID',t:'golpe',why:'Venció a Goliat en el nombre del Señor.',hair:0x4a2e1b,shirt:0xb0452f,extra:[1,7.3,6,.6,0xf2b632]},
 {k:'ped',n:'PEDRO',t:'escudo',why:'Cayó, fue restaurado y quedó firme (Jn 21).',hair:0x7a5a3a,shirt:0x2d6cdf,extra:[6.2,6,1.6,1.6,0xc9b98f]},
 {k:'esd',n:'ESDRAS',t:'pista',why:'Escriba que estudió la ley y la enseñó (Esd 7:10).',u:{b:0,lv:3},hair:0xe9e4d6,shirt:0x2d4f9c,beard:1,extra:[6.2,4.5,1.6,2.5,0xf4e4bc]},
 {k:'jua',n:'JUAN',t:'luz',why:'«Dios es luz» (1 Jn 1:5).',u:{b:1,lv:3},hair:0xc8902f,shirt:0xc8323c,extra:[6.4,4.6,1.2,1.6,0xffd34d]},
 {k:'abr',n:'ABRAHAM',t:'escudo',why:'«Yo soy tu escudo» (Gn 15:1).',u:{b:2,lv:3},hair:0xe9e4d6,shirt:0xb07a52,beard:1,extra:[7.1,3,.5,7,0x6b4a2b]},
 {k:'jbt',n:'JUAN EL BAUTISTA',t:'escudo',why:'Se mantuvo firme ante Herodes.',u:{b:3,lv:3},hair:0x2a1a10,shirt:0xa8751a,beard:1,bc:0x2a1a10,extra:[7.1,3,.5,7,0x6b4a2b]},
 {k:'bez',n:'BEZALEL',t:'luz',why:'Lleno del Espíritu para construir (Éx 31:3).',u:{b:4,lv:3},hair:0x6b4a2b,shirt:0x5a3b6b,extra:[6.4,5.6,1.6,1,0x9aa0b4]},
 {k:'job',n:'JOB',t:'vida',why:'Dios le devolvió el doble (Job 42:10).',u:{b:5,lv:3},hair:0x9a9aae,shirt:0x8a5a3a,beard:1,bc:0x9a9aae,extra:[6.5,7,1,1,0xf4e4bc]},
 {k:'ada',n:'ADÁN',t:'vida',why:'Dios le sopló aliento de vida (Gn 2:7).',u:{b:6,lv:3},hair:0x6b4a2b,shirt:0x2f4a34,extra:[6.4,4.6,1.4,1.2,0x6f9a4a]},
 {k:'eli',n:'ELÍAS',t:'golpe',why:'Oró y cayó fuego del cielo (1 Re 18:38).',u:{b:7,lv:3},hair:0x4a3220,shirt:0x6b4a2b,beard:1,bc:0x4a3220,extra:[6.5,2.6,1.2,1.6,0xff6a3d]},
 {k:'mag',n:'MARÍA MAGDALENA',t:'pista',why:'La primera en ver a Jesús resucitado (Jn 20:18).',u:{b:8,lv:3},hair:0x4a2e1b,shirt:0x7fb7ff,long:1,extra:[6.4,6,1.4,1.8,0xf4e4bc]},
 {k:'zaq',n:'ZAQUEO',t:'luz',why:'Devolvió cuatro veces lo que había quitado (Lc 19:8).',u:{b:9,lv:3},hair:0x1b1630,shirt:0xf2b632,extra:[6.4,6.4,1.4,1.4,0xffd34d]},
 {k:'pab',n:'PABLO',t:'golpe',why:'Saulo transformado: peleó la buena batalla (2 Ti 4:7).',u:{b:9,lv:2},tr:1,hair:0x9a9aae,shirt:0x2d4f9c,beard:1,bc:0x6a6c80,extra:[6.2,4.5,1.6,2.5,0xf4e4bc]},
 {k:'tim',n:'TIMOTEO',t:'pista',why:'Conoció las Escrituras desde niño (2 Ti 3:15).',u:{b:10,lv:3},hair:0x7a5a3a,shirt:0x3fd1b0,extra:[6.3,5,1.5,2,0x6b4a2b]},
 {k:'nab',n:'NABUCODONOSOR',t:'vida',why:'Humillado y restaurado, alabó a Dios (Dn 4:36-37).',u:{b:10,lv:1},tr:1,hair:0x4a3220,shirt:0xf4e4bc,beard:1,bc:0x4a3220,extra:[5.6,8.6,2.2,1,0xf2b632]},
 {k:'pri',n:'PRISCILA',t:'pista',why:'Explicó a Apolos el camino de Dios con más exactitud (Hch 18:26).',u:{b:11,lv:3},hair:0x8a5a3a,shirt:0xc8323c,long:1,extra:[6.3,5,1.5,2,0xf4e4bc]},
 {k:'dan',n:'DANIEL',t:'escudo',why:'Dios cerró la boca de los leones (Dn 6:22).',u:{b:12,lv:3},hair:0x2a1a10,shirt:0x5a3b6b,extra:[6.2,4.5,1.6,2.5,0xf2b632]},
 {k:'rut',n:'RUT',t:'vida',why:'«Tu pueblo será mi pueblo, y tu Dios mi Dios» (Rt 1:16).',u:{b:13,lv:3},hair:0x6b4a2b,shirt:0x6f9a4a,long:1,extra:[6.3,5,1.5,2,0xf2b632]},
 {k:'fel',n:'FELIPE',t:'pista',why:'Explicó Isaías al etíope y lo bautizó (Hch 8:35-38).',u:{b:14,lv:3},hair:0x4a2e1b,shirt:0x2d6c8f,extra:[6.3,5,1.5,2,0xf4e4bc]},
 {k:'naa',n:'NAAMÁN',t:'vida',why:'Se zambulló siete veces y su carne quedó como la de un niño (2 Re 5:14).',u:{b:14,lv:2},tr:1,hair:0x4a3220,shirt:0x7fb7ff,extra:[5.6,8.6,2.2,1,0x8fd6e8]},
 {k:'mbe',n:'MARÍA DE BETANIA',t:'luz',why:'Ungió los pies de Jesús con perfume de nardo (Jn 12:3).',u:{b:15,lv:3},hair:0x2a1a10,shirt:0x9a6bd0,long:1,extra:[6.3,5,1.5,2,0xf4e4bc]},
 {k:'dor',n:'DORCAS',t:'vida',why:'Hacía vestidos para las viudas; Dios la levantó por medio de Pedro (Hch 9:40).',u:{b:16,lv:3},hair:0x4a2e1b,shirt:0xc8902f,long:1,extra:[6.3,5,1.5,2,0xc8323c]},
 {k:'sam',n:'SAMUEL',t:'pista',why:'«Habla, que tu siervo oye» (1 S 3:10).',u:{b:17,lv:3},hair:0x7a5a3a,shirt:0xf4e4bc,extra:[6.2,4.5,1.6,2.5,0xc9b98f]},
 {k:'jos',n:'JOSÍAS',t:'golpe',why:'Halló el libro de la ley y derribó los ídolos (2 Re 23:2-3).',u:{b:18,lv:3},hair:0x4a2e1b,shirt:0x2d4f9c,extra:[5.6,8.6,2.2,1,0xf2b632]},
 {k:'neh',n:'NEHEMÍAS',t:'escudo',why:'Cerró las puertas de Jerusalén para guardar el sábado (Neh 13:19).',u:{b:19,lv:3},hair:0x2b1b10,shirt:0x6b4a2b,beard:1,bc:0x2b1b10,extra:[5.6,8.6,2.2,1,0x9aa0b4]},
 {k:'ber',n:'BERNABÉ',t:'luz',why:'Vendió su heredad y la dio para los necesitados (Hch 4:36-37).',u:{b:20,lv:3},hair:0x6b4a2b,shirt:0x6f9a4a,beard:1,bc:0x6b4a2b,extra:[5.6,8.6,2.2,1,0xf2b632]},
 {k:'jse',n:'JOSÉ',t:'escudo',why:'Huyó de la tentación y fue fiel a Dios en Egipto (Gn 39:12).',u:{b:21,lv:3},hair:0x2b1b10,shirt:0xf0c08a,extra:[5.6,8.6,2.2,1,0xc8323c]},
 {k:'ana',n:'ANA',t:'vida',why:'Dedicó a su hijo Samuel a Jehová «todos los días que viva» (1 S 1:28).',u:{b:22,lv:3},hair:0x3a2414,shirt:0x5a3b6b,long:1,extra:[6.3,5,1.5,2,0xf2b632]},
 {k:'aar',n:'AARÓN',t:'escudo',why:'Como sumo sacerdote entraba al Lugar Santísimo una vez al año con la sangre (Lv 16:34).',u:{b:23,lv:3},hair:0xe8e8e8,shirt:0x2d4f9c,beard:1,bc:0xe8e8e8,extra:[5.6,8.6,2.2,1,0xf2b632]},
 {k:'eno',n:'ENOC',t:'luz',why:'Profetizó: «He aquí, vino el Señor con sus santas decenas de millares» (Jud 14); Dios se lo llevó.',u:{b:24,lv:3},hair:0xd8d8d8,shirt:0xf4e4bc,beard:1,bc:0xd8d8d8,extra:[6.2,4.5,1.6,2.5,0xf2b632]},
 {k:'laz',n:'LÁZARO',t:'vida',why:'Jesús dijo: «Nuestro amigo Lázaro duerme», y lo llamó: «¡Lázaro, ven fuera!» (Jn 11:11, 43).',u:{b:25,lv:3},hair:0x4a3220,shirt:0xf4e4bc,beard:1,bc:0x4a3220,extra:[5.8,4.2,2.4,1.2,0xe8e8e8]},
 {k:'noe',n:'NOÉ',t:'escudo',why:'Halló gracia ante Jehová y fue guardado en el arca cuando el diluvio «se los llevó a todos» (Gn 6:8; Mt 24:39).',u:{b:26,lv:3},hair:0xbdbdbd,shirt:0x8a5a3a,beard:1,bc:0xbdbdbd,extra:[5.6,8.6,2.2,1,0x6b4a2b]},
 {k:'isa',n:'ISAÍAS',t:'pista',why:'Vio cielos nuevos y tierra nueva, donde el lobo y el cordero pacerán juntos (Is 65:17, 25).',u:{b:27,lv:3},hair:0x6b4a2b,shirt:0x3f6fb0,beard:1,bc:0x6b4a2b,extra:[6.2,4.5,1.6,2.5,0xf2b632]}
];
HEROES.forEach(h=>{h.ab=AB[h.t];h.d=AB[h.t].replace(' ','\n');h.info=h.n.charAt(0)+h.n.slice(1).toLowerCase()+': '+ABD[h.t]+' (una vez por nivel). '+h.why});
function unlocked(h){return !h.u||((SAVE[h.u.b]||[])[h.u.lv]>0)}
function howUnlock(h){const B=BEL[h.u.b];return h.tr?'Vence a '+B.tiers[h.u.lv].e+' (creencia '+(h.u.b+1)+')':'Completa la creencia '+(h.u.b+1)}
