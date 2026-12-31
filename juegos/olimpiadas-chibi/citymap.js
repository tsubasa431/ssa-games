'use strict';
/* Ciudad Olímpica: mapa dibujado, estrella que seguir con misiones y caminar tocando el suelo */
const CM=[
 {k:'mine',t:'Pide la llave de tu hotel.',d:'key'},
 {k:'pic',t:'Tómate una foto con la llama.',d:'pic'},
 {k:'r-0',t:'Come algo rico en el restaurante.',d:'eat'},
 {k:'v-alb',t:'Practica natación en la alberca.',d:'ev'},
 {k:'h-jp',t:'Visita a tus vecinos y pide su llave.',d:'key'},
 {k:'v-gim',t:'Practica gimnasia en el palacio.',d:'ev'},
 {k:'r-2',t:'Prueba el menú de otro restaurante.',d:'eat'},
 {k:'v-hoc',t:'Practica hockey en la arena.',d:'ev'},
 {k:'v-soc',t:'Juega un partido de soccer.',d:'ev'},
 {k:'v-atl',t:'Compite en el estadio grande.',d:'ev'},
 {k:'t-mus',t:'Visita el Museo Olímpico.',d:'tur'},
 {k:'t-rue',t:'Súbete a la rueda gigante.',d:'tur'}];
const cmOff=q=>q.d=='ev'&&(q.k=='v-soc'?['soccer']:PLACES.find(p=>'v-'+p.id==q.k).ev).every(e=>!evOn(e)),cmN=()=>{let n=Math.min(+oliS.m||0,CM.length);while(n<CM.length&&cmOff(CM[n]))n++;return n},cmKey=i=>{const q=CM[i];if(!q)return null;if(q.k=='mine')return'h-'+myNat().id;return q.k=='h-jp'&&myNat().id=='jp'?'h-br':q.k},cmB=k=>k=='pic'?{k,x:CFL.x,z:CFL.z+1.9,w:1,h:3.2,d:0,n:'la llama olímpica'}:CB.find(b=>b.k==k),
 cmDone=(d,k)=>{const i=cmN(),q=CM[i];if(!q||q.d!=d||cmKey(i)!=k)return false;oliS.m=i+1;store.set('oli',oliS);const fin=i+1==CM.length;earn(fin?120:20);setTimeout(()=>{SND.play('win');say(fin?'¡Completaste el mapa de la ciudad! +120 monedas':'¡Estrella nueva! +20 monedas','#ffd23f',2.4,1)},500);return true};
/* camino por las calles, en cuadros de un paso */
const cmFree=(x,z)=>x>-24&&x<24&&z>-24.2&&z<42.6&&Math.hypot(x-CFL.x,z-CFL.z)>1.3&&!CB.some(b=>Math.abs(x-b.x)<b.w/2+.36&&z>b.z-b.d-.33&&z<b.z+.4),cmSee=(a,b)=>{const n=Math.ceil(Math.hypot(b[0]-a[0],b[1]-a[1])/.3);for(let i=0;i<=n;i++)if(!cmFree(lerp(a[0],b[0],i/n||0),lerp(a[1],b[1],i/n||0)))return false;return true};
let cmG=null;
function cityPath(x0,z0,x1,z1){const N=48,M=67,X=i=>-23.5+i,Z=j=>-23.8+j;cmG??=Array.from({length:N*M},(_,n)=>cmFree(X(n%N),Z(n/N|0)));const cell=(x,z)=>{let b=-1,d=1e9;for(let n=0;n<N*M;n++)if(cmG[n]){const q=Math.hypot(X(n%N)-x,Z(n/N|0)-z);if(q<d){d=q;b=n}}return b};
 const A=cell(x0,z0),B=cell(x1,z1),from=new Int32Array(N*M).fill(-1),Q=[A];from[A]=A;for(let h=0;h<Q.length&&from[B]<0;h++){const n=Q[h],i=n%N,j=n/N|0;for(const[a,b]of[[1,0],[-1,0],[0,1],[0,-1]]){const u=i+a,v=j+b,m=v*N+u;if(u<0||v<0||u>=N||v>=M||!cmG[m]||from[m]>=0)continue;if(!cmSee([X(i),Z(j)],[X(u),Z(v)]))continue;from[m]=n;Q.push(m)}}
 if(from[B]<0)return null;const P=[];for(let n=B;n!=A;n=from[n])P.push([X(n%N),Z(n/N|0)]);P.push([X(A%N),Z(A/N|0)]);P.reverse();if(cmFree(x1,z1))P.push([x1,z1]);const o=[];let c=[x0,z0],i=0;while(i<P.length){let j=P.length-1;while(j>i&&!cmSee(c,P[j]))j--;o.push(P[j]);c=P[j];i=j+1}return o}
function cityGo(k){const s=G0.scene,b=cmB(k);if(!b||s?.room!='city')return;s.path=cityPath(s.me.x,s.me.z,b.x,k=='pic'?b.z:b.z+1);s.held={}}
const cityStar=()=>{const k=cmKey(cmN());if(k)cityGo(k);document.activeElement?.blur()};
/* mueve al personaje por el camino; devuelve la dirección o nada */
function cityAuto(s,dt){const P=s.path,m=s.me;if(!P)return;if(s.mv||s.held.L||s.held.R||s.held.Up||s.held.Dn){s.path=null;return}s.pt=(s.pt||0)+dt;if(!P.length||s.pt>30){s.path=null;s.pt=0;return}const[x,z]=P[0],dx=x-m.x,dz=z-m.z,l=Math.hypot(dx,dz);if(l<(P.length>1?.55:.3)){P.shift();s.pt=0;return cityAuto(s,0)}const v=P.length>1?1:Math.min(1,.35+l*.6);return[dx/l*v,dz/l*v]}
/* de la pantalla al suelo, o a la puerta del edificio que se toca */
function cityTap(e){const s=G0.scene;if(G0.state!='play'||G0.paused||s?.room!='city')return;const X0=e.clientX,Y0=e.clientY;let to=null;const S=s.S2,K=.6,d3=cfg.mode=='3d',V=d3&&new THREE.Vector3(),pj=(x,y,z)=>{if(d3){V.set(x,y,z).project(D3.cm);return[(V.x+1)/2*W,(1-V.y)/2*H,V.z]}return[(x-s.cam)*S+W*s.fx+(z-s.camZ)*S*.12,H*s.gy+(z-s.camZ)*S*K-y*S,0]};
 for(const b of[...CB].sort((p,q)=>q.z-p.z)){const p=pj(b.x-b.w/2,b.h,b.z),q=pj(b.x+b.w/2,0,b.z);if(p[2]<1&&q[2]<1&&X0>p[0]&&X0<q[0]&&Y0>p[1]&&Y0<q[1]&&(s.fd[b.k]??1)>.6){to=b.k;break}}
 if(to)return cityGo(to);let x,z;if(d3){const r=new THREE.Raycaster();r.setFromCamera(new THREE.Vector2(X0/W*2-1,1-Y0/H*2),D3.cm);const t=-r.ray.origin.y/r.ray.direction.y;if(!(t>0))return;x=r.ray.origin.x+r.ray.direction.x*t;z=r.ray.origin.z+r.ray.direction.z*t}else{z=s.camZ+(Y0-H*s.gy)/(S*K);x=s.cam+(X0-W*s.fx-(z-s.camZ)*S*.12)/S}
 s.held={};s.path=cityPath(s.me.x,s.me.z,clamp(x,-23.5,23.5),clamp(z,-23.8,42.2));if(s.path)burst(s.path.at(-1)[0],.05,s.path.at(-1)[1],6,['#ffd23f','#fff'],1.2)}
$('#c2').addEventListener('pointerdown',cityTap);

/* ---------- Mapa dibujado ---------- */
let mapHit=[];
const cmFace=(c,x,y,r)=>{c.fillStyle=INK;for(const s of[-1,1]){c.beginPath();c.ellipse(x+s*r*.42,y,r*.13,r*.2,0,0,TAU);c.fill()}c.strokeStyle=INK;c.lineWidth=r*.1;c.lineCap='round';c.beginPath();c.arc(x,y+r*.12,r*.2,.2,PI-.2);c.stroke();c.fillStyle='rgba(255,110,150,.55)';for(const s of[-1,1]){c.beginPath();c.ellipse(x+s*r*.72,y+r*.26,r*.16,r*.1,0,0,TAU);c.fill()}};
/* cada edificio en su sitio: ancho como la ciudad de verdad, o en filas de cuatro en el teléfono */
function cmPlan(up){const at={},put=(k,x,y,w)=>at[k]=[x,y,w];if(!up){for(const b of CB){const r=b.t=='tur'?5:b.t=='est'&&b.id!='soc'?0:b.t=='rest'?2:b.id=='soc'||b.z>20?4:b.z<0?1:3;put(b.k,800+b.x*(r==0?36:35),[230,430,632,834,1036,1270][r],b.big?(b.id=='soc'?200:236):b.t=='rest'||b.t=='tur'?164:b.t=='est'?146:112)}put('pic',800,632,84);return{at,w:1600,h:1385,rows:[230,430,632,834,1036,1270]}}
 const rows=[];let y=226;const row=(L,xs,ws)=>{L.forEach((k,i)=>put(k,xs[i],y,ws[i]||ws[0]));rows.push(y);y+=214},Q=[110,293,467,650],H=CB.filter(b=>b.t=='hot').map(b=>b.k),h=()=>row(H.splice(0,4),Q,[116]);row(['v-alb','v-atl','v-gim'],[125,380,635],[150,226,150]);row(['v-cur','v-vel','v-hoc','v-hie'],Q,[148]);h();h();row(['r-0','r-1','pic','r-2','r-3'],[96,240,380,520,664],[134,134,80,134,134]);h();h();row(['v-soc'],[380],[230]);h();h();row(['t-mus','t-acu','t-rue'],[130,380,630],[165]);row(['t-zoo','t-mir'],[245,515],[165]);return{at,w:760,h:y-90,rows}}
let cmUp=null;
function cityMap(){const c0=$('#cmap');if(!c0)return;cmUp=innerWidth<700;const{at,w,h,rows}=cmPlan(cmUp),c=c0.getContext('2d');c0.width=w;c0.height=h;c0.style.aspectRatio=w+'/'+h;const p=pen(c,5),n=cmN();mapHit=[];c.lineJoin='round';
 // mar e isla
 c.fillStyle='#38b6f0';c.fillRect(0,0,w,h);c.strokeStyle='rgba(255,255,255,.65)';c.lineWidth=5;c.lineCap='round';for(let i=0;i<60;i++){const x=(i*197)%w,y=(i*331)%h;c.beginPath();c.arc(x,y,9,PI*1.15,PI*1.85);c.arc(x+17,y,9,PI*1.15,PI*1.85);c.stroke()}
 const isl=(d,col,st)=>{c.beginPath();for(let a=0;a<=120;a++){const q=a*TAU/120,r=1+.006*Math.sin(q*9)+.005*Math.sin(q*14+1),x=Math.cos(q),y=Math.sin(q),e=Math.pow(Math.pow(Math.abs(x),9)+Math.pow(Math.abs(y),9),-1/9);c.lineTo(w/2+x*e*r*(w/2-12-d),h/2+y*e*r*(h/2-14-d))}c.closePath();c.fillStyle=col;c.fill();if(st){c.strokeStyle=INK;c.lineWidth=7;c.stroke()}};isl(0,'#ffe2a0',1);isl(15,'#8fdd7f');
 const G=['#cfe3ff','#ffd9e8','#ffeab8','#d3f5dc','#e3d6ff'];rows.forEach((y,i)=>{c.fillStyle=G[i%5];c.beginPath();c.ellipse(w/2,y-46,w*.45,84,0,0,TAU);c.fill()});
 // árboles con cara entre las filas
 const tree=(x,y,k)=>{p.R(x-4,y-20,8,20,'#a8764a');p.E(x,y-34,20,19,k);cmFace(c,x,y-33,12)};if(!cmUp)for(const[y,L]of[[430,[730,800,870]],[632,[305,690,910,1295]],[834,[730,800,870]]])for(const x of L)tree(x,y,x%3?'#ff9ecb':'#5cc46a');else for(const x of[70,170,590,690])tree(x,rows[7]-6,x%20?'#ff9ecb':'#5cc46a');
 // camino que da la vuelta a toda la ciudad
 for(const[k,l,d]of[[INK,40],['#f3d9a6',30],['#fff',6,[2,20]]]){c.setLineDash(d||[]);c.strokeStyle=k;c.lineWidth=l;c.beginPath();rows.forEach((y,i)=>{const a=i%2?w-48:48,b=w-a;if(!i)c.moveTo(a,y+20);c.lineTo(b,y+20);if(rows[i+1])c.lineTo(b,rows[i+1]+20)});c.stroke()}c.setLineDash([]);
 // edificios con su nombre
 const F=(t,x,y,z,k,m)=>{c.fillStyle=k;c.font=`${z}px "Dela Gothic One",sans-serif`;c.textAlign='center';c.textBaseline='middle';c.fillText(t,x,y,m)},mis={};CM.forEach((_,i)=>mis[cmKey(i)]=i);
 for(const[k,[x,y,bw]]of Object.entries(at)){const b=cmB(k),bh=k=='pic'?bw*1.7:bw*b.h/b.w,x0=x-bw/2,y0=y-bh,hot=b.t=='hot',nm=hot?tripOf(b.id).nat.name:k=='pic'?'Llama olímpica':b.n;
  c.fillStyle='rgba(51,32,79,.2)';c.beginPath();c.ellipse(x,y+3,bw*.55,12,0,0,TAU);c.fill();c.save();
  if(k=='pic'){p.E(x,y,36,14,'#fff');p.P([x-9,y-4,x-6,y-62,x+6,y-62,x+9,y-4],'#fff');p.P([x-27,y-80,x+27,y-80,x+12,y-58,x-12,y-58],'#ffd23f');flame2(c,x,y-76,62,0)}else{if(!b.big&&!b.noroof)cmRoof(c,b,x0,x0+bw,y0,bw/b.w,5);c.drawImage(bImg(b),x0,y0,bw,bh)}c.restore();
  const z=cmUp?20:21,lw=Math.min(cmUp?(b.t=='rest'||k=='pic'?142:176):b.t=='est'||b.t=='tur'?190:150,bw+40);c.fillStyle='#fff';c.strokeStyle=INK;c.lineWidth=4;c.beginPath();c.roundRect(x-lw/2,y+3,lw,34,12);c.fill();c.stroke();
  if(hot){flag(c,b.id,x-lw/2+8,y+9,33,22);c.strokeStyle=INK;c.lineWidth=2;c.strokeRect(x-lw/2+8,y+9,33,22);F(nm,x+20,y+21,z,INK,lw-56)}else F(nm,x,y+21,z,INK,lw-16);
  const i=mis[k];if(i!=null){const ok=i<n,on=i==n,r=on?27:21,X=x0-2,Y=k=='pic'?y-60:y0+(b.big?26:2);c.fillStyle=ok?'#ffd23f':on?'#ff5d8f':'#fff';c.strokeStyle=INK;c.lineWidth=5;c.beginPath();c.arc(X,Y,r,0,TAU);c.fill();c.stroke();if(ok){c.fillStyle=INK;star2(c,X,Y,r*.7)}else F(i+1,X,Y+1,r,on?'#fff':INK)}
  else if(hot&&oliHas('h',b.id)){c.fillStyle='#ffd23f';c.strokeStyle=INK;c.lineWidth=4;c.beginPath();c.arc(x0,y0+2,17,0,TAU);c.fill();c.stroke();c.fillStyle=INK;star2(c,x0,y0+2,11)}
  mapHit.push([k,x-lw/2,y0-26,lw,bh+64])}
 // tu personaje, en la parada de ahora
 {const i=Math.min(n,CM.length-1),[x,y,bw]=at[cmKey(i)],b0=cmB(cmKey(i)),t=document.createElement('canvas');t.width=t.height=240;portrait(t,myChar(),myNat(),'happy');const q=78,A=clamp(x+bw/2-6,56,w-56),B=Math.max(46,y-(b0?.k=='pic'?84:bw*b0.h/b0.w)-22);p.P([A-13,B+32,A+13,B+32,A-4,B+56],'#fff');c.fillStyle='#fff';c.strokeStyle=INK;c.lineWidth=6;c.beginPath();c.arc(A,B,q/2,0,TAU);c.fill();c.save();c.clip();c.drawImage(t,A-q/2,B-q/2,q,q);c.restore();c.beginPath();c.arc(A,B,q/2,0,TAU);c.stroke()}
 $('#cmt').textContent=n==CM.length?'¡Tienes todas las estrellas de la ciudad!':`Estrellas: ${n} de ${CM.length}. ${CM[n].t}`}
addEventListener('resize',()=>{if(G0.state=='free'&&cmUp!==innerWidth<700)cityMap()});
/* un toque en el mapa entra directo al lugar */
const cityIn=k=>{SND.wake();SND.play('click');k=='pic'?enterCity():cityOpen(k)};
document.addEventListener('click',e=>{const c=e.target.closest?.('#cmap');if(!c)return;const r=c.getBoundingClientRect(),b=c.clientLeft,x=(e.clientX-r.left-b)/c.clientWidth*c.width,y=(e.clientY-r.top-b)/c.clientHeight*c.height;const q=mapHit.find(([,a,b,w,h])=>x>a&&x<a+w&&y>b&&y<b+h);if(q)cityIn(q[0])});
/* entra al pueblo en 3D, en la puerta de tu hotel; al salir vuelve el modo de dibujo de antes */
function freeIn(){if(cfg.mode!='3d'&&!G0.no3d){const m=cfg.mode;setMode('3d');if(cfg.mode=='3d'||G0.want3d)G0.m0=m}enterCity('h-'+myNat().id)}
