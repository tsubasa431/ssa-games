// Personajes de Cocina Estrella y Estrella de la moda (mismo motor de dibujo, copiado de los juegos de ben10).
function shade(hex,a){const n=parseInt(hex.slice(1),16);return '#'+[n>>16,n>>8&255,n&255].map(v=>Math.round(Math.min(255,Math.max(0,a<0?v*(1+a):v+(255-v)*a)))).map(v=>v.toString(16).padStart(2,'0')).join('')}

let AC=null;function beep(f,d=.08,type='triangle'){try{AC=AC||new(window.AudioContext||window.webkitAudioContext)();const o=AC.createOscillator(),g=AC.createGain();o.type=type;o.frequency.value=f;g.gain.setValueAtTime(.07,AC.currentTime);g.gain.exponentialRampToValueAtTime(.001,AC.currentTime+d);o.connect(g).connect(AC.destination);o.start();o.stop(AC.currentTime+d)}catch(e){}}

const BANGS='M-17 -30 Q-19 -51 0 -52 Q19 -51 17 -30 L14.5 -40 L11.5 -37.5 L7.5 -44 L3.5 -38.5 L-.5 -45 L-4.5 -38.5 L-8.5 -44 L-12 -38 L-15 -41Z';
const SPIKY='M-17 -31 L-24 -40 L-16.5 -43 L-20 -54 L-9 -49.5 L-3 -61 L4 -50.5 L14 -57 L13 -46 L23 -42 L17 -31 L14.5 -40 L11.5 -37.5 L7.5 -44 L3.5 -38.5 L-.5 -45 L-4.5 -38.5 L-8.5 -44 L-12 -38 L-15 -41Z';
const HAIR={
 largo:{n:'Largo',back:'<path d="M-18.5 -31 Q-22 -3 -15 3 L15 3 Q22 -3 18.5 -31 Q0 -60 -18.5 -31Z"/>'},
 ondas:{n:'Ondas largas',back:'<path d="M-18.5 -31 Q-25 -20 -19 -12 Q-25 -3 -18 5 Q-12 9 -8 4 L8 4 Q12 9 18 5 Q25 -3 19 -12 Q25 -20 18.5 -31 Q0 -60 -18.5 -31Z"/>'},
 coletas:{n:'Coletas',back:'<path d="M-18 -31 Q-20 -12 -13 -9 L13 -9 Q20 -12 18 -31 Q0 -60 -18 -31Z"/><path d="M-15 -44 Q-33 -38 -29 -3 Q-25 0 -23 -9 Q-23 -27 -16 -35Z"/><path d="M15 -44 Q33 -38 29 -3 Q25 0 23 -9 Q23 -27 16 -35Z"/>'},
 colalta:{n:'Cola alta',back:'<path d="M-19 -31 Q-20 -17 -15 -15 L15 -15 Q20 -17 19 -31 Q0 -60 -19 -31Z"/><path d="M6 -54 Q32 -56 27 -16 Q24 -10 21 -18 Q24 -38 10 -46Z"/>'},
 bob:{n:'Melena corta',back:'<path d="M-19.5 -31 Q-21 -13 -15.5 -11 L15.5 -11 Q21 -13 19.5 -31 Q0 -60 -19.5 -31Z"/>'},
 trenza:{n:'Trenza',back:'<path d="M-18 -31 Q-20 -14 -14 -12 L14 -12 Q20 -14 18 -31 Q0 -60 -18 -31Z"/><circle cx="16" cy="-14" r="4.6"/><circle cx="17" cy="-6" r="4.3"/><circle cx="17" cy="2" r="4"/><circle cx="16.5" cy="9" r="3.6"/>'},
 trenzas:{n:'Dos trenzas',back:'<path d="M-18 -31 Q-20 -14 -14 -12 L14 -12 Q20 -14 18 -31 Q0 -60 -18 -31Z"/>'+[-1,1].map(f=>[[16,-14,4.4],[17,-6,4.1],[17,2,3.8],[16.5,9,3.4]].map(([x,y,r])=>`<circle cx="${x*f}" cy="${y}" r="${r}"/>`).join('')).join('')},
 'moño':{n:'Moño',back:'',top:'<circle cx="0" cy="-55" r="7.5"/><path d="M-6 -50 Q0 -47 6 -50" fill="none"/>'},
 dosmonos:{n:'Dos moñitos',back:'',top:'<circle cx="-14" cy="-50" r="6.5"/><circle cx="14" cy="-50" r="6.5"/>'},
 rizos:{n:'Rizos',back:'<circle cx="0" cy="-38" r="21"/><circle cx="-17" cy="-25" r="9"/><circle cx="17" cy="-25" r="9"/><circle cx="-17" cy="-14" r="7"/><circle cx="17" cy="-14" r="7"/>'},
 afro:{n:'Afro',back:'<circle cx="0" cy="-36" r="26"/>'},
 corto:{n:'Corto',back:''},
 puntas:{n:'De puntas',back:'',spiky:1},
 salvaje:{n:'Salvaje',back:'<path d="M-17 -32 L-22 -16 L-15 -21 L-13 -12 L-8 -19 L8 -19 L13 -12 L15 -21 L22 -16 L17 -32Z"/>',spiky:1}
};
const HATS={
 none:{n:'Nada'},
 pamela:{n:'Sombrero de sol',f:c=>`<ellipse cx="0" cy="-43" rx="28" ry="6.5" fill="${c}"/><path d="M-13.5 -44 Q-12.5 -59 0 -59 Q12.5 -59 13.5 -44Z" fill="${c}"/><path d="M-13.3 -46.5 Q0 -44 13.3 -46.5" stroke="#fff" stroke-width="2.6" fill="none"/>`},
 boina:{n:'Boina',f:c=>`<ellipse cx="-3" cy="-47" rx="18" ry="6.5" fill="${c}"/><circle cx="-3" cy="-53.5" r="2" fill="${c}"/>`},
 perlas:{n:'Collar de perlas',f:()=>[[-7,-14.8],[-5.2,-12.6],[-2.7,-11.2],[0,-10.8],[2.7,-11.2],[5.2,-12.6],[7,-14.8]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="1.35" fill="#fffaf0" stroke-width=".5"/>`).join('')},
 bolso:{n:'Bolso',f:c=>`<path d="M12.5 3 Q16.5 -5 20.5 3" fill="none" stroke="${shade(c,-.3)}" stroke-width="1.6"/><rect x="10.5" y="2.5" width="12" height="9" rx="2.5" fill="${c}"/><circle cx="16.5" cy="6" r="1" fill="#ffd23f"/>`},
 gafascor:{n:'Gafas de corazón',f:c=>[-7.4,7.4].map(x=>`<path transform="translate(${x} -27)" d="M0 5 L-5.5 -.5 Q-7 -5 -3 -5.2 Q-.8 -5.2 0 -2.8 Q.8 -5.2 3 -5.2 Q7 -5 5.5 -.5Z" fill="${c}" opacity=".9"/>`).join('')+'<path d="M-2.5 -29 H2.5" stroke-width="1.6"/>'},
 gafas:{n:'Gafas de sol',f:()=>`<rect x="-14.5" y="-33" width="12.5" height="10" rx="4" fill="#1b1b2f" opacity=".88"/><rect x="2" y="-33" width="12.5" height="10" rx="4" fill="#1b1b2f" opacity=".88"/><path d="M-2 -29 H2" stroke="#1b1b2f" stroke-width="2"/><path d="M-12 -31 l3 0" stroke="#fff" stroke-width="1.5"/><path d="M4.5 -31 l3 0" stroke="#fff" stroke-width="1.5"/>`},
 tiaracr:{n:'Tiara de cristal',f:c=>`<path d="M-13 -45 L-10 -53 L-5 -47 L0 -56 L5 -47 L10 -53 L13 -45 Q0 -48.5 -13 -45Z" fill="#e8f7ff" stroke-width=".9"/><circle cx="0" cy="-50" r="2.2" fill="${c}" stroke-width=".6"/><circle cx="-8" cy="-48" r="1.3" fill="${c}" stroke-width=".5"/><circle cx="8" cy="-48" r="1.3" fill="${c}" stroke-width=".5"/>`},
 corona:{n:'Corona',f:c=>`<path d="M-9 -50 L-9 -61 L-4.5 -56 L0 -65 L4.5 -56 L9 -61 L9 -50Z" fill="${c}"/><circle cx="0" cy="-54" r="2" fill="#e63946"/>`},
 guantes:{n:'Guantes largos',f:c=>`<path d="M-13.4 -6 Q-14.3 -1 -14 2 M13.4 -6 Q14.3 -1 14 2" stroke="${c}" stroke-width="5" stroke-linecap="round" fill="none"/><circle cx="-14" cy="3.3" r="2.9" fill="${c}" stroke-width=".8"/><circle cx="14" cy="3.3" r="2.9" fill="${c}" stroke-width=".8"/>`},
 lazo:{n:'Lazo',f:c=>`<path d="M12 -46 L3 -52 L3 -40Z M12 -46 L21 -52 L21 -40Z" fill="${c}"/><circle cx="12" cy="-46" r="2.8" fill="${shade(c,-.25)}"/>`},
 flor:{n:'Flor',f:c=>`<g transform="translate(-13 -44)">${[0,72,144,216,288].map(a=>`<circle cx="${(4.2*Math.cos(a*Math.PI/180)).toFixed(2)}" cy="${(4.2*Math.sin(a*Math.PI/180)).toFixed(2)}" r="3.4" fill="${c}"/>`).join('')}<circle r="2.5" fill="#ffd23f"/></g>`},
 floral:{n:'Corona de flores',f:()=>`${[-15,-9,-3,3,9,15].map((x,i)=>`<circle cx="${x}" cy="${(-44-Math.cos(x/15)*5).toFixed(2)}" r="3.8" fill="${['#ff5fa2','#ffd23f','#ffffff','#b39ddb','#ff9f1c','#ff5fa2'][i]}"/>`).join('')}<circle cx="-6" cy="-48" r="1.6" fill="#38b000" stroke="none"/><circle cx="6" cy="-48" r="1.6" fill="#38b000" stroke="none"/>`},
 diadema:{n:'Diadema de estrellas',f:c=>`<path d="M-15 -43 Q0 -51 15 -43" stroke="#ffd23f" stroke-width="2.6" fill="none"/>${[-9,0,9].map((x,i)=>`<path transform="translate(${x} ${i===1?-53:-50}) scale(${i===1?1:.75})" d="M0 -5 L1.5 -1.5 L5 -1.5 L2.2 1 L3.2 4.6 L0 2.6 L-3.2 4.6 L-2.2 1 L-5 -1.5 L-1.5 -1.5Z" fill="${c}"/>`).join('')}`},
 halo:{n:'Aureola',f:()=>`<ellipse cx="0" cy="-62" rx="12" ry="3.5" fill="none" stroke="#ffd23f" stroke-width="3"/>`},
 alas:{n:'Alas de hada',b:()=>`<path d="M-8 -8 Q-38 -30 -32 0 Q-30 12 -8 2Z M8 -8 Q38 -30 32 0 Q30 12 8 2Z" fill="#d7f0ff" opacity=".9" stroke="#9fd3ff"/><path d="M-8 2 Q-26 8 -22 16 Q-14 16 -8 6Z M8 2 Q26 8 22 16 Q14 16 8 6Z" fill="#ffd6f0" opacity=".9" stroke="#ff9ccf"/>`},
 capa:{n:'Capa',b:c=>`<path d="M-11 -14 L11 -14 L18 21 Q0 25 -18 21Z" fill="${c}"/><path d="M-11 -14 L11 -14" stroke="#ffd23f" stroke-width="2"/>`},
 gato:{n:'Orejas de gato',f:(c,ch)=>`<path d="M-16 -42 L-18 -60 L-5 -50Z M16 -42 L18 -60 L5 -50Z" fill="${ch.hc}"/><path d="M-15 -46 L-16 -56 L-9 -50Z M15 -46 L16 -56 L9 -50Z" fill="#ffb3c6" stroke="none"/>`},
 conejo:{n:'Orejas de conejo',f:()=>`<path d="M-9 -48 Q-16 -76 -6 -74 Q0 -70 -3 -50Z M9 -48 Q16 -76 6 -74 Q0 -70 3 -50Z" fill="#fff"/><path d="M-7.5 -52 Q-11 -70 -6 -69 Q-3 -66 -5 -52Z M7.5 -52 Q11 -70 6 -69 Q3 -66 5 -52Z" fill="#ffb3c6" stroke="none"/>`},
 oso:{n:'Orejas de oso',f:(c,ch)=>`<circle cx="-14" cy="-49" r="6.5" fill="${ch.hc}"/><circle cx="14" cy="-49" r="6.5" fill="${ch.hc}"/><circle cx="-14" cy="-49" r="3" fill="#f6c6a8" stroke="none"/><circle cx="14" cy="-49" r="3" fill="#f6c6a8" stroke="none"/>`},
 abeja:{n:'Antenas de abeja',f:()=>`<path d="M-7 -54 Q-10 -64 -14 -67 M7 -54 Q10 -64 14 -67" stroke="#1b1b2f" stroke-width="2" fill="none"/><circle cx="-14" cy="-68" r="3.3" fill="#1b1b2f"/><circle cx="14" cy="-68" r="3.3" fill="#1b1b2f"/>`},
 auris:{n:'Auriculares',f:c=>`<path d="M-19 -30 Q-20 -57 0 -57 Q20 -57 19 -30" stroke="#1b1b2f" stroke-width="3.5" fill="none"/><rect x="-23" y="-36" width="8" height="13" rx="4" fill="${c}"/><rect x="15" y="-36" width="8" height="13" rx="4" fill="${c}"/>`},
 gorro:{n:'Gorro de invierno',f:c=>`<path d="M-18.5 -36 Q-18.5 -57 0 -57 Q18.5 -57 18.5 -36Z" fill="${c}"/><rect x="-19.5" y="-40" width="39" height="7" rx="3" fill="#fff"/><circle cy="-59" r="5" fill="#fff"/>`},
 gorra:{n:'Gorra',f:c=>`<path d="M-17.5 -38 Q-17.5 -56 0 -56 Q17.5 -56 17.5 -38Z" fill="${c}"/><path d="M-4 -39 Q14 -43 27 -37 Q14 -33 -4 -36Z" fill="${shade(c,-.25)}"/><circle cy="-56" r="2.2" fill="${shade(c,-.25)}"/>`},
 gorronav:{n:'Gorro navideño',f:c=>`<path d="M-17 -41 Q-12 -62 6 -61 Q20 -58 25 -42 Q19 -52 11 -51 L16 -41Z" fill="${c}"/><rect x="-19.5" y="-45" width="38" height="7" rx="3.5" fill="#fff"/><circle cx="25" cy="-40" r="4.5" fill="#fff"/>`},
 reno:{n:'Cuernos de reno',f:()=>`<path d="M-10 -49 L-14 -64 M-13.5 -58 L-20 -61 M-12 -61 L-8 -67 M10 -49 L14 -64 M13.5 -58 L20 -61 M12 -61 L8 -67" stroke="#8d5a3b" stroke-width="3" stroke-linecap="round" fill="none"/>`},
 bufanda:{n:'Bufanda',f:c=>`<path d="M-10.5 -15.5 Q0 -10.5 10.5 -15.5 L10.5 -11 Q0 -6 -10.5 -11Z" fill="${c}"/><path d="M4 -10 L7 3 L2 3.5 L.5 -9Z" fill="${c}"/><path d="M2.5 1.5 H7" stroke="#fff" stroke-width="1"/>`}
};
const EYESTY={tierno:'Tiernos',chico:'Grandes',cool:'Valientes'};
const TOPS={tee:'Camiseta',blusa:'Blusa con volantes',sudadera:'Sudadera',chaqueta:'Chaqueta',chaleco:'Chaleco',abrigo:'Abrigo largo',peto:'Peto',vestido:'Vestido',kimono:'Kimono',gala:'Vestido de gala',princesa:'Vestido de princesa',hada:'Vestido de hada',sirena:'Vestido sirena',lentejuelas:'Vestido de lentejuelas'};
const DRESSES=['vestido','kimono','gala','princesa','hada','sirena','lentejuelas'];
const BOTS={pantalon:'Pantalón',shorts:'Shorts',falda:'Falda corta',faldalarga:'Falda larga',tutu:'Tutú',acampanado:'Pantalón acampanado',globo:'Falda globo'};
const SHOETS={no:'Descalza',zapato:'Zapatos',tenis:'Tenis',botas:'Botas',tacones:'Tacones',sandalias:'Sandalias'};
const PATS={none:'Liso',rayas:'Rayas',lunares:'Lunares',estrellas:'Estrellas',corazones:'Corazones',cuadros:'Cuadros',flores:'Flores',brillos:'Brillos',arcoiris:'Arcoíris'};

const SKINS=['#ffe6d5','#fde9dc','#fbdcc4','#efbf98','#c99068','#8d5524','#5c3a21'];
const EYEC=['#8e6cf0','#4fc3f7','#38a838','#e0457b','#d48a1a','#6b3a1e','#3a86ff','#e63946'];
const HAIRC=['#5a3a22','#2a1a10','#1b1b2f','#f7e07a','#ffa62b','#e63946','#ff9ccf','#b39ddb','#7d6cf0','#3f6fe0','#7be0c3','#e4e9f2'];
const COL=['#ffffff','#1b1b2f','#c0c7d1','#e0b040','#e63946','#ff5fa2','#ff9ccf','#ff9f1c','#ffd23f','#38b000','#7be0c3','#2ec4b6','#3a86ff','#a8dcff','#8e7dff','#b39ddb','#8d5a3b','#f3e1c7'];
const HEX=/^#[0-9a-fA-F]{6}$/;

function eye(x,ch,f){const ex=ch.eye;if(ch.eyes==='chico')return `<ellipse cx="${x}" cy="-27.5" rx="5" ry="6" fill="#fff"/><ellipse cx="${x+.3*f}" cy="-27" rx="4.2" ry="5.4" fill="${ex}"/><path d="M${x-4.2} -29 Q${x} -33.5 ${x+4.2} -29 L${x+4.2} -30.5 Q${x} -34.5 ${x-4.2} -30.5Z" fill="${shade(ex,-.45)}"/><ellipse cx="${x+.3*f}" cy="-24" rx="2.8" ry="1.9" fill="${shade(ex,.4)}"/><ellipse cx="${x+.3*f}" cy="-27.3" rx="1.9" ry="2.6" fill="${shade(ex,-.6)}"/><ellipse cx="${x-1.5*f}" cy="-29.6" rx="1.7" ry="2" fill="#fff"/><circle cx="${x+1.6*f}" cy="-24.6" r=".8" fill="#fff"/><path d="M${x-5.2} -31.5 Q${x} -35.8 ${x+5.2} -31.5" stroke="#1b1b2f" stroke-width="2" fill="none" stroke-linecap="round"/><path d="M${x-4} -38.2 Q${x} -39.6 ${x+4} -38.2" stroke="${shade(ch.hc,-.4)}" stroke-width="1.6" fill="none" stroke-linecap="round"/>`;
 if(ch.eyes==='cool')return `<path d="M${x-5.2} -30.5 Q${x} -33 ${x+5.2} -30.5 L${x+5} -24 Q${x} -21.5 ${x-5} -24Z" fill="#fff"/><ellipse cx="${x+.6*f}" cy="-27" rx="3.4" ry="3.9" fill="${ex}"/><ellipse cx="${x+.6*f}" cy="-27" rx="1.6" ry="2.3" fill="${shade(ex,-.6)}"/><circle cx="${x-.6*f}" cy="-28.6" r="1.1" fill="#fff"/><path d="M${x-5.8} -30.2 Q${x} -33.6 ${x+5.8} -30.2" stroke="#1b1b2f" stroke-width="2.2" fill="none" stroke-linecap="round"/><path d="M${x-4.5*f} -35 L${x+5.5*f} -37.8" stroke="${shade(ch.hc,-.4)}" stroke-width="2" stroke-linecap="round"/>`;
 return `<ellipse cx="${x}" cy="-27.5" rx="5.3" ry="6.6" fill="#fff"/><ellipse cx="${x}" cy="-27" rx="4.6" ry="6" fill="${ex}"/><path d="M${x-4.6} -29 Q${x} -34 ${x+4.6} -29 L${x+4.6} -31 Q${x} -35 ${x-4.6} -31Z" fill="${shade(ex,-.45)}"/><ellipse cx="${x}" cy="-23.6" rx="3.4" ry="2.4" fill="${shade(ex,.45)}"/><ellipse cx="${x}" cy="-27.4" rx="2" ry="2.8" fill="${shade(ex,-.6)}"/><ellipse cx="${x-1.7*f}" cy="-30" rx="1.9" ry="2.2" fill="#fff"/><circle cx="${x+1.8*f}" cy="-24.3" r="1" fill="#fff"/><path d="M${x-5.4} -31.8 Q${x} -37 ${x+5.4} -31.8 M${x+5.4*f} -31.8 l${1.8*f} -1.4" stroke="#1b1b2f" stroke-width="1.7" fill="none" stroke-linecap="round"/>`}
const SPARK=pts=>pts.map(([x,y],i)=>`<path transform="translate(${x} ${y}) scale(${.6+(i%3)*.2})" d="M0 -2.6 L.7 -.7 L2.6 0 L.7 .7 L0 2.6 L-.7 .7 L-2.6 0 L-.7 -.7Z" fill="#fffbe0" stroke="none"/>`).join('');
const SP6=[[-9,12],[7,8],[12,16],[-3,17],[2,11],[-13,18]];

const FABRE=/^[0-9a-h.]{144}$/,FAB0='.'.repeat(144);

const fabOk=f=>typeof f==='string'&&FABRE.test(f)&&f!==FAB0;

function fabDef(id,base,f){let r='';for(let i=0;i<144;i++)if(f[i]!=='.')r+=`<rect x="${(i%12)*.75}" y="${Math.floor(i/12)*.75}" width=".78" height=".78" fill="${COL[parseInt(f[i],36)]}"/>`;return `<pattern id="${id}" width="9" height="9" patternUnits="userSpaceOnUse"><rect width="9" height="9" fill="${base}"/>${r}</pattern>`}

const DW=32,DH=36,DC=1.25,DX0=-20,DY0=-17.5,DRE=/^[0-9a-h.]{1152}$/,DRW0='.'.repeat(1152);
const drwOk=f=>typeof f==='string'&&DRE.test(f)&&f!==DRW0;

function drwSvg(f){let r='';for(let i=0;i<1152;i++)if(f[i]!=='.')r+=`<rect x="${(DX0+(i%DW)*DC).toFixed(2)}" y="${(DY0+Math.floor(i/DW)*DC).toFixed(2)}" width="1.3" height="1.3" fill="${COL[parseInt(f[i],36)]}"/>`;return `<g stroke="none">${r}</g>`}

let gid=0;
function toon(ch,anim=true){
 const M=ch.mani,s=ch.skin,sh=shade(s,-.12),H=HAIR[ch.hair]||HAIR.corto,hat=HATS[ch.hat]||HATS.none,hat2=HATS[ch.hat2]||HATS.none,hc=ch.hc,a=ch.acc,hA=ch.hatc||a,hB=ch.hat2c||a,u='g'+(++gid)+'_';
 const pat=ch.pat==='cuadros'?`<path d="M-11 -9 H11 M-11.5 -2 H11.5 M-11.5 5 H11.5 M-5 -15.5 V8.5 M2 -15.5 V9.5" stroke="#1b1b2f" stroke-width="1.3" opacity=".35" fill="none"/><path d="M-11 -5.5 H11 M-11.5 1.5 H11.5 M-1.5 -16 V9.5 M5.5 -15 V9" stroke="#fff" stroke-width="1" opacity=".45" fill="none"/>`
  :ch.pat==='flores'?[[-5,-7],[5,-3],[-3,4]].map(([x,y])=>`<g transform="translate(${x} ${y})">${[0,72,144,216,288].map(q=>`<circle cx="${(1.9*Math.cos(q*Math.PI/180)).toFixed(1)}" cy="${(1.9*Math.sin(q*Math.PI/180)).toFixed(1)}" r="1.4" fill="#ff9ccf"/>`).join('')}<circle r="1.1" fill="#ffd23f"/></g>`).join('')
  :ch.pat==='brillos'?`<g fill="#fff">${[[-6,-8],[4,-6],[-2,0],[6,3],[-6,5]].map(([x,y])=>`<path transform="translate(${x} ${y})" d="M0 -2.6 L.7 -.7 L2.6 0 L.7 .7 L0 2.6 L-.7 .7 L-2.6 0 L-.7 -.7Z"/>`).join('')}</g>`
  :ch.pat==='arcoiris'?`<g opacity=".8">${['#e63946','#ff9f1c','#ffd23f','#38b000','#3a86ff','#8e7dff'].map((c,i)=>`<rect x="-11.3" y="${-12+i*3.4}" width="22.6" height="3.4" fill="${c}"/>`).join('')}</g>`
  :ch.pat==='estrellas'?`<g fill="#ffd23f" stroke="#1b1b2f" stroke-width=".5">${[[-5,-6],[5,-3],[-3,4]].map(([x,y])=>`<path transform="translate(${x} ${y})" d="M0 -3.5 L1 -1 L3.5 -1 L1.5 .7 L2.2 3.3 L0 1.8 L-2.2 3.3 L-1.5 .7 L-3.5 -1 L-1 -1Z"/>`).join('')}</g>`
  :ch.pat==='corazones'?`<g fill="#ff5fa2" stroke="#fff" stroke-width=".5">${[[-5,-6],[5,-2],[-2,4]].map(([x,y])=>`<path transform="translate(${x} ${y})" d="M0 2.5 L-3 -.5 Q-3.5 -3 -1.2 -3 Q0 -3 0 -1.6 Q0 -3 1.2 -3 Q3.5 -3 3 -.5Z"/>`).join('')}</g>`
  :ch.pat==='rayas'?`<path d="M-11 -7 H11 V-3 H-11Z M-11.5 1 H11.5 V5 H-11.5Z" fill="#1b1b2f" opacity=".85"/>`
  :ch.pat==='lunares'?`<g fill="#fff" opacity=".85"><circle cx="-5" cy="-6" r="1.6"/><circle cx="4" cy="-8" r="1.6"/><circle cx="6" cy="2" r="1.6"/><circle cx="-6" cy="3" r="1.6"/><circle cx="0" cy="-1" r="1.6"/></g>`:'';
 const top=ch.top||'tee',bot=DRESSES.includes(top)?'none':(ch.bot||'pantalon'),P=ch.pants,SH=ch.shirt,sd=shade(SH,-.25);
 const FT=fabOk(ch.fab)?`url(#${u}ft)`:null,FB=fabOk(ch.fab2)?`url(#${u}fb)`:null;
 const skinLegs=`<rect x="-6.5" y="6" width="4.5" height="12" rx="2.2" fill="${s}"/><rect x="2" y="6" width="4.5" height="12" rx="2.2" fill="${s}"/>`;
 const legs=bot==='acampanado'?`<path d="M-7 6 H-1.5 L-1 18 H-9Z" fill="${FB||P}"/><path d="M1.5 6 H7 L9 18 H1Z" fill="${FB||P}"/>`:bot==='pantalon'||top==='peto'?`<rect x="-7" y="6" width="5.5" height="12" rx="2.5" fill="${FB||P}"/><rect x="1.5" y="6" width="5.5" height="12" rx="2.5" fill="${FB||P}"/>`:bot==='shorts'?skinLegs+`<rect x="-7.5" y="5" width="6.5" height="7" rx="2" fill="${FB||P}"/><rect x="1" y="5" width="6.5" height="7" rx="2" fill="${FB||P}"/>`:skinLegs;
 const slv=ch.sleeve||(['tee','vestido','peto','gala','princesa','chaleco','hada','sirena','lentejuelas'].includes(top)?'corta':'larga');
 let over='',defs=(FT?fabDef(u+'ft',SH,ch.fab):'')+(FB?fabDef(u+'fb',P,ch.fab2):'');
 const G=c=>{if(FT&&c===SH)return FT;if(FB&&c===P)return FB;const id=u+c.replace('#','');if(!defs.includes(id))defs+=`<linearGradient id="${id}" x1="0" y1="0" x2=".3" y2="1"><stop offset="0" stop-color="${shade(c,.35)}"/><stop offset=".5" stop-color="${c}"/><stop offset="1" stop-color="${shade(c,-.15)}"/></linearGradient>`;return `url(#${id})`};
 const puff=()=>slv==='corta'?`<circle cx="-11.3" cy="-11.5" r="4.6" fill="${G(SH)}" stroke="#1b1b2f" stroke-width=".9"/><circle cx="11.3" cy="-11.5" r="4.6" fill="${G(SH)}" stroke="#1b1b2f" stroke-width=".9"/><path d="M-13.5 -12.5 Q-11.3 -10 -9 -12.5 M13.5 -12.5 Q11.3 -10 9 -12.5" stroke="#fff" stroke-width=".7" fill="none" opacity=".8"/>`:'';
 if(top==='sudadera')over=`<path d="M-7 1 H7 L6 7.5 H-6Z" fill="${sd}" stroke="#1b1b2f" stroke-width=".8"/><path d="M-9.5 -14.5 Q0 -9 9.5 -14.5" stroke="${sd}" stroke-width="3.4" fill="none" stroke-linecap="round"/><path d="M-2.5 -12 V-5 M2.5 -12 V-5" stroke="#fff" stroke-width="1.1" stroke-linecap="round"/>`;
 if(top==='chaqueta')over=`<path d="M-4 -15.5 L4 -15.5 L3.5 9.6 L-3.5 9.6Z" fill="#ffffff" stroke="#1b1b2f" stroke-width=".8"/><path d="M-4 -15.5 L-1 -9 L-4 -6 M4 -15.5 L1 -9 L4 -6" stroke="${sd}" stroke-width="1.6" fill="none"/>`;
 if(top==='peto')over=`<path d="M-7 -4 H7 V8.8 Q0 10 -7 8.8Z" fill="${FB||P}" stroke="#1b1b2f" stroke-width=".8"/><path d="M-7 -4 L-8.5 -14.5 M7 -4 L8.5 -14.5" stroke="${P}" stroke-width="2.4"/><circle cx="-5" cy="-2" r="1.1" fill="#ffd23f"/><circle cx="5" cy="-2" r="1.1" fill="#ffd23f"/>`;
 if(top==='vestido')over=`<path d="M-11.5 3 H11.5 L16.5 15 Q0 18.5 -16.5 15Z" fill="${G(SH)}" stroke="#1b1b2f" stroke-width="1.1"/><path d="M-5 5 L-8 16 M0 5 V17 M5 5 L8 16" stroke="${sd}" stroke-width=".7" opacity=".6"/>${[...Array(11)].map((_,i)=>`<circle cx="${(-15.5+i*3.1).toFixed(1)}" cy="16.4" r="1.35" fill="#fff" stroke-width=".4"/>`).join('')}<rect x="-11.8" y="1.6" width="23.6" height="3.2" rx="1.4" fill="${a}" stroke-width=".7"/><path d="M7 3.2 L3.5 .6 L3.5 5.8Z M7 3.2 L10.5 .6 L10.5 5.8Z" fill="${a}" stroke-width=".7"/><circle cx="7" cy="3.2" r="1.2" fill="${shade(a,-.3)}" stroke="none"/>`;
 if(top==='kimono')over=`<path d="M-11.5 3 H11.5 L12.5 16 Q0 17.5 -12.5 16Z" fill="${FT||SH}" stroke="#1b1b2f" stroke-width="1.1"/><path d="M-6 -15 L4 0 M6 -15 L-1 -5" stroke="#fff" stroke-width="1.6" fill="none"/><rect x="-11.8" y="-2.5" width="23.6" height="5" fill="${a}" stroke="#1b1b2f" stroke-width=".8"/>`;
 if(top==='gala')over=`<path d="M-11.5 3 H11.5 Q14 12 20 21.5 Q0 25 -20 21.5 Q-14 12 -11.5 3Z" fill="${G(SH)}" stroke="#1b1b2f" stroke-width="1.1"/><path d="M-6 4 Q-10 14 -16 21.8 Q-6 23.5 0 23.5 Q-3 12 -6 4Z" fill="#fff" opacity=".22" stroke="none"/><path d="M-11 -4 Q-5.5 -9 0 -4.5 Q5.5 -9 11 -4" stroke="#fff" stroke-width="1" fill="none" opacity=".7"/>${[-9,-6,-3,0,3,6,9].map(x=>`<circle cx="${x}" cy="3" r="1.1" fill="#fff3b0" stroke-width=".4"/>`).join('')}${SPARK(SP6)}<path d="M-19.5 21 Q-16 24.5 -12.5 22.5 Q-9 25.5 -5 23.3 Q-1.5 26 2 23.4 Q6 25.6 9.5 23 Q13 25 16.5 22.4 Q19 23.5 19.8 21" stroke="#fff" stroke-width="1.3" fill="none" opacity=".85"/>${puff()}`;
 if(top==='princesa')over=`<path d="M-11.5 3 H11.5 Q23 12 17.5 19 Q0 23 -17.5 19 Q-23 12 -11.5 3Z" fill="${G(SH)}" stroke="#1b1b2f" stroke-width="1.1"/><path d="M-14.5 9 Q-11 12.5 -7 10 Q-3.5 13.5 0 10.5 Q3.5 13.5 7 10 Q11 12.5 14.5 9" stroke="${shade(SH,-.2)}" stroke-width="1.1" fill="none"/><path d="M-18 16 Q-13.5 20 -9 17 Q-4.5 21 0 17.5 Q4.5 21 9 17 Q13.5 20 18 16" stroke="#fff" stroke-width="1.7" fill="none"/>${[...Array(13)].map((_,i)=>`<circle cx="${(-16+i*2.667).toFixed(1)}" cy="19.6" r="1.35" fill="#fff" stroke-width=".4"/>`).join('')}<path d="M-11.8 1.6 H11.8 V4.6 H-11.8Z" fill="${a}" stroke-width=".7"/><path d="M0 3 L-6 -.5 L-6 6.5Z M0 3 L6 -.5 L6 6.5Z" fill="${a}" stroke="#1b1b2f" stroke-width=".7"/><path d="M0 3 L-3 11 M0 3 L3 11" stroke="${a}" stroke-width="1.4"/><circle cx="0" cy="3" r="1.5" fill="#ffd23f" stroke-width=".5"/>${SPARK(SP6)}${puff()}`;
 if(top==='blusa')over=`<path d="M-8.5 -14 Q-6.5 -9.5 -3.5 -13 Q0 -8.5 3.5 -13 Q6.5 -9.5 8.5 -14" fill="#fff" stroke="#1b1b2f" stroke-width=".8"/><path d="M-11.8 5.5 Q-8.5 10 -5.5 7 Q-2.5 10.5 .5 7 Q3.5 10.5 6.5 7 Q9.5 10 11.8 5.5 L11.6 8 Q0 10.5 -11.6 8Z" fill="#fff" stroke="#1b1b2f" stroke-width=".8"/>${puff()}`;
 if(top==='abrigo')over=`<path d="M-11 -14 L11 -14 Q13 0 13.5 15 Q0 17 -13.5 15 Q-13 0 -11 -14Z" fill="${FT||SH}" stroke="#1b1b2f" stroke-width="1.1"/><path d="M0 -13 V15.5 M-4 -14 L0 -7 L4 -14" stroke="${sd}" stroke-width="1.4" fill="none"/>${[-6,0,6].map(y=>`<circle cx="2.6" cy="${y}" r="1.1" fill="${sd}"/>`).join('')}<path d="M-11 -14 Q-12.5 -16.5 -9 -17 Q-6 -19 -3 -16.5 Q0 -18.5 3 -16.5 Q6 -19 9 -17 Q12.5 -16.5 11 -14 Q0 -11.5 -11 -14Z" fill="#fffaf0" stroke="#1b1b2f" stroke-width=".8"/>`;
 if(top==='chaleco')over=`<path d="M-10.5 -13.5 L-3 -13.5 L-1 8.8 L-11.5 8Z M10.5 -13.5 L3 -13.5 L1 8.8 L11.5 8Z" fill="${a}" stroke="#1b1b2f" stroke-width=".8"/>`;
 if(top==='hada')over=`<path d="M-11.5 3 H11.5 L13 6 L19 16 L12 13.5 L10 19 L5 14.5 L0 20 L-5 14.5 L-10 19 L-12 13.5 L-19 16 L-13 6Z" fill="${shade(SH,.45)}" stroke="#1b1b2f" stroke-width=".9" opacity=".9"/><path d="M-11.5 3 H11.5 L16 12 L9 10.5 L6 15 L0 11.5 L-6 15 L-9 10.5 L-16 12Z" fill="${G(SH)}" stroke="#1b1b2f" stroke-width=".9"/><path d="M-11.8 1.8 Q0 5.5 11.8 1.8" stroke="#38b000" stroke-width="1.8" fill="none"/>${[-8,-2,4,9].map(x=>`<circle cx="${x}" cy="${3.4+Math.abs(x)*.05}" r="1.2" fill="#ff9ccf" stroke-width=".4"/>`).join('')}${SPARK(SP6)}`;
 if(top==='sirena')over=`<path d="M-11.5 3 H11.5 Q11 11 8 14 Q14 18 18 22 Q0 25 -18 22 Q-14 18 -8 14 Q-11 11 -11.5 3Z" fill="${G(SH)}" stroke="#1b1b2f" stroke-width="1.1"/><g fill="none" stroke="#fff" stroke-width=".6" opacity=".55">${[5,8,11].map(y=>[-8,-4,0,4,8].map(x=>`<path d="M${x-2} ${y} Q${x} ${y+2.4} ${x+2} ${y}"/>`).join('')).join('')}</g><path d="M-8 14 Q0 16.5 8 14" stroke="#fff3b0" stroke-width="1.4" fill="none"/><path d="M-17 21.5 Q-12 18.5 -9 22.8 M17 21.5 Q12 18.5 9 22.8 M-4 23.6 Q0 19.5 4 23.6" stroke="#fff" stroke-width="1" fill="none" opacity=".8"/>${SPARK(SP6)}`;
 if(top==='lentejuelas')over=`<path d="M-11.5 3 H11.5 L14 13 Q0 15.5 -14 13Z" fill="${G(SH)}" stroke="#1b1b2f" stroke-width="1.1"/><g stroke="none">${[...Array(26)].map((_,i)=>{const y=-13+((i*7)%27),x=-10+((i*9)%21);return `<circle cx="${x}" cy="${y}" r=".9" fill="${i%3?'#fff':'#fff3b0'}" opacity=".85"/>`}).join('')}</g>${[...Array(9)].map((_,i)=>`<circle cx="${(-13+i*3.25).toFixed(1)}" cy="13.8" r="1.35" fill="#fff3b0" stroke-width=".4"/>`).join('')}`;
 if(bot==='globo')over+=`<path d="M-11.5 4 H11.5 Q18 8.5 12.5 12.5 Q0 15.5 -12.5 12.5 Q-18 8.5 -11.5 4Z" fill="${FB||P}" stroke="#1b1b2f" stroke-width="1.1"/>`;
 if(bot==='falda')over+=`<path d="M-11.5 4 H11.5 L14.5 10.8 Q0 13.2 -14.5 10.8Z" fill="${G(P)}" stroke="#1b1b2f" stroke-width="1.1"/><path d="M-6 4.5 L-7.5 11.8 M-1.5 4.5 L-2 12.3 M3 4.5 L3.8 12.3 M7.5 4.5 L9 11.8" stroke="${shade(P,-.3)}" stroke-width=".7" opacity=".7"/>${[...Array(10)].map((_,i)=>`<circle cx="${(-13.5+i*3.0).toFixed(1)}" cy="12.2" r="1.35" fill="#fff" stroke-width=".4"/>`).join('')}`;
 if(bot==='faldalarga')over+=`<path d="M-11.5 4 H11.5 L15.5 17.5 Q0 20.5 -15.5 17.5Z" fill="${G(P)}" stroke="#1b1b2f" stroke-width="1.1"/><path d="M-6 4.5 L-8.5 18.6 M-1.5 4.5 L-2 19.4 M3 4.5 L4 19.3 M7.5 4.5 L10 18.5" stroke="${shade(P,-.3)}" stroke-width=".7" opacity=".6"/>${[...Array(12)].map((_,i)=>`<circle cx="${(-14.5+i*2.636).toFixed(1)}" cy="18.6" r="1.35" fill="#fff" stroke-width=".4"/>`).join('')}<path d="M-10 6 L-13 3.4 L-13 8.6Z M-10 6 L-7 3.4 L-7 8.6Z" fill="${a}" stroke-width=".6"/>`;
 if(bot==='tutu')over+=`<path d="M-12 4 Q-21 9 -16.5 13 Q-12 15.5 -8 13 Q-4 16 0 13.5 Q4 16 8 13 Q12 15.5 16.5 13 Q21 9 12 4Z" fill="${shade(P,.35)}" stroke="#1b1b2f" stroke-width="1" opacity=".95"/><path d="M-12 4 Q-18 8 -14.5 11 Q-10.5 13 -7 11 Q-3.5 13.5 0 11.5 Q3.5 13.5 7 11 Q10.5 13 14.5 11 Q18 8 12 4Z" fill="${G(P)}" stroke="#1b1b2f" stroke-width=".9"/>${[[-11,9],[-5,11],[2,10],[8,11.5],[12,8.5],[-14,12]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r=".8" fill="#fff" stroke="none"/>`).join('')}`;
 const arms=slv==='corta'?`<path d="M-10 -12 Q-15 -5 -14 2" stroke="${s}" stroke-width="4.6" stroke-linecap="round" fill="none"/><path d="M10 -12 Q15 -5 14 2" stroke="${s}" stroke-width="4.6" stroke-linecap="round" fill="none"/><path d="M-10 -12.5 Q-12.5 -9.5 -13.4 -6.5" stroke="${SH}" stroke-width="6.4" stroke-linecap="round" fill="none"/><path d="M10 -12.5 Q12.5 -9.5 13.4 -6.5" stroke="${SH}" stroke-width="6.4" stroke-linecap="round" fill="none"/>`:`<path d="M-10 -12 Q-15 -5 -14 2" stroke="${SH}" stroke-width="5.5" stroke-linecap="round" fill="none"/><path d="M10 -12 Q15 -5 14 2" stroke="${SH}" stroke-width="5.5" stroke-linecap="round" fill="none"/>`;
 const tie=top==='sudadera'||top==='kimono'||(ch.bow||'no')==='no'?'':`<path d="M0 -12 L-5 -15.5 L-5 -8.5Z M0 -12 L5 -15.5 L5 -8.5Z" fill="${a}" stroke="#1b1b2f" stroke-width=".8"/><circle cx="0" cy="-12" r="1.5" fill="${shade(a,-.3)}"/>`;
 const torsoF=['vestido','gala','princesa','hada','sirena','lentejuelas','blusa','abrigo'].includes(top)?G(SH):(FT||SH);
 const shoes=(()=>{const Z=ch.shoe,t=ch.shoet||'zapato';
  if(t==='no')return `<ellipse cx="-4.4" cy="18.6" rx="3.3" ry="2.1" fill="${s}"/><ellipse cx="4.4" cy="18.6" rx="3.3" ry="2.1" fill="${s}"/>`;
  if(t==='botas')return `<rect x="-8" y="11.5" width="6.5" height="8.5" rx="2" fill="${Z}"/><rect x="1.5" y="11.5" width="6.5" height="8.5" rx="2" fill="${Z}"/><ellipse cx="-4.6" cy="19.5" rx="4.8" ry="2.8" fill="${Z}"/><ellipse cx="4.6" cy="19.5" rx="4.8" ry="2.8" fill="${Z}"/>`;
  if(t==='tacones')return `<path d="M-7.5 20 V23 M7.5 20 V23" stroke="${Z}" stroke-width="1.8"/><ellipse cx="-4.4" cy="19" rx="4" ry="2.4" fill="${Z}"/><ellipse cx="4.4" cy="19" rx="4" ry="2.4" fill="${Z}"/>`;
  if(t==='sandalias')return `<ellipse cx="-4.6" cy="19" rx="4.4" ry="2.7" fill="${s}"/><ellipse cx="4.6" cy="19" rx="4.4" ry="2.7" fill="${s}"/><path d="M-8.5 18.3 H-1 M1 18.3 H8.5" stroke="${Z}" stroke-width="1.7"/>`;
  return `<ellipse cx="-4.6" cy="19" rx="4.6" ry="3" fill="${Z}"/><ellipse cx="4.6" cy="19" rx="4.6" ry="3" fill="${Z}"/>`+(t==='tenis'?`<path d="M-8.6 20.3 H-.8 M.8 20.3 H8.6" stroke="#fff" stroke-width="1.3"/><path d="M-6 17.8 L-3.5 17.8 M3.5 17.8 L6 17.8" stroke="#fff" stroke-width=".9"/>`:'')})();
 const face=M?`<ellipse cx="-6" cy="-38" rx="5" ry="3" fill="#fff" opacity=".5"/>`:`${ch.shadow&&ch.shadow!=='no'?`<path d="M-12.5 -31 Q-7.2 -38.5 -1.9 -31 Q-7.2 -35 -12.5 -31Z M12.5 -31 Q7.2 -38.5 1.9 -31 Q7.2 -35 12.5 -31Z" fill="${ch.shadow}" opacity=".7"/>`:''}${eye(-7.2,ch,-1)}${eye(7.2,ch,1)}
${(()=>{const bl=ch.blush&&ch.blush!=='no'?ch.blush:'#ff7b9c',op=ch.blush&&ch.blush!=='no'?.8:.55;return `<ellipse cx="-12" cy="-20.5" rx="3.5" ry="1.9" fill="${bl}" opacity="${op}"/><ellipse cx="12" cy="-20.5" rx="3.5" ry="1.9" fill="${bl}" opacity="${op}"/>`})()}
${ch.lips&&ch.lips!=='no'?`<path d="M-3 -19.4 Q-1.5 -20.8 0 -19.8 Q1.5 -20.8 3 -19.4 Q1.5 -17 0 -17.2 Q-1.5 -17 -3 -19.4Z" fill="${ch.lips}" stroke="#8a3b4b" stroke-width=".6"/>`:`<path d="M-2.4 -19.6 Q-1.2 -18.2 0 -19.4 Q1.2 -18.2 2.4 -19.6" stroke="#8a3b4b" stroke-width="1.1" fill="none" stroke-linecap="round"/>`}
<g fill="${hc}" stroke="#1b1b2f" stroke-width="1.1" stroke-linejoin="round"><path d="${H.spiky?SPIKY:BANGS}"/>${H.top||''}<path d="M1 -51.5 Q7 -60 2 -63 Q5 -57 -1 -52Z"/></g>
<path d="M-9 -48 Q0 -51 9 -48" stroke="${shade(hc,.55)}" stroke-width="2.2" fill="none" stroke-linecap="round" opacity=".9"/>`;
 return `${defs?`<defs>${defs}</defs>`:''}<ellipse cy="22" rx="14" ry="4" fill="rgba(0,0,0,.3)"/><g${anim?' class="bob"':''}><g stroke="#1b1b2f" stroke-width="1.1" stroke-linejoin="round">
${hat.b?hat.b(hA,ch):''}${hat2.b?hat2.b(hB,ch):''}${M?'':`<g fill="${hc}">${H.back}</g>`}
${M?`<rect x="-1.4" y="5" width="2.8" height="15" fill="#8d6e4a"/><ellipse cx="0" cy="20.5" rx="8" ry="2.4" fill="#8d6e4a"/>`:''}${M&&legs===skinLegs?'':legs}
${M?'':shoes}
${arms}
<circle cx="-14" cy="3.3" r="2.8" fill="${s}"/><circle cx="14" cy="3.3" r="2.8" fill="${s}"/>${ch.nail&&ch.nail!=='no'?`<circle cx="-14.6" cy="5" r="1.3" fill="${ch.nail}" stroke-width=".5"/><circle cx="-12.6" cy="5.4" r="1.1" fill="${ch.nail}" stroke-width=".5"/><circle cx="14.6" cy="5" r="1.3" fill="${ch.nail}" stroke-width=".5"/><circle cx="12.6" cy="5.4" r="1.1" fill="${ch.nail}" stroke-width=".5"/>`:''}
<path d="M-10 -14 Q0 -17 10 -14 Q12.5 -3 11.5 8 Q0 10.5 -11.5 8 Q-12.5 -3 -10 -14Z" fill="${torsoF}"/></g>${pat}${over}
<path d="M4 -15 Q10 -15 10 -14 Q12.5 -3 11.5 8 Q8 9 4 9.5Z" fill="rgba(0,0,0,.1)"/>
${tie}${drwOk(ch.drw)?drwSvg(ch.drw):''}
<g stroke="#1b1b2f" stroke-width="1.1"><ellipse cx="0" cy="-30" rx="17.5" ry="16" fill="${s}"/></g>
<path d="M10 -43 Q17.5 -38 17.5 -30 Q17 -19 8 -14.6 Q15 -24 10 -43Z" fill="${sh}" opacity=".5"/>
${face}
<g stroke="#1b1b2f" stroke-width="1.1" stroke-linejoin="round">${hat.f?hat.f(hA,ch):''}${hat2.f?hat2.f(hB,ch):''}</g></g>`}

const P0='stroke="#1b1b2f" stroke-width="1" stroke-linejoin="round"';
Object.assign(HATS,{
 chef:{n:'Gorro alto',f:c=>`<path d="M-13 -46 Q-25 -53 -17 -62 Q-14 -74 0 -70 Q14 -74 17 -62 Q25 -53 13 -46Z" fill="#fff"/><path d="M-6 -49 V-57 M6 -49 V-57" stroke="#c9ced8" fill="none"/><path d="M-14 -50 Q0 -54 14 -50 L14.5 -43 Q0 -47 -14.5 -43Z" fill="${c}"/>`},
 plano:{n:'Gorro bajo',f:c=>`<path d="M-15 -44 Q-17 -57 0 -58 Q17 -57 15 -44 Q0 -49 -15 -44Z" fill="${c}"/><path d="M-15.5 -47.5 Q0 -52.5 15.5 -47.5 L15.5 -42 Q0 -47 -15.5 -42Z" fill="${shade(c,-.22)}"/>`},
 panuelo:{n:'Pañuelo',f:c=>`<path d="M15 -46 L25 -51 L23 -44 L26 -38 L15 -42Z" fill="${shade(c,-.2)}"/><path d="M-17.5 -39 Q-18 -57 0 -57.5 Q18 -57 17.5 -39 Q0 -49 -17.5 -39Z" fill="${c}"/>${[[-10,-49],[0,-53],[10,-49],[-4,-49.5],[5,-49.5]].map(p=>`<circle cx="${p[0]}" cy="${p[1]}" r="1.3" fill="#fff" stroke="none"/>`).join('')}`},
 cinta:{n:'Cinta japonesa',f:c=>`<path d="M16 -42 L27 -49 L25 -42 L29 -36 L16 -39Z" fill="#fff"/><path d="M-17.5 -44 Q0 -51 17.5 -44 L17.5 -38 Q0 -45 -17.5 -38Z" fill="#fff"/><circle cy="-44.8" r="2.3" fill="${c}" stroke="none"/>`},
 barco:{n:'Gorro de papel',f:c=>`<path d="M-17 -43 L-10 -58 Q0 -62 10 -58 L17 -43 Q0 -49 -17 -43Z" fill="#fff"/><path d="M-15.6 -46 Q0 -52 15.6 -46 L17 -43 Q0 -49 -17 -43Z" fill="${c}"/>`},
 cofia:{n:'Cofia',f:c=>`<path d="M-17 -42 Q-22 -48 -15 -50 Q-15 -57 -8 -55 Q-4 -61 0 -57 Q4 -61 8 -55 Q15 -57 15 -50 Q22 -48 17 -42 Q0 -50 -17 -42Z" fill="#fff"/><path d="M-15 -44 Q0 -51.5 15 -44" stroke="${c}" stroke-width="2.6" fill="none"/>`}});
Object.assign(HAIR,{
 grenas:{n:'Despeinado',back:'<path d="M-17 -34 L-23 -25 L-18.5 -25.5 L-20 -16.5 L-13 -19 L13 -19 L20 -16.5 L18.5 -25.5 L23 -25 L17 -34Z"/>'},
 coletilla:{n:'Coleta baja',back:'<path d="M-18 -31 Q-19 -19 -13 -17 L13 -17 Q19 -19 18 -31 Q0 -60 -18 -31Z"/><path d="M11 -19 Q24 -15 18 0 Q13 -2 13 -9Z"/>'}});
const STR='M0 -4 L1.2 -1.3 L4 -1.2 L1.8 .6 L2.6 3.4 L0 1.8 L-2.6 3.4 L-1.8 .6 L-4 -1.2 L-1.2 -1.3Z';
Object.assign(HATS,{
 fontan:{n:'Gorra de fontanero',f:c=>`<path d="M-17.5 -41 Q-22 -60 0 -60 Q22 -60 17.5 -41 Q0 -50 -17.5 -41Z" fill="${c}"/><path d="M-17 -41 Q0 -52 17 -41 Q12 -37.5 0 -41.5 Q-12 -37.5 -17 -41Z" fill="${shade(c,-.25)}"/><circle cy="-53.5" r="4.6" fill="#fff"/><path transform="translate(0 -53.3) scale(.8)" d="${STR}" fill="${c}" stroke="none"/>`},
 conos:{n:'Conos',f:c=>`${HATS.cofia.f(c)}${[-1,1].map(f=>`<path d="M${11*f} -51 L${19*f} -62 L${20.5*f} -46Z" fill="#1b1b2f"/><path d="M${12.6*f} -53.2 L${20*f} -50" stroke="#ffd23f" stroke-width="2" fill="none"/>`).join('')}`},
 placa:{n:'Banda ninja',f:c=>`<path d="M16 -43 L28 -47 L25 -41 L28 -34 L16 -39Z" fill="${shade(c,-.2)}"/><path d="M-17.5 -45 Q0 -52 17.5 -45 L17.5 -38 Q0 -45 -17.5 -38Z" fill="${c}"/><path d="M-8.5 -49 Q0 -51.5 8.5 -49 L8.5 -41.5 Q0 -44 -8.5 -41.5Z" fill="#d5dce6"/><path d="M-3.4 -43.6 V-48 M-1 -43.8 V-48.4 M1.4 -43.8 V-48 M0 -44 V-42.8" stroke="#5c6678" stroke-width="1.1" fill="none"/>`},
 paja:{n:'Sombrero de paja',f:c=>`<ellipse cy="-45" rx="26" ry="7" fill="#f3cf6b"/><path d="M-14.5 -46 Q-14 -62 0 -62 Q14 -62 14.5 -46 Q0 -42 -14.5 -46Z" fill="#f8dc86"/><path d="M-14.8 -49.5 Q0 -45.5 14.8 -49.5 L14.5 -45.5 Q0 -41.5 -14.5 -45.5Z" fill="${c}"/><path d="M-9 -57 Q0 -54.5 9 -57 M-22 -45 L-18 -43.6 M22 -45 L18 -43.6" stroke="#c99a34" stroke-width="1" fill="none"/>`},
 luna:{n:'Tiara lunar',f:c=>`<path d="M-17 -41 Q-8 -47 0 -41.5 Q8 -47 17 -41" stroke="#1b1b2f" stroke-width="4" fill="none"/><path d="M-17 -41 Q-8 -47 0 -41.5 Q8 -47 17 -41" stroke="#ffd23f" stroke-width="2.2" fill="none"/><circle cy="-42" r="2.8" fill="${c}"/><path d="M4 -66 A8 8 0 1 0 4 -53 A6.5 6.5 0 1 1 4 -66Z" fill="#ffe27a"/>`},
 trainer:{n:'Gorra de aventura',f:c=>`<path d="M-17.5 -41 Q-19 -59 0 -59.5 Q19 -59 17.5 -41 Q0 -50 -17.5 -41Z" fill="${c}"/><path d="M-9 -47 Q-10 -59 0 -59.5 Q10 -59 9 -47 Q0 -49.5 -9 -47Z" fill="#fff"/><path d="M-16 -42.5 Q0 -52 16 -42.5 Q11 -38 0 -42 Q-11 -38 -16 -42.5Z" fill="${c}"/><path transform="translate(0 -53.5)" d="${STR}" fill="#38b000" stroke-width=".6"/>`},
 capucha:{n:'Capucha de héroe',f:c=>`<path d="M-9 -54 L-15 -73 L-4 -58Z M9 -54 L15 -73 L4 -58Z" fill="${c}"/><path d="M-18.5 -34 Q-21 -58 0 -58.5 Q21 -58 18.5 -34 L15.5 -38 Q13 -49 0 -49 Q-13 -49 -15.5 -38Z" fill="${c}"/><path d="M-10 -53.5 Q0 -57 10 -53.5" stroke="#fff" stroke-width="2" fill="none"/>`}});
const CAPU=(c,x='')=>`<path d="M-18.5 -33 Q-21 -58 0 -58.5 Q21 -58 18.5 -33 L15.5 -38 Q13 -49 0 -49 Q-13 -49 -15.5 -38Z" fill="${c}"/>${x}`;
Object.assign(HATS,{
 raton:{n:'Capucha eléctrica',f:c=>[-1,1].map(f=>`<path d="M${6*f} -56 Q${8*f} -72 ${19*f} -75 Q${19*f} -62 ${13*f} -53Z" fill="${c}"/><path d="M${12.6*f} -71.4 Q${15*f} -74 ${19*f} -75 Q${19*f} -70 ${17.6*f} -65.4Z" fill="#1b1b2f"/>`).join('')+CAPU(c,`<path transform="translate(0 -54)" d="M1.5 -3.5 L-3 .8 H0 L-1.5 4 L3 -.6 H0Z" fill="#fff" stroke-width=".6"/>`)},
 robogato:{n:'Capucha gato robot',f:c=>`<path d="M-17 -47 L-17 -63 L-6 -57Z M17 -47 L17 -63 L6 -57Z" fill="${c}"/>`+CAPU(c,'<path d="M-9 -51.5 Q0 -56 9 -51.5 Q0 -48 -9 -51.5Z" fill="#fff"/><circle cy="-51.6" r="2" fill="#e63946"/>')},
 bosque:{n:'Capucha del bosque',f:c=>`<path d="M-13 -52 Q-17 -68 -11 -71 Q-5 -66 -6 -56Z M13 -52 Q17 -68 11 -71 Q5 -66 6 -56Z" fill="${c}"/>`+CAPU(c,'<path d="M0 -57 Q-13 -60 -11 -68 Q0 -68 0 -57 Q5 -66 12 -64 Q10 -56 0 -57Z" fill="#6cc04a"/>')},
 lazote:{n:'Lazo gigante',f:c=>`<path d="M0 -52 Q-20 -70 -24 -56 Q-23 -44 0 -51 Q23 -44 24 -56 Q20 -70 0 -52Z" fill="${c}"/><path d="M-5 -53 L-16 -57 M5 -53 L16 -57" stroke="${shade(c,-.3)}" stroke-width="1.4"/><circle cy="-52" r="4" fill="${shade(c,-.15)}"/>`},
 lupa:{n:'Gorra de detective',f:c=>`<path d="M-17.5 -42 Q-18 -60 0 -60 Q18 -60 17.5 -42 Q0 -50 -17.5 -42Z" fill="${c}"/><path d="M-16.5 -49 Q0 -56 16.5 -49 M-6 -59.5 V-48 M6 -59.5 V-48" stroke="${shade(c,-.3)}" stroke-width="1.4" fill="none"/><path d="M-13 -44.5 Q0 -52 13 -44.5 Q9 -39 0 -41.5 Q-9 -39 -13 -44.5Z" fill="${shade(c,-.2)}"/><circle cy="-60.5" r="2.4" fill="#e63946"/>`},
 kabuto:{n:'Casco samurái',f:c=>`<path d="M-3 -52 Q-20 -58 -17 -75 Q-8 -64 0 -59 Q8 -64 17 -75 Q20 -58 3 -52Z" fill="#ffd23f"/><path d="M-18 -42 Q-19 -57 0 -58 Q19 -57 18 -42 L23 -35 L16.5 -38 Q0 -48 -16.5 -38 L-23 -35Z" fill="${c}"/><circle cy="-51.5" r="3.6" fill="#ffd23f"/>`},
 robot:{n:'Casco de robot',f:c=>`<path d="M-2 -51 L-22 -69 L-4 -58Z M2 -51 L22 -69 L4 -58Z" fill="#ffd23f"/><path d="M-18.5 -36 L-19 -50 L-9 -58.5 H9 L19 -50 L18.5 -36 L14.5 -39 Q0 -48 -14.5 -39Z" fill="${c}"/><path d="M-4 -58.5 H4 L3 -47 H-3Z" fill="#e63946"/><rect x="-21.5" y="-41" width="5" height="9" rx="2" fill="#3a62c4"/><rect x="16.5" y="-41" width="5" height="9" rx="2" fill="#3a62c4"/>`},
 idol:{n:'Micrófono de ídolo',f:c=>`<path d="M-18.5 -30 Q-20 -57 0 -57.5 Q20 -57 18.5 -30" stroke="${c}" stroke-width="3" fill="none"/><path d="M-19 -27 Q-18 -17 -9 -15.5" stroke="#1b1b2f" stroke-width="1.6" fill="none"/><circle cx="-8.5" cy="-15.6" r="2.4" fill="#1b1b2f"/><path transform="translate(14 -53) scale(1.9)" d="${STR}" fill="#ffd23f" stroke-width=".6"/>`}});
const BOYH=['corto','puntas','grenas','salvaje','coletilla','rizos','afro','bob'];
/* ---------- uniformes de cocina ---------- */
const CHAQ={
 cruzada:(c,a)=>`<path d="M-3.5 -15 L0 -11 L3.5 -15 L5.5 -12.5 L.5 -8 L-5.5 -12.5Z" fill="${a}" ${P0}/><path d="M-5.5 -11.5 L-6.5 9" stroke="${shade(c,-.25)}" stroke-width=".8" fill="none"/>${[-6,-1,4].map(y=>[-3.6,3.6].map(x=>`<circle cx="${x}" cy="${y}" r="1.2" fill="${a}" stroke="#1b1b2f" stroke-width=".5"/>`).join('')).join('')}`,
 camisa:(c,a)=>`<path d="M-7 -15.5 L0 -10 L-4.5 -7.5Z M7 -15.5 L0 -10 L4.5 -7.5Z" fill="#fff" ${P0}/>${[-5,0,5].map(y=>`<circle cy="${y}" r=".9" fill="${a}"/>`).join('')}`,
 pajarita:(c,a)=>`<path d="M0 -11.5 L-6 -15 V-8Z M0 -11.5 L6 -15 V-8Z" fill="${a}" ${P0}/><circle cy="-11.5" r="1.5" fill="${shade(a,-.25)}"/>`,
 panoleta:(c,a)=>`<path d="M-8.5 -15 Q0 -10.5 8.5 -15 L6 -10.5 L0 -5.5 L-6 -10.5Z" fill="${a}" ${P0}/><path d="M0 -6 L-2.6 -.5 L0 -2 L2.6 -.5Z" fill="${a}" ${P0}/>`,
 happi:(c,a)=>`<path d="M-7 -15.5 L2 -2 L2 9.4 M7 -15.5 L0 -5" stroke="#1b1b2f" stroke-width="4.4" fill="none"/><path d="M-7 -15.5 L2 -2 L2 9.2 M7 -15.5 L0 -5" stroke="${a}" stroke-width="2.8" fill="none"/>`};
Object.assign(CHAQ,{
 traje:(c,a)=>`<path d="M-4.5 -15.5 H4.5 L0 -2Z" fill="#fff" ${P0}/><path d="M-1.6 -13.5 H1.6 L2.2 -5 L0 -2.5 L-2.2 -5Z" fill="${a}" ${P0}/><path d="M-5 -15.6 L-9 -9 L-5.5 -8.5 L0 -1.5 V9.5 M5 -15.6 L9 -9 L5.5 -8.5 L0 -1.5" fill="none" stroke="${shade(c,-.35)}" stroke-width="1.5"/>`,
 oro:(c,a)=>`<path d="M-6.5 -15.6 Q0 -11 6.5 -15.6 L7.5 -12.5 Q0 -7.5 -7.5 -12.5Z" fill="#fff" ${P0}/><path d="M0 -10 V9.5 M-11.6 1 H11.6" stroke="${a}" stroke-width="2"/><circle cy="-9" r="2" fill="${a}" ${P0}/>`,
 ninja:(c,a)=>`<path d="M-10 -14 Q0 -17 10 -14 L11 -7 Q0 -4 -11 -7Z" fill="#1b1b2f"/><path d="M-6 -16 Q0 -12 6 -16 L6 -13 Q0 -9 -6 -13Z" fill="#fff" ${P0}/><path d="M0 -11 V9.5" stroke="#1b1b2f" stroke-width="1.6"/>`,
 abierto:(c,a)=>`<path d="M-4 -16 H4 L5 9.6 H-5Z" fill="#ffe6d5" ${P0}/><path d="M-4 -4 Q0 -2.6 4 -4 M0 -10 V-4" stroke="#d9a585" stroke-width=".8" fill="none"/><path d="M-11.8 2.5 Q0 6 11.8 2.5 V7 Q0 10 -11.8 7Z" fill="${a}" ${P0}/>`,
 gi:(c,a)=>`<path d="M-7 -15.7 L0 -5 L7 -15.7 Q0 -12.6 -7 -15.7Z" fill="${a}" ${P0}/><path d="M-7 -15.7 L3 0 M7 -15.7 L0 -5" stroke="${shade(c,-.3)}" stroke-width="1.6" fill="none"/>`,
 ajedrez:(c,a)=>`<g fill="${a}">${[-14,-10,-6,-2,2,6].map((y,i)=>[-10,-6,-2,2,6].map((x,k)=>(i+k)%2?`<rect x="${x}" y="${y}" width="4" height="4"/>`:'').join('')).join('')}</g><path d="M-5 -15.6 L0 -7 L5 -15.6 M0 -7 V9.5" stroke="#1b1b2f" stroke-width="3.6" fill="none"/><path d="M-5 -15.6 L0 -7 L5 -15.6 M0 -7 V9.5" stroke="#fff" stroke-width="2" fill="none"/>`,
 marinero:(c,a)=>`<path d="M-9.5 -15 L0 -6 L9.5 -15 L11.5 -8 L3 -4 L0 -6.5 L-3 -4 L-11.5 -8Z" fill="${a}" ${P0}/><path d="M-9.6 -10.3 L-1.5 -5.6 M9.6 -10.3 L1.5 -5.6" stroke="#fff" stroke-width=".8"/><path d="M0 -5 L-7 -8.5 V0Z M0 -5 L7 -8.5 V0Z" fill="#e63946" ${P0}/><circle cy="-4.8" r="1.9" fill="#ffd23f" ${P0}/>`,
 aventura:(c,a)=>`<path d="M-10 -14 L-3 -15.7 L-2 9.6 L-11.5 8 Q-12.5 -3 -10 -14Z M10 -14 L3 -15.7 L2 9.6 L11.5 8 Q12.5 -3 10 -14Z" fill="${a}" ${P0}/><path d="M-10 0 H-3.5 M10 0 H3.5" stroke="#ffd23f" stroke-width="1.6"/>`,
 cuello:(c,a)=>`<path d="M-8.5 -17 Q0 -13.5 8.5 -17 L9 -10.5 Q0 -6.5 -9 -10.5Z" fill="${shade(c,.18)}" ${P0}/><path d="M3 -8 L4 9.3" stroke="${shade(c,.35)}" stroke-width="1"/><circle cx="4" cy="-8.5" r="1.7" fill="${a}" ${P0}/>`,
 correas:(c,a)=>`<path d="M-10 -14 L-3.5 -15.6 L-4.5 1 H-11.8 Q-12.3 -5 -10 -14Z M10 -14 L3.5 -15.6 L4.5 1 H11.8 Q12.3 -5 10 -14Z" fill="${a}" ${P0}/><path d="M-3.5 -14 V9 M3.5 -14 V9 M-4 -7 H4" stroke="#6b4128" stroke-width="1.3"/>`,
 heroe:(c,a)=>`<path d="M-7 -15.5 L-4 -5 L-8 9 M7 -15.5 L4 -5 L8 9" stroke="#fff" stroke-width="1.7" fill="none"/><path d="M-7 -16 Q0 -12 7 -16 L5 -9.5 Q0 -7 -5 -9.5Z" fill="#d5dce6" ${P0}/><path d="M-11.8 3 Q0 6 11.8 3 V6.4 Q0 9.4 -11.8 6.4Z" fill="${a}" ${P0}/>`});
Object.assign(CHAQ,{
 liso:()=>'',
 blazer:(c,a)=>`<path d="M-5.5 -15.5 H5.5 L0 -1Z" fill="#fff" ${P0}/><path d="M-5.6 -15.6 L-9 -8 L0 0 V9.5 M5.6 -15.6 L9 -8 L0 0" fill="none" stroke="${shade(c,-.4)}" stroke-width="1.6"/><path d="M0 -11 L-7 -15 V-7Z M0 -11 L7 -15 V-7Z" fill="${a}" ${P0}/><circle cy="-11" r="1.8" fill="${shade(a,-.25)}"/>`,
 cascabel:(c,a)=>`<path d="M-9 -14.6 Q0 -10 9 -14.6 L9 -11.4 Q0 -7 -9 -11.4Z" fill="${a}" ${P0}/><circle cy="-8" r="3.4" fill="#ffd23f" ${P0}/><path d="M-3.2 -8.6 H3.2 M0 -7 V-5" stroke="#1b1b2f" stroke-width=".9"/>`,
 armadura:(c,a)=>`<path d="M-11 -13 H11 L11.8 2 H-11.8Z" fill="${a}" ${P0}/><path d="M-11.3 -8.5 H11.3 M-11.5 -4 H11.5" stroke="#ffd23f" stroke-width="1.5"/><path d="M-10 -14.6 L-18 -11 L-15.6 -4 L-10 -7Z M10 -14.6 L18 -11 L15.6 -4 L10 -7Z" fill="${a}" ${P0}/><circle cy="-6.3" r="2.6" fill="#ffd23f" ${P0}/>`,
 meca:(c,a)=>`<path d="M-9.5 -14.5 H9.5 L11.5 -4 L4 0 H-4 L-11.5 -4Z" fill="${a}" ${P0}/><path d="M-9 -9 H-3.5 V-5.5 H-9Z M9 -9 H3.5 V-5.5 H9Z" fill="#ffd23f" ${P0}/><circle cy="-9.5" r="2.6" fill="#7bf0ff" ${P0}/>`,
 gema:(c,a)=>`<path d="M-7.5 -16 L0 -8 L7.5 -16 L10.5 -13 L2.4 -4 V9.5 H-2.4 V-4 L-10.5 -13Z" fill="#fff" ${P0}/><circle cy="-6" r="3" fill="${a}" ${P0}/><path d="M-11.5 1 H-3 M11.5 1 H3" stroke="${a}" stroke-width="1.5"/>`});
const STAR='<path d="M0 -6.3 L1 -4 L3.4 -3.8 L1.6 -2.2 L2.2 .2 L0 -1.1 L-2.2 .2 L-1.6 -2.2 L-3.4 -3.8 L-1 -4Z" fill="#fff"/>',BIB='M-6.5 -8 H6.5 L7.5 1 Q12 3 12.5 14 Q0 17 -12.5 14 Q-12 3 -7.5 1Z',STRAP=a=>`<path d="M-6 -14 V-7 M6 -14 V-7" stroke="${a}" stroke-width="2"/>`,PKT=a=>`<path d="M-5 5 H5 V9.5 Q0 12.5 -5 9.5Z" fill="${shade(a,-.18)}"/>`;
const APRON={
 no:()=>'',
 bolsillo:a=>`<ellipse cy="6" rx="9.6" ry="9.4" fill="#fff" ${P0}/><path d="M-7 5 H7 Q6.6 12.4 0 12.4 Q-6.6 12.4 -7 5Z" fill="#fff" ${P0}/><path d="M-11.8 14 Q0 18 11.8 14" stroke="${a}" stroke-width="1.8" fill="none"/>`,
 panza:a=>`<ellipse cy="4" rx="10" ry="11.4" fill="#fff6e0" ${P0}/><path d="M-6 -2 L-4 -4 L-2 -2 M2 -2 L4 -4 L6 -2 M-2 2 L0 0 L2 2 M-7 4 L-5 2 L-3 4 M3 4 L5 2 L7 4" stroke="${a}" stroke-width="1.4" fill="none"/>`,
 mini:a=>`<path d="M-9.8 5 H9.8 L10.4 15 Q0 17.8 -10.4 15Z" fill="#fff" ${P0}/><path d="M-10 12.8 Q0 15.4 10 12.8" stroke="${a}" stroke-width="1.7" fill="none"/><rect x="-12" y="3.4" width="24" height="2.8" rx="1.3" fill="${a}" ${P0}/><path transform="translate(0 9.6) scale(.75)" d="${STR}" fill="${a}"/>`,
 fontan:a=>`<path d="M-6.5 -6 L-9 -14.5 M6.5 -6 L9 -14.5" stroke="${a}" stroke-width="3.2"/><path d="M-7.5 -6.5 H7.5 L8.5 1 H11.8 L11.6 9 Q0 11 -11.6 9 L-11.8 1 H-8.5Z" fill="${a}" ${P0}/><circle cx="-6" cy="-5" r="1.7" fill="#ffd23f" ${P0}/><circle cx="6" cy="-5" r="1.7" fill="#ffd23f" ${P0}/><path d="M-9.5 5.5 H9.5 L10.2 15 Q0 17.6 -10.2 15Z" fill="#fff" ${P0}/><path d="M-5 10.6 Q-5 6.6 0 6.6 Q5 6.6 5 10.6Z" fill="#e63946" ${P0}/><path d="M-2 10.6 H2 V13.6 H-2Z" fill="#fff" ${P0}/><circle cx="-2" cy="9" r=".9" fill="#fff"/><circle cx="2" cy="8.8" r="1" fill="#fff"/>`,
 peto:a=>STRAP(a)+`<path d="${BIB}" fill="${a}" ${P0}/>`+PKT(a)+STAR,
 rayas:a=>STRAP(a)+`<path d="${BIB}" fill="#fff" ${P0}/><g fill="none" stroke="${a}" stroke-width="1.7"><path d="M-4 -7.4 L-5 14.6 M0 -7.4 V15 M4 -7.4 L5 14.6 M-9 4 L-9.6 14 M9 4 L9.6 14"/></g><path d="${BIB}" fill="none" ${P0}/>`,
 cintura:a=>`<path d="M-11.8 3 H11.8 L12.6 15 Q0 17.5 -12.6 15Z" fill="${a}" ${P0}/><rect x="-12" y="1.6" width="24" height="3" rx="1.4" fill="${shade(a,-.2)}" ${P0}/><path d="M4 6 H9.5 V11 H4Z" fill="${shade(a,.25)}" stroke="#1b1b2f" stroke-width=".6"/>`,
 volantes:a=>`<path d="M-6 -14 Q-13 -12 -9 -5 M6 -14 Q13 -12 9 -5" stroke="#fff" stroke-width="3.4" stroke-dasharray="2.6 .8" fill="none"/>`+STRAP(a)+`<path d="${BIB}" fill="${a}" ${P0}/>`+[-10.5,-7,-3.5,0,3.5,7,10.5].map(x=>`<circle cx="${x}" cy="${15.4-Math.abs(x)*.1}" r="2.1" fill="#fff" stroke="#1b1b2f" stroke-width=".6"/>`).join('')+`<path d="M0 2 L-5 -.8 V4.8Z M0 2 L5 -.8 V4.8Z" fill="#fff" stroke="#1b1b2f" stroke-width=".7"/>`,
 vaquero:a=>`<path d="M-7 -8 L-9 -14.5 M7 -8 L9 -14.5" stroke="#8d5a3b" stroke-width="2.4"/><path d="${BIB}" fill="${a}" ${P0}/><path d="M-5.6 -6.6 H5.6 M-10.8 12.6 Q0 15 10.8 12.6 M-5 4.5 H5 V10 H-5Z M0 4.5 V10" stroke="#ffd98a" stroke-width=".8" stroke-dasharray="1.6 1" fill="none"/><circle cx="-6" cy="-6.8" r="1.1" fill="#ffd23f"/><circle cx="6" cy="-6.8" r="1.1" fill="#ffd23f"/>`,
 corazon:a=>STRAP(a)+`<path d="M0 -4 Q-1.5 -9.5 -5.5 -8.5 Q-10 -6 -6.5 .8 Q-12 3 -12.5 14 Q0 17 12.5 14 Q12 3 6.5 .8 Q10 -6 5.5 -8.5 Q1.5 -9.5 0 -4Z" fill="${a}" ${P0}/><path d="M0 11 L-4.2 6.6 Q-4.6 3.6 -2 3.8 Q-.4 4 0 5.4 Q.4 4 2 3.8 Q4.6 3.6 4.2 6.6Z" fill="#fff"/>`};
// n nombre, p precio, ch chaqueta, c color, a detalles, ap delantal, ac color delantal, h gorro, hc color gorro, pt pantalón, pat estampado, sl mangas
const UNI=[
 {id:'clasico',n:'Clásico',p:0,ch:'cruzada',c:'#ffffff',a:'#e8412f',ap:'peto',ac:'#e8412f',h:'chef',hc:'#ffffff',pt:'#3a86ff'},
 {id:'grumete',n:'Ayudante',p:0,ch:'camisa',c:'#a8dcff',a:'#3a86ff',ap:'cintura',ac:'#1f4f9c',h:'plano',hc:'#3a86ff',pt:'#4b5366'},
 {id:'panadero',n:'Panadería',p:0,ch:'camisa',c:'#f3e1c7',a:'#8d5a3b',ap:'rayas',ac:'#a8673b',h:'panuelo',hc:'#a8673b',pt:'#6b4128',sl:'corta'},
 {id:'pastel',n:'Pastelería',p:0,ch:'pajarita',c:'#ffd3e2',a:'#ff5fa2',ap:'volantes',ac:'#ff8fc0',h:'cofia',hc:'#ff5fa2',pt:'#b39ddb'},
 {id:'pizza',n:'Pizzería',p:40,ch:'panoleta',c:'#ffffff',a:'#e63946',ap:'cintura',ac:'#38a838',h:'panuelo',hc:'#e63946',pt:'#1b1b2f',sl:'corta'},
 {id:'sushi',n:'Sushi bar',p:40,ch:'happi',c:'#2f4b8f',a:'#ffffff',ap:'cintura',ac:'#1b2f63',h:'cinta',hc:'#e63946',pt:'#1b1b2f'},
 {id:'ramen',n:'Ramen',p:60,ch:'happi',c:'#1b1b2f',a:'#e63946',ap:'cintura',ac:'#e63946',h:'cinta',hc:'#e63946',pt:'#4b5366',sl:'corta'},
 {id:'burger',n:'Hamburguesa',p:60,ch:'camisa',c:'#ff6b5a',a:'#ffd23f',ap:'peto',ac:'#e8a000',h:'barco',hc:'#e8412f',pt:'#1b1b2f',pat:'cuadros',sl:'corta'},
 {id:'vaquero',n:'Vaquero',p:60,ch:'camisa',c:'#ffffff',a:'#3a86ff',ap:'vaquero',ac:'#3f69a8',h:'plano',hc:'#3f69a8',pt:'#8d5a3b',pat:'rayas'},
 {id:'cafe',n:'Cafetería',p:60,ch:'pajarita',c:'#ffffff',a:'#5a3a22',ap:'cintura',ac:'#5a3a22',h:'plano',hc:'#5a3a22',pt:'#1b1b2f'},
 {id:'chispas',n:'Heladería',p:80,ch:'pajarita',c:'#7be0c3',a:'#ff5fa2',ap:'rayas',ac:'#ff8fc0',h:'barco',hc:'#ff8fc0',pt:'#ffffff',sl:'corta'},
 {id:'corazon',n:'Corazón',p:80,ch:'camisa',c:'#ffffff',a:'#e0457b',ap:'corazon',ac:'#e0457b',h:'panuelo',hc:'#e0457b',pt:'#ff9ccf'},
 {id:'noche',n:'Chef de noche',p:80,ch:'cruzada',c:'#2b2b45',a:'#ffd23f',ap:'no',ac:'#1b1b2f',h:'plano',hc:'#2b2b45',pt:'#1b1b2f'},
 {id:'verde',n:'Huerto',p:80,ch:'panoleta',c:'#fff3b0',a:'#ff9f1c',ap:'vaquero',ac:'#4f9a45',h:'panuelo',hc:'#4f9a45',pt:'#6b4128',sl:'corta'},
 {id:'navidad',n:'Navidad',p:100,ch:'cruzada',c:'#e63946',a:'#ffffff',ap:'volantes',ac:'#2f9e44',h:'gorronav',hc:'#e63946',pt:'#2f9e44'},
 {id:'oro',n:'Gran chef',p:120,ch:'cruzada',c:'#ffffff',a:'#e0b040',ap:'cintura',ac:'#c9962a',h:'chef',hc:'#e0b040',pt:'#1b1b2f'}];
// conjuntos con tema anime: se ganan dos por cada día completado (day = día en que se abre)
UNI.push(...[
 {id:'t-fontanero',n:'Fontanero saltarín',ch:'camisa',c:'#e63946',a:'#ffd23f',ap:'fontan',ac:'#2f62d9',h:'fontan',hc:'#e63946',pt:'#2f62d9',fijo:1},
 {id:'t-espia',n:'Agente secreto',ch:'traje',c:'#5f9e86',a:'#c0392b',ap:'mini',ac:'#2f6b57',h:'chef',hc:'#5f9e86',pt:'#5f9e86',fijo:1},
 {id:'t-telepata',n:'Mente mágica',ch:'oro',c:'#1b1b2f',a:'#ffd23f',ap:'mini',ac:'#c9962a',h:'conos',hc:'#ffd23f',pt:'#1b1b2f'},
 {id:'t-ninja',n:'Ninja del ramen',ch:'ninja',c:'#ff8a1f',a:'#1b1b2f',ap:'mini',ac:'#e0641a',h:'placa',hc:'#25304f',pt:'#ff8a1f',fijo:1},
 {id:'t-pirata',n:'Pirata del sabor',ch:'abierto',c:'#e63946',a:'#ffd23f',ap:'mini',ac:'#3a62c4',h:'paja',hc:'#e63946',pt:'#3a62c4',sl:'corta',fijo:1},
 {id:'t-gi',n:'Guerrero del wok',ch:'gi',c:'#ff8a1f',a:'#2f4fb5',ap:'mini',ac:'#2f4fb5',h:'chef',hc:'#ff8a1f',pt:'#ff8a1f',sl:'corta',fijo:1},
 {id:'t-espada',n:'Espada de fuego',ch:'ajedrez',c:'#2f9e7a',a:'#1b1b2f',ap:'mini',ac:'#c0392b',h:'cinta',hc:'#e63946',pt:'#3a2a2f'},
 {id:'t-luna',n:'Guardia lunar',ch:'marinero',c:'#ffffff',a:'#2f4fb5',ap:'mini',ac:'#ff5fa2',h:'luna',hc:'#e63946',pt:'#2f4fb5'},
 {id:'t-aventura',n:'Entrenador viajero',ch:'aventura',c:'#ffffff',a:'#2f62d9',ap:'mini',ac:'#e63946',h:'trainer',hc:'#e63946',pt:'#5b7fae',sl:'corta',fijo:1},
 {id:'t-hechizo',n:'Hechicero',ch:'cuello',c:'#26264a',a:'#ffd23f',ap:'mini',ac:'#6d5bd0',h:'plano',hc:'#26264a',pt:'#26264a'},
 {id:'t-muralla',n:'Explorador',ch:'correas',c:'#f3e1c7',a:'#a8743f',ap:'mini',ac:'#3f7a4a',h:'panuelo',hc:'#3f7a4a',pt:'#efe6d2',capa:'#3f7a4a',fijo:1},
 {id:'t-heroe',n:'Súper héroe',ch:'heroe',c:'#2fa58a',a:'#e63946',ap:'mini',ac:'#e63946',h:'capucha',hc:'#2fa58a',pt:'#2fa58a',fijo:1},
 {id:'t-verde',n:'Fontanero del jardín',ch:'camisa',c:'#38a838',a:'#ffd23f',ap:'fontan',ac:'#2b3f8f',h:'fontan',hc:'#38a838',pt:'#2b3f8f',fijo:1},
 {id:'t-castillo',n:'Realeza del castillo',ch:'gema',c:'#ff9ccf',a:'#3a86ff',ap:'corazon',ac:'#ff5fa2',h:'corona',hc:'#ffd23f',pt:'#ff9ccf'},
 {id:'t-raton',n:'Ratoncito eléctrico',ch:'liso',c:'#ffd93b',a:'#8d5a3b',ap:'mini',ac:'#8d5a3b',h:'raton',hc:'#ffd93b',pt:'#ffd93b',fijo:1},
 {id:'t-robogato',n:'Gato del futuro',ch:'cascabel',c:'#2f9be0',a:'#e63946',ap:'bolsillo',ac:'#e63946',h:'robogato',hc:'#2f9be0',pt:'#2f9be0',fijo:1},
 {id:'t-bosque',n:'Espíritu del bosque',ch:'liso',c:'#8b94a3',a:'#8b94a3',ap:'panza',ac:'#8b94a3',h:'bosque',hc:'#8b94a3',pt:'#8b94a3',fijo:1},
 {id:'t-bruja',n:'Bruja mensajera',ch:'liso',c:'#33304f',a:'#e63946',ap:'mini',ac:'#8d5a3b',h:'lazote',hc:'#e63946',pt:'#33304f'},
 {id:'t-detective',n:'Pequeño detective',ch:'blazer',c:'#2f57b5',a:'#e63946',ap:'mini',ac:'#e63946',h:'lupa',hc:'#a8743f',pt:'#8a93a5',fijo:1},
 {id:'t-alquimia',n:'Alquimista',ch:'aventura',c:'#26263a',a:'#d42f3c',ap:'mini',ac:'#c9962a',h:'panuelo',hc:'#d42f3c',pt:'#26263a',capa:'#d42f3c',fijo:1},
 {id:'t-samurai',n:'Samurái del cuchillo',ch:'armadura',c:'#c0392b',a:'#26304f',ap:'cintura',ac:'#26304f',h:'kabuto',hc:'#26304f',pt:'#c0392b',fijo:1},
 {id:'t-robot',n:'Piloto de robot',ch:'meca',c:'#eef2f7',a:'#2f62d9',ap:'mini',ac:'#e63946',h:'robot',hc:'#eef2f7',pt:'#2f62d9',fijo:1},
 {id:'t-idol',n:'Estrella del pop',ch:'marinero',c:'#ffd3f0',a:'#a24fe0',ap:'volantes',ac:'#a24fe0',h:'idol',hc:'#a24fe0',pt:'#ff8fc0'},
 {id:'t-vampiro',n:'Vampiro del tomate',ch:'traje',c:'#33203f',a:'#d42f3c',ap:'mini',ac:'#d42f3c',h:'plano',hc:'#33203f',pt:'#26183a',capa:'#8f1d2c'}].map((u,i)=>({...u,p:0,day:i%12+2})));
UNI.push({id:'p-campeon',n:'Campeón de cocina',ch:'cruzada',c:'#8e44c9',a:'#ffd23f',ap:'mini',ac:'#e0b040',h:'corona',hc:'#ffd23f',pt:'#4c2a85',capa:'#e63946',p:0,esp:'Gana un torneo',ok:s=>s.tro>0},{id:'p-leyenda',n:'Estrella legendaria',ch:'oro',c:'#fff6e3',a:'#e0b040',ap:'corazon',ac:'#ff5fa2',h:'chef',hc:'#ffd23f',pt:'#ffd3e2',capa:'#ffd23f',p:0,esp:'Termina la historia',ok:s=>s.cap>7});
const TEMAS=UNI.filter(u=>u.day);
const uni=id=>typeof id==='object'?id:UNI.find(u=>u.id===id)||UNI[0];
const conUni=(u,b)=>({top:'tee',shirt:u.c,acc:u.a,pat:u.pat||'none',sleeve:u.sl||'larga',bot:b||u.fijo?'pantalon':'falda',pants:u.pt,hat:u.h,hatc:u.hc,hat2:u.capa?'capa':'none',hat2c:u.capa||'#ffffff'});
const HEAD='<g stroke="#1b1b2f" stroke-width="1.1"><ellipse cx="0" cy="-30"';
const MOUTH={feliz:'<path d="M-4.6 -20.4 Q0 -18.8 4.6 -20.4 Q4 -14.8 0 -14.8 Q-4 -14.8 -4.6 -20.4Z" fill="#8a2b3b" stroke="#1b1b2f" stroke-width=".8"/><ellipse cy="-16.2" rx="2" ry="1" fill="#ff8fa3"/>',triste:s=>`<ellipse cy="-19" rx="4" ry="2.2" fill="${s}"/><path d="M-3 -17.6 Q0 -20.6 3 -17.6" stroke="#8a3b4b" stroke-width="1.2" fill="none" stroke-linecap="round"/>`};
/* ojos: niñas con pestañas, niños sin pestañas, grandes y con cejas gruesas */
function ojoNino(x,ch,f){const ex=ch.eye,g=ch.eyes==='chico',w=g?5.7:5.3,h=g?6.6:6,y=-26.2,br=shade(ch.hc,-.35),q=ch.eyes==='cool';
 return `<path d="M${x-w} ${y-h*.7} Q${x} ${y-h*1.15} ${x+w} ${y-h*.7} L${x+w*.9} ${y+h*.5} Q${x} ${y+h*1.2} ${x-w*.9} ${y+h*.5}Z" fill="#fff"/><ellipse cx="${x+.2*f}" cy="${y}" rx="${w*.66}" ry="${h*.86}" fill="${ex}"/><ellipse cx="${x+.2*f}" cy="${y-h*.15}" rx="${w*.34}" ry="${h*.48}" fill="${shade(ex,-.65)}"/><circle cx="${x-1.1}" cy="${y-h*.42}" r="1.7" fill="#fff"/><circle cx="${x+1.5}" cy="${y+h*.42}" r=".85" fill="#fff"/><path d="M${x-w-.3} ${y-h*.62} Q${x} ${y-h*1.2} ${x+w+.3} ${y-h*.62}" stroke="#1b1b2f" stroke-width="2.1" fill="none" stroke-linecap="round"/><path d="M${x-4*f} ${q?-34.2:-35.6} L${x+4.6*f} ${q?-37:-36.2}" stroke="${br}" stroke-width="2.3" stroke-linecap="round" fill="none"/>`}
const pest=(x,f)=>`<path d="M${x+4.6*f} -31.4 l${3.1*f} -2.1 M${x+5.2*f} -29.4 l${3.1*f} -.7 M${x+3.2*f} -33 l${2*f} -2.6" stroke="#1b1b2f" stroke-width="1.5" fill="none" stroke-linecap="round"/>`;
function cara(t,ch){for(const f of[-1,1]){const x=7.2*f,e=eye(x,ch,f);t=t.replace(e,()=>ch.boy?ojoNino(x,ch,f):e+pest(x,f))}
 return ch.boy?t.replaceAll('opacity="0.55"','opacity=".2"'):t}
function person(ch,o={}){return S0.d3?person3(ch,o):person2(ch,o)}
const S0={d3:0};/* modo 3D activo */
function person2(ch,{mood,cls='',apron}={}){let t=toon(ch,true);
 if(ch.uni){const u=uni(ch.uni);t=t.replace(HEAD,CHAQ[u.ch](u.c,u.a)+APRON[u.ap](apron||u.ac)+HEAD)}
 t=cara(t,ch);
 if(mood){const m=MOUTH[mood];t=t.slice(0,t.lastIndexOf('</g>'))+(typeof m==='function'?m(ch.skin):m)+'</g>'}
 return `<svg class="char ${cls}" viewBox="-32 -74 64 98">${t}</svg>`}
const BODY={drw:'',fab:'',fab2:'',lips:'no',blush:'no',nail:'no',shadow:'no',bow:'no',eyes:'tierno'};
const C=(n,u,ex,exc,skin,hair,hc,eye,eyes,fav,yum)=>({n,fav,yum,ch:{...BODY,...conUni(u),uni:u,hat2:ex,hat2c:exc,shoet:'zapato',shoe:u.ac,skin:SKINS[skin],hair,hc,eye,eyes}});
const U=(ch,c,a,ap,ac,h,hc,pt,x)=>({ch,c,a,ap,ac,h,hc,pt,...x});
const CAST=[
 C('Luna',U('cruzada','#8e7dff','#ffd23f','cintura','#4b3fa8','none','#8e7dff','#2b2b45'),'diadema','#ffd23f',1,'largo','#7d6cf0','#4fc3f7','tierno','helado','¡Sabe a noche de estrellas!'),
 C('Mía',U('pajarita','#ffffff','#b39ddb','volantes','#b39ddb','cofia','#b39ddb','#ff9ccf'),'gato','#ff9ccf',0,'coletas','#ff9ccf','#38a838','chico','mochi','¡Miau, qué rico!'),
 C('Kiara',U('cruzada','#1b1b2f','#e63946','peto','#e63946','none','#1b1b2f','#1b1b2f'),'auris','#e63946',4,'puntas','#e63946','#d48a1a','cool','pizza','¡Esto sí que es puro rock!'),
 C('Nora',U('panoleta','#ffffff','#e63946','cintura','#2f4fb5','boina','#e63946','#e63946',{pat:'rayas'}),'none','#ffffff',2,'bob','#2a1a10','#6b3a1e','tierno','croissant','¡Oh là là, delicioso!'),
 C('Lía',U('camisa','#d8f5e4','#38b000','corazon','#4f9a45','none','#4f9a45','#7be0c3'),'floral','#ffffff',0,'ondas','#7be0c3','#38a838','tierno','macaron','¡Es comida mágica!'),
 C('Abril',U('happi','#ff9ccf','#ffffff','cintura','#e0457b','cinta','#e63946','#e0457b'),'none','#ffffff',1,'dosmonos','#1b1b2f','#e0457b','chico','dumplings','¡Son tan tiernos!'),
 C('Zoe',U('camisa','#ffffff','#3a86ff','vaquero','#2f62d9','gorra','#3a86ff','#1b1b2f',{sl:'corta'}),'none','#ffffff',5,'colalta','#5a3a22','#3a86ff','cool','burger','¡Con esto gano la carrera!'),
 C('Gala',U('cruzada','#2b2b45','#e0b040','cintura','#c9962a','chef','#e0b040','#1b1b2f'),'none','#ffffff',3,'bob','#f7e07a','#8e6cf0','cool','sushi','¡Elegante y exquisito!'),
 C('Noa',U('pajarita','#ffffff','#ff5fa2','volantes','#ff9ccf','none','#ff9ccf','#ffd3e2'),'conejo','#ffffff',0,'trenzas','#e4e9f2','#e63946','tierno','bao','¡Quiero dar saltitos!'),
 C('Vera',U('cruzada','#ffffff','#8d5a3b','rayas','#8d5a3b','plano','#8d5a3b','#1b1b2f'),'none','#ffffff',6,'rizos','#2a1a10','#6b3a1e','chico','ramen','¡La mejor pausa del día!'),
 C('Sofi',U('cruzada','#e63946','#ffffff','peto','#2f9e44','gorronav','#e63946','#2f9e44'),'none','#ffffff',2,'trenza','#5a3a22','#38a838','tierno','galletas','¡Sabe a Navidad!'),
 C('Mila',U('pajarita','#ffd3e2','#ff5fa2','corazon','#ff5fa2','none','#ff5fa2','#ff9ccf'),'corona','#ffd23f',1,'ondas','#f7e07a','#4fc3f7','chico','dona','¡Digno de una princesa!'),
 C('Dani',U('panoleta','#ff9f1c','#ffd23f','cintura','#8d5a3b','panuelo','#ff9f1c','#5a3a22'),'none','#ffffff',5,'afro','#2a1a10','#d48a1a','cool','tacos','¡Me dan ganas de bailar!'),
 C('Alba',U('camisa','#a8dcff','#3a86ff','peto','#3a86ff','chef','#a8dcff','#ffffff'),'none','#ffffff',0,'corto','#3f6fe0','#4fc3f7','tierno','flan','¡Calentito y perfecto!')];