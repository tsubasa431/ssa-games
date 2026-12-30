'use strict';
/* Prueba extra de ballet: no entra en el torneo. Tiene su propio motor: te mueves libre por el escenario, sigues la luz y bailas con la música */
EVENTS.push({id:'ballet',w:'x',name:'Ballet',unit:'nota',rec:1,how:['Muévete por el escenario y sigue la luz.','Cuando el aro se cierre, haz el paso: gira, salta o quédate quieto.','En el baile libre inventas tu propio baile.'],btn:{A:'Girar',U:'Saltar'}});
/* Canciones propias: acordes (bajo, menor) y tiempo */
const BSONGS=[{n:'Caja de música',b:1.04,ch:[[48,0],[45,1],[41,0],[43,0],[48,0],[45,1],[50,1],[43,0]]},{n:'Jardín de flores',b:1,ch:[[50,0],[47,1],[43,0],[45,0],[42,1],[47,1],[43,0],[45,0]]}];
const BMOT=[[2,,3,,4,,3,],[4,,3,2,3,,,],[1,,2,,3,4,3,2],[3,,2,,1,,,]];
const BMOVES={
 b1:{n:'Plié',t:'step',f:q=>{const k=.5+.5*Math.sin(q);return pose({hl:.75*k,hr:-.75*k,kl:.75*k,kr:.75*k,y:-.05*k,bl:.6+1*(1-k),br:.6+1*(1-k),el:.25,er:.25})}},
 b2:{n:'Pasos de puntas',t:'step',f:q=>{const a=Math.sin(q*2);return pose({hl:.32*a,hr:-.32*a,kl:.25*Math.max(0,a),kr:.25*Math.max(0,-a),bl:2.7,br:2.7,el:.3,er:.3,y:.05,abs:.36})}},
 b3:{n:'Saltitos',t:'step',f:q=>{const a=Math.abs(Math.sin(q)),d=Math.sin(q)>0;return pose({y:.16*a,hl:d?.9*a:0,kl:d?1.5*a:0,hr:d?0:.9*a,kr:d?0:1.5*a,bl:1.5+.7*a,br:1.5+.7*a,el:.1,er:.1})}},
 b4:{n:'Patada alta',t:'step',f:q=>{const a=Math.max(0,Math.sin(q));return pose({hl:1.75*a,kl:0,hr:-.05,lean:-.12*a,bl:1.55,br:1.55,el:0,er:0,abs:.36})}},
 b5:{n:'Arabesque',t:'glide',f:()=>pose({lean:.45,hd:-.3,hr:0,hl:-1.5,kl:0,sr:1.9,sl:-1.1,el:0,er:0,abs:.4})},
 b6:{n:'Attitude',t:'glide',f:()=>pose({hr:0,hl:-1.15,kl:1.35,lean:.12,hd:-.12,sr:2.9,sl:1.2,el:.15,er:.15,abs:.4})},
 b7:{n:'Pirueta',t:'spin',f:()=>pose({hr:0,hl:1.15,kl:2,bl:1.1,br:1.1,el:1.1,er:1.1,abs:.4})},
 b8:{n:'Fouetté',t:'spin',f:q=>{const k=.5+.5*Math.sin(q);return pose({hr:0,hl:1.45,kl:1.6*k,bl:1.5-.4*k,br:1.5-.4*k,el:.9*k,er:.9*k,abs:.4})}},
 b9:{n:'Gran jeté',t:'jump',jump:'split',f:q=>BMOVES.b2.f(q)},
 b0:{n:'Vuelta en el aire',t:'jump',say:'¡Vuelta perfecta!',f:q=>BMOVES.b1.f(q)}};
Object.assign(MOVES,BMOVES);
/* Pasos: color igual que su botón */
const BST={spin:{n:'Pirueta',c:'#ffd23f',k:'A',go:'¡Gira!',tip:'Mantén Girar'},jump:{n:'Gran jeté',c:'#ff5d8f',k:'U',go:'¡Salta!',tip:'Pulsa Saltar'},pose:{n:'Arabesque',c:'#2ec4ff',go:'¡Quieto!',tip:'No te muevas'},free:{n:'Baile libre',c:'#8be06b',go:'¡Inventa tu baile!',tip:'Gira, salta y posa'}};
const bTones=([r,m])=>{const o=[];for(let n=67;n<96;n++)if([0,m?3:4,7].includes((n-r+120)%12))o.push(n);return o};
function newBallet(s,H,pk,h){const a=s.me,S=s.song=BSONGS[Math.random()*2|0],B=s.B=pk([.58,.53,.48])*(s.ez?1.1:1)*S.b,T0=s.T0=2.4,win=(s.ez?1.45:1)*(1+H.jmp*.03),R=s.R=s.ez?1.15:.9;
 s.bl=true;s.dark=true;s.held={};s.combo=0;s.cam=0;a.x=0;a.z=.6;a.vx=a.vz=0;a.psi=PI/2;s.bt=0;s.jt=-1;s.hold=false;s.still=0;s.sp=0;s.sv=0;s.lx=0;s.lz=.4;s.tick=0;say(S.n,'#ffd23f',1.8,2);
 // dos bailarines de tu equipo hacen los mismos pasos detrás
 s.corps=CHARS.filter(c=>c.id!=a.ch.id).sort(()=>Math.random()-.5).slice(0,2).map((ch,i)=>({...a,ch,me:false,x:(i?1:-1)*2.5,z:-1.9,sd:i?1:-1,ex:'happy'}));s.ath=[a,...s.corps];
 const mid=mixUp(['spin','jump','pose']),two=mixUp(['spin','jump','pose']);let px=0,pz=.4;
 s.ph8=[...mid,mid[0]=='jump'?'spin':'jump','free',...two,'free','pose'].map((k,i,L)=>{let x=0,z=.4;if(k!='free'&&i<L.length-1){let n=0;do{x=rnd(-2.6,2.6);z=rnd(-1,1.4)}while((Math.hypot(x-px,z-pz)<1.7||Math.hypot(x-px,z-pz)>3.5)&&n++<60)}px=x;pz=z;return{k,x,z,g:null,hold:0,in:0,v:0,free:0,last:''}});
 s.end0=T0+s.ph8.length*8*B;const G=['¡Tarde!','Casi','¡Muy bien!','¡Perfecto!'],C=['#ff9bb0','#fff','#8ff0c0','#ffd23f'];
 const inL=q=>Math.hypot(a.x-q.x,a.z-q.z)<R,chord=()=>{const t=bTones(S.ch[((s.beat||0)+4>>2)%8]);[0,2,4].forEach((i,n)=>SND.tone(hz(t[i]+12),.5,'sine',.09,n*.05))};
 const close=q=>{if(q.done)return;q.done=1;const w=94/s.ph8.length;if(q.k=='free'){const v=Math.min(1,q.free/4);h.add(v*w);if(v>.6){s.combo++;say(v>.99?'¡Qué artista!':'¡Qué bonito!','#ffd23f',1.1,1);SND.play('cheer')}return}
  const g=q.g??0,t=g/3,L=q.in?1:.35,v=q.k=='jump'?t*.75*L+(q.in?.25:0):q.k=='spin'?(t*.4+q.hold*.4)*L+(q.in?.2:0):q.hold;h.add(v*w);q.v=v;if(v>.55){s.combo++;s.mx=Math.max(s.mx||0,s.combo);if(q.k!='jump'){h.fb(v>.85?'¡Precioso!':'¡Muy bien!',v>.85?C[3]:C[2]);burst(a.x,1,a.z,v>.85?22:10,PASTEL,3)}}else{s.combo=0;if(q.g==null&&q.k!='pose'){h.fb('¡Sigue la luz!',C[1]);SND.play('tap')}}};
 const hit=k=>{const q=s.cur;if(!q||q.done)return;if(q.k=='free'){const b=(s.t-T0)/B,e=Math.abs(b-Math.round(b))*B,ok=e<.17*win;q.free+=(ok?1:.5)*(q.last==k?.55:1);q.last=k;h.fb(ok?'¡Al ritmo!':'¡Bonito!',ok?C[3]:C[2]);chord();return}
  if(q.k!=k||q.g!=null)return;const e=Math.abs(s.t-q.t);if(s.t<q.t-.5*win)return h.fb('Espera el aro','#fff');q.g=e<.11*win?3:e<.24*win?2:1;q.in=inL(q);h.fb(q.in?G[q.g]:'¡Entra en la luz!',q.in?C[q.g]:'#fff');chord();burst(a.x,.5,a.z,4+q.g*4,PASTEL,2)};
 s.input=(k,d)=>{if(k!='A'&&k!='U'){s.held[k]=d;return}if(s.ph!='go')return;if(k=='A'){s.hold=d&&s.jt<0;if(s.hold){s.sn=(s.sn||0)+1;s.hb=0;hit('spin')}}else if(d&&s.jt<0){s.hold=false;s.jt=0;s.jn=(s.jn||0)+1;SND.play('jump');burst(a.x,.1,a.z,12,['#ffffff',...PASTEL],2.2);hit('jump')}};
 /* qué toca hacer ahora: lo usan el marcador y los botones */
 s.cue=()=>{const q=s.cur;if(s.ph!='go'||!q)return{t:'¡Prepárate!'};const D=BST[q.k],e=q.t-s.t;if(q.k=='free')return{k:(s.beat>>1)%2?'U':'A',go:true,t:D.go};if(q.g!=null&&q.k=='jump')return{t:''};if(!inL(q)&&e>-.3)return{k:D.k,t:'Ve a la luz',mv:true};if(e>.16)return{k:D.k,t:'Espera…'};if(q.k=='pose')return{t:D.go,go:true};return s.t<q.t+2.5*B?{k:D.k,go:true,t:q.g!=null?'¡Sigue girando!':D.go}:{t:''}};
 const turn=(o,to,k)=>{let d=(to-o.psi)%TAU;if(d>PI)d-=TAU;if(d<-PI)d+=TAU;o.psi+=d*k},spinP=t=>(t*1.1|0)%2?BMOVES.b8.f(t*5):BMOVES.b7.f(0),leap=u=>u>.12&&u<.9?mix(pose({abs:.39}),pose({hl:1.55,hr:-1.55,kl:.05,kr:.05,bl:1.9,br:1.5,el:0,er:0,abs:.39}),Math.min(1,Math.sin(u*PI)*1.4)):BMOVES.b1.f(PI/2);
 const ease=(o,p,k)=>o.pose=o.ps=o.ps?mix(o.ps,p,Math.min(1,k)):p;
 s.step=dt=>{s.t+=dt;s.tick-=dt;if(s.fb&&(s.fb.t+=dt)>.9)s.fb=null;if(s.ph=='end'){s.corps.forEach((o,i)=>{o.y=0;turn(o,PI/2,dt*6);o.pose=s.et<1.3?a.pose:POSE.clap(s.t+i)});s.cam=lerp(s.cam,a.x*.4,dt*3);return h.ending(dt)}
  // música
  while(s.t>T0+(s.bt/2-4)*B){const n=s.bt++,c=S.ch[(n>>3)%8],m=BMOT[(n>>3)%4][n%8],r=c[0],V=n>7?1:.6;if(n%8==0)SND.tone(hz(r),B*1.8,'triangle',.15*V);else if(n%8==4)SND.tone(hz(r+7),B,'triangle',.1*V);if(n%4==2)[12,c[1]?15:16,19].forEach(i=>SND.tone(hz(r+i),B*.6,'sine',.05*V));if(m!=null){const t=bTones(c);SND.tone(hz(t[m]),B*1.5,'triangle',.13*V);SND.tone(hz(t[m]+12),B,'sine',.06*V)}}
  const b=(s.t-T0)/B;s.beat=Math.max(0,Math.floor(b));if(Math.floor(b)!=s.lb){s.lb=Math.floor(b);s.tick=.16}
  const i=Math.floor(b/8);if(i!=s.pi&&b>=0){if(s.cur)close(s.cur);s.pi=i;if(i>=s.ph8.length){h.add(6*clamp((s.mx||0)/5));s.hold=false;s.held={};return h.done()}s.cur=s.ph8[i];s.cur.t=T0+(i*8+4)*B;if(s.cur.k=='free'){say('¡Baile libre!','#8be06b',1.3,1);SND.play('good')}}
  const q=s.cur;if(q){s.lx=lerp(s.lx,q.x,Math.min(1,dt*6));s.lz=lerp(s.lz,q.z,Math.min(1,dt*6))}
  // mover
  let mx=s.mv?s.mv[0]:(s.held.R?1:0)-(s.held.L?1:0),mz=s.mv?s.mv[1]:(s.held.Dn?1:0)-(s.held.Up?1:0);const l=Math.hypot(mx,mz);if(l>1){mx/=l;mz/=l}if(l<.15)mx=mz=0;const V=(s.hold?.9:s.jt>=0?3.3:2.9)*(s.ez?1.06:1),k=Math.min(1,dt*(mx||mz?9:11));a.vx=lerp(a.vx,mx*V,k);a.vz=lerp(a.vz,mz*V,k);a.x=clamp(a.x+a.vx*dt,-3.9,3.9);a.z=clamp(a.z+a.vz*dt,-1.5,2);const v=Math.hypot(a.vx,a.vz),mov=v>.5;s.still=mx||mz||s.hold||s.jt>=0?0:s.still+dt;
  // reglas del paso
  if(q&&!q.done&&q.k!='free'){const w0=q.t,w1=q.t+2.5*B;if(q.k=='spin'&&s.hold&&q.g==null&&s.t>=w0){q.g=1;q.in=inL(q);h.fb('¡Muy bien!',C[2]);chord()}if(s.t>w0&&s.t<w1){if(q.k=='spin'&&s.hold&&q.g!=null)q.hold=Math.min(1,q.hold+dt/(w1-w0)*1.12);if(q.k=='pose'&&s.still>.05&&inL(q)){if(q.g==null){q.g=3;q.in=1;chord()}q.hold=Math.min(1,q.hold+dt/(w1-w0)*1.12)}}if(s.t>=w1+.05)close(q)}
  if(q?.k=='free'&&s.still>B*1.2&&q.last!='pose')hit('pose');
  // cuerpo del bailarín
  a.y=0;s.sv=lerp(s.sv,s.hold?15:0,Math.min(1,dt*6));s.sp+=s.sv*dt;const show=s.hold||s.jt>=0||s.still>.3&&(q?.k=='pose'||q?.k=='free');a.flare=lerp(a.flare||0,s.jt>=0?1:Math.min(1,s.sv/13),Math.min(1,dt*6));a.ex='happy';a.sway=clamp(v*.2+s.sv*.06);s.zoom=lerp(s.zoom,show?.7:0,Math.min(1,dt*4));
  if(s.jt>=0){s.jt+=dt/.8;const u=Math.min(1,s.jt);a.y=1.15*4*u*(1-u);if(v>.4)turn(a,Math.atan2(a.vz,a.vx),dt*12);else if(s.jn%2==0)a.psi+=TAU/.8*dt;else turn(a,0,dt*9);a.pose=leap(u);a.ps=a.pose;if(Math.random()<dt*40)burst(a.x,.5+a.y,a.z,1,PASTEL,.6);if(u>=1){s.jt=-1;burst(a.x,.05,a.z,10,'#ffffff',1.8)}}
  else if(s.hold||s.sv>3){a.psi+=s.sv*dt;ease(a,spinP(s.t),dt*12);if(Math.random()<dt*22)burst(a.x,.1+Math.random(),a.z,1,PASTEL,1.4)}
  else if(mov){turn(a,Math.atan2(a.vz,a.vx),dt*10);ease(a,BMOVES.b2.f(b*PI),dt*12)}
  else if(show){turn(a,.35,dt*7);ease(a,(s.pi||0)%2?BMOVES.b6.f(0):BMOVES.b5.f(0),dt*7);if(Math.random()<dt*10)burst(a.x,1+Math.random(),a.z,1,PASTEL,.7)}
  else{turn(a,PI/2,dt*6);const w=Math.sin(b*PI/2);ease(a,pose({bl:1.5+.9*w,br:1.5-.9*w,el:.35,er:.35,hl:.12,hr:-.1,y:-.02+.02*w,hd:.08*w}),dt*8)}
  // el cuerpo de baile acompaña
  const e=q?s.t-q.t:-9;for(const o of s.corps){const tx=o.sd*2.7+s.lx*.18,d=tx-o.x;o.x+=d*Math.min(1,dt*2.2);o.y=0;o.flare=0;if(q&&q.k=='jump'&&e>0&&e<.8){const u=e/.8;o.y=.95*4*u*(1-u);turn(o,o.sd>0?PI:0,dt*12);o.pose=o.ps=leap(u)}else if(q&&q.k=='spin'&&e>0&&e<2.5*B){o.psi-=o.sd*13*dt;o.flare=.8;ease(o,spinP(s.t),dt*10)}else if(q&&q.k=='pose'&&e>0&&e<2.5*B){turn(o,o.sd>0?PI-.35:.35,dt*7);ease(o,BMOVES.b5.f(0),dt*7)}else if(Math.abs(d)>.12){turn(o,d>0?0:PI,dt*7);ease(o,BMOVES.b2.f(b*PI),dt*10)}else{turn(o,PI/2,dt*6);ease(o,q?.k=='free'?BMOVES.b1.f(b*PI/2):pose({bl:1.6-.8*Math.sin(b*PI/2)*o.sd,br:1.6+.8*Math.sin(b*PI/2)*o.sd,el:.3,er:.3,hl:.12,hr:-.1}),dt*8)}}
  s.cam=lerp(s.cam,a.x*.3+s.lx*.1,Math.min(1,dt*4))}}
/* Luz en el suelo con un aro que se cierra al ritmo */
const bRing=s=>{const q=s.cur;if(!q||s.ph!='go')return null;const e=q.t-s.t,fr=q.k=='free';return{c:BST[q.k].c,x:s.lx,z:s.lz,r:fr?2.1:s.R,ring:fr?2.1+(s.tick>0?s.tick*1.6:0):e>0?s.R*(1+Math.min(e,4*s.B)/s.B*.42):null,on:e<=0&&e>-2.5*s.B||fr,off:!fr&&q.done}};
function balIcon(k,x,y,r){X.save();X.translate(x,y);X.fillStyle=INK;X.beginPath();X.arc(0,0,r*1.16,0,TAU);X.fill();X.fillStyle=BST[k].c;X.beginPath();X.arc(0,0,r,0,TAU);X.fill();X.strokeStyle=X.fillStyle=INK;X.lineWidth=r*.2;X.lineCap='round';if(k=='spin'){X.beginPath();X.arc(0,0,r*.5,-.4,4.4);X.stroke();const q=4.4,p=[Math.cos(q)*r*.5,Math.sin(q)*r*.5];path(X,[[p[0]+r*.42,p[1]-r*.02],[p[0]-r*.08,p[1]-r*.34],[p[0]-r*.02,p[1]+r*.3]],1);X.fill()}else if(k=='jump'){path(X,[[0,-r*.68],[r*.5,-r*.08],[r*.18,-r*.08],[r*.18,r*.55],[-r*.18,r*.55],[-r*.18,-r*.08],[-r*.5,-r*.08]],1);X.fill()}else if(k=='pose'){X.fillRect(-r*.42,-r*.45,r*.28,r*.9);X.fillRect(r*.14,-r*.45,r*.28,r*.9)}else star2(X,0,0,r*.72);X.restore()}
function balletHUD(s,u,top,by){const q=s.cur,c=s.cue();if(q?.k=='free'){if(s.padK!='free'){s.padK='free';for(const k of['A','U']){const b=$('#b'+k);b.classList.remove('dim');b.classList.add('cue')}}}else gymPad(s,{k:c.k,go:!!c.go});if(!q)return tx(c.t,W/2,top+70*u,26*u,'#fff');const n=s.ph8[s.pi+1],D=BST[q.k],y=top+62*u,r=22*u,free=q.k=='free';
 const z=Math.min(24*u,W*.06);balIcon(q.k,W/2-Math.min(W*.3,130*u),y+4*u,r);tx(D.n,W/2+r*.7,y-7*u,z,'#fff');tx(D.tip,W/2+r*.7,y+17*u,z*.68,'#ffd23f');
 if(n){balIcon(n.k,W-34*u,y,13*u);tx('Luego',W-34*u,y+27*u,13*u,'#fff')}
 if(c.t)tx(c.t,W/2,y+58*u,(c.go?33+(CALM?0:3*Math.sin(T*14)):23)*u,c.go?D.c:'#fff');if(s.combo>1)tx('x'+s.combo,34*u,y+4*u,25*u,'#ffd23f');if(s.fb)tx(s.fb.txt,W/2,y+(c.go?104:92)*u-s.fb.t*8*u,23*u,s.fb.c)}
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
 c.fillStyle='rgba(22,12,66,.26)';c.fillRect(0,0,W,H);balletLight(c,s,px,py,S);balletSpots(c,s,px,py,S,W);curtain(c,-4,-4,cw,y+S*.5,3);curtain(c,W-cw+4,-4,cw,y+S*.5,3);valance(c,-4,-4,W+8,Math.max(56,Math.min(H*.13,S*1.1)),Math.max(5,Math.round(W/150)));
 for(let i=0;i<9;i++){const q=(i+.5)*W/9,Y=py(0,3.3);c.fillStyle=INK;c.beginPath();c.ellipse(q,Y,S*.2,S*.12,0,PI,TAU);c.fill();c.fillStyle='#fff3b0';c.beginPath();c.ellipse(q,Y-S*.03,S*.13,S*.07,0,PI,TAU);c.fill()}
 c.fillStyle='rgba(255,170,210,.9)';for(let i=0;i<14;i++){const f=(i*.37+(CALM?0:s.t*.07*(1+i%3*.3)))%1;c.beginPath();c.ellipse(W*((i*.618+Math.sin(s.t*.6+i)*.02)%1),f*y*1.3,S*.07,S*.035,s.t+i,0,TAU);c.fill()}}
function balletLight(c,s,px,py,S){const L=bRing(s);if(!L)return;const x=px(L.x,L.z),y=py(0,L.z),el=r=>{c.beginPath();c.ellipse(x,y,r*S,r*S*.4,0,0,TAU)};c.save();c.globalAlpha=L.off?.25:L.on?.8:.5;c.fillStyle=L.c;el(L.r);c.fill();c.globalAlpha=L.off?.4:1;c.strokeStyle='#fff';c.lineWidth=S*.05;el(L.r);c.stroke();if(L.ring){for(const[k,w]of[[INK,.13],[L.c,.075]]){c.strokeStyle=k;c.lineWidth=S*w;el(L.ring);c.stroke()}}c.restore()}
function balletRing3(D,s){const o=D.blr??=null,L=bRing(s);if(o&&o.s==s){o.g.visible=!!L;if(L){o.g.position.set(L.x,.045,L.z);o.d.scale.setScalar(L.r);o.d.material.color.set(L.c);o.d.material.opacity=L.off?.2:L.on?.8:.5;o.e.scale.setScalar(L.r);o.r.visible=!!L.ring;if(L.ring){o.r.scale.setScalar(L.ring);o.r.material.color.set(L.c)}}return}
 const g=new THREE.Group(),m=(q,k,y)=>{const z=new THREE.Mesh(q.rotateX(-PI/2),new THREE.MeshBasicMaterial({color:k,transparent:true,depthWrite:false,fog:false}));z.position.y=y;g.add(z);return z};const d=m(new THREE.CircleGeometry(1,40),'#fff',0),e=m(new THREE.RingGeometry(.95,1,44),'#fff',.006),r=m(new THREE.RingGeometry(.93,1.03,44),'#fff',.012);D.sc.add(g);D.blr={s,g,d,e,r}}
function ballet3D(D,s){D.plane(-15,15,-4.4,4.6,D.tex(1500,450,(c,w,h)=>{woodFloor(c,0,0,w,h);c.strokeStyle='rgba(120,66,30,.4)';c.lineWidth=3;for(let i=0;i<34;i++){c.beginPath();c.moveTo(i*w/33,0);c.lineTo(i*w/33,h);c.stroke()}}),.02);
 const pl=(w,h,x,y,z,t)=>{const m=new THREE.Mesh(new THREE.PlaneGeometry(w,h),new THREE.MeshBasicMaterial({map:t,transparent:true,fog:false}));m.position.set(x,y,z);D.sc.add(m);return m};
 pl(46,13,0,6.4,-4.4,D.tex(2048,580,(c,w,h)=>{const a=w*.3;curtain(c,0,0,w,h,34);balletBack(c,a,0,w-2*a,h)}));for(const q of[-1,1])pl(4,13,q*9.4,6.4,-3.4,D.tex(256,580,(c,w,h)=>curtain(c,0,0,w,h,5)));
 for(let i=0;i<11;i++){const l=D.mesh(D.G.ball,'#fff3b0',D.sc);l.scale.set(.16,.1,.12);l.position.set((i-5)*1.4,.06,4.3)}}
