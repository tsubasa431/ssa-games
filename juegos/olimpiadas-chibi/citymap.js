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
 {k:'v-atl',t:'Compite en el estadio grande.',d:'ev'}];
const cmN=()=>Math.min(+oliS.m||0,CM.length),cmKey=i=>{const q=CM[i];if(!q)return null;if(q.k=='mine')return'h-'+myNat().id;return q.k=='h-jp'&&myNat().id=='jp'?'h-br':q.k},cmB=k=>k=='pic'?{k,x:CFL.x,z:CFL.z+1.9,w:1,h:3.2,d:0,n:'la llama olímpica'}:CB.find(b=>b.k==k),
 cmDone=(d,k)=>{const i=cmN(),q=CM[i];if(!q||q.d!=d||cmKey(i)!=k)return false;oliS.m=i+1;store.set('oli',oliS);const fin=i+1==CM.length;earn(fin?120:20);setTimeout(()=>{SND.play('win');say(fin?'¡Completaste el mapa de la ciudad! +120 monedas':'¡Estrella nueva! +20 monedas','#ffd23f',2.4,1)},500);return true};
/* camino por las calles, en cuadros de un paso */
const cmFree=(x,z)=>x>-24&&x<24&&z>-24.2&&z<30.6&&Math.hypot(x-CFL.x,z-CFL.z)>1.3&&!CB.some(b=>Math.abs(x-b.x)<b.w/2+.36&&z>b.z-b.d-.33&&z<b.z+.4),cmSee=(a,b)=>{const n=Math.ceil(Math.hypot(b[0]-a[0],b[1]-a[1])/.3);for(let i=0;i<=n;i++)if(!cmFree(lerp(a[0],b[0],i/n||0),lerp(a[1],b[1],i/n||0)))return false;return true};
let cmG=null;
function cityPath(x0,z0,x1,z1){const N=48,M=55,X=i=>-23.5+i,Z=j=>-23.8+j;cmG??=Array.from({length:N*M},(_,n)=>cmFree(X(n%N),Z(n/N|0)));const cell=(x,z)=>{let b=-1,d=1e9;for(let n=0;n<N*M;n++)if(cmG[n]){const q=Math.hypot(X(n%N)-x,Z(n/N|0)-z);if(q<d){d=q;b=n}}return b};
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
 s.held={};s.path=cityPath(s.me.x,s.me.z,clamp(x,-23.5,23.5),clamp(z,-23.8,30.2));if(s.path)burst(s.path.at(-1)[0],.05,s.path.at(-1)[1],6,['#ffd23f','#fff'],1.2)}
$('#c2').addEventListener('pointerdown',cityTap);

/* ---------- Mapa dibujado ---------- */
let mapHit=[];
const cmFace=(c,x,y,r)=>{c.fillStyle=INK;for(const s of[-1,1]){c.beginPath();c.ellipse(x+s*r*.42,y,r*.13,r*.2,0,0,TAU);c.fill()}c.strokeStyle=INK;c.lineWidth=r*.1;c.lineCap='round';c.beginPath();c.arc(x,y+r*.12,r*.2,.2,PI-.2);c.stroke();c.fillStyle='rgba(255,110,150,.55)';for(const s of[-1,1]){c.beginPath();c.ellipse(x+s*r*.72,y+r*.26,r*.16,r*.1,0,0,TAU);c.fill()}};
const CMP=[[140,215],[385,190],[625,235],[615,455],[375,480],[135,470],[150,715],[390,745],[625,720],[385,1010]];
function cityMap(){const c0=$('#cmap');if(!c0)return;const w=760,h=1090,c=c0.getContext('2d');c0.width=w;c0.height=h;const p=pen(c,5),n=cmN();mapHit=[];
 // mar, isla y barrios
 c.fillStyle='#38b6f0';c.fillRect(0,0,w,h);c.strokeStyle='rgba(255,255,255,.65)';c.lineWidth=5;c.lineCap='round';for(let i=0;i<34;i++){const x=(i*97)%w,y=(i*131)%h;c.beginPath();c.arc(x,y,9,PI*1.15,PI*1.85);c.arc(x+17,y,9,PI*1.15,PI*1.85);c.stroke()}
 const isl=(d,col,st)=>{c.beginPath();for(let a=0;a<=72;a++){const q=a*TAU/72,r=1+.022*Math.sin(q*7)+.014*Math.sin(q*11+1),x=Math.cos(q),y=Math.sin(q),e=Math.pow(Math.pow(Math.abs(x),5)+Math.pow(Math.abs(y),5),-.2);c.lineTo(w/2+x*e*r*(w/2-30-d),h/2+y*e*r*(h/2-30-d))}c.closePath();c.fillStyle=col;c.fill();if(st){c.strokeStyle=INK;c.lineWidth=7;c.stroke()}};isl(0,'#ffe2a0',1);isl(24,'#8fdd7f');
 for(const[x,y,a,b,k]of[[385,215,320,125,'#ffd9e8'],[380,470,320,120,'#cfe3ff'],[385,735,320,120,'#ffeab8'],[385,985,230,110,'#e3d6ff']]){c.fillStyle=k;c.beginPath();c.ellipse(x,y,a,b,0,0,TAU);c.fill()}
 // colinas y árboles con cara
 const hill=(x,y,r,k)=>{c.fillStyle=k;c.strokeStyle=INK;c.lineWidth=5;c.beginPath();c.ellipse(x,y,r,r*.95,0,PI,TAU);c.closePath();c.fill();c.stroke();cmFace(c,x,y-r*.42,r*.5)},tree=(x,y,k)=>{p.R(x-5,y-22,10,22,'#a8764a');p.E(x,y-40,25,24,k);cmFace(c,x,y-39,15)};
 hill(120,105,52,'#5cc46a');hill(208,98,38,'#7bd67a');hill(640,108,50,'#5cc46a');hill(135,985,62,'#7bd67a');hill(645,960,56,'#5cc46a');tree(262,330,'#ff9ecb');tree(500,345,'#5cc46a');tree(690,345,'#ff9ecb');tree(72,590,'#5cc46a');tree(255,600,'#ff9ecb');tree(505,600,'#ffb84d');tree(262,905,'#ffb84d');tree(520,885,'#ff9ecb');tree(560,1035,'#5cc46a');tree(205,1040,'#ff9ecb');
 // camino de una parada a otra
 const seg=(i,k,lw,dash)=>{const q=j=>CMP[clamp(j,0,9)],a=q(i-1),b=q(i),z=q(i-2),y=q(i+1),t=.17;c.setLineDash(dash||[]);c.strokeStyle=k;c.lineWidth=lw;c.beginPath();c.moveTo(a[0],a[1]+22);c.bezierCurveTo(a[0]+(b[0]-z[0])*t,a[1]+22+(b[1]-z[1])*t,b[0]-(y[0]-a[0])*t,b[1]+22-(y[1]-a[1])*t,b[0],b[1]+22);c.stroke();c.setLineDash([])};
 for(let i=1;i<10;i++)seg(i,INK,44);for(let i=1;i<10;i++)seg(i,'#f3d9a6',34);for(let i=1;i<10;i++)seg(i,i<=n?'#ff8a1f':'#fff',9,[2,20]);
 // paradas
 CMP.forEach(([x,y],i)=>{const k=cmKey(i),on=i==n,ok=i<n,b=cmB(k),bw=k=='pic'?70:i==9?230:150,bh=k=='pic'?130:bw*b.h/b.w,x0=x-bw/2,y0=y-bh;
  c.fillStyle='rgba(51,32,79,.2)';c.beginPath();c.ellipse(x,y+4,bw*.56,15,0,0,TAU);c.fill();c.save();
  if(k=='pic'){p.E(x,y,36,14,'#fff');p.P([x-9,y-4,x-6,y-62,x+6,y-62,x+9,y-4],'#fff');p.P([x-27,y-80,x+27,y-80,x+12,y-58,x-12,y-58],'#ffd23f');flame2(c,x,y-76,62,0)}else{if(!b.big)cmRoof(c,b,x0,x0+bw,y0,bw/b.w,5);c.drawImage(bImg(b),x0,y0,bw,bh)}c.restore();
  const r=on?30:24,Y=y+30;c.fillStyle=ok?'#ffd23f':on?'#ff5d8f':'#fff';c.strokeStyle=INK;c.lineWidth=6;c.beginPath();c.arc(x,Y,r,0,TAU);c.fill();c.stroke();if(ok){c.fillStyle=INK;star2(c,x,Y,r*.72)}else{c.fillStyle=on?'#fff':INK;c.font=`${r}px "Dela Gothic One",sans-serif`;c.textAlign='center';c.textBaseline='middle';c.fillText(i+1,x,Y+1)}mapHit.push([k,x0-14,y0-20,bw+28,bh+82])});
 // tu personaje, en la parada de ahora
 {const i=Math.min(n,9),[x,y]=CMP[i],t=document.createElement('canvas');t.width=t.height=240;portrait(t,myChar(),myNat(),'happy');const q=92,A=x>560?x-82:x+82,B=y+16;p.P([A-14,B+38,A+14,B+38,A,B+62],'#fff');c.fillStyle='#fff';c.strokeStyle=INK;c.lineWidth=6;c.beginPath();c.arc(A,B,q/2,0,TAU);c.fill();c.save();c.clip();c.drawImage(t,A-q/2,B-q/2,q,q);c.restore();c.beginPath();c.arc(A,B,q/2,0,TAU);c.stroke()}
 $('#cmt').textContent=n==CM.length?'¡Tienes todas las estrellas de la ciudad!':`Estrellas: ${n} de ${CM.length}. ${CM[n].t}`}
document.addEventListener('click',e=>{const c=e.target.closest?.('#cmap');if(!c)return;const r=c.getBoundingClientRect(),x=(e.clientX-r.left)/r.width*c.width,y=(e.clientY-r.top)/r.height*c.height;const q=mapHit.filter(([,a,b,w,h])=>x>a-6&&x<a+w+6&&y>b&&y<b+h).at(-1);if(q){SND.wake();SND.play('click');enterCity(q[0])}});
