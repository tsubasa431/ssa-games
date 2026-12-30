'use strict';
/* Curling (invierno): dos equipos deslizan piedras hacia la casa y barren el hielo. x va por la pista, z es el ancho. */
const CU={HX:24,HR:1.8,ZW:2.3,R:.2,HOG:15,A:1.35,K:.09,BK:4.6};CU.X1=CU.HX+CU.HR+CU.R;
EVENTS.push({id:'curl',w:'i',name:'Curling',unit:'pts',rec:1,how:['Apunta con izquierda y derecha. Efecto cambia hacia dónde se curva la piedra.','Mantén Lanzar para cargar y suelta en la zona verde.','Pulsa Barrer muchas veces para que la piedra llegue más lejos. Suman las piedras más cercanas al centro.'],btn:{L:'←',A:'Lanzar',U:'Efecto',R:'→'}});
const cuV=d=>Math.sqrt(2*CU.A*d),cuD=(q)=>Math.hypot(q.x-CU.HX,q.z);
/* Física: mueve todas las piedras; ev avisa de golpes y salidas */
function cuStep(L,dt,ev){let mv=false;
 for(const q of L){if(!q.on)continue;const v=Math.hypot(q.vx,q.vz);if(v<.07){q.vx=q.vz=0;continue}mv=true;const n=Math.max(0,v-CU.A*(1-.27*(q.sw||0))*dt)/v;q.vx*=n;q.vz=q.vz*n+(q.spin||0)*CU.K*(1.7-1.3*Math.min(1,v/8))*(1-.45*(q.sw||0))*dt;q.x+=q.vx*dt;q.z+=q.vz*dt;q.rot=(q.rot||0)+(q.spin||0)*dt*1.6;
  if(Math.abs(q.z)>CU.ZW-CU.R||q.x>CU.X1){q.on=false;ev?.('out',q)}}
 for(let i=0;i<L.length;i++)for(let j=i+1;j<L.length;j++){const a=L[i],b=L[j];if(!a.on||!b.on)continue;const x=b.x-a.x,z=b.z-a.z,d=Math.hypot(x,z);if(d>=CU.R*2||d<1e-6)continue;const nx=x/d,nz=z/d,p=(a.vx-b.vx)*nx+(a.vz-b.vz)*nz,o=(CU.R*2-d)/2;a.x-=nx*o;a.z-=nz*o;b.x+=nx*o;b.z+=nz*o;if(p<=0)continue;const k=p*.97;a.vx-=k*nx;a.vz-=k*nz;b.vx+=k*nx;b.vz+=k*nz;a.spin=(a.spin||0)*.3;ev?.('hit',a,b,p)}
 return mv}
const cuRun=(L,path)=>{for(let i=0;i<420&&cuStep(L,1/30);i++)if(path&&i%7==0)path.push([L[L.length-1].x,L[L.length-1].z]);return L};
const cuThrow=(z,d,spin,t)=>{const v=cuV(d);return{x:0,z:0,vx:v,vz:v*(z-spin*CU.dz)/CU.HX,t,on:true,spin,sw:0,rot:0}};
CU.dz=0;CU.dz=cuRun([cuThrow(0,CU.HX,1,0)])[0].z;
/* Quién suma: las piedras de la casa que están más cerca que la mejor del rival */
function cuTally(L,any){const d=t=>L.filter(q=>q.on&&q.t==t&&(any||cuD(q)<CU.HR+CU.R)).map(cuD).sort((a,b)=>a-b),a=d(0),b=d(1);if(!a.length&&!b.length)return[-1,0];const t=(a[0]??99)<=(b[0]??99)?0:1,o=(t?a:b)[0]??99;return[t,(t?b:a).filter(v=>v<o).length]}

function newCurl(s,ros,pk){
 const me=ros.find(r=>r.me),opp=rivalOf(ros),pool=[...(ros.mates||[]),...CHARS.slice(0,6)].filter(c=>c!=me.ch&&c!=opp.ch),plain=n=>({...n,fit:{...n.fit,hat:null,face:null,back:null}});
 let on=plain(opp.nat);if(cdist(on.c1,me.nat.c1)<110)on={...on,c1:on.c3,c3:on.c1};if(cdist(on.c1,me.nat.c1)<110)on={...on,c1:'#ff8a1f',c3:'#ffffff'};
 const P=(t,i,ch,nat)=>({t,i,ch,nat,x:0,y:0,z:0,v:0,psi:0,ph:i,ex:'normal',pose:POSE.idle(0),warm:true,sway:0,boost:0,gear:'broom',me:!t&&!i,bz:0});
 s.ath=[P(0,0,me.ch,me.nat),P(0,1,pool[0],plain(me.nat)),P(0,2,pool[1],plain(me.nat)),P(1,0,opp.ch,on),P(1,1,pool[2],on),P(1,2,pool[3],on)];
 const fin=isFinal();Object.assign(s,{kind:'curl',match:true,curl:true,ice:true,opp,score:[0,0],ends:fin?2:1,n:fin?3:4,end:1,turn:0,first:1,st:[],cur:null,ph:'count',w:0,az:0,spin:1,pw:0,chg:false,swp:0,v:{x:-5.4,y:2.5},gold:false,tag:true,col:[me.nat.c1,on.c1],pth:[],pred:null});s.me=s.ctl=s.ath[0];
 const team=()=>(s.turn%2?1-s.first:s.first),A=(t,i)=>s.ath[t*3+i],aim=me.ch.st[2]-3;
 const path=()=>{const L=[];s.pth=L;s.land=cuRun([cuThrow(s.az,CU.HX,s.spin,0)],L)[0]};
 const place=()=>{const t=team(),T=A(t,0);s.ctl=T;s.ath.forEach(a=>{a.ex='normal';a.v=0;a.nb=false;a.sweep=0});T.nb=true;T.x=-.5;T.z=-.2;T.psi=0;
  for(const i of[1,2]){const a=A(t,i);a.x=3+i*.5;a.z=i==1?-1.35:1.35;a.psi=i==1?PI*.8:-PI*.8;const b=A(1-t,i);b.x=11+i*1.5;b.z=i==1?-ZS:ZS;b.psi=i==1?PI*.7:-PI*.7}const k=A(1-t,0);k.x=CU.HX+3;k.z=.9;k.psi=PI;s.cur=null;s.pred=null;s.pw=0;s.chg=false;s.swp=0},ZS=CU.ZW+.75;
 const turn=()=>{place();const t=team();if(t){s.ph='ai';s.w=1.5;s.plan=plan();say('Turno de '+opp.nat.name,'#fff',1.1)}else{s.ph='aim';s.w=30;path();say('Tu turno','#ffd23f',1)}SND.play('ready')};
 /* El rival prueba tiros en su cabeza y lanza el mejor con un error que depende de la dificultad */
 const plan=()=>{const val=L=>{const[t,n]=cuTally(L,s.gold);let v=t<0?0:t?n:-n;for(const q of L)if(q.on)v+=(q.t?.3:-.3)*Math.exp(-cuD(q));return v};let best=null,bv=-99;const base=s.st.filter(q=>q.on);
  for(let z=-1.5;z<=1.51;z+=.25)for(const d of[22.6,24,31])for(const sp of[-1,1]){const v=val(cuRun([...base.map(q=>({...q})),cuThrow(z,d,sp,1)]))+Math.random()*.05;if(v>bv){bv=v;best=[z,d,sp]}}
  const z0=s.ez?1.5:1,g=()=>(Math.random()+Math.random()+Math.random()-1.5)*1.3;return[best[0]+g()*pk([.75,.42,.2])*z0,best[1]+g()*pk([2,1.1,.5])*z0,best[2],best[1]>28?99:best[1]]};
 const launch=(z,d,sp,want)=>{const q=cuThrow(z,d,sp,team());q.want=want;s.st.push(q);s.cur=q;s.ph='go';s.T0=s.t;s.hits=0;s.quiet=0;SND.play('jump')};
 s.input=(k,d)=>{if(k=='Up')k='U';if(k=='L'||k=='R'){s.held[k]=d;return}
  if(s.ph=='aim'){if(k=='U'&&d&&!s.chg){s.spin=-s.spin;path();SND.play('click')}
   if(k=='A'){if(d){s.chg=true;s.ct=0;s.pw=0}else if(s.chg){s.chg=false;if(s.ez&&s.pw>.25&&s.pw<.75)s.pw=lerp(s.pw,.53,.55);launch(s.az+rnd(-1,1)*(.09-aim*.025),14+s.pw*18+rnd(-.12,.12),s.spin,CU.HX)}}}
  else if(k=='A'&&d&&s.ph=='go'&&team()==0&&s.cur.x>CU.BK){s.swp=Math.min(1,s.swp+.36);SND.noise(.07,.12,2600);const q=s.cur;burst(q.x+.4,.04,q.z,3,'#fff',1.1)}};
 const ev=(k,a,b,p)=>{if(k=='out'){burst(a.x,.1,a.z,10,'#fff',1.8);if(a==s.cur)say('¡Fuera!',a.t?'#fff':'#ff9bb0',1,1);else if(s.cur&&a.t!=s.cur.t)s.hits=1;SND.play('bad')}else{SND.play('hit');burst((a.x+b.x)/2,.15,(a.z+b.z)/2,Math.min(14,3+p*3|0),['#fff','#9fe6ff'],1+p*.25)}};
 const rest=()=>{const q=s.cur;for(const o of s.st)if(o.on&&o.x<CU.HOG){o.on=false;if(o==q){say('Muy corta','#ff9bb0',1.1,1);SND.play('bad')}}
  if(q.on){const d=cuD(q),g=q.t?'#fff':'#ffd23f';if(d<.4){say('¡Al centro!',g,1.2,1);SND.play(q.t?'tap':'win');burst(q.x,.3,q.z,18,PARTY,2.4)}else if(s.hits){say('¡Buen golpe!',g,1.1,1);SND.play(q.t?'tap':'good')}else if(d<CU.HR+CU.R){say('¡En la casa!',g,1);SND.play(q.t?'tap':'good')}}
  s.ph='rest';s.w=1.5;s.pred=null};
 const tally=()=>{const[t,n]=cuTally(s.st,s.gold);s.ph='tally';s.w=2.6;s.win=[t,n];s.ath.forEach(a=>{a.ex=t<0?'normal':a.t==t?'happy':'sad'});if(t<0){say('Sin puntos','#fff',1.8,1);return}const m=s.gold?1:n;s.score[t]+=m;s.lead=t;say(m+' para '+(t?opp.nat.name:me.nat.name),t?'#ff9bb0':'#ffd23f',2.2,2);SND.play(t?'bad':'win');SND.play('cheer');if(!t)burst(CU.HX,.6,0,40,PARTY,4)};
 const after=()=>{const[t]=s.win;s.st=[];s.turn=0;if(t>=0)s.first=t;
  if(s.gold?t<0:s.end>=s.ends&&s.score[0]==s.score[1]){s.gold=true;s.n=1;s.first=Math.random()<.5?0:1;s.end++;s.ph='card';s.w=1.7;place();say('¡Piedra de oro!','#ffd23f',1.6,1);return}
  if(s.gold||s.end>=s.ends){const w=s.score[0]>s.score[1];s.ph='end';s.w=2.4;say(w?'¡Victoria!':'Final del partido',w?'#ffd23f':'#fff',2.1,2);SND.play(w?'win':'cheer');s.ath.forEach((a,i)=>{a.ex=(a.t==0)==w?'happy':'sad'});return}
  s.end++;s.ph='card';s.w=1.7;place();say(`Entrada ${s.end} de ${s.ends}`,'#fff',1.5,1)};
 place();
 s.step=dt=>{s.t+=dt;const t=team(),q=s.cur,T=A(t,0);s.swp=Math.max(0,s.swp-dt*1.35);
  if(s.ph=='count'){const p=s.cd;s.cd+=dt;if(p<=.05&&s.cd>.05)say(me.nat.name+' contra '+opp.nat.name,'#fff',1.5,1);if(s.cd>1.8)turn()}
  else if(s.ph=='card'){if((s.w-=dt)<=0)turn()}
  else if(s.ph=='aim'){const h=(s.held.R?1:0)-(s.held.L?1:0);if(h&&!s.chg){s.az=clamp(s.az+h*dt*1.25,-1.9,1.9);path()}if(s.chg){s.ct+=dt/(s.ez?1.8:1.35);s.pw=1-Math.abs(1-s.ct%2)}if((s.w-=dt)<=0){say('¡Tiempo!','#fff',.9);const p=s.chg?s.pw:.4;s.chg=false;launch(s.az,14+p*18,s.spin,CU.HX)}}
  else if(s.ph=='ai'){if((s.w-=dt)<=0)launch(...s.plan)}
  else if(s.ph=='go'){const vq=Math.hypot(q.vx,q.vz),far=q.on&&vq>.07?q.x+vq*q.vx/(2*CU.A):0;s.pred=far?{x:far,z:q.z+q.vz/Math.max(q.vx,.1)*(far-q.x)*.9}:null;
   if(q.t&&q.x>CU.BK&&q.want<90&&far&&far<q.want-.5)s.swp=.75;q.sw=s.swp;s.need=!q.t&&far&&q.x>CU.BK&&far<CU.HX-.3&&far>CU.HOG-2;
   for(let i=0;i<3;i++)if(!cuStep(s.st,dt/3,ev))s.quiet+=dt/3;if(s.quiet>.1)rest()}
  else if(s.ph=='rest'){if((s.w-=dt)<=0){s.turn++;if(s.turn>=s.n*2)tally();else turn()}}
  else if(s.ph=='tally'){if((s.w-=dt)<=0)after()}
  else if(s.ph=='end'&&(s.w-=dt)<=0&&!s.done){s.done=true;const[g,c]=s.score,w=g>c,o=ros.filter(r=>!r.me&&r!=opp),h=Math.random()*3|0,R=(r,val,x)=>({r,val,txt:x}),I=R(me,g,`${g} a ${c}`),O=R(opp,c,`${c} a ${g}`),Y=R(o[0],h+1,`${h+1} a ${h}`),Z=R(o[1],h,`${h} a ${h+1}`);s.rank=isFinal()?(w?[I,O,Y,Z]:[O,I,Y,Z]):w?[I,Y,O,Z]:[O,Y,I,Z];s.res=s.rank}
  /* personajes */
  const go=s.ph=='go',late=/rest|tally|end/.test(s.ph),c=s.cur;
  s.ath.forEach((a,i)=>{const mine=a.t==t;a.sway=0;let P=null;
   if(mine&&a.i==0&&(go||late)&&c){const hold=go&&c.x<CU.BK;if(hold){a.x=c.x-.5;a.z=c.z-.2;a.v=c.vx}else{a.v*=Math.exp(-2.2*dt);a.x+=a.v*dt}a.u=hold?1:Math.max(0,(a.u??0)-dt*1.1);const L=pose({hl:1.35,kl:1.5,hr:-1.15,kr:.35,lean:.95,hd:-.75,sr:1.25,er:0,br:.1,sl:-.3,bl:.9,el:.2});P=mix(POSE.idle(s.t),L,clamp(a.u*1.6));a.ex=hold?'super':'run';a.sway=clamp(a.v*.05)}
   else if(mine&&a.i==0){a.u=1;P=pose({hl:1.3,kl:1.75,hr:-.15,kr:1.5,lean:.75+(s.chg?-.25*s.pw:0),hd:-.6,sr:1.1+(s.chg?-.7*s.pw:0),er:.1,br:.1,sl:.5,bl:.5});if(s.ph=='count'||s.ph=='card')P=POSE.wave(s.t)}
   else if(mine&&a.i&&go&&c.on&&c.x>1.2){const sd=a.i==1?-1:1,k=Math.min(1,dt*7),w=s.swp>.05;a.x=lerp(a.x,c.x+.62+(a.i-1)*.22,k*1.6);a.z=lerp(a.z,c.z+sd*.66,k);a.psi=-sd*PI/2*.92;a.ph+=dt*(w?26:4);const b=Math.sin(a.ph+a.i*2)*(w?1:.12);a.bz=b*.13;a.sweep=1;a.sway=clamp(c.vx*.06);a.ex=w?'super':'run';P=pose({hl:.6,kl:.9,hr:-.25,kr:.6,lean:.55,hd:-.25,sl:.95+b*.22,sr:.75+b*.22,el:.3,er:.3,bl:-.05,br:.05})}
   else if(mine&&a.i&&late){const sd=a.i==1?-1:1;a.z=lerp(a.z,sd*(CU.ZW+.35),Math.min(1,dt*1.8));a.sweep=0;a.psi=lerp(a.psi,-sd*PI*.6,Math.min(1,dt*4))}
   if(s.ph=='tally'||s.ph=='end'){P=a.ex=='happy'?POSE.cheer(s.t+i):a.ex=='sad'?POSE.sad(s.t):POSE.clap(s.t+i);a.nb=a.ex=='happy'}
   a.pose=P||pose({...POSE.idle(s.t+i),sr:.75,er:.35,br:.05})});
  if(s.ph=='end'&&!s.ps){s.ps=1;s.ath.forEach(a=>{const w=a.t?1:-1;a.x=CU.HX-.6+a.i*.9;a.z=w*(.55+.45*a.i);a.psi=PI+w*-.25})}
  /* cámara compartida por 2D y 3D */
  const fx=(go||late)&&c?clamp((s.ph=='end'?CU.HX:late?Math.max(c.x,CU.HX-3):c.x)-5,-5.4,CU.HX-6.9):-5.4,fy=lerp(2.5,3.7,clamp((fx-9)/7)),k=fx<s.v.x-6?1:Math.min(1,dt*5);s.v.x=lerp(s.v.x,fx,k);s.v.y=lerp(s.v.y,fy,k);s.cam=s.v.x+5;
  if(G0.scene==s&&G0.state=='play'){const L=go?'Barrer':'Lanzar';if(s.lab!=L){s.lab=L;$('#bA').textContent=L}}};
 return s}

/* ---------- Piedra, casa y vista 2D ---------- */
const CRINGS=[[1.8,'#2f6fe0'],[1.2,'#ffffff'],[.62,'#ff4f64'],[.2,'#ffffff']];
function stone2D(c,x,y,r,col,rot=0,sq=.5){const h=r*.62;c.lineJoin=c.lineCap='round';c.fillStyle='rgba(51,32,79,.25)';c.beginPath();c.ellipse(x+r*.12,y+r*.1,r*1.15,r*sq*1.1,0,0,TAU);c.fill();c.strokeStyle=INK;c.lineWidth=Math.max(1,r*.16);
 c.fillStyle='#8d93ad';c.beginPath();c.ellipse(x,y,r,r*sq,0,0,PI);c.lineTo(x-r,y-h);c.ellipse(x,y-h,r,r*sq,0,PI,TAU);c.lineTo(x+r,y);c.closePath();c.stroke();c.fill();c.fillStyle='#c9cee0';c.beginPath();c.ellipse(x,y-h,r,r*sq,0,0,TAU);c.fill();c.fillStyle=col;c.beginPath();c.ellipse(x,y-h,r*.7,r*.7*sq,0,0,TAU);c.fill();c.lineWidth=Math.max(.7,r*.08);c.stroke();
 const a=Math.cos(rot)*r*.5,b=Math.sin(rot)*r*.5*sq,Y=y-h-r*.42;for(const[w,k]of[[.42,INK],[.24,col]]){c.strokeStyle=k;c.lineWidth=r*w;c.beginPath();c.moveTo(x-a,y-h-b);c.lineTo(x-a*.8,Y-b);c.lineTo(x+a,Y+b);c.stroke()}}
function curl2D(c,W,H,s,t){const V=s.v,hy=H*.27,F=Math.min(H*.93,W*1.5),Pj=(x,y,z)=>{const d=Math.max(.5,x-V.x),k=F/d;return[W/2+z*k,hy+(V.y-y)*k,k]},E=V.x+.75,X=x=>Math.max(E,x),poly=(p,col)=>{c.fillStyle=col;path(c,p.map(q=>Pj(...q)),1);c.fill()},strip=(x0,x1,z0,z1,col)=>{if(x1<=E)return;poly([[X(x0),0,z0],[X(x0),0,z1],[x1,0,z1],[x1,0,z0]],col)};
 const far=CU.HX+6,S=Math.max(H*.075,Pj(far,0,0)[2]*1.5),b=Pj(far,0,0)[1];sky(c,W,H,b,0,t,true);stands(c,W,b,S,0,t);
 c.fillStyle='#dfeafd';c.fillRect(0,b,W,H-b);strip(-9,far,-CU.ZW-.12,CU.ZW+.12,'#e4f5ff');for(let x=Math.floor(E/2)*2;x<far;x+=2)strip(x,x+.9,-CU.ZW,CU.ZW,'rgba(255,255,255,.6)');
 for(const[r,k]of CRINGS){const p=[];for(let i=0;i<48;i++){const q=i*TAU/48;p.push([X(CU.HX+Math.cos(q)*r),0,Math.sin(q)*r])}poly(p,k)}
 strip(-9,far,-.02,.02,'rgba(51,32,79,.35)');strip(CU.HX-.02,CU.HX+.02,-CU.ZW,CU.ZW,'rgba(51,32,79,.35)');for(const x of[CU.BK,CU.HOG])strip(x-.07,x+.07,-CU.ZW,CU.ZW,'#ff4f64');strip(-.75,-.5,-.35,.1,INK);
 const Q=[],SC=['#ff5d8f','#ffd23f','#2ec4ff','#6fdc6f'];for(const sd of[-1,1])for(let x=Math.ceil((far-.01)/3)*3-3;x+3>E;x-=3){const z=sd*(CU.ZW+.16),a=Pj(X(x),0,z),d=Pj(x+3,0,z),e=Pj(x+3,.34,z),f=Pj(X(x),.34,z),k=((x/3)%4+4)%4;c.fillStyle=SC[k];path(c,[a,d,e,f],1);c.fill();c.strokeStyle=INK;c.lineWidth=Math.max(1,d[2]*.03);path(c,[f,e]);c.stroke();c.fillStyle='#ffffff';path(c,[f,e,Pj(x+3,.34,z+sd*.14),Pj(X(x),.34,z+sd*.14)],1);c.fill()}
 if(s.ph=='aim'&&s.pth.length){c.fillStyle='rgba(255,93,143,.85)';for(const[x,z]of s.pth){if(x<E)continue;const p=Pj(x,.01,z);c.beginPath();c.ellipse(p[0],p[1],p[2]*.07+1.2,(p[2]*.07+1.2)*.5,0,0,TAU);c.fill()}const p=Pj(s.land.x,0,s.land.z);c.strokeStyle='#ff3d7f';c.lineWidth=2.5;c.beginPath();c.ellipse(p[0],p[1],p[2]*.34,p[2]*.1,0,0,TAU);c.stroke()}
 const ston=(q)=>Q.push([q.x,()=>{const p=Pj(q.x,0,q.z);stone2D(c,p[0],p[1],CU.R*p[2],s.col[q.t],q.rot,clamp(V.y/(q.x-V.x),.2,.75))}]);for(const q of s.st)if(q.on&&q.x>E+.1)ston(q);if(/aim|ai|count|card/.test(s.ph)&&s.ctl)ston({x:0,z:0,t:s.ctl.t,rot:0});
 for(const a of s.ath)if(a.x>V.x+2.6)Q.push([a.x,()=>{const p=Pj(a.x,0,a.z);c.fillStyle='rgba(51,32,79,.22)';c.beginPath();c.ellipse(p[0],p[1],p[2]*.32,p[2]*.1,0,0,TAU);c.fill();drawChibi(c,{...a,psi:a.psi-PI/2},p[0],p[1]-(a.y||0)*p[2],p[2],t);if(a==s.me&&s.ph=='aim'){const y=p[1]-p[2]*(1.35+.04*Math.sin(t*6)),k=p[2]*.12;c.fillStyle='#ffd23f';c.strokeStyle=INK;c.lineWidth=p[2]*.03;path(c,[[p[0]-k,y-k*1.2],[p[0]+k,y-k*1.2],[p[0],y]],1);c.fill();c.stroke()}}]);
 Q.sort((m,n)=>n[0]-m[0]).forEach(q=>q[1]());
 for(const p of FX){if(p.x<E)continue;const q=Pj(p.x,p.y,p.z);c.fillStyle=p.c;c.globalAlpha=clamp(p.l*3);c.beginPath();c.arc(q[0],q[1],p.s*q[2],0,TAU);c.fill()}c.globalAlpha=1}

/* Marcador, fuerza y mapa de la casa visto desde arriba */
function curlHUD(s,u,top,by){const y=top+22*u,w=176*u;X.fillStyle=INK;X.beginPath();X.roundRect(W/2-w/2,y-22*u,w,44*u,14*u);X.fill();for(const d of[-1,1])flag(X,(d<0?s.me.nat:s.opp.nat).id,W/2+d*64*u-18*u,y-12*u,36*u,24*u);X.fillStyle='#fff';X.font=`${26*u}px ${FD}`;X.textAlign='center';X.textBaseline='middle';X.fillText(s.score[0]+' - '+s.score[1],W/2,y+1);
 const left=t=>{let n=0;for(let i=s.turn+(s.ph=='go'||s.ph=='rest'?1:0);i<s.n*2;i++)if((i%2?1-s.first:s.first)==t)n++;return s.ph=='tally'||s.ph=='end'?0:n};for(const t of[0,1])for(let i=0,n=left(t);i<n;i++){const x=W/2+(t?1:-1)*(82-i*19)*u;X.fillStyle=s.col[t];X.strokeStyle=INK;X.lineWidth=3*u;X.beginPath();X.arc(x,y+36*u,7*u,0,TAU);X.fill();X.stroke()}
 tx(s.gold?'Piedra de oro':`Entrada ${s.end} de ${s.ends}`,W/2,y+60*u,16*u,s.gold?'#ffd23f':'#fff');
 const q=Math.max(27*u,19),mw=CU.ZW*2*q,mh=6.6*q,mx=W-16*u-mw,my=top+6*u,cx=mx+mw/2,cy=my+(CU.HR+.45)*q,at=p=>[cx+p.z*q,cy-(p.x-CU.HX)*q];X.save();X.fillStyle='#fff';X.strokeStyle=INK;X.lineWidth=4*u;X.beginPath();X.roundRect(mx,my,mw,mh,12*u);X.fill();X.stroke();X.clip();X.fillStyle='#e4f5ff';X.fillRect(mx,my,mw,mh);for(const[r,k]of CRINGS){X.fillStyle=k;X.beginPath();X.arc(cx,cy,r*q,0,TAU);X.fill()}X.strokeStyle='rgba(51,32,79,.3)';X.lineWidth=1;X.beginPath();X.moveTo(cx,my);X.lineTo(cx,my+mh);X.moveTo(mx,cy);X.lineTo(mx+mw,cy);X.stroke();
 for(const p of s.st)if(p.on){const[a,b]=at(p);X.fillStyle=s.col[p.t];X.strokeStyle=INK;X.lineWidth=Math.max(1.5,2.4*u);X.beginPath();X.arc(a,b,CU.R*q*1.15,0,TAU);X.fill();X.stroke()}
 const g=s.ph=='aim'?s.land:s.ph=='go'&&!s.cur.t?s.pred:null;if(g){if(s.ph=='aim'){X.strokeStyle='#ff3d7f';X.lineWidth=2.5*u;X.setLineDash([5*u,4*u]);X.beginPath();s.pth.forEach(([x,z],i)=>{const[a,b]=at({x,z});i?X.lineTo(a,b):X.moveTo(a,b)});X.stroke();X.setLineDash([])}const[a,b]=at(g),B=clamp(b,my+8,my+mh-8);for(const[k,l]of[[INK,5],['#ff3d7f',2.6]]){X.strokeStyle=k;X.lineWidth=l*Math.max(u,.8);X.beginPath();X.arc(a,B,CU.R*q*1.7,0,TAU);X.stroke()}}X.restore();
 const z=Math.min(320*u,W*.72),x=W/2-z/2,Y=by-10*u;
 if(s.ph=='aim'){bar(x,Y,z,18*u,0);X.fillStyle='#8be28b';X.fillRect(x+z*(s.ez?.32:.42),Y,z*(s.ez?.36:.17),18*u);X.fillStyle='#2f9e44';X.fillRect(x+z*.54,Y,z*.03,18*u);if(s.chg){X.fillStyle='#ff5d8f';X.strokeStyle=INK;X.lineWidth=4*u;X.beginPath();X.roundRect(x+z*s.pw-6*u,Y-6*u,12*u,30*u,5*u);X.fill();X.stroke()}tx(s.chg?'¡Suelta en lo verde!':'Mantén Lanzar',W/2,Y-20*u,20*u,'#ffd23f')}
 if(s.ph=='go'&&!s.cur.t&&s.cur.x>CU.BK&&s.cur.on&&s.pred){bar(x,Y,z,16*u,s.swp,'#2ec4ff');tx(s.need?'¡Barre!':'¡Déjala!',W/2,Y-22*u,(s.need?28+3*Math.sin(T*14):20)*u,s.need?'#ffd23f':'#fff')}}

/* ---------- Vista 3D ---------- */
const C3={
 stone(D,col,par){const g=new THREE.Group();par.add(g);const p=(m,x,y,z,a,b,c)=>{m.position.set(x,y,z);m.scale.set(a,b,c);return m};p(D.mesh(D.G.ball,'#9aa1ba',g),0,.1,0,CU.R,.1,CU.R);p(D.mesh(D.cc1??=(()=>{const c=new THREE.CylinderGeometry(1,1,1,24);c.keep=1;return c})(),col,g,false),0,.19,0,.13,.025,.13);p(D.mesh(D.G.box,col,g),.02,.27,0,.2,.035,.05);p(D.mesh(D.G.box,col,g,false),-.07,.235,0,.04,.07,.045);return g},
 build(D,s){const L0=-9,L1=CU.HX+4.5,w=CU.ZW+.1,u=60,ice=D.tex(Math.round((L1-L0)*u),Math.round(w*2*u),(c,a,b)=>{const X=x=>(x-L0)*u,Y=z=>(z+w)*u;c.fillStyle='#eaf8ff';c.fillRect(0,0,a,b);c.strokeStyle='rgba(150,205,240,.5)';c.lineWidth=2;for(let i=0;i<90;i++){const x=i*337%a,y=i*193%b;c.beginPath();c.moveTo(x,y);c.lineTo(x+60,y-10);c.stroke()}for(const[r,k]of CRINGS){c.fillStyle=k;c.beginPath();c.arc(X(CU.HX),Y(0),r*u,0,TAU);c.fill()}c.fillStyle='rgba(51,32,79,.4)';c.fillRect(0,Y(0)-1.5,a,3);c.fillRect(X(CU.HX)-1.5,0,3,b);c.fillStyle='#ff4f64';for(const x of[CU.BK,CU.HOG])c.fillRect(X(x)-5,0,10,b);c.fillStyle=INK;c.fillRect(X(-.75),Y(-.35),15,27)});D.plane(L0,L1,-w,w,ice,.012);
  const SC=['#ff5d8f','#ffd23f','#2ec4ff','#6fdc6f'];for(const sd of[-1,1])for(let x=L0,i=0;x<L1;x+=3.4,i++){const b=D.mesh(D.G.box,SC[i%4],D.sc,false);b.scale.set(3.4,.32,.14);b.position.set(x+1.7,.16,sd*(w+.08))}
  const e=D.mesh(D.G.box,'#7a6de8',D.sc);e.scale.set(.3,1.5,13);e.position.set(L1+2,.75,0);const q=new THREE.Mesh(new THREE.PlaneGeometry(6,1.2),new THREE.MeshBasicMaterial({map:D.tex(640,128,c=>{c.fillStyle='#7a6de8';c.fillRect(0,0,640,128);c.font='88px "Dela Gothic One",sans-serif';c.textAlign='center';c.textBaseline='middle';c.lineJoin='round';c.lineWidth=16;c.strokeStyle=INK;c.strokeText('CURLING',320,68);c.fillStyle='#ffd23f';c.fillText('CURLING',320,68)})}));q.position.set(L1+1.83,.8,0);q.rotation.y=-PI/2;D.sc.add(q);for(let i=0;i<16;i++)D.pine(L1+4+(i%3)*1.5,0,-15+i*2,2.8+(i%4)*.6);
  this.p=[0,1].map(t=>Array.from({length:5},()=>this.stone(D,s.col[t],D.sc)));this.d=Array.from({length:30},()=>{const m=D.mesh(D.G.ball,new THREE.MeshBasicMaterial({color:'#ff5d8f'}),D.sc,false);m.castShadow=false;m.scale.set(.07,.012,.07);return m});this.r=D.mesh(new THREE.TorusGeometry(.32,.035,8,30),new THREE.MeshBasicMaterial({color:'#ff3d7f'}),D.sc,false);this.r.rotation.x=PI/2;this.r.castShadow=false},
 update(D,s){const n=[0,0],P=q=>{const m=this.p[q.t][n[q.t]++];if(!m)return;m.visible=true;m.position.set(q.x,.012,q.z);m.rotation.y=-(q.rot||0)};this.p.flat().forEach(m=>m.visible=false);s.st.forEach(q=>q.on&&P(q));if(/aim|ai|count|card/.test(s.ph)&&s.ctl)P({x:0,z:0,t:s.ctl.t});const on=s.ph=='aim';this.r.visible=on;if(on)this.r.position.set(s.land.x,.04,s.land.z);this.d.forEach((m,i)=>{const p=s.pth[i];m.visible=on&&!!p;if(p)m.position.set(p[0],.03,p[1])})}};

/* Club de curling del modo libre: dos casas, una a cada lado */
const CUX=7.4;
function cuField2D(c,s,px,py,band,S){band(-FW-.25,FW+.25,-FL-1,FL+1,'#e4f5ff');const el=(x,r,k)=>{c.fillStyle=k;c.beginPath();for(let i=0;i<48;i++){const q=i*TAU/48,a=x+Math.cos(q)*r,z=Math.sin(q)*r;c.lineTo(px(a,z),py(0,z))}c.fill()},ln=(p,k,w)=>{c.strokeStyle=k;c.lineWidth=S*w;path(c,p.map(([x,z])=>[px(x,z),py(0,z)]));c.stroke()};
 c.strokeStyle='rgba(150,200,240,.5)';c.lineWidth=S*.025;for(let i=0;i<34;i++){const x=((i*37)%100)/100*FL*2-FL,z=((i*53)%100)/100*FW*2-FW;c.beginPath();c.moveTo(px(x,z),py(0,z));c.lineTo(px(x+.8,z-.2),py(0,z-.2));c.stroke()}
 for(const d of[-1,1]){for(const[r,k]of CRINGS)el(d*CUX,r*1.35,k);ln([[d*3.6,-FW],[d*3.6,FW]],'#ff4f64',.08);ln([[d*CUX,-FW],[d*CUX,FW]],'rgba(51,32,79,.3)',.025)}ln([[-FL,0],[FL,0]],'rgba(51,32,79,.3)',.025);ln([[-FL,-FW],[FL,-FW],[FL,FW],[-FL,FW],[-FL,-FW]],'#2f6fe0',.07)}
function cuTex(c,w,h){const u=w/(2*FL+2.4),v=h/(2*FW+1),X=x=>(x+FL+1.2)*u,Y=z=>(z+FW+.5)*v;c.fillStyle='#eaf8ff';c.fillRect(0,0,w,h);for(const d of[-1,1]){for(const[r,k]of CRINGS){c.fillStyle=k;c.beginPath();c.ellipse(X(d*CUX),Y(0),r*1.35*u,r*1.35*v,0,0,TAU);c.fill()}c.fillStyle='#ff4f64';c.fillRect(X(d*3.6)-5,Y(-FW),10,2*FW*v)}c.fillStyle='rgba(51,32,79,.35)';c.fillRect(X(-FL),Y(0)-1.5,2*FL*u,3);c.strokeStyle='#2f6fe0';c.lineWidth=10;c.strokeRect(X(-FL),Y(-FW),2*FL*u,2*FW*v)}
