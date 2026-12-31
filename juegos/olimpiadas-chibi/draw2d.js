'use strict';
/* Modo 2D: dibujo anime en canvas */
const path=(c,p,close)=>{c.beginPath();p.forEach((q,i)=>i?c.lineTo(q[0],q[1]):c.moveTo(q[0],q[1]));close&&c.closePath()};
const wrap=a=>Math.atan2(Math.sin(a),Math.cos(a));

/* Rostro: unidades de radio de cabeza, al = hacia dónde mira (0 = al frente) */
function drawFace(c,ch,ex,al){
 const at=(az,el)=>[Math.sin(al+az)*Math.cos(el),-Math.sin(el)],vis=az=>Math.cos(al+az);
 c.lineCap='round';c.lineJoin='round';
 for(const s of[-1,1]){
  let w=vis(s*.74);if(w>.1){const[x,y]=at(s*.74,-.42);c.fillStyle=ch.eyes=='nina'?'rgba(255,90,120,.42)':'rgba(255,90,120,.18)';c.beginPath();c.ellipse(x,y,.15*w,.075,0,0,TAU);c.fill()}
  w=vis(s*.43);if(w<.12)continue;const[x,y]=at(s*.43,-.13);
  c.save();c.translate(x,y);c.scale(Math.min(1,w+.12),1);c.strokeStyle=INK;c.lineWidth=.07;
  if(ex=='happy'||ex=='blink'){c.beginPath();ex=='happy'?c.arc(0,.08,.17,PI*1.1,PI*1.9):c.arc(0,-.08,.17,PI*.15,PI*.85);c.stroke()}
  else if(ex=='sad'){c.beginPath();c.moveTo(-s*-.14,-.13);c.lineTo(-s*.14,0);c.lineTo(-s*-.14,.13);c.stroke();c.fillStyle='#5fd0ff';c.beginPath();c.ellipse(s*.12,.27,.055,.1,0,0,TAU);c.fill()}
  else if(ch.eyes!='nina'){ // ojos de niño: párpado recto, sin pestañas, iris más pequeño y ceja gruesa
   const g=c.createLinearGradient(0,-.16,0,.2);g.addColorStop(0,INK);g.addColorStop(.45,ch.eye);g.addColorStop(1,ch.eye);
   c.fillStyle='#fff';c.beginPath();c.moveTo(-s*.18,-.08);c.lineTo(s*.2,-.15);c.quadraticCurveTo(s*.22,.1,s*.09,.19);c.quadraticCurveTo(-s*.06,.23,-s*.13,.13);c.closePath();c.fill();
   c.save();c.clip();c.fillStyle=g;c.beginPath();c.ellipse(0,.02,.125,.18,0,0,TAU);c.fill();c.fillStyle=INK;c.beginPath();c.ellipse(0,.02,.055,.09,0,0,TAU);c.fill();c.restore();
   c.fillStyle='#fff';c.beginPath();c.ellipse(-.045,-.045,.04,.045,0,0,TAU);c.fill();
   if(ex=='super'){c.beginPath();for(let i=0;i<8;i++){const q=i*PI/4,l=i%2?.03:.1;c.lineTo(Math.cos(q)*l,.02+Math.sin(q)*l)}c.fill()}
   c.lineWidth=.085;c.beginPath();c.moveTo(-s*.2,-.075);c.lineTo(s*.21,-.155);c.stroke();
   c.lineWidth=.035;c.beginPath();c.moveTo(-s*.06,.215);c.lineTo(s*.09,.2);c.stroke();
   const d=ex=='run'||ex=='super'?.07:0;c.lineWidth=.1;c.beginPath();c.moveTo(-s*.17,-.25+d);c.lineTo(s*.2,-.31-d*.3);c.stroke()}
  else{
   const g=c.createLinearGradient(0,-.26,0,.26);g.addColorStop(0,INK);g.addColorStop(.42,ch.eye);g.addColorStop(1,ch.lite);
   c.fillStyle='#fff';c.beginPath();c.ellipse(0,0,.2,.27,0,0,TAU);c.fill();
   c.save();c.clip();c.fillStyle=g;c.beginPath();c.ellipse(-s*.015,.015,.165,.25,0,0,TAU);c.fill();
   c.fillStyle=INK;c.beginPath();c.ellipse(-s*.015,0,.07,.12,0,0,TAU);c.fill();c.restore();
   c.fillStyle='#fff';c.beginPath();c.ellipse(-.06,-.11,.065,.08,0,0,TAU);c.ellipse(.07,.12,.035,.04,0,0,TAU);c.fill();
   if(ex=='super'){c.beginPath();for(let i=0;i<8;i++){const q=i*PI/4,l=i%2?.035:.12;c.lineTo(Math.cos(q)*l,Math.sin(q)*l)}c.fill()}
   c.lineWidth=.085;c.beginPath();c.moveTo(-.2,-.1);c.quadraticCurveTo(0,-.38,.2,-.1);c.stroke();
   c.lineWidth=.05;c.beginPath();c.moveTo(s*.19,-.13);c.lineTo(s*.27,-.2);c.stroke();
   if(ex=='run'||ex=='super'){c.lineWidth=.06;c.beginPath();c.moveTo(-s*.18,-.3);c.lineTo(s*.18,-.42);c.stroke()}
  }
  c.restore();
 }
 const w=vis(0);if(w>.1){const[x,y]=at(0,-.52);c.save();c.translate(x,y);c.scale(w,1);c.strokeStyle=INK;c.lineWidth=.045;
  if(ex=='happy'||ex=='super'){c.fillStyle='#a3203f';c.beginPath();c.moveTo(-.16,-.06);c.quadraticCurveTo(0,-.02,.16,-.06);c.quadraticCurveTo(.12,.16,0,.16);c.quadraticCurveTo(-.12,.16,-.16,-.06);c.fill();c.stroke();c.fillStyle='#ff8fa3';c.beginPath();c.ellipse(0,.1,.07,.04,0,0,TAU);c.fill()}
  else if(ex=='sad'){c.beginPath();c.moveTo(-.12,.04);c.quadraticCurveTo(-.06,-.06,0,.02);c.quadraticCurveTo(.06,.1,.12,0);c.stroke()}
  else if(ex=='run'){c.fillStyle='#fff';c.beginPath();c.roundRect(-.13,-.05,.26,.1,.05);c.fill();c.stroke()}
  else{c.beginPath();c.moveTo(-.1,-.03);c.quadraticCurveTo(-.05,.05,0,-.01);c.quadraticCurveTo(.05,.05,.1,-.03);c.stroke()}
  c.restore()}
}

/* Camiseta: el mismo dibujo sirve para 2D y 3D */
const SHIRT={};
function shirtArt(nat){const f=nat.fit,key=nat.c1+nat.c3+JSON.stringify([f.pat,f.num,f.pat=='pixel'?f.px:0]);if(SHIRT[key])return SHIRT[key];const ks=Object.keys(SHIRT);if(ks.length>60)delete SHIRT[ks[0]];
 const v=document.createElement('canvas');v.width=v.height=128;const c=v.getContext('2d');c.fillStyle=nat.c1;c.fillRect(0,0,128,128);c.fillStyle=c.strokeStyle=nat.c3;const P=f.pat;
 if(P=='equipo'){path(c,[[0,92],[0,64],[128,18],[128,46]],1);c.fill();path(c,[[0,108],[0,100],[128,54],[128,62]],1);c.fill();c.strokeStyle='rgba(51,32,79,.55)';c.lineWidth=5;path(c,[[34,0],[64,34],[94,0]]);c.stroke();path(c,[[38,0],[64,29],[90,0]],1);c.fillStyle='#fff';c.fill();path(c,[[48,0],[64,17],[80,0]],1);c.fillStyle='#d9cfe8';c.fill()}
 if(P=='brillo'){c.fillStyle=shadeOf(nat.c1,.3,255);path(c,[[0,128],[0,70],[60,34],[128,0],[128,44],[70,74],[40,128]],1);c.fill();c.fillStyle=nat.c3;path(c,[[0,128],[0,92],[66,52],[128,22],[128,40],[70,70],[26,128]],1);c.fill();c.fillStyle='#fff';for(const[x,y,q]of[[26,28,11],[98,82,13],[56,100,8],[104,18,7],[22,64,6],[78,42,8],[66,16,6]]){path(c,[[x,y-q],[x+q*.25,y-q*.25],[x+q,y],[x+q*.25,y+q*.25],[x,y+q],[x-q*.25,y+q*.25],[x-q,y],[x-q*.25,y-q*.25]],1);c.fill()}}
 if(P=='franja')c.fillRect(0,44,128,26);if(P=='rayas')for(let i=0;i<4;i++)c.fillRect(0,8+i*34,128,16);if(P=='barras')for(let i=0;i<4;i++)c.fillRect(8+i*34,0,16,128);
 if(P=='lunares')for(let i=0;i<16;i++){c.beginPath();c.arc((i%4)*34+(i/4&1?30:13),(i/4|0)*34+13,10,0,TAU);c.fill()}
 if(P=='estrella'){c.beginPath();for(let i=0;i<10;i++){const q=i*PI/5-PI/2,l=i%2?21:48;c.lineTo(64+Math.cos(q)*l,64+Math.sin(q)*l)}c.fill()}
 if(P=='corazon'){c.beginPath();c.moveTo(64,108);c.bezierCurveTo(-6,58,28,8,64,42);c.bezierCurveTo(100,8,134,58,64,108);c.fill()}
 if(P=='rayo'){path(c,[[76,6],[30,72],[60,72],[46,122],[100,52],[68,52]],1);c.fill()}
 if(P=='llamas'){c.beginPath();c.moveTo(0,128);[0,1,2,3].forEach(i=>{c.quadraticCurveTo(i*32,84,i*32+18,46+(i%2)*18);c.quadraticCurveTo(i*32+22,84,i*32+32,92)});c.lineTo(128,128);c.fill()}
 if(P=='pixel')f.px.forEach((k,i)=>{if(k){c.fillStyle=k;c.fillRect(4+(i%12)*10,4+(i/12|0)*10,10.5,10.5)}});
 if(f.num){c.font='62px "Dela Gothic One",sans-serif';c.textAlign='center';c.textBaseline='middle';c.lineJoin='round';c.lineWidth=16;c.strokeStyle=INK;c.strokeText(f.num,64,68);c.fillStyle='#fff';c.fillText(f.num,64,68)}
 return SHIRT[key]=v}
/* Prendas: corte de mangas, parte de abajo y adorno. La falda siempre lleva mallas debajo */
const cutOf=nat=>nat.fit?.cut||{},SKIRT={falda:[.17,.25],tutu:[.11,.35],vestido:[.25,.28]},skCol=nat=>nat.fit.cut.bot=='vestido'?nat.c1:nat.fit.c4||nat.c1,hipCol=nat=>{const b=cutOf(nat).bot;return b=='maillot'?nat.c1:SKIRT[b]?skCol(nat):nat.c2};
function skirtShape(a){const[L0,R0]=SKIRT[a.nat.fit.cut.bot],p=a.pose,f=a.flare||0;return[L0*(1-.4*f),R0+f*.1+Math.min(.09,Math.abs(p.hl-p.hr)*.045),(Math.sin(p.hl)+Math.sin(p.hr))*.35*L0]}
function skirt2D(c,a,k,P,S,o,t){const nat=a.nat,u=nat.fit.cut,[L,R,dx]=skirtShape(a),n=u.bot=='tutu'?3:u.ad=='volantes'?2:1,col=skCol(nat),h=P(k.W([0,.075,0]));c.lineJoin='round';
 for(let i=n-1;i>=0;i--){const q=1-.0*i,l=L*(n>1?.72+.28*i/(n-1)*1.35:1),r=R*(n>1?.9+.1*i:1),e=P(k.W([dx,-l,0])),m=[],w=u.bot=='tutu'?9:6;for(let j=0;j<=w;j++){const v=j/w*2-1;m.push([e[0]+v*r*S,e[1]+(.035*(1-v*v)+.012*Math.sin(t*5+j*2))*S])}
  c.beginPath();c.moveTo(h[0]-.135*S,h[1]);c.lineTo(...m[0]);for(let j=1;j<=w;j++)c.quadraticCurveTo((m[j-1][0]+m[j][0])/2,Math.max(m[j-1][1],m[j][1])+.05*S,m[j][0],m[j][1]);c.lineTo(h[0]+.135*S,h[1]);c.closePath();c.strokeStyle=INK;c.lineWidth=o*2;c.stroke();c.fillStyle=i?shadeOf(col,.32*i,255):col;c.fill();
  c.save();c.clip();c.strokeStyle='rgba(51,32,79,.2)';c.lineWidth=S*.014;for(let j=1;j<w;j++){c.beginPath();c.moveTo(h[0]+(j/w*2-1)*.12*S,h[1]);c.lineTo(m[j][0],m[j][1]);c.stroke()}if(u.bot!='tutu'){c.strokeStyle=nat.c3;c.lineWidth=S*.045;path(c,m.map(v=>[v[0],v[1]+.012*S]));c.stroke()}if(u.ad=='brillos'){c.fillStyle='#fff';for(let j=0;j<7;j++){const v=((j*.37)%1)*2-1,y=.3+((j*.53)%1)*.6;star2(c,lerp(h[0],e[0],y)+v*r*S*y*.85,lerp(h[1],e[1],y),S*.028*(1+.4*Math.sin(t*6+j)))}}c.restore()}}
function bow2D(c,x,y,S,k,o){c.fillStyle=k;c.strokeStyle=INK;c.lineWidth=o*1.6;for(const s of[-1,1]){path(c,[[x,y],[x+s*.12*S,y-.07*S],[x+s*.12*S,y+.07*S]],1);c.stroke();c.fill()}c.beginPath();c.arc(x,y,.03*S,0,TAU);c.stroke();c.fill()}
/* Capa y alas: polígonos en coordenadas del torso */
function backParts(id,sw,t){if(id=='capa'){const x=-.16-sw*.5,y=-.14+sw*.24+Math.sin(t*7)*.02;return[{c:'#e0304a',p:[[-.13,.25,-.15],[-.13,.25,.15],[x,y,.27],[x-.03,y-.02,0],[x,y,-.27]]}]}
 const f=Math.sin(t*9)*.07,o=id=='alas'?'#ffffff':'#7be6ff';return[-1,1].map(s=>({c:o,p:id=='alas'?[[-.15,.2,s*.04],[-.24,.44+f,s*.4],[-.32,.36+f,s*.62],[-.3,.2+f,s*.52],[-.28,.1,s*.42],[-.24,.02,s*.26],[-.16,.06,s*.05]]:[[-.15,.16,s*.03],[-.26,.5+f,s*.34],[-.28,.42+f,s*.58],[-.24,.17,s*.3],[-.26,-.1-f,s*.4],[-.2,-.14,s*.18]]}))}
/* Traje de natación: camiseta y malla hasta la rodilla, gorro y gafas */
const SWN='#2b2f66',palid=c=>{const n=parseInt(c.slice(1),16);return(n>>16)*.3+(n>>8&255)*.59+(n&255)*.11>205},swimCol=n=>[n.c1,n.c3].find(c=>/^#[0-9a-f]{6}$/i.test(c)&&!palid(c))||'#2f7bff',swimC=new WeakMap,swimNat=n=>{let q=swimC.get(n);if(!q)swimC.set(n,q={...n,sw:swimCol(n),fit:{...n.fit,hat:'nado',face:null,back:null,cut:null}});return q};
const COVER=['gorra','gorro','casco'];
const hatEx=(ch,nat)=>nat.fit?.hat=='nado'?[]:COVER.includes(nat.fit?.hat)?ch.ex.filter(e=>e[2]<.6):ch.ex;
function hat2D(c,id,nat,al,dir,o){const dome=(k,col,y0=-.42)=>{c.fillStyle=col;c.beginPath();c.ellipse(0,y0,k,k*.82,0,PI,TAU);c.quadraticCurveTo(k*.6,y0+.17,0,y0+.17);c.quadraticCurveTo(-k*.6,y0+.17,-k,y0);c.closePath();c.stroke();c.fill()};c.strokeStyle=INK;c.lineWidth=o*2;
 if(id=='gorra'){const s=Math.sin(al),k=Math.cos(al),v=()=>{c.fillStyle=nat.c2=='#ffffff'?'#ff5d8f':nat.c2;c.beginPath();c.ellipse(s*.95,-.34+k*.1,.78-.2*Math.abs(s),.2,s*.12,0,TAU);c.stroke();c.fill()};if(k<0)v();dome(1.12,nat.c1);if(k>=0)v()}
 if(id=='gorro'){dome(1.13,'#ff5d8f');c.fillStyle='#fff';c.beginPath();c.roundRect(-1.14,-.55,2.28,.27,.12);c.stroke();c.fill();c.beginPath();c.arc(0,-1.4,.24,0,TAU);c.stroke();c.fill()}
 if(id=='nado'){dome(1.13,nat.sw);c.strokeStyle='#fff';c.lineWidth=.12;c.beginPath();c.ellipse(0,-.62,1.02,.34,0,PI*1.06,PI*1.94);c.stroke();for(const[k,l]of[[INK,.24],['#33204f',.13]]){c.strokeStyle=k;c.lineWidth=l;c.beginPath();c.ellipse(0,-.42,1.1,.17,0,0,PI);c.stroke()}for(const s of[-1,1]){const z=Math.cos(al+s*.34);if(z<.15)continue;c.fillStyle='#7fdcff';c.strokeStyle=INK;c.lineWidth=.08;c.beginPath();c.ellipse(Math.sin(al+s*.34)*1.06,-.3,.27*z,.19,0,0,TAU);c.fill();c.stroke();c.fillStyle='#fff';c.beginPath();c.ellipse(Math.sin(al+s*.34)*1.06-.08*z,-.35,.08*z,.05,-.5,0,TAU);c.fill()}}
 if(id=='casco'){dome(1.16,nat.fit.helm?nat.c1:'#2f7bff');c.fillStyle=nat.fit.helm?nat.c3:'#ffd23f';c.fillRect(-.12,-1.36,.24,.95);c.strokeStyle=INK;c.lineWidth=.04;c.strokeRect(-.12,-1.36,.24,.95)}
 if(id=='tiara'){/* corona de patinaje: aro de plata con picos finos y brillantes */const T=[[-.5,-1.2,.05],[-.26,-1.4,.06],[0,-1.66,.09],[.26,-1.4,.06],[.5,-1.2,.05]];for(const[w,k]of[[.17,INK],[.08,'#eef4ff']]){c.strokeStyle=k;c.lineWidth=w;c.beginPath();c.moveTo(-.68,-.78);c.quadraticCurveTo(0,-1.2,.68,-.78);T.forEach(([x,y],i)=>{const b=-.99+x*x*.42,n=i==2?.15:.11;c.moveTo(x-n,b);c.quadraticCurveTo(x-n*.2,(b+y)/2,x,y);c.quadraticCurveTo(x+n*.2,(b+y)/2,x+n,b)});c.stroke()}T.forEach(([x,y,r],i)=>{c.fillStyle=INK;c.beginPath();c.arc(x,y,r+.045,0,TAU);c.fill();c.fillStyle=i%2?'#ff9ecb':'#7fd4ff';c.beginPath();c.arc(x,y,r,0,TAU);c.fill();c.fillStyle='#fff';c.beginPath();c.arc(x-r*.3,y-r*.3,r*.35,0,TAU);c.fill()});c.fillStyle='#7fd4ff';c.beginPath();c.arc(0,-1.08,.08,0,TAU);c.fill()}
 if(id=='corona'){c.fillStyle='#ffd23f';path(c,[[-.52,-.85],[-.62,-1.5],[-.3,-1.2],[0,-1.62],[.3,-1.2],[.62,-1.5],[.52,-.85]],1);c.stroke();c.fill();c.fillStyle='#ff3d5e';c.beginPath();c.arc(0,-1.05,.1,0,TAU);c.fill()}
 if(id=='orejas')for(const s of[-1,1]){const d=dir(s*.8,.95),x=Math.sin(al+s*.8)*.62;path(c,[[x-.3,-.82],[x+s*.08+d[0]*.1,-1.55],[x+.3,-.82]],1);c.fillStyle='#4a2f6b';c.stroke();c.fill();path(c,[[x-.14,-.95],[x+s*.08+d[0]*.1,-1.34],[x+.14,-.95]],1);c.fillStyle='#ff8fb8';c.fill()}
 if(id=='lazo'){const d=dir(.45,1),x=d[0],y=d[1]-.12;c.fillStyle='#ff3d7f';for(const s of[-1,1]){path(c,[[x,y],[x+s*.5,y-.3],[x+s*.5,y+.26]],1);c.stroke();c.fill()}c.beginPath();c.arc(x,y,.14,0,TAU);c.stroke();c.fill()}
 if(id=='cascos'){c.lineWidth=.3;c.beginPath();c.arc(0,-.05,1.13,PI,TAU);c.stroke();c.strokeStyle='#ffffff';c.lineWidth=.16;c.stroke();for(const s of[-1,1]){const x=Math.sin(al+s*PI/2),z=Math.cos(al+s*PI/2);if(z<-.3)continue;c.fillStyle='#ff5d8f';c.strokeStyle=INK;c.lineWidth=.12;c.beginPath();c.ellipse(x*1.05,0,.18+.14*z,.32,0,0,TAU);c.stroke();c.fill()}}
 if(id=='aureola'){for(const[w,k]of[[.24,INK],[.12,'#ffe45c']]){c.strokeStyle=k;c.lineWidth=w;c.beginPath();c.ellipse(0,-1.48,.55,.17,0,0,TAU);c.stroke()}}}
function face2D(c,id,al){const v=a=>Math.cos(al+a),at=s=>[Math.sin(al+s*.43),.13];c.strokeStyle=INK;if(v(0)<.1)return;if(id=='gafas'||id=='nieve'){const l=at(-1),r=at(1),h=id=='nieve'?.3:.22;c.lineWidth=.1;path(c,[[l[0],.06],[r[0],.06]]);c.stroke();for(const s of[-1,1]){const w=v(s*.43);if(w<.1)continue;const p=at(s);c.fillStyle=id=='nieve'?'#ff9d2e':'#241638';c.lineWidth=.07;c.beginPath();c.ellipse(p[0],p[1],.31*Math.min(1,w+.1),h+.05,0,0,TAU);c.fill();c.stroke();c.fillStyle='rgba(255,255,255,.75)';c.beginPath();c.ellipse(p[0]-.09,p[1]-.09,.09*w,.05,-.5,0,TAU);c.fill()}}
 if(id=='estrellas')for(const s of[-1,1]){const w=v(s*.74);if(w<.1)continue;const x=Math.sin(al+s*.74)*.92;c.fillStyle='#ffd23f';c.lineWidth=.04;c.beginPath();for(let i=0;i<10;i++){const q=i*PI/5-PI/2,l=i%2?.07:.16;c.lineTo(x+Math.cos(q)*l*w,.42+Math.sin(q)*l)}c.closePath();c.fill();c.stroke()}}

function drawHead(c,ch,nat,r,al,ex,sway=0,o=.075){
 c.save();c.scale(r,r);c.lineJoin='round';c.lineCap='round';
 const dir=(az,el)=>[Math.sin(al+az)*Math.cos(el),-Math.sin(el),Math.cos(al+az)*Math.cos(el)];
 const extra=([k,az,el,L])=>{const d=dir(az,el);c.strokeStyle=INK;c.lineWidth=o*2;c.fillStyle=ch.hair;
  if(k=='bun'){const x=d[0]*1.15,y=d[1]*1.15;c.beginPath();c.arc(x,y,L,0,TAU);c.stroke();c.fill();c.fillStyle=ch.dark;c.beginPath();c.arc(x,y,L,.2,PI-.2);c.quadraticCurveTo(x,y+L*.5,x+L*.95,y+L*.2);c.fill();c.fillStyle=ch.lite;c.beginPath();c.ellipse(x-L*.3,y-L*.4,L*.28,L*.15,-.5,0,TAU);c.fill()}
  else if(k=='spike'){const l=Math.hypot(d[0],d[1])||1,nx=-d[1]/l*.34,ny=d[0]/l*.34,t=1+L*(.45+.55*l);const p=[[d[0]*.72+nx,d[1]*.72+ny],[d[0]*t-sway*.1,d[1]*t],[d[0]*.72-nx,d[1]*.72-ny]];path(c,p,1);c.stroke();c.fill()}
  else{c.save();c.translate(d[0]*1.02,d[1]*1.02);c.rotate(sway*.75-d[0]*.32);const b=()=>{c.beginPath();c.moveTo(-.08,-.06);c.bezierCurveTo(-.42,.25,-.34,L*.7,0,L);c.bezierCurveTo(.34,L*.7,.42,.25,.08,-.06);c.closePath()};b();c.stroke();c.fill();c.clip();c.fillStyle=ch.dark;c.beginPath();c.ellipse(.22,L*.62,.24,L*.5,.15,0,TAU);c.fill();c.fillStyle=ch.lite;c.beginPath();c.ellipse(-.1,L*.3,.06,L*.16,.1,0,TAU);c.fill();c.restore();c.fillStyle=nat.c1;c.lineWidth=.07;c.beginPath();c.arc(d[0]*1.02,d[1]*1.02,.13,0,TAU);c.stroke();c.fill()}
 };
 const front=e=>dir(e[1],e[2])[2]>.12;
 const EX=hatEx(ch,nat),fit=nat.fit;EX.filter(e=>!front(e)).forEach(extra);
 // piel
 c.fillStyle=ch.skin;c.strokeStyle=INK;c.lineWidth=o*2;
 const face=()=>{c.beginPath();c.moveTo(-1,-.05);c.bezierCurveTo(-1,.62,-.45,.97,0,.97);c.bezierCurveTo(.45,.97,1,.62,1,-.05);c.arc(0,-.05,1,0,PI,true);c.closePath()};
 const hp=[],R=1.07;for(let i=0;i<=84;i++){const s=(i/84-.5)*PI,e=hairline(wrap(s-al),ch);hp.push([Math.sin(s)*Math.cos(e*.96)*R,-Math.sin(e)*R])}
 const hair=(dy=0)=>{path(c,hp.map(p=>[p[0],p[1]+dy]));c.lineTo(R,dy-.05);c.arc(0,dy-.03,R,0,PI,true);c.closePath()};
 hair();c.stroke();face();c.stroke();c.fill();
 c.save();face();c.clip();c.fillStyle=ch.shade;hair(.1);c.fill();c.restore();
 drawFace(c,ch,ex,al);
 c.fillStyle=ch.hair;c.lineWidth=.05;hair();c.fill();c.stroke();
 c.save();hair();c.clip();c.fillStyle=ch.dark;c.beginPath();c.moveTo(-1.2,1.1);c.lineTo(-1.2,-.2);c.quadraticCurveTo(-.9,.25,-.55,.2);c.lineTo(-.6,1.1);c.fill();
 c.strokeStyle=ch.lite;c.lineWidth=.13;c.beginPath();for(let i=0;i<=16;i++){const q=PI*1.16+i/16*PI*.62,l=.8+(i%2?.045:-.045);c.lineTo(Math.cos(q)*l,Math.sin(q)*l)}c.stroke();
 if(ch.band&&!nat.fit?.hat){c.strokeStyle=nat.c1;c.lineWidth=.17;c.beginPath();c.ellipse(0,-.3,1.08,.34,0,PI,TAU);c.stroke();c.strokeStyle=nat.c2;c.lineWidth=.05;c.stroke()}
 c.restore();
 EX.filter(front).forEach(extra);
 if(fit?.face)face2D(c,fit.face,al);if(fit?.hat)hat2D(c,fit.hat,nat,al,dir,o);
 c.restore();
}

/* Chibi completo. psi: 0 = perfil hacia la derecha, PI/2 = de frente, -PI/2 = de espaldas */
function drawChibi(c,a,x,y,S,t){
 const k=skel(a.pose),cs=Math.cos(a.psi),sn=Math.sin(a.psi),P=q=>[(q[0]*cs-q[2]*sn)*S,-q[1]*S,q[0]*sn+q[2]*cs],{ch}=a,nat=a.wet?swimNat(a.nat):a.nat,o=.028*S,U=cutOf(nat),pant=!U.bot||U.bot=='pantalon';
 c.save();c.translate(x,y);if(a.tilt)c.rotate(-a.tilt*cs);if(a.roll){c.translate(0,-.72*S);c.rotate(a.roll);c.translate(0,.72*S)}c.lineCap='round';c.lineJoin='round';
 const limb=(pts,w,skin,cloth)=>{const p=pts.map(P);c.strokeStyle=INK;c.lineWidth=w*S+o*2;path(c,p);c.stroke();c.strokeStyle=skin;c.lineWidth=w*S;path(c,p);c.stroke();if(cloth){c.strokeStyle=cloth;c.lineWidth=(w+.03)*S;const m=[(p[0][0]+p[1][0])/2,(p[0][1]+p[1][1])/2];path(c,U.top?U.top=='larga'?p:[p[0],m]:a.warm?p:[p[0],m]);c.stroke()}return p};
 const leg=l=>{const q=limb(l.slice(0,3),a.wet?.115:.145,a.wet||U.bot=='short'?ch.skin:nat.c2);if(a.wet){const v=[lerp(q[0][0],q[1][0],.92),lerp(q[0][1],q[1][1],.92)];c.lineCap='butt';c.strokeStyle=SWN;c.lineWidth=.14*S;path(c,[q[0],v]);c.stroke();c.strokeStyle=nat.sw;c.lineWidth=.04*S;path(c,[q[0],v]);c.stroke();c.lineCap='round'}else if(pant){c.strokeStyle=nat.c1;c.lineWidth=.03*S;path(c,q);c.stroke()}const f=P(l[2]),g=P(l[3]);c.fillStyle=a.wet?ch.skin:nat.shoe||'#fff';c.strokeStyle=INK;c.lineWidth=o;c.beginPath();c.ellipse((f[0]+g[0])/2,(f[1]+g[1])/2,.095*S,.06*S,Math.atan2(g[1]-f[1],(g[0]-f[0])||.01),0,TAU);c.fill();c.stroke()};
 const arm=l=>{const p=limb(l,.095,ch.skin,a.wet?nat.sw:U.top=='tirantes'?null:nat.c1);c.fillStyle=a.warm&&!U.top?nat.c2:ch.skin;c.strokeStyle=INK;c.lineWidth=o*.8;c.beginPath();c.arc(p[2][0],p[2][1],.06*S,0,TAU);c.fill();c.stroke()};
 gear2D(c,a,k,P,S,-1);
 const fit=nat.fit,back=()=>{if(!fit?.back)return;for(const b of backParts(fit.back,a.sway||0,t)){const p=b.p.map(q=>P(k.T(q)));c.fillStyle=b.c;c.strokeStyle=INK;c.lineWidth=.075*S;path(c,p,1);c.stroke();c.strokeStyle=b.c;c.lineWidth=.035*S;c.stroke();c.fill()}};if(sn>-.35)back();
 const far=l=>P(l[0])[2]<0;
 [k.al,k.ar].filter(far).forEach(arm);[k.ll,k.lr].filter(far).forEach(leg);
 [k.ll,k.lr].filter(l=>!far(l)).forEach(leg);
 // torso
 const h=P(k.hip),n=P(k.neck),w=.25+.07*Math.abs(sn);
 c.strokeStyle=INK;c.lineWidth=w*S+o*2;path(c,[h,n]);c.stroke();c.strokeStyle=a.wet?nat.sw:hipCol(nat);c.lineWidth=w*S;path(c,[h,n]);c.stroke();
 const mid=q=>[lerp(h[0],n[0],q),lerp(h[1],n[1],q)];
 c.lineCap='butt';c.strokeStyle=nat.c2;c.lineWidth=w*S;if(a.wet){c.strokeStyle=SWN;path(c,[mid(-.35),mid(.16)]);c.stroke();c.strokeStyle='#fff';c.lineWidth=w*S;path(c,[mid(.16),mid(.23)]);c.stroke();if(Math.abs(sn)>.3){const m=mid(.62);c.fillStyle='#fff';star2(c,m[0],m[1],.075*S)}}else{c.strokeStyle=nat.c1;path(c,[mid(.1),n]);c.stroke();c.lineCap='round';path(c,[mid(.74),n]);c.stroke();for(const l of[k.ll,k.lr]){const u=P(l[0]),v=P(l[1]);c.strokeStyle=nat.c2;c.lineWidth=.147*S;path(c,[u,[lerp(u[0],v[0],.8),lerp(u[1],v[1],.8)]]);c.stroke();if(!pant)continue;c.strokeStyle=nat.c1;c.lineWidth=.03*S;path(c,[[lerp(u[0],v[0],.45),lerp(u[1],v[1],.45)],v,[lerp(v[0],P(l[2])[0],.55),lerp(v[1],P(l[2])[1],.55)]]);c.stroke()}c.lineCap='butt'}
 if(!a.wet&&U.bot=='maillot'){c.fillStyle=nat.c1;c.beginPath();c.ellipse(h[0],h[1],w*S*.52,.1*S,0,0,TAU);c.fill();c.strokeStyle=nat.c3;c.lineWidth=S*.025;c.beginPath();c.ellipse(h[0],h[1]-.01*S,w*S*.5,.1*S,0,.35,PI-.35);c.stroke()}
 if(!a.wet&&SKIRT[U.bot]){skirt2D(c,a,k,P,S,o,t);c.lineCap='butt'}
 if(!a.wet&&!fit){c.lineWidth=w*S;path(c,[mid(.52),mid(.66)]);c.stroke()}
 if(!a.wet&&fit){const q=mid(.62),l=Math.hypot(n[0]-h[0],n[1]-h[1]);c.save();c.translate(q[0],q[1]);c.rotate(Math.atan2(n[0]-h[0],h[1]-n[1]));c.beginPath();c.roundRect(-w*S/2,-l*.52-w*S*.3,w*S,l*1.03+w*S*.3,[w*S*.4,w*S*.4,0,0]);c.clip();const z=w*S*1.04;c.drawImage(shirtArt(nat),-z/2,-z/2-l*.04,z,z);c.restore();if(U.ad=='lazo'){const m=mid(.16);bow2D(c,m[0],m[1],S,nat.c3,o)}}
 c.lineCap='round';if(sn<=-.35)back();
 if(!a.bowd)[k.al,k.ar].filter(l=>!far(l)).forEach(arm);
 const medal=()=>{if(!a.got||sn<.2)return;const g=mid(.32);c.strokeStyle=INK;c.lineWidth=S*.06;c.beginPath();c.moveTo(n[0]-w*S*.4,n[1]);c.lineTo(g[0],g[1]);c.lineTo(n[0]+w*S*.4,n[1]);c.stroke();c.strokeStyle='#ff3d5e';c.lineWidth=S*.036;c.stroke();c.fillStyle=['#ffc91f','#d6deee','#e08a45'][a.medal];c.strokeStyle=INK;c.lineWidth=S*.026;c.beginPath();c.arc(g[0],g[1],S*.085,0,TAU);c.fill();c.stroke();c.fillStyle='rgba(255,255,255,.7)';c.beginPath();c.arc(g[0]-S*.025,g[1]-S*.025,S*.022,0,TAU);c.fill()};
 medal();
 const hd=P(k.head),al=PI/2-a.psi;let v=wrap(al);if(Math.abs(v)<PI*.75&&Math.abs(v)>1&&a.bowd==null)v=Math.sign(v)*.72;
 c.save();c.translate(hd[0],hd[1]);c.rotate(k.tilt*cs);const bl=(t*.9+ch.n)%3.2<.12&&a.ex=='normal';drawHead(c,ch,nat,M.HR*S,v,bl?'blink':a.ex||'normal',(a.sway||0)+Math.sin(t*5+ch.n)*.08);c.restore();
 if(a.warm&&!a.noscarf){c.strokeStyle=INK;c.lineWidth=S*.13;const u=mid(.93);path(c,[[u[0]-w*S*.42,u[1]],[u[0]+w*S*.42,u[1]]]);c.stroke();c.strokeStyle=nat.c2;c.lineWidth=S*.085;c.stroke()}
 if(a.bowd!=null){[k.al,k.ar].forEach(arm)}
 c.restore();return k;
}

/* Escoba de curling: punta en el hielo y mango que pasa por las manos */
function broomAt(a,k){const m=k.ar[2].map((v,i)=>(v+k.al[2][i])/2),h=a.sweep?m:k.ar[2],e=a.sweep?[.6,.04,a.bz||0]:[.3,.04,.2],f=a.sweep?.4:.9;return[e,h.map((v,i)=>v+(v-e[i])*f)]}
/* Esquís, tabla y patines siguen a los pies */
function gear2D(c,a,k,P,S){if(!a.gear||a.gear=='rifle'||a.nb)return;const g=a.gr||0,up=Math.max(0,-Math.sin(a.psi)-.5)*.55,F=(p,l,z=0)=>{const q=P([p[0]+Math.cos(g)*l,p[1]-.045+Math.sin(g)*l,p[2]+z]);q[1]-=l*up*S;return q};
 const ln=(p,w,col)=>{c.strokeStyle=INK;c.lineWidth=(w+.045)*S;path(c,p);c.stroke();c.strokeStyle=col;c.lineWidth=w*S;c.stroke()};
 if(a.gear=='broom'){const[e,d]=broomAt(a,k),q=P(e),p=P(d),n=P([e[0],e[1],e[2]-.13]),m=P([e[0],e[1],e[2]+.13]);ln([p,q],.035,'#ffd23f');ln([n,m],.07,a.nat.c1=='#ffffff'?'#ff5d8f':a.nat.c1);return}
 if(a.gear=='stick'){for(const l of[k.ll,k.lr])ln([F(l[2],-.1),F(l[2],.17)],.022,'#8fb4d8');const h=P(k.ar[2]),u=P(k.al[2]),t=P([.5,.05,.02]),e=P([.68,.05,.1]);const d=[(h[0]+u[0])/2,(h[1]+u[1])/2];ln([[d[0]+(d[0]-t[0])*.45,d[1]+(d[1]-t[1])*.45],t],.035,'#e9a24a');ln([t,e],.06,'#3a2a5c');return}
 if(a.gear=='board'){const m=k.ll[2].map((v,i)=>(v+k.lr[2][i])/2);m[1]=Math.min(k.ll[2][1],k.lr[2][1]);const q=[F(m,-.55),F(m,-.4),F(m,.45),F(m,.62)];q[0][1]-=.09*S;q[3][1]-=.09*S;ln(q,.07,a.nat.c1=='#ffffff'?'#ff5d8f':a.nat.c1)}
 else for(const l of[k.ll,k.lr]){const s=l==k.ll?-1:1;if(a.gear=='ski'){const q=[F(l[2],-.42),F(l[2],.5,s*(a.vee||0)),F(l[2],.62,s*(a.vee||0)*1.2)];q[2][1]-=.07*S;ln(q,.05,'#ff3d7f')}else ln([F(l[2],-.1),F(l[2],.17)],.022,'#e8f6ff')}}
/* ---------- Escenarios ---------- */
const TILE={},H2D=()=>innerWidth>innerHeight;
function crowdTile(f,S){const key=f+'_'+Math.round(S);if(TILE[key])return TILE[key];if(Object.keys(TILE).length>8)for(const k in TILE)delete TILE[k];
 const c=document.createElement('canvas'),w=c.width=Math.ceil(S*9),h=c.height=Math.ceil(S*2.3),g=c.getContext('2d');let seed=7;const r=()=>(seed=(seed*16807)%2147483647)/2147483647;
 for(let row=0;row<6;row++){const y=h*(.12+row*.155);g.fillStyle=row%2?'#5b4fc9':'#6a5ddb';g.fillRect(0,y+S*.08,w,h);
  for(let i=0;i<22;i++){const x=(i+.5+(row%2)*.5)*w/22,j=((i+row+f)%3==0?-.07:0)*S,hc=['#2d1a47','#8a4b2a','#ffb347','#ff7fb0','#3f6ff0','#e8e0ff'][r()*6|0],sc=PARTY[r()*6|0],sk=['#ffe0cc','#c98a63','#8f5a3c','#f0b98d'][r()*4|0];
   g.fillStyle=sc;g.beginPath();g.ellipse(x,y+S*.27+j,S*.13,S*.14,0,0,TAU);g.fill();
   if((i+row)%4==0){g.strokeStyle=sk;g.lineWidth=S*.05;g.lineCap='round';g.beginPath();g.moveTo(x-S*.1,y+S*.2+j);g.lineTo(x-S*.17,y-S*.03+j);g.moveTo(x+S*.1,y+S*.2+j);g.lineTo(x+S*.17,y-S*.03+j);g.stroke()}
   g.fillStyle=hc;g.beginPath();g.arc(x,y+S*.07+j,S*.125,0,TAU);g.fill();g.fillStyle=sk;g.beginPath();g.ellipse(x,y+S*.105+j,S*.09,S*.075,0,0,TAU);g.fill()}}
 return TILE[key]=c}
function sky(c,W,H,hy,cx,t,snow){if(snow)return winterSky(c,W,H,hy,cx,t);let g=c.createLinearGradient(0,0,0,hy);g.addColorStop(0,'#1f9bf5');g.addColorStop(1,'#c6f4ff');c.fillStyle=g;c.fillRect(0,0,W,hy+2);
 const sx=W*.8,sy=hy*.18;c.fillStyle='rgba(255,255,255,.16)';for(let i=0;i<10;i++){const a=i*TAU/10+t*.03;c.beginPath();c.moveTo(sx,sy);c.lineTo(sx+Math.cos(a-.12)*W,sy+Math.sin(a-.12)*W);c.lineTo(sx+Math.cos(a+.12)*W,sy+Math.sin(a+.12)*W);c.fill()}
 c.fillStyle='#fff6c9';c.beginPath();c.arc(sx,sy,Math.min(W,H)*.06,0,TAU);c.fill();
 const u=Math.min(W,H)*.09;for(let i=0;i<5;i++){const x=((i*W*.37-cx*3+t*4)%(W*1.7)+W*1.7)%(W*1.7)-W*.3,y=hy*(.16+.13*((i*7)%4)),q=u*(1+.35*(i%3));for(const[dy,col]of[[u*.16,'#a9dcf8'],[0,'#fff']]){c.fillStyle=col;c.beginPath();c.arc(x,y+dy,q*.55,0,TAU);c.arc(x+q*.65,y-q*.22+dy,q*.7,0,TAU);c.arc(x+q*1.4,y+dy,q*.5,0,TAU);c.rect(x,y+dy,q*1.4,q*.5);c.fill()}}
}
function winterSky(c,W,H,hy,cx,t){const g=c.createLinearGradient(0,0,0,hy);g.addColorStop(0,'#232a86');g.addColorStop(.55,'#8a6be0');g.addColorStop(1,'#ffc2dc');c.fillStyle=g;c.fillRect(0,0,W,hy+2);
 c.fillStyle='#fff';for(let i=0;i<40;i++){c.globalAlpha=.4+.5*Math.abs(Math.sin(t+i));const r=(i%3+1)*.6;c.fillRect((i*97.3)%W,(i*53.7)%(hy*.45),r*1.6,r*1.6)}c.globalAlpha=1;
 for(let k=0;k<3;k++){const y=hy*(.2+k*.09),q=c.createLinearGradient(0,y-hy*.2,0,y+hy*.12);q.addColorStop(0,'rgba(90,255,200,0)');q.addColorStop(.75,['rgba(90,255,200,.4)','rgba(120,220,255,.34)','rgba(255,150,230,.28)'][k]);q.addColorStop(1,'rgba(90,255,200,0)');c.fillStyle=q;c.beginPath();for(let i=0;i<=24;i++){const x=i/24*W;c.lineTo(x,y+Math.sin(i*.5+t*.35+k*2)*hy*.05-hy*.2)}for(let i=24;i>=0;i--){const x=i/24*W;c.lineTo(x,y+Math.sin(i*.5+t*.35+k*2)*hy*.05+hy*.12)}c.fill()}
 for(const[sp,h,a,b]of[[.6,.5,'#9d92ea','#d9d4ff'],[1.6,.34,'#6f7fe0','#ffffff']]){const w=hy*h*1.7,o=((cx*sp*6)%w+w)%w,n=Math.floor(cx*sp*6/w);for(let i=-1;i<W/w+2;i++){const x=i*w-o,k=((i+n)%5+5)%5,H2=hy*h*(.8+.09*k);c.fillStyle=a;path(c,[[x-w*.3,hy],[x+w*.5,hy-H2],[x+w*1.3,hy]],1);c.fill();c.fillStyle=b;const m=f=>[x+w*.5+w*.8*f,hy-H2*(1-Math.abs(f))];path(c,[[x+w*.5,hy-H2],m(.36),[x+w*.6,hy-H2*.74],[x+w*.5,hy-H2*.62],[x+w*.38,hy-H2*.76],m(-.34)],1);c.fill()}}
}
function pine(c,x,y,h){c.fillStyle='#6b4630';c.fillRect(x-h*.05,y-h*.16,h*.1,h*.16);for(let i=0;i<3;i++){const w=h*(.34-.08*i),b=y-h*(.12+.25*i);c.fillStyle='#1f6f73';path(c,[[x-w,b],[x,b-h*.4],[x+w,b]],1);c.fill();c.fillStyle='#fff';path(c,[[x-w*.5,b-h*.2],[x,b-h*.4],[x+w*.5,b-h*.2],[x+w*.2,b-h*.15],[x,b-h*.21],[x-w*.25,b-h*.14]],1);c.fill()}}
function stands(c,W,hy,S,cx,t,par=.55){const f=CALM?0:(t*3|0)%2,im=crowdTile(f,S*(H2D()?.52:.6)),w=im.width,top=hy-im.height;let x=-((cx*S*par)%w+w)%w;
 c.fillStyle=INK;c.fillRect(0,top+S*.12,W,im.height);for(;x<W;x+=w)c.drawImage(im,Math.floor(x),top);
 const fw=S*3;for(let i=-1,n=W/fw+2;i<n;i++){const X=i*fw-((cx*S*par)%fw),k=i+Math.floor(cx*S*par/fw),N=stands.home||NATS[((k*5%24)+24)%24];c.strokeStyle=INK;c.lineWidth=S*.05;c.beginPath();c.moveTo(X,top+S*.3);c.lineTo(X,top-S*.75);c.stroke();flag(c,N.id,X,top-S*.75+Math.sin(t*3+k)*S*.02,S*.62,S*.4);c.lineWidth=S*.03;c.strokeRect(X,top-S*.75+Math.sin(t*3+k)*S*.02,S*.62,S*.4)}
 const B=[['¡ÁNIMO!','#ff5d8f'],['がんばれ!','#ffd23f'],['CHIBI GAMES','#2ec4ff'],['¡VAMOS!','#6fdc6f']],bw=S*2.6,bh=S*.42;c.textAlign='center';c.textBaseline='middle';c.font=`${S*.25}px "Dela Gothic One",sans-serif`;
 for(let i=-1;i<W/bw+2;i++){const o=cx*S*.85,X=i*bw-(o%bw),k=i+Math.floor(o/bw),b=B[((k%4)+4)%4];c.fillStyle=b[1];c.fillRect(X,hy-bh,bw+1,bh);c.fillStyle=INK;c.fillText(b[0],X+bw/2,hy-bh*.48);c.fillRect(X-S*.02,hy-bh,S*.04,bh)}
 c.fillRect(0,hy-S*.03,W,S*.05);
}
function draw2D(c,W,H,s,t){
 const S=s.S2=Math.min(H*(s.zoom2||.2),W*(s.zoomw||.2)),gy=H*(s.gy||.68),K=s.room=='city'?.6:.4,cz=s.room=='city'?s.camZ:0,cx=s.cam,cy=s.camY||0,X0=W*(s.fx??.36);
 const px=(x,z=0)=>(x-cx)*S+X0+(z-cz)*S*.12,py=(y,z=0)=>gy+(z-cz)*S*K-(y-cy)*S;
 const band=(z0,z1,x0,x1,col)=>{c.fillStyle=col;path(c,[[px(x0,z0),py(0,z0)],[px(x1,z0),py(0,z0)],[px(x1,z1),py(0,z1)],[px(x0,z1),py(0,z1)]],1);c.fill()};
 const L=cx-X0/S-3,R=cx+(W-X0)/S+3;
 if(s.kind=='arch')return arch2D(c,W,H,s,t);if(s.kind=='slalom')return slalom2D(c,W,H,s,t);if(s.kind=='curl')return curl2D(c,W,H,s,t);
 const sn=s.snow,hy=gy-4.2*S*K;if(s.room&&s.xg)ex2D(c,s,px,py,band,S,W,H,hy,cx,t);else if(s.room=='city')city2D(c,s,px,py,band,S,W,H);else if(s.room=='hot')hot2D(c,s,px,py,band,S,W,H);else if(s.rm)rm2D(c,s,px,py,band,S,W,H);else if(s.room)site2D(c,s,px,py,band,S,W,H,hy,cx,t);else sky(c,W,H,hy,cx,t,sn);if(s.kind!='skij'&&!s.room){const rd=s.street&&!sn;stands.home=s.home;s.street?street2D(c,W,hy,S,cx,t,sn,s.trip?{X:X0+(-4.6-cx)*S-.5*S,id:s.trip.id}:s.oli?{X:X0,id:s.oli,ci:true}:null):stands(c,W,hy,S,cx,t);
 c.fillStyle=sn?'#eaf6ff':rd?'#d3cbe0':'#5cc95d';c.fillRect(0,hy,W,H-hy);for(let i=Math.floor(L/2);i<R/2;i++)if(i%2)band(-4.2,-3.2,i*2,i*2+2,sn?'#fff':rd?'#c6bdd6':'#6fd76b');
 for(let i=Math.floor(L/2);i<R/2;i++)if(i%2)band(3.3,14,i*2,i*2+2,sn?'#fff':rd?'#c6bdd6':'#6fd76b');
 }
 if(s.kind=='skij'){const g=c.createLinearGradient(0,hy,0,H);g.addColorStop(0,'#c9cffa');g.addColorStop(.5,'#eef2ff');g.addColorStop(1,'#cfdcff');c.fillStyle=g;c.fillRect(0,hy,W,H-hy);for(let i=0;i<16;i++){const q=((i*W/11-cx*S*.25)%(W*1.45)+W*1.45)%(W*1.45)-W*.2;c.globalAlpha=.55;pine(c,q,hy+S*(.5+(i*7%5)*.2),S*(.8+(i%3)*.25))}c.globalAlpha=1;const G=(z,col,d=0)=>{c.fillStyle=col;c.beginPath();c.moveTo(px(L,z),H+9);for(let x=L;x<=R;x+=.5){if(x<=0&&x+.5>0){c.lineTo(px(0,z),py(skiY(0)-d,z));c.lineTo(px(.01,z),py(skiY(.01)-d,z))}else c.lineTo(px(x,z),py(skiY(x)-d,z))}c.lineTo(px(R,z),H+9);c.fill()};
  for(let i=Math.floor(L/2.6);i<R/2.6;i++){const x=i*2.6;if(x<-1||x>3)pine(c,px(x,-3),py(skiY(x),-3),S*(1.8+.5*((i*i)%3)))}
  G(-1.6,'#fff');G(1.4,'#dcecff');G(1.9,'#b9d2fa');G(2.3,'#a3c0f2');
  for(let m=10;m<=150;m+=10){const x=m/SKM;if(x<L||x>R)continue;c.strokeStyle=m==100?'#ff3d7f':'#4d8df5';c.lineWidth=S*(m==100?.09:.04);c.beginPath();c.moveTo(px(x,-1.6),py(skiY(x),-1.6));c.lineTo(px(x,1.4),py(skiY(x),1.4));c.stroke();c.fillStyle=INK;c.textAlign='center';c.font=`${S*.34}px "Dela Gothic One",sans-serif`;c.fillText(m,px(x,2.2),py(skiY(x)-.45,2.2))}
  if(L<0){c.strokeStyle='#ff3d7f';c.lineWidth=S*.08;c.beginPath();c.moveTo(px(0,-1.6),py(skiY(0),-1.6));c.lineTo(px(0,1.4),py(skiY(0),1.4));c.stroke()}}
 if(s.kind=='track'||s.kind=='podium'){
  const T0=sn?(s.ice?'#bfeaff':'#d3e6ff'):s.street?'#6d7089':'#f0664b';band(-3.2,3.2,L,R,T0);band(-3.2,-2.9,L,R,sn?'#8fc4f5':s.street?'#f1ecfa':'#d94d38');
  if(sn){c.strokeStyle='rgba(255,255,255,.8)';c.lineWidth=S*.04;for(let i=Math.floor(L);i<R;i++){const z=((i*i*7)%50)/10-2.6;c.beginPath();c.moveTo(px(i,z),py(0,z));c.lineTo(px(i+.7,z-.15),py(0,z-.15));c.stroke()}}
  c.strokeStyle=sn?'#4d9df5':'rgba(255,255,255,.92)';c.lineWidth=S*.035;for(let i=0;i<=4;i++){const z=-3+i*1.5;c.beginPath();c.moveTo(px(L,z),py(0,z));c.lineTo(px(R,z),py(0,z));c.stroke()}
  if(s.D){for(let m=0;m<=s.D;m+=10)if(m>L&&m<R){c.strokeStyle='rgba(255,255,255,.4)';c.lineWidth=S*.03;c.beginPath();c.moveTo(px(m,-3),py(0,-3));c.lineTo(px(m,3),py(0,3));c.stroke();c.fillStyle=sn?'#2b5fc7':'#fff';c.font=`${S*.3}px "Dela Gothic One",sans-serif`;c.textAlign='center';c.fillText(m+' m',px(m,3.55),py(0,3.55))}
   for(const m of[0,s.D])if(m>L-2&&m<R+2)for(let i=0;i<12;i++)for(let j=0;j<(m?2:1);j++)band(-3+i*.5,-2.5+i*.5,m+j*.25,m+.25+j*.25,m&&(i+j)%2?INK:'#fff');
   if(s.D>L-3&&s.D<R+3){const a=px(s.D,-3),b=px(s.D,3);c.strokeStyle=INK;c.lineWidth=S*.12;c.beginPath();c.moveTo(a,py(0,-3));c.lineTo(a,py(2.6,-3));c.stroke();c.fillStyle='#ffd23f';c.strokeStyle=INK;c.lineWidth=S*.05;path(c,[[a,py(2.6,-3)],[b,py(2.6,3)],[b,py(2,3)],[a,py(2,-3)]],1);s.arc=()=>{c.strokeStyle=INK;c.lineWidth=S*.12;c.beginPath();c.moveTo(b,py(0,3));c.lineTo(b,py(2.6,3));c.stroke()}}else s.arc=null;
  }
 }
 if(s.kind=='jump'){band(-1,1,L,R,'#f0664b');band(-1.7,1.7,.6,13,'#e9b95f');band(-1.45,1.45,.8,12.8,'#ffdf94');band(-1,1,-.22,0,'#fff');band(-1,1,0,.1,'#e0303f');
  c.textAlign='center';for(let m=2;m<=10;m++){c.strokeStyle='rgba(51,32,79,.35)';c.lineWidth=S*.025;c.beginPath();c.moveTo(px(m,-1.45),py(0,-1.45));c.lineTo(px(m,1.45),py(0,1.45));c.stroke();c.fillStyle=INK;c.font=`${S*.26}px "Dela Gothic One",sans-serif`;c.fillText(m,px(m,2.1),py(0,2.1))}
  for(const m of s.marks||[]){c.fillStyle='rgba(150,95,30,.5)';c.beginPath();c.ellipse(px(m,.1),py(0,.1),S*.28,S*.11,0,0,TAU);c.fill()}
  if(s.best>0){const x=px(s.best,-1.7),y=py(0,-1.7);c.strokeStyle=INK;c.lineWidth=S*.05;c.beginPath();c.moveTo(x,y);c.lineTo(x,y-S*.8);c.stroke();c.fillStyle='#ff5d8f';path(c,[[x,y-S*.8],[x+S*.4,y-S*.65],[x,y-S*.5]],1);c.fill()}}
 if(s.kind=='show'&&!s.room)s.xg?ex2D(c,s,px,py,band,S,W,H,hy,cx,t):show2D(c,s,px,py,band,S,W,H);
 if(s.kind=='field')field2D(c,s,px,py,band,S,L,R);
 if(s.kind=='pool'){band(-3.7,-3.1,L,R,'#e9f7ff');const y0=py(0,-3.1),g=c.createLinearGradient(0,y0,0,H);g.addColorStop(0,'#27bdf0');g.addColorStop(1,'#0c78cf');c.fillStyle=g;c.fillRect(0,y0,W,H-y0);
  c.strokeStyle='rgba(255,255,255,.4)';c.lineWidth=S*.03;for(let i=0;i<46;i++){const z=-2.9+((i*37)%46)/46*6.6,x=L+(((i*5.3+Math.sin(t+i)*.3-L)%(R-L))+(R-L))%(R-L);c.beginPath();c.moveTo(px(x,z),py(0,z));c.quadraticCurveTo(px(x+.3,z),py(.07,z),px(x+.6,z),py(0,z));c.stroke()}
  for(let l=0;l<=4;l++){const z=-3+l*1.5;for(let x=Math.floor(L/.5);x<R/.5;x++){c.fillStyle=x%2?'#ff5470':'#fff';c.beginPath();c.ellipse(px(x*.5,z),py(.03+Math.sin(t*3+x)*.02,z),S*.13,S*.055,0,0,TAU);c.fill()}}
  for(const m of[-1.1,s.D])if(m>L-3&&m<R+3){const m1=m<0?m-9:m+9;band(-3.1,3.3,Math.min(m,m1),Math.max(m,m1),'#e9f7ff');band(-3.1,3.3,m<0?m-.18:m,m<0?m:m+.18,'#2ec4ff')}}
 // orden de pintor
 const Q=[];
 for(const a of s.ath)Q.push([a.z,()=>{const x=px(a.x,a.z),g=py(0,a.z),q=S*(1+(a.z-cz)*.025);
   if(s.fl=='ter'?!a.me||a.dry:s.kind!='pool'||a.dry){c.fillStyle='rgba(51,32,79,.28)';c.beginPath();c.ellipse(x,s.kind=='skij'?py(skiY(a.x),0):g-(a.base||0)*S,q*.3*(1-clamp((a.y||0)*.25,0,.5)),q*.09,0,0,TAU);c.fill()}
   if(a.boost>0){c.save();c.globalAlpha=.5;for(let i=0;i<9;i++){c.fillStyle=i%2?'#ffd23f':'#fff';const r=q*(.55+.2*Math.sin(t*22+i*2)),X=x-q*(.2+i*.17),Y=g-q*(.25+(i*.37%1)*.9);path(c,[[X,Y-q*.09],[X-r*1.5,Y],[X,Y+q*.09]],1);c.fill()}c.restore()}
   if(s.fl=='ter'&&a.me&&!a.dry){c.save();c.beginPath();c.rect(0,0,W,g+S*.03);c.clip();drawChibi(c,a,x,g-a.y*q,q,t);c.restore()}
   else if(s.kind=='pool'&&!a.dry){c.save();drawChibi(c,a,x,g-a.y*q,q,t);c.globalAlpha=.62;c.fillStyle='#1fa6e6';c.beginPath();c.ellipse(x+q*.1,g+q*.16,q*.95,q*.17,0,0,TAU);c.fill();c.globalAlpha=.9;c.strokeStyle='#fff';c.lineWidth=q*.045;c.beginPath();c.ellipse(x+q*.1,g+q*.05,q*(.9+.05*Math.sin(t*9)),q*.13,0,.1,PI-.1);c.stroke();c.restore()}
   else drawChibi(c,a,x,g-((a.y||0)+(a.base||0))*q,q,t);
   if((s.match?a==s.ctl:a.me)&&s.tag){c.fillStyle='#ffd23f';c.strokeStyle=INK;c.lineWidth=q*.04;const Y=g-q*(1.72+(a.y||0)+.05*Math.sin(t*6));path(c,[[x-q*.13,Y-q*.16],[x+q*.13,Y-q*.16],[x,Y]],1);c.fill();c.stroke()}}]);
 if(s.xg)exProps(Q,c,s,px,py,S);else if(s.kind=='show'&&!s.room)showProps(Q,c,s,px,py,S);if(s.free)freeProps(Q,c,s,px,py,S);else if(s.room=='hot')hotProps(Q,c,s,px,py,S);
 if(s.kind=='field'){if(!s.curling)for(const d of[-1,1]){Q.push([-FW-.3,()=>goal2D(c,d,px,py,S,0)]);Q.push([GW+.02,()=>goal2D(c,d,px,py,S,1)])}Q.push([s.ball.z+.03,()=>s.curling?stone2D(c,px(s.ball.x,s.ball.z),py(0,s.ball.z),S*.24,'#ff4f64',s.ball.spin*.2,.42):ball2D(c,s,px(s.ball.x,s.ball.z),py(0,s.ball.z),S)])}
 for(const h of s.hurd||[])if(h.x>L&&h.x<R)Q.push([h.z+.01,()=>{if(h.log){const f=h.fall||0;for(const[z,o]of[[h.z-.5,0],[h.z,1],[h.z+.5,2]]){const x=px(h.x+f*.3,z),y=py(.24,z);c.fillStyle='#fff';c.strokeStyle=INK;c.lineWidth=S*.045;c.beginPath();c.arc(x,y,S*.27*(1-f*.3),0,TAU);c.fill();c.stroke();c.fillStyle='#c4dcfb';c.beginPath();c.arc(x,y,S*.25*(1-f*.3),.3,PI-.5);c.fill()}return}const f=h.fall||0,A=[px(h.x-.24,h.z-.5),py(0,h.z-.5)],B=[px(h.x+.24,h.z+.5),py(0,h.z+.5)],u=[f*S*.5,-S*.5*(1-f*.9)];c.strokeStyle=INK;c.lineWidth=S*.075;c.beginPath();for(const q of[A,B]){c.moveTo(q[0]-S*.2,q[1]);c.lineTo(q[0],q[1]);c.lineTo(q[0]+u[0],q[1]+u[1])}c.stroke();c.fillStyle='#fff';c.lineWidth=S*.04;path(c,[[A[0]+u[0],A[1]+u[1]],[B[0]+u[0],B[1]+u[1]],[B[0]+u[0]*.7,B[1]+u[1]*.66],[A[0]+u[0]*.7,A[1]+u[1]*.66]],1);c.fill();c.stroke()}]);
 for(const b of s.steps||[])Q.push([b.z-.6,()=>{const x=px(b.x,0),y=py(0,.35),w=S*.62,h=b.h*S;c.fillStyle=INK;c.fillRect(x-w-S*.04,y-h-S*.22,w*2+S*.08,h+S*.26);c.fillStyle='#fff';c.fillRect(x-w,y-h-S*.18,w*2,S*.2);c.fillStyle=b.c;c.fillRect(x-w,y-h,w*2,h);c.fillStyle='rgba(51,32,79,.15)';c.fillRect(x+w*.6,y-h,w*.4,h);c.fillStyle='#fff';c.strokeStyle=INK;c.lineWidth=S*.07;c.font=`${Math.min(h*.8,S*.5)}px "Dela Gothic One",sans-serif`;c.textAlign='center';c.textBaseline='middle';c.strokeText(b.n,x,y-h*.5);c.fillText(b.n,x,y-h*.5)}]);
 for(const o of s.poles||[])Q.push([-3,()=>{const x=px(o.x,-2.2)-S*.34,y=py(0,-2.2),t0=y-o.h*S,w=S*.86,fh=S*.57,Y=lerp(y-S*1.2,t0+S*.06,s.rise);c.strokeStyle=INK;c.lineWidth=S*.075;c.beginPath();c.moveTo(x,y);c.lineTo(x,t0);c.stroke();c.fillStyle='#ffd23f';c.beginPath();c.arc(x,t0,S*.07,0,TAU);c.fill();if(s.t>6.2){flag(c,o.r.nat.id,x,Y,w,fh);c.lineWidth=S*.035;c.strokeRect(x,Y,w,fh)}}]);
 if(s.torch!=null)Q.push([-2.8,()=>{const x=px(s.torch,-2.6),y=py(0,-2.6),q=S*1.15;c.fillStyle='#fff';c.strokeStyle=INK;c.lineWidth=S*.05;path(c,[[x-q*.14,y],[x-q*.09,y-q*1.5],[x+q*.09,y-q*1.5],[x+q*.14,y]],1);c.stroke();c.fill();c.fillStyle='#ffd23f';path(c,[[x-q*.42,y-q*1.85],[x+q*.42,y-q*1.85],[x+q*.16,y-q*1.45],[x-q*.16,y-q*1.45]],1);c.stroke();c.fill();for(const[k,col]of[[1,'#ff5d3a'],[.68,'#ffb02e'],[.38,'#fff3b0']]){const f=Math.sin(t*9+k*5)*q*.07;c.fillStyle=col;c.beginPath();c.moveTo(x-q*.34*k,y-q*1.85);c.quadraticCurveTo(x-q*.42*k,y-q*(1.85+.45*k),x+f,y-q*(1.85+.95*k));c.quadraticCurveTo(x+q*.42*k,y-q*(1.85+.45*k),x+q*.34*k,y-q*1.85);c.fill()}}]);
 Q.sort((a,b)=>a[0]-b[0]).forEach(q=>q[1]());
 if(s.arc){s.arc();const a=px(s.D,-3),b=px(s.D,3);c.fillStyle='#ffd23f';c.strokeStyle=INK;c.lineWidth=S*.05;path(c,[[a,py(2.6,-3)],[b,py(2.6,3)],[b,py(2.1,3)],[a,py(2.1,-3)]],1);c.fill();c.stroke()}
 for(const p of FX){c.fillStyle=p.c;c.globalAlpha=clamp(p.l*3);c.beginPath();c.arc(px(p.x,p.z),py(p.y,p.z),p.s*S,0,TAU);c.fill()}c.globalAlpha=1;
}
const RINGS=['#fff','#fff','#454056','#454056','#36b1f5','#36b1f5','#ff4f64','#ff4f64','#ffd93b','#ffd93b'];
function arch2D(c,W,H,s,t){
 const hy=H*.5,S=Math.min(H*.13,W*.16);sky(c,W,H,hy,0,t,s.snow);if(s.snow){for(let i=0;i<14;i++)pine(c,(i+.4)*W/13,hy+4,S*(1.5+.7*((i*i)%4)/3))}else stands(c,W,hy,S,1,t);
 const g=c.createLinearGradient(0,hy,0,H);g.addColorStop(0,s.snow?'#ffffff':'#7fdc75');g.addColorStop(1,s.snow?'#b8d6ff':'#3fae50');c.fillStyle=g;c.fillRect(0,hy,W,H-hy);
 const vx=W*.5;for(let i=-6;i<6;i++)if(i%2){c.fillStyle='rgba(255,255,255,.12)';path(c,[[vx+i*W*.05,hy],[vx+(i+1)*W*.05,hy],[vx+(i+1)*W*.42,H],[vx+i*W*.42,H]],1);c.fill()}
 const T=s.T={x:vx,y:H*.4,r:s.plates?Math.min(W*.17,H*.2):Math.min(W*.27,H*.225)};
 if(s.plates){const w=T.r*2.55,h=T.r*.62;c.fillStyle=INK;for(const q of[-.7,.7])c.fillRect(T.x+w*q-T.r*.05,T.y,T.r*.1,T.r*1.5);c.fillStyle='#fff';c.strokeStyle=INK;c.lineWidth=T.r*.05;c.beginPath();c.roundRect(T.x-w,T.y-h,w*2,h*2,T.r*.12);c.fill();c.stroke();s.plates.forEach(p=>{c.fillStyle=p.hit?'#ffd23f':INK;c.beginPath();c.arc(T.x+p.u*T.r,T.y,T.r*.34,0,TAU);c.fill();c.stroke();if(!p.hit){c.strokeStyle='#6f5fa8';c.lineWidth=T.r*.02;c.beginPath();c.arc(T.x+p.u*T.r,T.y,T.r*.15,0,TAU);c.stroke();c.strokeStyle=INK;c.lineWidth=T.r*.05}});
  for(const m of s.stuck)if(!m.hit){c.fillStyle='#ff5d8f';c.beginPath();c.arc(T.x+m.u*T.r,T.y-m.v*T.r,T.r*.05,0,TAU);c.fill()}
  const q=Math.min(H*.3,W*.42),ax=W*.5-Math.min(W*.33,q*1.25),ay=H*.93,a=s.ath[0];c.fillStyle='rgba(51,32,79,.28)';c.beginPath();c.ellipse(ax,ay,q*.36,q*.09,0,0,TAU);c.fill();const k=drawChibi(c,a,ax,ay,q,t),cs=Math.cos(a.psi),sn=Math.sin(a.psi),P=p=>[ax+(p[0]*cs-p[2]*sn)*q,ay-p[1]*q],e=P(k.al[2]),b=P(k.ar[2]);
  const gx=e[0]-b[0],gy=e[1]-b[1],gl=Math.hypot(gx,gy)||1,tip=[e[0]+gx/gl*q*.3,e[1]+gy/gl*q*.3-q*.08];c.lineCap='round';for(const[wd,col]of[[.12,INK],[.07,'#c97b3a']]){c.strokeStyle=col;c.lineWidth=q*wd;path(c,[b,e]);c.stroke()}c.strokeStyle=INK;c.lineWidth=q*.045;path(c,[e,tip]);c.stroke();if(s.flash>0){c.fillStyle='#ffd23f';c.beginPath();for(let i=0;i<14;i++){const l=i%2?.07:.2;c.lineTo(tip[0]+Math.cos(i*PI/7)*l*q,tip[1]+Math.sin(i*PI/7)*l*q)}c.fill()}
  return}
 c.strokeStyle='#8a5a35';c.lineWidth=T.r*.13;c.lineCap='round';c.beginPath();c.moveTo(T.x-T.r*.5,T.y);c.lineTo(T.x-T.r*.85,T.y+T.r*1.6);c.moveTo(T.x+T.r*.5,T.y);c.lineTo(T.x+T.r*.85,T.y+T.r*1.6);c.stroke();
 c.fillStyle='rgba(51,32,79,.25)';c.beginPath();c.ellipse(T.x,T.y+T.r*1.62,T.r*1.1,T.r*.13,0,0,TAU);c.fill();
 target(c,T.x,T.y,T.r);
 for(const a of s.stuck){const x=T.x+a.u*T.r,y=T.y-a.v*T.r;c.strokeStyle=INK;c.lineWidth=T.r*.05;c.beginPath();c.moveTo(x,y);c.lineTo(x-T.r*.1,y+T.r*.16);c.stroke();c.strokeStyle='#ff5d8f';c.lineWidth=T.r*.09;c.beginPath();c.moveTo(x-T.r*.07,y+T.r*.11);c.lineTo(x-T.r*.1,y+T.r*.16);c.stroke()}
 const q=Math.min(H*.3,W*.42),ax=W*.5-Math.min(W*.33,q*1.25),ay=H*.93,a=s.ath[0];
 c.fillStyle='rgba(51,32,79,.28)';c.beginPath();c.ellipse(ax,ay,q*.36,q*.09,0,0,TAU);c.fill();
 const k=drawChibi(c,a,ax,ay,q,t),cs=Math.cos(a.psi),sn=Math.sin(a.psi),P=p=>[ax+(p[0]*cs-p[2]*sn)*q,ay-p[1]*q];
 const hd=P(k.al[2]),st=P(k.ar[2]);c.strokeStyle=INK;c.lineWidth=q*.065;const bow=()=>{c.beginPath();c.moveTo(hd[0]-q*.1,hd[1]-q*.48);c.quadraticCurveTo(hd[0]+q*.16,hd[1]-q*.2,hd[0],hd[1]);c.quadraticCurveTo(hd[0]+q*.16,hd[1]+q*.2,hd[0]-q*.1,hd[1]+q*.48);c.stroke()};bow();c.strokeStyle='#ff9d2e';c.lineWidth=q*.035;bow();
 const pull=s.draw>0?st:[hd[0]-q*.08,hd[1]];c.strokeStyle='#fff';c.lineWidth=q*.014;c.beginPath();c.moveTo(hd[0]-q*.1,hd[1]-q*.48);c.lineTo(...pull);c.lineTo(hd[0]-q*.1,hd[1]+q*.48);c.stroke();
 if(!s.shot&&s.ph!='end'){c.strokeStyle=INK;c.lineWidth=q*.03;c.beginPath();c.moveTo(...pull);c.lineTo(hd[0]+q*.12,hd[1]-q*.05);c.stroke()}
 if(s.shot){const f=s.shot.t,x=lerp(hd[0],T.x+s.shot.u*T.r,f),y=lerp(hd[1],T.y-s.shot.v*T.r,f)-Math.sin(f*PI)*H*.06,l=lerp(q*.5,T.r*.2,f);c.strokeStyle=INK;c.lineWidth=lerp(q*.05,T.r*.05,f);c.beginPath();c.moveTo(x,y);c.lineTo(x-l*.7,y+l*.5);c.stroke()}
}
function target(c,x,y,r){c.strokeStyle=INK;c.lineWidth=r*.07;c.beginPath();c.arc(x,y,r*1.03,0,TAU);c.stroke();RINGS.forEach((k,i)=>{c.fillStyle=k;c.beginPath();c.arc(x,y,r*(1-i*.1),0,TAU);c.fill();c.strokeStyle='rgba(51,32,79,.35)';c.lineWidth=r*.012;c.stroke()})}

/* Eslalon en 2D: vista trasera con perspectiva */
function slalom2D(c,W,H,s,t){const hy=H*.34,a=s.ath[0],F=Math.min(H*.95,W*1.1),Pj=(x,y,z)=>{const d=Math.max(.7,x-a.x+5.2),k=F/d;return[W/2+(z-a.z*.75)*k,hy+(2.05-y)*k,k]};
 sky(c,W,H,hy,a.z*.4,t,true);const g=c.createLinearGradient(0,hy,0,H);g.addColorStop(0,'#cfe2ff');g.addColorStop(.35,'#fff');g.addColorStop(1,'#cfe3ff');c.fillStyle=g;c.fillRect(0,hy,W,H-hy);
 for(let i=0;i<34;i++){const x=Math.floor(a.x/3)*3+i*3-3,p=Pj(x,0,-7),q=Pj(x,0,7),r=Pj(x+1.5,0,-7),u=Pj(x+1.5,0,7);if(x<a.x-4)continue;c.fillStyle='rgba(120,170,245,.17)';path(c,[p,q,u,r],1);c.fill()}
 const Q=[];const x0=Math.floor(a.x/6)*6;for(let i=0;i<16;i++)for(const k of[-1,1]){const x=x0+i*6,n=(x/6)%5;Q.push([x,()=>{const p=Pj(x,0,k*(8.6+n*.7));pine(c,p[0],p[1],p[2]*(3.4+n*.35))}])}
 for(const o of s.gates)if(o.x<a.x+75)Q.push([o.x,()=>{for(const k of[-1,1]){const p=Pj(o.x,0,o.z+k*1.25),u=p[2]*1.35;c.strokeStyle=INK;c.lineWidth=p[2]*.1;c.lineCap='round';c.beginPath();c.moveTo(p[0],p[1]);c.lineTo(p[0],p[1]-u);c.stroke();c.fillStyle=o.st==1?'#ffd23f':o.st==-1?'#9a93b8':o.c;c.strokeStyle=INK;c.lineWidth=p[2]*.035;c.beginPath();c.rect(p[0]-(k>0?p[2]*.6:0),p[1]-u,p[2]*.6,p[2]*.5);c.fill();c.stroke()}}]);
 if(s.D<a.x+75)Q.push([s.D,()=>{const p=Pj(s.D,0,-5),q=Pj(s.D,0,5),u=p[2]*3;c.strokeStyle=INK;c.lineWidth=p[2]*.2;c.beginPath();c.moveTo(p[0],p[1]);c.lineTo(p[0],p[1]-u);c.lineTo(q[0],q[1]-u);c.lineTo(q[0],q[1]);c.stroke();c.fillStyle='#ffd23f';c.fillRect(p[0],p[1]-u,q[0]-p[0],p[2]*.9);c.fillStyle=INK;c.font=`${p[2]*.65}px "Dela Gothic One",sans-serif`;c.textAlign='center';c.textBaseline='middle';c.fillText('META',(p[0]+q[0])/2,p[1]-u+p[2]*.45)}]);
 Q.push([a.x,()=>{const p=Pj(a.x,0,a.z);c.fillStyle='rgba(51,32,79,.25)';c.beginPath();c.ellipse(p[0],p[1],p[2]*.4,p[2]*.1,0,0,TAU);c.fill();c.save();c.translate(p[0],p[1]);c.rotate((a.vz||0)*.045);drawChibi(c,{...a,psi:-PI/2+a.psi*1.5},0,0,p[2],t);c.restore()}]);
 Q.filter(q=>q[0]>a.x-4).sort((m,n)=>n[0]-m[0]).forEach(q=>q[1]());
 for(const p of FX){if(p.x<a.x-4)continue;const q=Pj(p.x,p.y,p.z);c.fillStyle=p.c;c.globalAlpha=clamp(p.l*3);c.beginPath();c.arc(q[0],q[1],p.s*q[2],0,TAU);c.fill()}c.globalAlpha=1}
