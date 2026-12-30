'use strict';
/* Prueba extra de ballet: no entra en el torneo ni en la historia. Usa el mismo juego de ritmo que el patinaje (show.js) */
EVENTS.push({id:'ballet',w:'x',name:'Ballet',unit:'nota',rec:1,how:['Pulsa cada flecha cuando llegue al círculo: ¡así haces los movimientos!','Las flechas largas se mantienen pulsadas hasta el final.','La estrella es un gran salto y vale el triple. Púlsala con Saltar.'],btn:{L:'←',A:'Saltar',R:'→'}});
const BSONGS=[
 {n:'Caja de música',b:1.08,bass:[48,55,53,48,57,52,53,55],mel:[84,79,76,79,81,84,83,79,77,81,84,88,86,83,79,76,77,74,79,83,84,88,91,88,84]},
 {n:'Jardín de flores',b:1,bass:[50,57,55,50,47,54,55,57],mel:[78,81,86,81,83,79,78,74,76,79,83,88,86,85,81,78,79,83,86,90,88,85,81,83,86]}];
const ARMS={sl:2.75,sr:3.5,el:.35,er:-.35}; // brazos en corona
const BMOVES={
 b1:{n:'Plié',t:'step',p:[[0,'L'],[2,'R'],[4,'L'],[6,'R']],f:q=>{const k=.5+.5*Math.sin(q);return pose({hl:.75*k,hr:-.75*k,kl:.75*k,kr:.75*k,y:-.05*k,bl:.6+1*(1-k),br:.6+1*(1-k),el:.25,er:.25})}},
 b2:{n:'Pasos de puntas',t:'step',p:[[0,'L'],[1,'R'],[2,'L'],[4,'R'],[5,'L'],[6,'R']],f:q=>{const a=Math.sin(q*2);return pose({hl:.32*a,hr:-.32*a,kl:.25*Math.max(0,a),kr:.25*Math.max(0,-a),bl:2.7,br:2.7,el:.3,er:.3,y:.05,abs:.36})}},
 b3:{n:'Saltitos',t:'step',p:[[0,'R'],[2,'R'],[4,'L'],[6,'L']],f:q=>{const a=Math.abs(Math.sin(q)),d=Math.sin(q)>0;return pose({y:.16*a,hl:d?.9*a:0,kl:d?1.5*a:0,hr:d?0:.9*a,kr:d?0:1.5*a,bl:1.5+.7*a,br:1.5+.7*a,el:.1,er:.1})}},
 b4:{n:'Patada alta',t:'step',p:[[0,'L'],[1,'L'],[3,'R'],[4,'R'],[6,'L']],f:q=>{const a=Math.max(0,Math.sin(q));return pose({hl:1.75*a,kl:0,hr:-.05,lean:-.12*a,bl:1.55,br:1.55,el:0,er:0,abs:.36})}},
 b5:{n:'Arabesque',t:'glide',p:[[0,'L',2.9],[4,'R',2.9]],f:()=>pose({lean:.45,hd:-.3,hr:0,hl:-1.5,kl:0,sr:1.9,sl:-1.1,el:0,er:0,abs:.4})},
 b6:{n:'Attitude',t:'glide',p:[[0,'R',2.9],[4,'L'],[6,'R']],f:()=>pose({hr:0,hl:-1.15,kl:1.35,lean:.12,hd:-.12,sr:2.9,sl:1.2,el:.15,er:.15,abs:.4})},
 b7:{n:'Pirueta',t:'spin',p:[[0,'R',2.9],[4,'L'],[6,'L']],f:()=>pose({hr:0,hl:1.15,kl:2,bl:1.1,br:1.1,el:1.1,er:1.1,abs:.4})},
 b8:{n:'Fouetté',t:'spin',p:[[0,'L',2.9],[4,'L',2.9]],f:q=>{const k=.5+.5*Math.sin(q);return pose({hr:0,hl:1.45,kl:1.6*k,bl:1.5-.4*k,br:1.5-.4*k,el:.9*k,er:.9*k,abs:.4})}},
 b9:{n:'Gran jeté',t:'jump',jump:'split',p:[[0,'L'],[2,'R'],[4,'A'],[6,'L']],f:q=>BMOVES.b2.f(q)},
 b0:{n:'Vuelta en el aire',t:'jump',say:'¡Vuelta perfecta!',p:[[0,'R'],[2,'L'],[4,'A'],[6,'R']],f:q=>BMOVES.b1.f(q)}};
Object.assign(MOVES,BMOVES);
function balletList(){const T={step:[],glide:[],spin:[],jump:[]};for(const k of mixUp(Object.keys(BMOVES)))T[BMOVES[k].t].push(k);return['step','glide','jump','spin','step','jump','spin'].map(t=>T[t].pop())}
/* Se baila con el traje de ballet o con la ropa propia; la ropa guardada no cambia */
function balletNat(n){if(cfg.bw==1)return gala(n);const L=LOOKS.ballet[1];return{...n,c1:L.c1,c2:L.c2,c3:L.c3,shoe:L.shoe,fit:{px:Array(144).fill(null),hat:null,face:null,back:null,...n.fit,...L,cut:{...L.cut},num:'',kit:1}}}
function renderBallet(o){const m=cfg.bw==1;o.hidden=false;o.innerHTML=`<div class="worlds" role="group"><button data-bw="0" aria-pressed="${!m}">Traje de ballet</button><button data-bw="1" aria-pressed="${m}">Mi ropa</button></div>`}

/* Teatro: telón, fondo con luna y castillo, y suelo de madera */
function balletBack(c,x,y,w,h){const g=c.createLinearGradient(0,y,0,y+h);g.addColorStop(0,'#241a63');g.addColorStop(.55,'#6b4fc4');g.addColorStop(1,'#ff9ecb');c.fillStyle=g;c.fillRect(x,y,w,h);const u=h/10;c.fillStyle='#fff';for(let i=0;i<46;i++){c.globalAlpha=.35+(i%4)*.18;c.beginPath();c.arc(x+(i*.618%1)*w,y+(i*.377%1)*h*.62,u*(.05+(i%3)*.03),0,TAU);c.fill()}c.globalAlpha=1;
 c.fillStyle='rgba(255,243,176,.25)';c.beginPath();c.arc(x+w*.72,y+h*.42,u*1.7,0,TAU);c.fill();c.fillStyle='#fff3b0';c.beginPath();c.arc(x+w*.72,y+h*.42,u*1.2,0,TAU);c.fill();
 const X=x+w*.33,Y=y+h;c.fillStyle='#4a358f';for(const[a,b,t]of[[-2.4,3.2,.8],[-1.2,4.4,.9],[0,5.6,1.1],[1.3,4.1,.9],[2.4,3,.8]]){c.fillRect(X+(a-t/2)*u,Y-b*u,t*u,b*u);path(c,[[X+(a-t*.75)*u,Y-b*u],[X+a*u,Y-(b+1.5)*u],[X+(a+t*.75)*u,Y-b*u]],1);c.fill()}c.fillRect(X-2.6*u,Y-2.2*u,5.2*u,2.2*u);c.fillStyle='#ffd98a';for(const[a,b]of[[-1.2,3.6],[0,4.6],[1.3,3.3],[0,3.2],[-2.4,2.4],[2.4,2.3]]){c.beginPath();c.arc(X+a*u,Y-b*u,u*.17,0,TAU);c.fill()}
 c.fillStyle='#3a2a7a';for(let i=0;i<12;i++){c.beginPath();c.arc(x+(i+.5)*w/12,Y,u*(1+(i%3)*.35),PI,TAU);c.fill()}}
function curtain(c,x,y,w,h,n){for(let i=0;i<n;i++){const g=c.createLinearGradient(x+i*w/n,0,x+(i+1)*w/n,0);g.addColorStop(0,'#8f1238');g.addColorStop(.5,'#e8305f');g.addColorStop(1,'#8f1238');c.fillStyle=g;c.fillRect(x+i*w/n-.5,y,w/n+1,h)}c.fillStyle='#ffd23f';c.fillRect(x,y+h-h*.045,w,h*.02)}
function valance(c,x,y,w,h,n){for(let i=0;i<n;i++){const a=x+(i+.5)*w/n,r=w/n/2;c.fillStyle='#ffd23f';c.beginPath();c.ellipse(a,y+h*.45,r,h*.55,0,0,PI);c.fill();c.fillStyle=i%2?'#e8305f':'#cf2350';c.beginPath();c.ellipse(a,y+h*.45,r,h*.47,0,0,PI);c.fill();c.fillRect(a-r-.5,y,r*2+1,h*.46)}}
const woodFloor=(c,x,y,w,h)=>{const g=c.createLinearGradient(0,y,0,y+h);g.addColorStop(0,'#c98a55');g.addColorStop(1,'#e9b57c');c.fillStyle=g;c.fillRect(x,y,w,h)};
function ballet2D(c,s,px,py,S,W,H){const y=py(0,-3.4),cw=Math.max(W*.09,S*1.1);balletBack(c,-W*.08-clamp(s.cam||0,-3,3)*W*.02,0,W*1.16,y);woodFloor(c,0,y,W,H-y);c.strokeStyle='rgba(120,66,30,.35)';c.lineWidth=S*.025;for(let i=-12;i<=12;i++){c.beginPath();c.moveTo(px(i*.9,-3.4),y);c.lineTo(px(i*.9,-3.4)+(px(i*.9,-3.4)-W/2)*1.2,H);c.stroke()}
 c.fillStyle='rgba(22,12,66,.26)';c.fillRect(0,0,W,H);balletSpots(c,s,px,py,S,W);curtain(c,-4,-4,cw,y+S*.5,3);curtain(c,W-cw+4,-4,cw,y+S*.5,3);valance(c,-4,-4,W+8,Math.max(56,Math.min(H*.13,S*1.1)),Math.max(5,Math.round(W/150)));
 for(let i=0;i<9;i++){const q=(i+.5)*W/9,Y=py(0,3.3);c.fillStyle=INK;c.beginPath();c.ellipse(q,Y,S*.2,S*.12,0,PI,TAU);c.fill();c.fillStyle='#fff3b0';c.beginPath();c.ellipse(q,Y-S*.03,S*.13,S*.07,0,PI,TAU);c.fill()}
 c.fillStyle='rgba(255,170,210,.9)';for(let i=0;i<14;i++){const f=(i*.37+(CALM?0:s.t*.07*(1+i%3*.3)))%1;c.beginPath();c.ellipse(W*((i*.618+Math.sin(s.t*.6+i)*.02)%1),f*y*1.3,S*.07,S*.035,s.t+i,0,TAU);c.fill()}}
function ballet3D(D,s){D.plane(-15,15,-4.4,4.6,D.tex(1500,450,(c,w,h)=>{woodFloor(c,0,0,w,h);c.strokeStyle='rgba(120,66,30,.4)';c.lineWidth=3;for(let i=0;i<34;i++){c.beginPath();c.moveTo(i*w/33,0);c.lineTo(i*w/33,h);c.stroke()}}),.02);
 const pl=(w,h,x,y,z,t)=>{const m=new THREE.Mesh(new THREE.PlaneGeometry(w,h),new THREE.MeshBasicMaterial({map:t,transparent:true,fog:false}));m.position.set(x,y,z);D.sc.add(m);return m};
 pl(46,13,0,6.4,-4.4,D.tex(2048,580,(c,w,h)=>{const a=w*.3;curtain(c,0,0,w,h,34);balletBack(c,a,0,w-2*a,h)}));for(const q of[-1,1])pl(4,13,q*9.4,6.4,-3.4,D.tex(256,580,(c,w,h)=>curtain(c,0,0,w,h,5)));
 for(let i=0;i<11;i++){const l=D.mesh(D.G.ball,'#fff3b0',D.sc);l.scale.set(.16,.1,.12);l.position.set((i-5)*1.4,.06,4.3)}}
