// Lugares para vivir la experiencia: recepción grande donde pides o armas algo, atracción, escalera y piso de arriba.
const EXP={};
/* un helado de verdad: base, sabores y adorno */
const SAB=[['Fresa','#ffa8c4'],['Menta','#a8e8cc'],['Vainilla','#fff0b8'],['Uva','#cdb4ff'],['Chocolate','#a8785a'],['Chicle','#a9d8ff']],TOP6=['#ff6f9d','#ffd23f','#6fc3ff','#8fdc8f','#ffffff','#b98cff'];
const chis3=(a,x,y,z,r,n=9)=>_ra(n,i=>{const t=i*2.4,u=.35+(i%4)*.24;a('soft',TOP6[i%6],x+Math.sin(t)*r*Math.cos(u)*1.02,y+Math.sin(u)*r,z+Math.cos(t)*r*Math.cos(u)*1.02,[.36,.13,.13],[0,t,i])});
/* fin: come (en la mesa), lleva (puesto), suelta (sale volando o revienta), toca (canción) */
function creaExp(id,o){EXP[id]=o;const R=CUARTO[id];CUARTO[id+'b']={...R,n:o.alto||R.n+': arriba',k:0};}
const obra3=(U,id,sel)=>{const q=new U.Fig();q.w=.045;const a=(k,c,x,y,z,s,r)=>q.add(k,c,[x,y,z],typeof s==='number'?[s,s,s]:s,r);EXP[id].arma(a,sel,(x,y,z,k)=>dos3(q,x,y,z,k));return U.malla(q)};
/* chispas de colores que saltan y caen */
const estalla3=(U,D,x,y,z,C,n=34)=>{const T=U.T,G=new T.Group(),g=new T.BoxGeometry(.42,.42,.12),L=[];for(let i=0;i<n;i++){const m=new T.Mesh(g,new T.MeshBasicMaterial({color:C[i%C.length]})),t=i*2.4;m.position.set(x,y,z);G.add(m);L.push([m,Math.sin(t)*(2+i%5),6+i%7*1.3,Math.cos(t)*(1.4+i%4)])}D.G.add(G);D.chi=(D.chi||[]).concat({G,L,t:0})};
const chispas3=(D,d)=>{if(!D.chi?.length)return;D.chi=D.chi.filter(c=>{c.t+=d;for(const[m,a,b,e]of c.L){m.position.x+=a*d;m.position.z+=e*d;m.position.y=Math.max(.1,m.position.y+(b-c.t*17)*d);m.rotation.x+=d*7;m.rotation.y+=d*5}if(c.t<2.6)return true;D.G.remove(c.G);tira(c.G);return false})};
async function recibo3(U,id,S){
 const k='d-'+id;if(U.mundos[k])return U.mundos[k];
 const X=EXP[id],R=CUARTO[id],D=base(U,k),{g,G}=D,W=R.p,dt=/^l\d/.test(id)?+id.slice(1):-1,e=(q,cc,x,y,z,s,r)=>g.add(q,cc,[x,y,z],typeof s==='number'?[s,s,s]:s,r),A=R.t,B=X.c||'#ffffff';
 D.den=id;D.n=R.n;D.cielo=shade(W,-.06);D.li=[12.6,-4.9,6.6];D.cen=[0,0];D.nubes.forEach(m=>G.remove(m));D.nubes=[];D.ini=[-5.2,4.6];
 const mue=(m,x,z,ps,n,q,o={})=>{const w=new U.Fig(),z0=o.k||1;w.w=.05;m((k,c,a,y,b,s,r)=>w.add(k,c,[a*z0,y*z0,b*z0],(typeof s==='number'?[s,s,s]:s).map(v=>v*z0),r),(a,y,b,k)=>dos3(w,a*z0,y*z0,b*z0,k*z0));const h=U.malla(w);h.position.set(x,0,z);G.add(h);if(o.t)D.tapa(x-o.t[0],z-o.t[1],x+o.t[0],z+o.t[1]);if(n)D.sitio('m'+D.ps.length,n,ps[0],ps[1],{m:h,pr:2.1,c:[x,z,(o.t?.[0]||2)+.3],...q});return h};
 /* paredes, piso y techo */
 const[s1,s2]=CASA3[id].suelo||[R.s,shade(R.s,.4)];for(let q=0;q<14;q++)for(let r=0;r<8;r++)D.plano((q+r)%2?s2:s1,-13+q*2,-7+r*2,2,2,.02);
 e('soft',W,0,5.5,-7.4,[28,11.6,.8]);g.liso(()=>_ra(13,q=>e('soft',shade(W,.4),-12+q*2,6.2,-6.98,[.7,9.4,.06])));for(const s of[-1,1])e('soft',shade(W,-.05),s*13.8,5.5,0,[.8,11.6,15.6]);e('soft','#ffffff',0,.5,-6.9,[27,1,.4]);e('soft','#ffffff',0,11.1,-6.9,[27.4,.6,.6]);
 if(dt>=0){TEM3[dt].techo(e);TEM3[dt].izq(lado(e,-1,1.4,6.4));TEM3[dt].der(lado(e,1,-1,6.6))}else{X.techo?.(e);X.izq?.(lado(e,-1,1.4,6.4));X.der?.(lado(e,1,-1,6.4))}
 /* puerta doble a la calle */
 e('soft','#ffffff',-10.8,3.3,-6.8,[4.4,6.6,.6]);e('dome',A,-10.8,6.4,-6.7,[4.6,2.3,.9]);for(const s of[-1,1]){e('soft','#c9f0f7',-10.8+s*.95,3,-6.5,[1.75,5.7,.4]);e('soft',ORO,-10.8+s*.3,3,-6.2,[.18,1.8,.2])}e('cyl',A,-10.8,.08,-4,[4,.12,2.4]);D.sitio('salir','Salida',-10.8,-3.6,{pr:1.9,c:[-10.8,-6,2.4]});
 /* balcón y escalera */
 e('soft','#ffffff',-1.5,6.5,-6,[13.4,.7,2.2]);e('soft',A,-1.5,6.15,-5,[13.4,.3,.3]);_ra(14,q=>e('cyl','#ffffff',-7.8+q*.95,7.4,-5.1,[.2,1.4,.2]));e('soft',A,-1.5,8.1,-5.1,[13.4,.28,.42]);
 _ra(9,q=>{const h=(q+1)*.74;e('soft',q%2?shade(A,.45):'#ffffff',12.9-q*.86,h/2,-5.9,[.95,h,2.3]);e('soft',A,12.9-q*.86,h+.02,-5.9,[1,.2,2.4]);if(q%2){e('cyl','#ffffff',12.9-q*.86,h+.8,-4.9,[.2,1.6,.2]);e('sph',ORO,12.9-q*.86,h+1.7,-4.9,.45)}});D.sitio('sube','Escalera',11,-2.9,{pr:2,q:'piso',a:id+'b',c:[9.6,-5.4,3.4]});
 X.arriba?.(e,(x,y,z,k)=>dos3(g,x,y,z,k));X.tras?.(e,(x,y,z,k)=>dos3(g,x,y,z,k));
 /* mostrador donde se arma */
 const mo=mue((q,d)=>{q('soft',shade(A,-.03),0,1.45,0,[8.8,2.9,2]);q('soft','#ffffff',0,3,0,[9.3,.42,2.5]);q('soft',ORO,0,2.62,1.02,[8.8,.2,.15]);q('cyl','#ffffff',0,3.3,.3,[2.9,.22,2]);q('cyl',ORO,0,3.22,.3,[3.1,.16,2.2]);X.mostr?.(q,d)},-1.5,-2.9,[-1.5,.2],X.puesto,{q:'pide',pr:2.5},{t:[4.8,1.4]});
 D.obra={x:-1.5,y:3.4,z:-2.6,m:null};D.cartel=D.letrero(X.letra,shade(A,-.14),-1.5,6.5,-4.6,.74);
 D.plano(ORO,-1.5,3.4,5,7.6,.05);D.plano(shade(A,.15),-1.5,3.4,4.4,7.6,.07);
 const quien=X.quien||(R.k?quien3(R.k).ch:ANIME.find(a=>a.i===dt)?.ch),nom=X.nom||R.k||ANIME.find(a=>a.i===dt)?.n;if(quien){const p=await U.gente(quien,{mood:'feliz'},G);p.position.set(1.2,2,-4.9);p.alto=2;D.gente.push(p)}D.quien=nom;
 if(X.vis){const p=await U.gente(quien3(X.vis).ch,{mood:'feliz'},G);p.position.set(X.vx??2.6,6.8,-6);p.scale.multiplyScalar(.8);(D.giran=D.giran||[]).push(p)}
 if(X.centro)X.centro(D,U,(x,y,z,f,m)=>cuel(D,U,x,y,z,f,m));
 /* donde se disfruta y la atracción */
 const u=X.uso;mue(u.f,u.x,u.z,u.ps,u.n,{q:u.q||'disfruta',txt:u.txt,yy:u.yy,en:u.q?undefined:u.en,pl:u.pl,b:u.b,r:u.r},{t:u.t,k:u.k});
 const w=X.ex;mue(w.f,w.x,w.z,w.ps,w.n,{txt:w.txt,b:w.b,q:w.q,r:w.r,en:w.en},{t:w.t,k:w.k});
 return D.fin()}
/* ---------- Heladería de Zoe ---------- */
creaExp('a0',{alto:'Heladería de Zoe: salón de arriba',puesto:'Arma tu helado',letra:'HELADOS',vis:'Lía',c:'#ffb3cf',hola:'¡Hola! Ven al mostrador y arma tu helado.',listo:'¡Aquí tienes tu helado!',toma:'Tomar mi helado',fin:'come',sin:'Esta mesa espera tu helado. Pídelo en el mostrador.',
 pasos:[['¿Dónde lo quieres?',[['Cono','#f2c08c'],['Copa','#bfe9ff'],['Waffle','#ffd9a0'],['Vaso','#ffb3d4']]],['Primera bola',SAB],['Segunda bola',SAB],['¿Y encima?',[['Chispas','#ff9ecb'],['Cereza','#ff6f7f'],['Chocolate','#a8785a'],['Galleta','#e8b48a'],['Estrella','#ffd23f'],['Orejitas','#ffffff']]]],
 arma(a,[b,s1,s2,t],d){
  if(b===0){a('cone','#f2c08c',0,.95,0,[1.7,2.1,1.7],[Math.PI,0,0]);_ra(3,i=>a('fat','#dca670',0,.65+i*.42,0,[.75+i*.36,.75+i*.36,.3],[PI2,0,0]))}
  if(b===1){a('cyl','#bfe9ff',0,.12,0,[1.5,.2,1.5]);a('cyl','#bfe9ff',0,.6,0,[.3,.9,.3]);a('cone','#d8f4ff',0,1.35,0,[2.6,1.3,2.6],[Math.PI,0,0]);a('fat','#ffffff',0,1.9,0,[2.6,2.6,.5],[PI2,0,0])}
  if(b===2){a('cyl','#ffd9a0',0,1.2,-.2,[2.9,.5,2.9],[PI2,0,0]);_ra(3,i=>{a('soft','#e8b06a',-.7+i*.7,1.2,.1,[.14,2.4,.14]);a('soft','#e8b06a',0,.5+i*.7,.1,[2.4,.14,.14])})}
  if(b===3){a('cyl','#ffb3d4',0,.95,0,[1.9,1.9,1.9]);_ra(6,i=>a('soft','#ffffff',Math.sin(i*1.047)*.95,.95,Math.cos(i*1.047)*.95,[.3,1.8,.1],[0,i*1.047,0]))}
  if(s1!=null){a('sph',SAB[s1][1],0,2.35,.1,[2,1.8,2]);_ra(6,i=>a('sph',SAB[s1][1],Math.sin(i*1.047)*.8,1.85,.1+Math.cos(i*1.047)*.8,[.7,.55,.7]));d(0,2.4,1.12,.75)}
  if(s2!=null)a('sph',SAB[s2][1],0,3.6,.05,[1.7,1.6,1.7]);
  if(t===0)chis3(a,0,3.6,.05,.85,14);if(t===1){a('sph','#ff6f7f',0,4.55,.05,.75);a('cyl','#7bbf8a',.15,5.05,.05,[.1,.7,.1],[0,0,-.3])}if(t===2){a('dome','#a8785a',0,3.75,.05,[1.8,1.4,1.8]);_ra(5,i=>a('sph','#a8785a',Math.sin(i*1.25)*.75,3.6,.05+Math.cos(i*1.25)*.75,[.45,.8,.45]))}if(t===3){a('cyl','#e8b48a',.6,4.3,.05,[1.4,.3,1.4],[PI2,0,-.3]);_ra(4,i=>a('sph','#8a5a4a',.35+i%2*.5,4.1+(i>>1)*.45,.25,.2))}if(t===4)a('star','#ffd23f',0,4.8,.05,[1.4,1.4,1]);if(t===5)for(const s of[-1,1]){a('sph','#ffffff',s*.4,4.8,.05,[.45,1.5,.4],[0,0,-s*.2]);a('sph','#ffb7d0',s*.4,4.8,.22,[.22,1,.2],[0,0,-s*.2])}},
 techo(e){e('soft','#ffb3cf',0,10.9,-6.5,[27,.9,1]);GOTA(e,'#ffb3cf',-13,13,10.6,-6.4,24)},
 izq(l){l('soft','#5c7f9a',0,0,0,[5.6,4.6,.3]);_ra(3,i=>{l('cone','#f2c08c',-1.8+i*1.8,-.6,.35,[.8,1.4,.3],[Math.PI,0,0]);l('sph',SAB[i*2%6][1],-1.8+i*1.8,.5,.35,[1.2,1.1,.3])})},
 der(r){r('sph','#ffb3cf',0,1.2,.1,[3.4,3,.6]);r('sph','#a8e8cc',-1.3,-.4,.1,[2.8,2.5,.6]);r('sph','#fff0b8',1.3,-.4,.1,[2.8,2.5,.6]);r('cone','#f2c08c',0,-2.8,.1,[3.8,3.6,.6],[Math.PI,0,0]);dos3b(r,0,1.3,.45,.8)},
 tras(e){e('soft','#ffffff',-1.5,3.4,-6.7,[11.8,4.6,.5]);_ra(2,r=>{e('soft','#ffc2da',-1.5,3.3+r*1.6,-6.2,[11.4,.25,1]);_ra(9,q=>{const x=-6.4+q*1.22;if(r){e('cone','#f2c08c',x,5.35,-6.1,[.6,1,.6],[Math.PI,0,0]);e('sph',SAB[q%6][1],x,5.95,-6.1,.8)}else{e('cyl','#e9faff',x,4.05,-6.1,[.85,1.2,.85]);e('cyl',SAB[(q*5+1)%6][1],x,3.85,-6.1,[.88,.75,.88])}})})},
 arriba(e){for(const x of[-5.6,-1.6]){e('cyl','#ffffff',x,8,-6,[1.8,.25,1.5]);e('cyl','#ffb3cf',x,7.4,-6,[.3,1.1,.3]);e('cone','#f2c08c',x,8.5,-6,[.5,.8,.5],[Math.PI,0,0]);e('sph',SAB[x<-3?1:3][1],x,9.1,-6,.85)}for(const x of[-7.4,-3.6,.4])e('cyl','#a9dcf5',x,7.4,-6,[1,1.1,1])},
 mostr(q,d){_ra(8,i=>q('soft',i%2?'#ffffff':'#ffb3cf',-3.85+i*1.1,1.4,1.03,[1.08,2.3,.12]));q('soft','#ffffff',-3.2,3.6,.3,[2.4,.9,1.7]);_ra(3,i=>q('sph',SAB[i][1],-4+i*.8,4.1,.4,[.85,.8,1.2]));q('cyl','#e9faff',3.1,3.9,.2,[.9,1.4,.9]);chis3(q,3.1,3.6,.2,.4,8);q('cyl','#ff9ecb',3.1,4.7,.2,[1,.2,1]);q('cyl','#f2c08c',4,3.8,.1,[.6,1.1,.6]);q('cone','#f2c08c',4,4.6,.1,[.7,1,.7],[Math.PI,0,0])},
 centro(D,U,cu){cu(6.2,8.8,1,a=>{a('cyl',ORO,0,1.6,0,[.14,2.4,.14]);a('fat',ORO,0,.4,0,[4.2,4.2,1],[PI2,0,0]);_ra(6,i=>{const x=Math.sin(i*1.047)*2.1,z=Math.cos(i*1.047)*2.1;a('cone','#f2c08c',x,-.9,z,[.9,1.5,.9],[Math.PI,0,0]);a('sph',SAB[i][1],x,.1,z,1.3)})},(h,n)=>h.rotation.y=n*.35)},
 uso:{n:'Mesa para comer',b:'Sentarme a comer',r:'¡Ñam, ñam! El mejor helado del pueblo.',x:9.4,z:2.6,ps:[5.9,3.4],t:[2.6,1.5],en:[7.2,.6,2.8],pl:[9.3,2.75,2.9],f(e){e('cyl','#ffffff',0,2.3,0,[3.4,.35,2.8]);e('cyl','#ff9ecb',0,1.2,0,[.5,2.2,.5]);e('cyl','#ffffff',0,.2,0,[2,.3,1.8]);for(const s of[-1,1]){e('cyl','#f2c08c',s*2.3,.55,0,[.9,1.1,.9]);e('cyl',s<0?'#ffb3cf':'#a8e8cc',s*2.3,1.2,0,[1.7,.4,1.6])}e('cyl','#ffffff',0,4.6,-1,[.2,4.6,.2]);_ra(8,i=>e('soft',i%2?'#ffffff':'#ffb3cf',-2.1+i*.6,6.9-Math.abs(i-3.5)*.2,-.6,[.62,.35,3]))}},
 ex:{n:'Piscina de chispas',txt:'¡Está llena de chispas de colores!',b:'¡Lanzarme!',q:'nada',r:'¡Yujuuu! Te quedaron chispas hasta en el pelo.',x:-9.2,z:1.9,ps:[-5.4,2.4],t:[3.2,2.1],en:[-9.2,.2,2],f(e){e('soft','#ff9ecb',0,.75,0,[6.6,1.5,4.4]);e('soft','#ffffff',0,1.5,0,[6.9,.3,4.7]);e('soft','#ffe3ef',0,1.55,0,[5.8,.3,3.7]);_ra(70,i=>e('soft',TOP6[i%6],-2.7+(i*.6180)%1*5.4,1.72+(i%3)*.1,-1.7+(i*.7548)%1*3.4,[.55,.2,.2],[0,i,(i%3-1)*.4]));e('sph','#ffd23f',2.6,2.1,-1.2,1.3);e('sph','#ffffff',-2.5,2.1,-1.2,1.2);for(const s of[-1,1])e('star','#ffd23f',s*2.4,.8,2.25,[1,1,.4])}}});
const tinta3=c=>{const n=parseInt(c.slice(1),16);return((n>>16)*.3+(n>>8&255)*.59+(n&255)*.11)<140?'#ffffff':'#1b1b2f'};
