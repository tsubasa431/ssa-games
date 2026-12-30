'use strict';
/* Datos compartidos, esqueleto y poses. Los modos 2D y 3D usan el mismo esqueleto. */
const INK='#33204f', TAU=Math.PI*2, PI=Math.PI;
const clamp=(v,a=0,b=1)=>Math.max(a,Math.min(b,v)), lerp=(a,b,t)=>a+(b-a)*t, rnd=(a,b)=>a+Math.random()*(b-a);
const CALM=matchMedia('(prefers-reduced-motion: reduce)').matches;

const CHARS=[
 {id:'hana',name:'Hana',skin:'#ffe0cc',shade:'#f5b5a4',hair:'#ff7fb0',dark:'#d94f8c',lite:'#ffc4dc',eye:'#d6336c',n:5,back:-.55,band:1,ex:[['tail',1.75,.42,1.25],['tail',-1.75,.42,1.25]],st:[4,3,3],tip:'Equilibrada y muy veloz'},
 {id:'riku',name:'Riku',skin:'#ffd9b8',shade:'#eda983',hair:'#3f6ff0',dark:'#2745ae',lite:'#8fb4ff',eye:'#1f58d6',n:4,back:-.45,ex:[['spike',0.5,1.15,.5],['spike',-.7,1.0,.5],['spike',1.5,.75,.55],['spike',-1.7,.7,.55],['spike',2.6,.8,.6],['spike',-2.7,.45,.55],['spike',2.2,.2,.45]],st:[5,3,2],tip:'El rayo de la pista'},
 {id:'sora',name:'Sora',skin:'#ffe6d6',shade:'#f0b9ab',hair:'#25c3b4',dark:'#128579',lite:'#94f0e3',eye:'#0b8f86',n:6,back:-.95,ex:[['spike',.15,1.4,.42]],st:[3,2,5],tip:'Pulso de hielo con el arco'},
 {id:'luna',name:'Luna',skin:'#c98a63',shade:'#a2643f',hair:'#f3ecff',dark:'#b8a4e6',lite:'#ffffff',eye:'#8a3ffc',n:5,back:-.75,ex:[['bun',1.25,.85,.36],['bun',-1.25,.85,.36]],st:[3,5,2],tip:'Salta como si no pesara'},
 {id:'kai',name:'Kai',skin:'#f0b98d',shade:'#cf8a5c',hair:'#ff8a1f',dark:'#cc5700',lite:'#ffc874',eye:'#c2410c',n:3,back:-.5,band:1,ex:[['spike',0,1.2,.6],['spike',1.1,.95,.5],['spike',-1.1,.95,.5],['spike',3.14,.9,.6],['spike',2.2,.45,.5],['spike',-2.2,.45,.5]],st:[4,4,2],tip:'Pura energía en cada salto'},
 {id:'mia',name:'Mía',skin:'#8f5a3c',shade:'#6d3f27',hair:'#4a2f6b',dark:'#2d1a47',lite:'#8b66bd',eye:'#e0a100',n:4,back:-.45,ex:[['tail',3.14,.7,1.5],['bun',3.14,.72,.17]],st:[3,4,3],tip:'Constante de principio a fin'}
];
const NATS=[
 ['mx','México','#0f8a4f','#ffffff'],['es','España','#d81e2c','#ffcf24'],['ar','Argentina','#6cc0f0','#ffffff'],['co','Colombia','#ffd21f','#1d3fa8'],
 ['pe','Perú','#e0202f','#ffffff'],['cl','Chile','#d8232f','#2450b8'],['ve','Venezuela','#8f1d3a','#ffd21f'],['br','Brasil','#ffdc22','#149a4a'],
 ['us','EE. UU.','#24408e','#e63946'],['jp','Japón','#ffffff','#d7263d'],['fr','Francia','#2447c4','#ffffff'],['it','Italia','#2076d6','#ffffff'],
 ['ca','Canadá','#e0202f','#ffffff'],['de','Alemania','#2b2b36','#ffcf24'],['no','Noruega','#c8202f','#1d3f8a'],['se','Suecia','#1f6fb8','#ffcf24'],['fi','Finlandia','#ffffff','#1f55a8'],['ch','Suiza','#e8323c','#ffffff'],
 ['at','Austria','#d8283a','#ffffff'],['nl','Países Bajos','#ff7f1f','#ffffff'],['pl','Polonia','#ffffff','#d8283f'],['cn','China','#e0261c','#ffd21f'],['ng','Nigeria','#0f8a50','#ffffff'],['ec','Ecuador','#ffd21f','#1f4fa8']
].map(([id,name,c1,c2])=>({id,name,c1,c3:c2,c2:/^#(fff|ffcf|ffd2)/.test(c2)?'#2c2f63':c2,fit:{pat:'equipo',num:''}})); // c1 camiseta, c3 detalle, c2 pantalón

function flag(c,id,x,y,w,h){
 c.save();c.beginPath();c.rect(x,y,w,h);c.clip();c.translate(x,y);
 const H=a=>{let q=0;const s=a.reduce((m,b)=>m+b[1],0);for(const[k,n]of a){c.fillStyle=k;c.fillRect(0,q*h/s,w,n*h/s+1);q+=n}};
 const V=a=>a.forEach((k,i)=>{c.fillStyle=k;c.fillRect(i*w/3,0,w/3+1,h)});
 const D=(a,b,r,k)=>{c.fillStyle=k;c.beginPath();c.arc(a*w,b*h,r*h,0,TAU);c.fill()};
 const star=(a,b,r)=>{c.fillStyle='#fff';c.beginPath();for(let i=0;i<10;i++){const q=i*PI/5-PI/2,l=(i%2?.4:1)*r*h;c.lineTo(a*w+Math.cos(q)*l,b*h+Math.sin(q)*l)}c.fill()};
 const K=(a,b,t)=>{if(a){c.fillStyle=a;c.fillRect(0,0,w,h)}c.fillStyle=b;c.fillRect(0,h*(.5-t/2),w,h*t);c.fillRect(w*.38-h*t/2,0,h*t,h)};
 ({sp(){K('#4a3a6b','#4a3a6b',0);D(.5,.5,.3,'#8a6be0');star(.5,.5,.2)},oli(){K('#12a37f','#12a37f',0);D(.5,.5,.36,'#fff');D(.5,.56,.21,'#ff8a3d');D(.5,.6,.11,'#ffd23f')},mx(){V(['#0b7d48','#fff','#cf1f2f']);D(.5,.5,.16,'#9a6a2f');D(.5,.46,.08,'#5d8f3a')},
  es(){H([['#c8102e',1],['#ffc72c',2],['#c8102e',1]]);D(.32,.5,.13,'#b3402a')},
  ar(){H([['#74bdf0',1],['#fff',1],['#74bdf0',1]]);D(.5,.5,.12,'#f5b325')},
  co(){H([['#ffd21f',2],['#1d3fa8',1],['#d11f30',1]])},
  pe(){V(['#d8182a','#fff','#d8182a'])},
  cl(){H([['#fff',1],['#d8232f',1]]);c.fillStyle='#1f48ad';c.fillRect(0,0,w/3,h/2);star(1/6,.26,.15)},
  ve(){H([['#ffd21f',1],['#1d3fa8',1],['#d11f30',1]]);for(let i=0;i<8;i++){const q=PI+(i+.5)*PI/8;D(.5+Math.cos(q)*.16,.62+Math.sin(q)*.2,.03,'#fff')}},
  br(){H([['#149a4a',1]]);c.fillStyle='#ffdc22';c.beginPath();c.moveTo(w*.5,h*.08);c.lineTo(w*.93,h*.5);c.lineTo(w*.5,h*.92);c.lineTo(w*.07,h*.5);c.fill();D(.5,.5,.22,'#1f3f9e')},
  us(){H([0,1,2,3,4,5,6].map(i=>[i%2?'#fff':'#cf2338',1]));c.fillStyle='#24408e';c.fillRect(0,0,w*.42,h*.57);for(let i=0;i<6;i++)D(.08+.13*(i%3),.16+.25*(i/3|0),.045,'#fff')},
  jp(){H([['#fff',1]]);D(.5,.5,.3,'#d0142c')},fr(){V(['#2447c4','#fff','#e0303f'])},it(){V(['#12934b','#fff','#d62a38'])},ca(){V(['#e0202f','#fff','#e0202f']);c.fillStyle='#e0202f';c.beginPath();for(const[a,b]of[[0,-.36],[.07,-.23],[.15,-.27],[.12,-.08],[.22,-.17],[.25,-.1],[.35,-.12],[.3,.02],[.34,.06],[.17,.19],[.19,.25],[.02,.22],[.02,.38],[-.02,.38],[-.02,.22],[-.19,.25],[-.17,.19],[-.34,.06],[-.3,.02],[-.35,-.12],[-.25,-.1],[-.22,-.17],[-.12,-.08],[-.15,-.27],[-.07,-.23]])c.lineTo(w*.5+a*h*.82,h*.5+b*h);c.fill()},
  de(){H([['#23232b',1],['#d8202f',1],['#ffcf24',1]])},at(){H([['#d8283a',1],['#fff',1],['#d8283a',1]])},nl(){H([['#b8202f',1],['#fff',1],['#21468b',1]])},pl(){H([['#fff',1],['#d8283f',1]])},ec(){H([['#ffd21f',2],['#1f4fa8',1],['#d11f30',1]]);D(.5,.5,.14,'#8a5a2b')},ng(){V(['#0f8a50','#fff','#0f8a50'])},
  no(){K('#c8202f','#fff',.26);K(null,'#1d3f8a',.13)},se(){K('#1f6fb8','#ffcf24',.2)},fi(){K('#fff','#1f55a8',.27)},ch(){H([['#e8323c',1]]);c.fillStyle='#fff';c.fillRect(w*.5-h*.09,h*.2,h*.18,h*.6);c.fillRect(w*.5-h*.3,h*.41,h*.6,h*.18)},
  cn(){H([['#e0261c',1]]);const S=(a,b,r)=>{c.fillStyle='#ffd21f';c.beginPath();for(let i=0;i<10;i++){const q=i*PI/5-PI/2,l=(i%2?.4:1)*r*h;c.lineTo(a*w+Math.cos(q)*l,b*h+Math.sin(q)*l)}c.fill()};S(.18,.28,.17);for(const[a,b]of[[.34,.1],[.41,.21],[.41,.36],[.34,.47]])S(a,b,.06)},
  b5(){H([['#2f5bea',1]]);c.strokeStyle='#fff';c.lineWidth=h*.09;for(let i=0;i<3;i++){const q=i*PI/3+PI/2;c.beginPath();c.moveTo(w*.5-Math.cos(q)*h*.32,h*.5-Math.sin(q)*h*.32);c.lineTo(w*.5+Math.cos(q)*h*.32,h*.5+Math.sin(q)*h*.32);c.stroke()}},b6(){H([['#8a4b2a',1]]);D(.5,.6,.2,'#fff');for(const x of[.34,.45,.55,.66])D(x,x>.4&&x<.6?.25:.36,.08,'#fff')},b7(){H([['#3fbf5f',1]]);c.fillStyle='#fff';for(const y of[.1,.35]){c.beginPath();c.moveTo(w*.5,h*y);c.lineTo(w*.5+h*.28,h*(y+.45));c.lineTo(w*.5-h*.28,h*(y+.45));c.fill()}c.fillRect(w*.5-h*.05,h*.78,h*.1,h*.14)},
  b1(){H([['#ff8a1f',1]]);star(.5,.52,.36)},b2(){H([['#ffd23f',1]]);c.fillStyle=INK;c.beginPath();for(const[a,b]of[[.56,.08],[.3,.58],[.48,.58],[.42,.94],[.7,.4],[.52,.4]])c.lineTo(a*w,b*h);c.fill()},b3(){H([['#25c3b4',1]]);D(.5,.58,.3,'#fff');c.fillStyle='#fff';for(const q of[-1,1]){c.beginPath();c.moveTo((.5+q*.19)*w,.5*h);c.lineTo((.5+q*.17)*w,.1*h);c.lineTo((.5+q*.04)*w,.36*h);c.fill()}D(.43,.56,.05,INK);D(.57,.56,.05,INK)},b4(){H([['#e0405a',1]]);c.fillStyle='#fff';for(let i=0;i<3;i++){c.beginPath();c.moveTo((.26+i*.2)*w,.12*h);c.lineTo((.38+i*.2)*w,.12*h);c.lineTo((.26+i*.2)*w,.88*h);c.fill()}}})[id]();
 c.restore();
}

/* Línea del pelo: altura angular según el azimut respecto a la cara */
function hairline(az,ch){
 const a=Math.abs(az);
 if(a<1.05){const t=(az/1.05+1)/2*ch.n,f=Math.abs((t%1)-.5)*2;return .66-.5*Math.pow(1-f,.75)-a*.1}
 if(a<1.5)return -.62+Math.abs(a-1.25)*2.1;
 const f=Math.abs(((a-1.5)/1.65*4)%1-.5)*2;return ch.back-.16*(1-f)+.1;
}

/* Medidas chibi: cabezón y extremidades cortas */
const M={LU:.17,LL:.17,AU:.155,AL:.15,TH:.27,HC:.31,HR:.37,HW:.085,SW:.15,FT:.05};
const pose=o=>Object.assign({y:0,rot:0,lean:0,hl:0,hr:0,kl:0,kr:0,sl:0,sr:0,el:.25,er:.25,bl:.2,br:.2,hd:0,as:1,abs:null},o);
const mix=(a,b,t)=>{const r={};for(const k in a)r[k]=typeof a[k]=='number'&&typeof b[k]=='number'?lerp(a[k],b[k],t):b[k];return r};
function hipY(p){if(p.abs!=null)return p.abs+p.y;const e=(h,k)=>M.LU*Math.cos(h)+M.LL*Math.cos(h-k);return Math.max(.12,e(p.hl,p.kl),e(p.hr,p.kr))+M.FT+p.y}
/* Coordenadas locales: x adelante, y arriba, z derecha */
function skel(p){
 const R=(q,r)=>{const c=Math.cos(r),s=Math.sin(r);return[q[0]*c+q[1]*s,-q[0]*s+q[1]*c,q[2]]},hy=hipY(p);
 const W=q=>{q=R(q,p.rot);return[q[0],q[1]+hy,q[2]]},T=q=>W(R(q,p.lean));
 const leg=(s,h,k)=>{const a=[0,0,s*M.HW],b=[Math.sin(h)*M.LU,-Math.cos(h)*M.LU,a[2]],c=[b[0]+Math.sin(h-k)*M.LL,b[1]-Math.cos(h-k)*M.LL,a[2]];return[W(a),W(b),W(c),W([c[0]+.07*Math.cos(h-k),c[1]+.07*Math.sin(h-k),a[2]])]};
 const arm=(s,h,e,b)=>{const d=(q,l)=>[Math.sin(q)*l,-Math.cos(q)*Math.cos(b)*l,s*Math.cos(q)*Math.sin(b)*l],a=[0,M.TH-.03,s*M.SW],u=d(h,M.AU*p.as),v=d(h+e,M.AL*p.as),m=a.map((q,i)=>q+u[i]);return[T(a),T(m),T(m.map((q,i)=>q+v[i]))]};
 return{W,hip:W([0,0,0]),neck:T([0,M.TH,0]),head:T([0,M.TH+M.HC,0]),ll:leg(-1,p.hl,p.kl),lr:leg(1,p.hr,p.kr),al:arm(-1,p.sl,p.el,p.bl),ar:arm(1,p.sr,p.er,p.br),T,tilt:p.rot+p.lean*.55+p.hd};
}
const POSE={
 idle:t=>pose({y:0,lean:Math.sin(t*2.4)*.03,hd:Math.sin(t*2.4)*.03,bl:.32+Math.sin(t*2.4)*.05,br:.32+Math.sin(t*2.4)*.05,kl:.06,kr:.06}),
 run(ph,a=1){const s=Math.sin(ph),c=Math.cos(ph);return pose({hl:s*1.05*a,hr:-s*1.05*a,kl:(.25+1.35*Math.max(0,c))*a,kr:(.25+1.35*Math.max(0,-c))*a,sl:-s*1.25*a,sr:s*1.25*a,el:1.5*a+.2,er:1.5*a+.2,lean:.3*a,hd:-.1*a,y:Math.abs(c)*.09*a,bl:.25,br:.25})},
 set:()=>pose({hl:1.35,kl:2,hr:.1,kr:1.1,lean:1.05,sl:1.15,sr:1.15,el:0,er:0,hd:-.5,bl:.12,br:.12}),
 hurdle:t=>pose({hl:1.6,kl:.25,hr:-.7,kr:1.7,lean:.6,sl:-.7,el:.8,sr:1.7,er:.2,hd:-.3,abs:.39}),
 fly(t){const a=pose({hl:.9,kl:1,hr:-.7,kr:.7,sl:2.6,sr:2.2,el:.2,er:.2,lean:.05,abs:.39}),b=pose({hl:1.5,kl:.15,hr:1.4,kr:.15,sl:1.7,sr:1.6,el:0,er:0,lean:.5,abs:.39});return mix(a,b,clamp((t-.35)*2.2))},
 sit:()=>pose({hl:1.6,kl:.3,hr:1.5,kr:.3,lean:.1,abs:.12,sl:-.5,sr:-.5,el:0,er:0,bl:.4,br:.4}),
 swim(ph){const s=Math.sin(ph*2.5);return pose({rot:1.45,abs:-.04,hd:-.75,hl:s*.35,hr:-s*.35,kl:.2,kr:.2,sl:PI+ph,sr:ph,el:.3,er:.3,bl:.12,br:.12})},
 dive:t=>pose({rot:lerp(.9,1.7,t),abs:.5,sl:2.9,sr:2.9,el:0,er:0,bl:.05,br:.05,hd:-.3}),
 block:()=>pose({hl:1,kl:1.2,hr:1,kr:1.2,lean:1,sl:.4,sr:.4,el:.2,er:.2,hd:-.4}),
 bow:d=>pose({sl:1.55,el:0,bl:.1,sr:1.5,er:-.2-2.1*d,br:.35,lean:0,hl:.25,hr:-.25}),
 cheer(t){const j=Math.abs(Math.sin(t*5));return pose({y:CALM?0:j*.22,bl:2.55+.2*Math.sin(t*10),br:2.55-.2*Math.sin(t*10),el:0,er:0,hl:.1,hr:-.1,kl:.5*(1-j),kr:.5*(1-j)})},
 wave:t=>pose({br:2.5+.35*Math.sin(t*7),er:0,bl:.5,el:.4,lean:Math.sin(t*3)*.04,hd:.05}),
 clap(t){const s=.35+.35*Math.abs(Math.sin(t*8));return pose({sl:1.1,sr:1.1,el:.6,er:.6,bl:s-.35,br:s-.35})},
 sad:t=>pose({lean:.35,hd:.35,bl:.05,br:.05,sl:.35,sr:.35,kl:.1,kr:.1,y:Math.sin(t*2)*.005})
};

/* Partículas del mundo (chispas, agua, arena, confeti) */
const FX=[];
function burst(x,y,z,n,col,v=2,o={}){if(CALM)n=Math.ceil(n/4);for(let i=0;i<n&&FX.length<260;i++)FX.push({x,y,z,vx:rnd(-v,v)+(o.vx||0),vy:rnd(.4,1.4)*v,vz:rnd(-v,v)*.6,s:rnd(.03,.09)*(o.s||1),l:rnd(.4,.9)*(o.l||1),g:o.g??9,c:Array.isArray(col)?col[Math.random()*col.length|0]:col})}
const PARTY=['#ff5d8f','#ffd23f','#2ec4ff','#6fdc6f','#ffffff','#a77bff'];
function confetti(){for(let i=0;i<4&&FX.length<220;i++)FX.push({x:rnd(-4,4),y:rnd(3.4,4.6),z:rnd(-1.5,2),vx:rnd(-.4,.4),vy:-.8,vz:0,s:rnd(.05,.09),l:3.2,g:.35,c:PARTY[Math.random()*6|0]})}
function stepFX(dt){for(let i=FX.length;i--;){const p=FX[i];p.l-=dt;if(p.l<=0||p.y<-.4){FX.splice(i,1);continue}p.vy-=p.g*dt;p.x+=p.vx*dt;p.y+=p.vy*dt;p.z+=p.vz*dt}}

/* Sonido sintetizado */
const SND={on:true,ctx:null,step:0,next:0,
 wake(){if(!this.ctx){const A=window.AudioContext||window.webkitAudioContext;if(!A)return;this.ctx=new A();this.out=this.ctx.createGain();this.out.connect(this.ctx.destination)}this.ctx.resume?.();this.out.gain.value=this.on?.5:0},
 tone(f,d=.1,type='square',v=.15,at=0,to){if(!this.ctx||!this.on)return;const t=this.ctx.currentTime+at,o=this.ctx.createOscillator(),g=this.ctx.createGain();o.type=type;o.frequency.setValueAtTime(f,t);if(to)o.frequency.exponentialRampToValueAtTime(to,t+d);g.gain.setValueAtTime(v,t);g.gain.exponentialRampToValueAtTime(.001,t+d);o.connect(g).connect(this.out);o.start(t);o.stop(t+d+.02)},
 noise(d=.25,v=.2,f=1200){if(!this.ctx||!this.on)return;const n=this.ctx.sampleRate*d|0,b=this.ctx.createBuffer(1,n,this.ctx.sampleRate),a=b.getChannelData(0);for(let i=0;i<n;i++)a[i]=(Math.random()*2-1)*(1-i/n);const s=this.ctx.createBufferSource(),q=this.ctx.createBiquadFilter(),g=this.ctx.createGain();q.frequency.value=f;g.gain.value=v;s.buffer=b;s.connect(q).connect(g).connect(this.out);s.start()},
 play(k){({tap:()=>this.tone(rnd(300,340),.05,'triangle',.18),bad:()=>this.tone(170,.18,'sawtooth',.13,0,80),good:()=>{this.tone(880,.08);this.tone(1320,.12,'square',.12,.06)},ready:()=>this.tone(440,.2,'square',.16),go:()=>{this.tone(880,.4,'square',.18);this.noise(.2,.3,3000)},jump:()=>this.tone(320,.22,'square',.13,0,820),splash:()=>this.noise(.35,.3,900),shot:()=>{this.noise(.08,.3,4000);this.tone(700,.14,'triangle',.15,0,200)},hit:()=>this.tone(140,.14,'triangle',.4,0,70),super:()=>[523,659,784,1047,1319].forEach((f,i)=>this.tone(f,.13,'sawtooth',.11,i*.055)),win:()=>[523,523,523,698,880,784,880,1047].forEach((f,i)=>this.tone(f,.2,'square',.14,i*.13)),click:()=>this.tone(660,.06,'triangle',.15),cheer:()=>this.noise(1.2,.12,1500),anthem:()=>[[60,.5],[64,.5],[67,.75],[65,.25],[64,.5],[67,.5],[72,1],[71,.5],[69,.5],[67,.75],[69,.25],[71,.5],[74,.5],[72,1.3]].reduce((at,[n,d])=>{const f=440*2**((n-69)/12);this.tone(f,d*.5,'sawtooth',.07,at);this.tone(f/2,d*.5,'triangle',.16,at);return at+d*.42},.05)})[k]?.()},
 music(fast){if(!this.ctx||!this.on||this.ctx.state!='running')return;const t=this.ctx.currentTime;if(this.next<t)this.next=t+.05;while(this.next<t+.15){const m=[72,0,76,79,0,76,84,0,81,0,79,76,0,74,76,0,69,0,72,76,0,72,81,0,79,76,74,0,71,74,79,0][this.step%32],b=[48,43,45,43][(this.step>>3)%4],hz=n=>440*2**((n-69)/12),at=this.next-t;if(m)this.tone(hz(m),.13,'square',.035,at);if(this.step%2==0)this.tone(hz(b-(this.step%4?-12:0)),.12,'triangle',.11,at);this.step++;this.next+=fast?.115:.14}}
};
const $=q=>document.querySelector(q),store={get(k,d){try{return JSON.parse(localStorage.getItem('chibi.'+k))??d}catch{return d}},set(k,v){try{localStorage.setItem('chibi.'+k,JSON.stringify(v))}catch{}}};
const cfg=Object.assign({ch:'hana',nat:'mx',world:'v',mode:'2d',diff:0,snd:true},store.get('cfg',{}));
/* El juego ahora empieza en fácil: quien tenía Normal sin tocarlo pasa a Fácil una sola vez */
if(!cfg.dm){cfg.dm=1;if(cfg.diff==1)cfg.diff=0;store.set('cfg',cfg)}
