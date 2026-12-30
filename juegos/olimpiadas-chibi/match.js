'use strict';
/* Partidos de tres contra tres: soccer (verano) y hockey (invierno). Mismo reglamento, distinta física. */
const FL=11,FW=3.6,GW=1.35; // medio largo, medio ancho y media portería
EVENTS.splice(5,0,{id:'soccer',w:'v',name:'Soccer',unit:'gol',rec:1,how:['Mueve al jugador marcado con las flechas o la palanca.','Mantén Tirar para cargar el disparo y suelta. Sin balón, ese botón lo roba.','Pasar da el balón a tu compañero. Sin balón, cambia de jugador.'],btn:{A:'Tirar / robar',U:'Pasar'}});
EVENTS.push({id:'hockey',w:'i',name:'Hockey sobre hielo',unit:'gol',rec:1,how:['Mueve al jugador marcado con las flechas o la palanca. ¡El hielo resbala!','Mantén Tirar para cargar el disparo y suelta. Sin disco, ese botón lo roba.','Pasar da el disco a tu compañero. Sin disco, cambia de jugador.'],btn:{A:'Tirar / robar',U:'Pasar'}});
const rgb=h=>{const n=parseInt(h.slice(1),16);return[n>>16,n>>8&255,n&255]},cdist=(a,b)=>Math.hypot(...rgb(a).map((v,i)=>v-rgb(b)[i]));
const rivalOf=ros=>{const o=ros.filter(r=>!r.me);return o[(G0.tour?.i||0)%o.length]};

function newMatch(s,ros,pk){
 const ice=s.id=='hockey',me=ros.find(r=>r.me),opp=rivalOf(ros),pool=[...(ros.mates||[]),...CHARS.slice(0,6)].filter(c=>c!=me.ch&&c!=opp.ch),plain=n=>({...n,fit:{...n.fit,hat:null,face:null,back:null}});
 let on=plain(opp.nat);if(cdist(on.c1,me.nat.c1)<110)on={...on,c1:on.c3,c3:on.c1};if(cdist(on.c1,me.nat.c1)<110)on={...on,c1:'#ff8a1f',c3:'#ffffff'};
 const helm=n=>ice?{...n,fit:{...n.fit,hat:'casco',helm:1}}:n,gk=(n,c)=>({...n,c1:c,c3:INK});
 const P=(t,role,ch,nat,i)=>({t,role,ch,nat:helm(nat),i,x:0,y:0,z:0,vx:0,vz:0,v:0,psi:t?PI:0,ph:i,ex:'run',pose:POSE.idle(0),warm:ice,sway:0,boost:0,cd:0,kick:0,lunge:0,gear:ice?'stick':null,me:t==0&&i==0,think:0,dz:0});
 s.ath=[P(0,'f',me.ch,me.nat,0),P(0,'f',pool[0],plain(me.nat),1),P(0,'gk',pool[1],gk(plain(me.nat),'#ffd23f'),2),P(1,'f',opp.ch,on,0),P(1,'f',pool[2],on,1),P(1,'gk',pool[3],gk(on,'#a77bff'),2)];
 Object.assign(s,{kind:'field',ice,match:true,opp,score:[0,0],clock:60,ph:'count',ball:{x:0,y:.1,z:0,vx:0,vy:0,vz:0,own:null,last:null,spin:0},pw:0,chg:false,mv:null,gold:false});s.me=s.ath[0];s.ctl=s.ath[0];
 const B=s.ball,dir=t=>t?-1:1,foes=a=>s.ath.filter(b=>b.t!=a.t&&b.role=='f'),mate=a=>s.ath.find(b=>b!=a&&b.t==a.t&&b.role=='f'),dist=(a,b)=>Math.hypot(a.x-b.x,a.z-b.z);
 const sp0=me.ch.st,ez=s.ez,VM=(ice?5.9:4.7)*(1+(sp0[0]-3)*.02)*(ez?1.06:1),VA=pk([3.5,4.05,4.5])*(ice?1.25:1)*(ez?.8:1),ACC=ice?6.5:16;
 const reset=t=>{const X=[[-1.4,0],[-4.5,1.7],[-FL+.55,0]];s.ath.forEach(a=>{const[x,z]=X[a.i];a.x=x*dir(a.t)*(a.t!=t&&a.i==0?2.1:1);a.z=a.t?-z:z;a.vx=a.vz=a.v=a.cd=a.kick=a.lunge=0;a.y=0;a.psi=a.t?PI:0;a.ex='run'});Object.assign(B,{x:0,y:.1,z:0,vx:0,vy:0,vz:0,own:null,last:null});s.ctl=s.ath[0];s.pw=0;s.chg=false};reset(0);
 const kick=(a,tx,tz,v,up)=>{const d=Math.hypot(tx-a.x,tz-a.z)||1;a.psi=Math.atan2(tz-a.z,tx-a.x);B.own=null;B.last=a;B.vx=(tx-a.x)/d*v;B.vz=(tz-a.z)/d*v;B.vy=ice?up*.35:up;a.cd=.45;a.kick=.25;SND.play(ice?'shot':'hit')};
 const shoot=(a,pw,az)=>{const m=a.t==0?(3-sp0[2])*.07:0,n=(a.t?pk([.8,.5,.32])*(ez?1.6:1):(ez?.14:.24)+m)+(pw>.93?.3:0);B.shot=true;kick(a,dir(a.t)*FL,az+rnd(-n,n),(ice?11:9)+pw*(ice?8:7),1+pw*2.4);if(pw>.6)burst(a.x,.2,a.z,8,ice?'#ffffff':['#ffd23f','#fff'],2)};
 const pass=a=>{const m=a.role=='gk'?s.ath.filter(b=>b.t==a.t&&b.role=='f').sort((p,q)=>Math.min(...foes(a).map(f=>dist(q,f)))-Math.min(...foes(a).map(f=>dist(p,f))))[0]:mate(a),d=dist(a,m),v=clamp(5+d*.9,6,12);B.shot=false;kick(a,m.x+m.vx*d/v*.8,m.z+m.vz*d/v*.8,v,a.role=='gk'?2.4:.5);if(a.t==0)s.ctl=m};
 s.input=(k,d)=>{if(k!='A'&&k!='U'){s.held[k]=d;return}if(s.ph!='go')return;const a=s.ctl;
  if(k=='U'){if(!d)return;if(B.own==a){s.chg=false;pass(a)}else if(B.own?.t!==0||B.own?.role=='gk')s.ctl=mate(a);return}
  if(d){if(B.own==a){s.chg=true;s.pw=0}else if(a.lunge<=0&&a.cd<=0){a.lunge=.28;a.cd=.5;SND.play('tap');a.tk=true}}
  else if(s.chg){s.chg=false;if(B.own==a){const y=(s.held.Dn?1:0)-(s.held.Up?1:0)+(s.mv?.[1]||0);shoot(a,s.pw,clamp(y,-1,1)*(GW-.25)||clamp(a.z*.25,-.7,.7))}s.pw=0}};
 const take=a=>{B.own=a;B.last=a;B.shot=false;B.vx=B.vz=B.vy=0;if(a.t==0&&a.role=='f'&&s.ctl!=a){s.ctl=a;s.chg=false}a.hold=0};
 const steal=(a,b)=>{b.cd=.75;take(a);burst(b.x,.2,b.z,7,ice?'#fff':'#c9f7b0',1.6);SND.play(a.t?'bad':'good');if(!a.t)say('¡Robo!','#ffd23f',.7)};
 const go=(a,tx,tz,v)=>{const x=tx-a.x,z=tz-a.z,d=Math.hypot(x,z);return d<.15?[0,0]:[x/d*v*Math.min(1,d*1.6),z/d*v*Math.min(1,d*1.6)]};
 const brain=(a,dt)=>{const D=dir(a.t),o=B.own,m=mate(a),V=a.t?VA:VM*.92;a.think-=dt;
  if(o==a){const f=foes(a).sort((p,q)=>dist(p,a)-dist(q,a))[0],df=dist(f,a),gx=D*FL-a.x;if(a.think<=0){a.think=rnd(.35,.8);a.dz=rnd(-1.6,1.6)}
   if(Math.abs(gx)<pk([4.2,5.2,6.2])&&Math.random()<dt*(ez&&a.t?1.6:3.2)){shoot(a,rnd(.3,.85),rnd(-1,1)*(GW-.25));return[0,0]}
   if(df<1.15&&(m.x-a.x)*D>-1.5&&Math.random()<dt*pk([1,2,3])){pass(a);return[0,0]}
   const dodge=(f.x-a.x)*D>0&&df<2?Math.sign(a.z-f.z||1)*1.7:0;return go(a,a.x+D*3,clamp(lerp(a.z,a.dz,.5)+dodge,-FW+.4,FW-.4),V*.92)}
  if(o&&o.t==a.t){const b=o.role=='gk';return go(a,clamp((b?-D*4:o.x+D*2.8),-FL+2.5,FL-2.5),o.z>0?-1.9:1.9,V)}
  const near=a.t==0&&m==s.ctl?false:dist(a,B)<=dist(m,B)+.2||a.t==0&&m!=s.ctl;
  if(near)return go(a,B.x+B.vx*.18+(o?D*-.1:0),B.z+B.vz*.18,V);
  return go(a,lerp(B.x,-D*FL,.42),B.z*.55,V*.95)};
 const goal=t=>{s.score[t]++;s.ph='goal';s.w=2.2;s.kt=1-t;say(t?'Gol de '+opp.nat.name:'¡GOOOL!',t?'#ff9bb0':'#ffd23f',1.8,2);SND.play(t?'bad':'win');SND.play('cheer');burst(B.x,.6,B.z,t?14:44,PARTY,4);s.ath.forEach(a=>a.ex=a.t==t?'happy':'sad')};
 const over=()=>{s.ph='end';s.w=2.6;const w=s.score[0]>s.score[1];say(w?'¡Victoria!':'Final del partido',w?'#ffd23f':'#fff',2.2,2);SND.play(w?'win':'cheer');s.ath.forEach(a=>a.ex=(a.t==0)==w?'happy':'sad')};
 s.step=dt=>{s.t+=dt;
  if(s.ph=='count'){const p=s.cd;s.cd+=dt;if(p<=.05&&s.cd>.05)say(me.nat.name+' contra '+opp.nat.name,'#fff',1.3,1);if(p<1.5&&s.cd>=1.5){s.ph='go';say('¡A jugar!','#ffd23f',.8,2);SND.play('go')}}
  if(s.ph=='goal'&&(s.w-=dt)<=0){if(s.gold)over();else{reset(s.kt);s.ph='go';SND.play('go')}}
  if(s.ph=='end'&&(s.w-=dt)<=0&&!s.done){s.done=true;const[g,c]=s.score,w=g>c,o=ros.filter(r=>!r.me&&r!=opp),h=Math.random()*3|0,R=(r,val,txt)=>({r,val,txt});const A=R(me,g,`${g} a ${c}`),O=R(opp,c,`${c} a ${g}`),Y=R(o[0],h+1,`${h+1} a ${h}`),Z=R(o[1],h,`${h} a ${h+1}`);s.rank=isFinal()?(w?[A,O,Y,Z]:[O,A,Y,Z]):w?[A,Y,O,Z]:[O,Y,A,Z];s.res=s.rank}
  const play=s.ph=='go';if(play){const p=s.clock;s.clock-=dt;if(p>10&&s.clock<=10&&!s.gold)say('¡Últimos 10 segundos!','#fff',1.1);
   if(s.clock<=0){if(s.score[0]!=s.score[1])return over();if(!s.gold){s.gold=true;s.clock=30;say('¡Gol de oro!','#ffd23f',1.5,1)}else{const w=Math.random()<.5?0:1;s.score[w]++;say('Se decide por penaltis','#fff',1.6,1);return over()}}}
  if(s.chg)s.pw=Math.min(1,s.pw+dt*1.35);
  for(const a of s.ath){a.cd-=dt;a.kick-=dt;a.lunge-=dt;let w=[0,0];const D=dir(a.t);
   if(play){if(a.role=='gk'){if(B.own==a){a.hold+=dt;if(a.hold>.8)pass(a)}w=go(a,D*-(FL-.55),clamp(B.z*(Math.abs(B.x-a.x)<6?.8:.4),-GW+.1,GW-.1),a.t?pk([2.1,2.7,3.3])*(ez?.75:1):2.8)}
    else if(a==s.ctl){let x=(s.held.R?1:0)-(s.held.L?1:0)+(s.mv?.[0]||0),z=(s.held.Dn?1:0)-(s.held.Up?1:0)+(s.mv?.[1]||0);const l=Math.hypot(x,z);if(l>1){x/=l;z/=l}const v=VM*(B.own==a?(s.chg?.7:.94):1);w=[x*v,z*v];if(a.lunge>0){w=[Math.cos(a.psi)*VM*1.7,Math.sin(a.psi)*VM*1.7]}}
    else w=brain(a,dt)}
   const k=Math.min(1,dt*ACC*(play?1:.5)/3);a.vx+=(w[0]-a.vx)*k;a.vz+=(w[1]-a.vz)*k;a.x=clamp(a.x+a.vx*dt,-FL+.3,FL-.3);a.z=clamp(a.z+a.vz*dt,-FW+.1,FW-.1);a.v=Math.hypot(a.vx,a.vz);
   const tg=a.role=='gk'||a.v<.4?Math.atan2(B.z-a.z,B.x-a.x):Math.atan2(a.vz,a.vx);if(a.kick<=0){const q=Math.atan2(Math.sin(tg-a.psi),Math.cos(tg-a.psi));a.psi+=q*Math.min(1,dt*13)}
   a.ph+=a.v*dt*(ice?.9:2);a.sway=clamp(a.v*.12);
   if(s.ph=='goal'||s.ph=='end')a.pose=a.ex=='happy'?POSE.cheer(s.t+a.i):POSE.sad(s.t);
   else if(a.kick>0&&!ice)a.pose=pose({hl:-.3,hr:1.3,kr:.2,lean:-.1,sl:.9,sr:-.8,bl:.8,br:.8});
   else if(ice){const q=Math.sin(a.ph*2.2)*clamp(a.v/3),h=a.kick>0?.5:0;a.pose=pose({hl:.45+q*.55,kl:.8,hr:.45-q*.55,kr:.8,lean:.45,hd:-.2,sl:.9+h,sr:.7+h,el:.35,er:.35,bl:-.1,br:.1})}
   else if(a.role=='gk'&&a.v<1)a.pose=pose({hl:.4,kl:.7,hr:.4,kr:.7,lean:.25,bl:1.1,br:1.1,sl:.5,sr:.5});
   else a.pose=a.lunge>0?pose({hl:1.35,kl:.1,hr:-.5,kr:.9,lean:-.3,bl:.9,br:.9}):a.v<.3?POSE.idle(s.t+a.i):POSE.run(a.ph,clamp(a.v/4,.2,1));
   if(ice&&a.v>3.5&&Math.random()<dt*7)burst(a.x,.04,a.z,1,'#fff',1)}
  // los jugadores no se atraviesan
  for(let i=0;i<6;i++)for(let j=i+1;j<6;j++){const a=s.ath[i],b=s.ath[j],d=dist(a,b);if(d<.55&&d>.001){const q=(.55-d)/2/d,x=(a.x-b.x)*q,z=(a.z-b.z)*q;a.x+=x;a.z+=z;b.x-=x;b.z-=z}}
  const o=B.own;if(o){const c=Math.cos(o.psi),n=Math.sin(o.psi),l=ice?.52:.4;B.x=clamp(o.x+c*l,-FL+.1,FL-.1);B.z=clamp(o.z+n*l,-FW,FW);B.y=ice?.05:.13;B.spin+=o.v*dt*5;
   if(play&&o.role=='f')for(const f of foes(o)){const d=dist(f,o);if(f==s.ctl){if(f.lunge>0&&d<1.05&&f.tk){f.tk=false;if(Math.random()<.82){steal(f,o);break}}else if(d<(ez?.8:.62)&&f.cd<=0&&Math.random()<dt*(ez?2.5:.7)){steal(f,o);break}}else if(d<.75&&f.cd<=0&&Math.random()<dt*(f.t?pk([.5,1,1.7])*(ez?.45:1):.8)){steal(f,o);break}}}
  else{const fr=ice?.35:B.y>.2?.15:.95;B.vx*=Math.exp(-fr*dt);B.vz*=Math.exp(-fr*dt);B.x+=B.vx*dt;B.z+=B.vz*dt;B.y+=B.vy*dt;B.vy-=9*dt;const r=ice?.05:.13;if(B.y<r){B.y=r;B.vy=B.vy<-1.2?-B.vy*(ice?.1:.52):0}B.spin+=Math.hypot(B.vx,B.vz)*dt*5;
   if(Math.abs(B.z)>FW){B.z=Math.sign(B.z)*FW;B.vz*=-.7;SND.play('tap')}
   if(play&&Math.abs(B.x)>FL-.12){const sd=Math.sign(B.x);if(Math.abs(B.z)<GW&&B.y<1.25){B.vx*=.25;B.vz*=.3;goal(sd>0?0:1)}else{B.x=sd*(FL-.12);B.vx*=-.6;if(Math.abs(B.z)<GW+.25&&B.y<1.5)say('¡Al poste!','#fff',.8);SND.play('hit')}}
   if(s.ph!='go')B.x=clamp(B.x,-FL-.55,FL+.55);
   if(play){let bst=null,bd=9;for(const a of s.ath){if(a.cd>0||a==B.last&&a.kick>0)continue;const d=dist(a,B),g=a.role=='gk',v=Math.hypot(B.vx,B.vz);if(d<(g?.62:.52)&&B.y<(g?1.3:.8)&&d<bd){if(g&&B.shot&&v>6){a.cd=.3;const pr=clamp((a.t?pk([.42,.55,.68])-(ez?.12:0):ez?.72:.6)-(v-11)*.045+(.62-d)*.3,.12,.9);if(Math.random()>pr)continue;say('¡Paradón!',a.t?'#fff':'#ffd23f',.8);if(v>13){B.vx*=-.45;B.vz+=rnd(-4,4);B.shot=false;SND.play('hit');continue}a.cd=0}bst=a;bd=d}}if(bst)take(bst)}}
  s.cam=lerp(s.cam,clamp(B.x,-FL+3.2,FL-3.2),Math.min(1,dt*3.5));if(s.me)s.me.fin=null};
 return s}

/* ---------- Dibujo 2D ---------- */
function field2D(c,s,px,py,band,S,L,R){if(s.curling)return cuField2D(c,s,px,py,band,S);const ice=s.ice,w=Math.max(1.5,S*.045);band(-FW-.25,FW+.25,-FL-1,FL+1,ice?'#f4fbff':s.street?'#6d7089':'#53bd58');
 if(!ice)for(let i=-6;i<6;i++)if(i&1)band(-FW,FW,i*FL/6,(i+1)*FL/6,s.street?'#757994':'#62cb62');else{}
 else{c.strokeStyle='rgba(150,200,240,.5)';c.lineWidth=S*.025;for(let i=0;i<34;i++){const x=((i*37)%100)/100*FL*2-FL,z=((i*53)%100)/100*FW*2-FW;c.beginPath();c.moveTo(px(x,z),py(0,z));c.lineTo(px(x+.8,z-.2),py(0,z-.2));c.stroke()}}
 const ln=(p,k,q=w,cl)=>{c.strokeStyle=k;c.lineWidth=q;path(c,p.map(([x,z])=>[px(x,z),py(0,z)]),cl);c.stroke()},rg=(x,z,r,a,b,k)=>ln(Array.from({length:33},(_,i)=>{const q=a+(b-a)*i/32;return[x+Math.cos(q)*r,z+Math.sin(q)*r]}),k),W=ice?'#e0405a':'#fff';
 ln([[-FL,-FW],[FL,-FW],[FL,FW],[-FL,FW]],ice?'#2f6fe0':'#fff',w*1.4,1);ln([[0,-FW],[0,FW]],W,ice?w*2:w);rg(0,0,1.35,0,TAU,ice?'#2f6fe0':W);
 for(const d of[-1,1]){if(ice){ln([[d*3.7,-FW],[d*3.7,FW]],'#2f6fe0',w*2);rg(d*FL,0,1.7,PI/2,PI*1.5*(d>0?1:0)+(d>0?0:-PI/2),W)}else ln([[d*FL,-2.3],[d*(FL-2.6),-2.3],[d*(FL-2.6),2.3],[d*FL,2.3]],W)}}
function goal2D(c,d,px,py,S,front){const x=d*FL,b=x+d*.75,h=1.25,q=[[x,-GW],[x,GW]],F=(X,y,z)=>[px(X,z),py(y,z)];c.lineCap='round';
 if(!front){c.fillStyle='rgba(255,255,255,.3)';path(c,[F(x,h,-GW),F(x,h,GW),F(b,0,GW),F(b,0,-GW)],1);c.fill();c.strokeStyle='rgba(51,32,79,.45)';c.lineWidth=Math.max(1,S*.014);for(let i=0;i<=7;i++){const z=lerp(-GW,GW,i/7);path(c,[F(x,h,z),F(b,0,z)]);c.stroke();const t=i/7;path(c,[F(lerp(x,b,t),h*(1-t),-GW),F(lerp(x,b,t),h*(1-t),GW)]);c.stroke()}}
 const pole=p=>{for(const[w,k]of[[.13,INK],[.07,d>0?'#ff4f64':'#fff']]){c.strokeStyle=k;c.lineWidth=S*w;path(c,p);c.stroke()}};if(!front)pole([F(x,0,-GW),F(x,h,-GW),F(x,h,GW)]);else pole([F(x,h,GW),F(x,0,GW)])}
function ball2D(c,s,x,g,S){const B=s.ball,y=g-B.y*S;c.fillStyle='rgba(51,32,79,.3)';c.beginPath();c.ellipse(x,g,S*.14,S*.05,0,0,TAU);c.fill();c.strokeStyle=INK;c.lineWidth=S*.03;
 if(s.ice){c.fillStyle='#2a1c40';c.beginPath();c.ellipse(x,y,S*.15,S*.075,0,0,TAU);c.fill();c.fillStyle='#6b5a94';c.beginPath();c.ellipse(x,y-S*.03,S*.13,S*.05,0,0,TAU);c.fill()}
 else{const r=S*.15;c.fillStyle='#fff';c.beginPath();c.arc(x,y,r,0,TAU);c.fill();c.save();c.clip();c.fillStyle=INK;for(let i=0;i<4;i++){const q=B.spin+i*TAU/3;c.beginPath();i==3?c.arc(x,y,r*.32,0,TAU):c.arc(x+Math.cos(q)*r*.9,y+Math.sin(q)*r*.9,r*.34,0,TAU);c.fill()}c.restore();c.beginPath();c.arc(x,y,r,0,TAU);c.stroke()}}
function matchHUD(s,u,top,by){const y=top+22*u,w=176*u;X.fillStyle=INK;X.beginPath();X.roundRect(W/2-w/2,y-22*u,w,44*u,14*u);X.fill();for(const d of[-1,1]){const n=d<0?s.ath[0].nat:s.opp.nat;flag(X,n.id,W/2+d*64*u-18*u,y-12*u,36*u,24*u)}X.fillStyle='#fff';X.font=`${26*u}px ${FD}`;X.textAlign='center';X.textBaseline='middle';X.fillText(s.score[0]+' - '+s.score[1],W/2,y+1);
 tx((s.gold?'Oro ':'')+Math.max(0,Math.ceil(s.clock)),W/2,y+40*u,24*u,s.clock<10||s.gold?'#ffd23f':'#fff');if(s.chg){const z=Math.min(220*u,W*.5);bar(W/2-z/2,by-8*u,z,14*u,s.pw,s.pw>.93?'#ff3d5e':'#ffd23f');tx('Potencia',W/2,by-24*u,15*u)}}
