'use strict';
/* Patinaje artístico: movimientos y dos modos, seguir la coreografía del juego o crear la tuya.
   p: [tiempo, tecla, duración]; cada movimiento dura 8 tiempos. f(q): pose según el ritmo */
const JP=(jn,p,jump)=>({t:'jump',jn,p,jump,f:q=>MOVES.cru.f(q)});
const MOVES={
 cru:{n:'Pasos cruzados',t:'step',p:[[0,'L'],[1,'R'],[2,'L'],[3,'R'],[4,'L'],[5,'R'],[6,'L']],f:q=>{q=Math.sin(q);return pose({lean:.18,hl:.3+q*.6,hr:.3-q*.6,kl:.5,kr:.5,bl:1.5+q*.6,br:1.5-q*.6,el:.1,er:.1})}},
 zap:{n:'Pasos rápidos',t:'step',p:[[0,'L'],[1,'L'],[1.5,'R'],[2,'L'],[3,'R'],[4,'R'],[5,'R'],[5.5,'L'],[6,'R']],f:q=>{const a=Math.sin(q*2),b=Math.cos(q*2);return pose({hl:.2+.8*Math.max(0,a),kl:.3+1.3*Math.max(0,a),hr:.2+.8*Math.max(0,-a),kr:.3+1.3*Math.max(0,-a),bl:1.1+.5*b,br:1.1-.5*b,el:.9,er:.9,lean:.12*a,y:.05*Math.abs(a)})}},
 est:{n:'Estrella',t:'step',p:[[0,'L'],[2,'R'],[4,'L'],[5,'L'],[6,'R']],f:q=>{q=Math.sin(q);return pose({bl:2.35+.2*q,br:2.35-.2*q,el:0,er:0,hl:.15,hr:-.95,kr:.1,lean:-.08,hd:-.15,abs:.36})}},
 esp:{n:'Espiral',t:'glide',p:[[0,'L',2.9],[4,'R',2.9]],f:()=>pose({lean:1.15,hd:-.55,bl:1.5,br:1.5,el:0,er:0,hr:.12,kr:.15,hl:-1.5,kl:.05,abs:.38})},
 agu:{n:'Águila',t:'glide',turn:PI/2,p:[[0,'R'],[1,'R'],[2,'L',2.9],[6,'R']],f:q=>pose({bl:1.75+.1*Math.sin(q),br:1.75-.1*Math.sin(q),el:0,er:0,hl:.45,hr:-.45,kl:.25,kr:.25,lean:-.15,hd:-.2,abs:.36})},
 bau:{n:'Ina Bauer',t:'glide',p:[[0,'R',2.9],[4,'L'],[5,'R'],[6,'L']],f:()=>pose({hl:.95,kl:1.1,hr:-.85,kr:.15,lean:-.5,hd:-.35,sl:-.6,sr:2.5,bl:.9,br:.4,el:0,er:0})},
 pal:{n:'Pirueta alta',t:'spin',p:[[0,'R',2.9],[4,'L',2.9]],f:()=>pose({bl:2.9,br:2.9,el:0,er:0,hl:1.15,kl:1.9,hr:0,abs:.39})},
 cam:{n:'Pirueta avión',t:'spin',p:[[0,'L',2.9],[4,'L',2.9]],f:()=>pose({lean:1.25,hd:-.5,bl:1.5,br:1.5,el:0,er:0,hl:-1.45,kl:.1,hr:.1,abs:.39})},
 sen:{n:'Pirueta sentada',t:'spin',p:[[0,'R',2.9],[4,'R',2.9]],f:()=>pose({hl:1.7,kl:.15,hr:1.3,kr:2.2,lean:.6,sl:1.4,sr:1.4,el:0,er:0})},
 inc:{n:'Pirueta inclinada',t:'spin',p:[[0,'L',2.9],[4,'R',2.9]],f:()=>pose({lean:-.35,hd:-.3,sl:-2.6,sr:-2.6,el:-.6,er:-.6,hl:-1.7,kl:1.5,hr:0,abs:.39})},
 axl:{n:'Axel',...JP('Axel',[[0,'L'],[1,'R'],[2,'L'],[4,'A'],[6,'R']])},
 lut:{n:'Lutz',...JP('Lutz',[[0,'R'],[1,'R'],[3,'A'],[5,'L'],[6,'L']])},
 abi:{n:'Salto abierto',...JP('',[[0,'L'],[1,'L'],[2,'R'],[4,'A'],[6,'L']],'split')},
 dob:{n:'Dos saltos',...JP('Salchow',[[0,'R'],[2,'A'],[5,'A']])}};
const MKEYS=Object.keys(MOVES),MT={step:'Pasos',glide:'Deslizamiento',spin:'Giro',jump:'Salto'},CN=7;
const COREO=Object.assign({m:'f',l:[],g:-1},store.get('coreo',{}));COREO.l=(Array.isArray(COREO.l)?COREO.l:[]).filter(k=>MOVES[k]).slice(0,CN);
const mixUp=a=>a.map(v=>[Math.random(),v]).sort((p,q)=>p[0]-q[0]).map(v=>v[1]);
/* Coreografía variada: pasos, giros y saltos alternados, sin repetir */
function autoCoreo(have=[]){const T={step:[],glide:[],spin:[],jump:[]};for(const k of mixUp(MKEYS))if(!have.includes(k))T[MOVES[k].t].push(k);const L=have.slice(),W=['step','jump','spin','glide','jump','spin','step'];for(let i=L.length;i<CN;i++)L.push(T[W[i]].pop()||Object.values(T).flat()[0]);return L}
const coreoList=()=>COREO.m=='c'?autoCoreo(COREO.l):autoCoreo();
const saveCoreo=()=>store.set('coreo',COREO);let demo=null,demoT=0;
const mvChibi=(id,t)=>{const m=MOVES[id],a={ch:myChar(),nat:gala(myNat()),gear:'skate',warm:true,noscarf:true,ex:'happy',sway:.2,pose:m.f(1.2),psi:.55};if(m.t=='jump'){a.pose=m.jump?pose({hl:1.45,hr:-1.45,kl:.05,kr:.05,bl:1.5,br:1.5,el:0,er:0,abs:.39}):pose({hl:.1,hr:-.05,kl:.35,sl:1.1,sr:1.1,el:1.5,er:1.5,bl:-.3,br:-.3,abs:.39});a.y=.3;a.flare=1}if(m.t=='spin')a.flare=.8;if(id=='agu'||id=='est')a.psi=PI/2-.3;return a};
function renderCoreo(){const s=G0.scene,o=$('#coreo');if(s?.stage)return renderBallet(o);o.hidden=s?.id!='figure';if(o.hidden){o.innerHTML='';return}const c=COREO.m=='c',n=COREO.l.length;
 o.innerHTML=`<div class="worlds" role="group" aria-label="Modo de patinaje"><button data-cm="f" aria-pressed="${!c}">Seguir la coreografía</button><button data-cm="c" aria-pressed="${c}">Crear mi coreografía</button></div>`+(c?`<p>${n<CN?`Elige ${CN-n} movimiento${CN-n>1?'s':''} más. Si dejas huecos, el juego los llena.`:'¡Tu coreografía está lista!'}</p><div id="cslots">${Array.from({length:CN},(_,i)=>{const k=COREO.l[i];return`<button data-cs="${i}" class="${k?'on':''}" ${k?`aria-label="Quitar ${MOVES[k].n}"`:'disabled'}><b>${i+1}</b>${k?MOVES[k].n:'vacío'}</button>`}).join('')}</div><div class="row"><button data-cq="r">Sorpréndeme</button><button data-cq="x" ${n?'':'disabled'}>Vaciar</button></div><p>Movimientos</p><div id="cpal">${MKEYS.map(k=>`<button data-cv="${k}"><canvas width="150" height="150"></canvas>${MOVES[k].n}<small>${MT[MOVES[k].t]}</small></button>`).join('')}</div><p>Canción</p><div class="row">${[['Al azar',-1],...SONGS.map((g,i)=>[g.n,i])].map(([t,i])=>`<button data-cg="${i}" aria-pressed="${COREO.g==i}">${t}</button>`).join('')}</div>`:'<p>El juego te da 7 movimientos. Mira cuál toca arriba y hazlo con las flechas.</p>');
 o.querySelectorAll('[data-cv]').forEach(b=>{const a=mvChibi(b.dataset.cv),g=b.firstElementChild.getContext('2d');drawChibi(g,a,75,138-(a.y?14:0),84,0)})}
function coreoClick(b){const d=b.dataset;if(!d.cm&&!d.cs&&!d.cq&&!d.cv&&!d.cg)return false;
 if(d.cm)COREO.m=d.cm;else if(d.cs)COREO.l.splice(+d.cs,1);else if(d.cq)COREO.l=d.cq=='r'?autoCoreo():[];else if(d.cg)COREO.g=+d.cg;else{demo=d.cv;demoT=0;if(COREO.l.length<CN)COREO.l.push(d.cv);else SND.play('bad')}
 saveCoreo();const p=$('#how'),y=p.scrollTop,q=d.cm?`[data-cm="${d.cm}"]`:d.cv?`[data-cv="${d.cv}"]`:d.cg?`[data-cg="${d.cg}"]`:d.cq?`[data-cq="${d.cq}"]`:null;renderCoreo();p.scrollTop=y;q&&$(q)?.focus({preventScroll:true});return true}
/* Mientras eliges, tu personaje muestra el movimiento */
function coreoDemo(dt){const s=G0.scene,a=s.me;if(!demo||COREO.m!='c'||!a)return;demoT+=dt;const m=MOVES[demo],t=demoT;a.y=0;a.flare=0;a.ex='happy';if(t>3.2){demo=null;a.pose=POSE.idle(0);a.psi=PI/2;return}a.pose=m.f(t*4);a.psi=.5+(m.turn||0);
 if(m.t=='spin'){a.psi=t*13;a.flare=.9}if(m.t=='jump'){const u=(t%1.6)/.85;if(u<1){a.y=4*u*(1-u);a.flare=1;a.pose=mvChibi(demo).pose;a.psi=m.jump?.5:.5+u*TAU*3}}}
