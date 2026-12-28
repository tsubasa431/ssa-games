// Los rivales pintan a mano, como un jugador: líneas chuecas, huecos sin pintar, manchas y algún olvido.
// m (de 0 a 1) es la maña del rival: con menos maña, el cuadro sale más torcido.
const alguno=l=>l[Math.random()*l.length|0];
const trazoSvg=document.createElementNS('http://www.w3.org/2000/svg','path');
// puntos de cada línea del dibujo, en unidades de 400 x 300
function puntosDe(d){return d.split(/(?=M)/).filter(Boolean).map(s=>{trazoSvg.setAttribute('d',s);const L=trazoSvg.getTotalLength(),n=Math.max(2,Math.ceil(L/9)),o=[];for(let i=0;i<=n;i++){const p=trazoSvg.getPointAtLength(L*i/n);o.push([p.x,p.y])}return{o,L}}).filter(q=>q.L>3)}
class BotMano{
 constructor(k,canvas,m,time,PRE,PASTEL){
  const D=DIB[k],R=Math.random,mal=1-m,x=this.x=canvas.getContext('2d');x.setTransform(canvas.width/400,0,0,canvas.width/400,0,0);x.lineCap=x.lineJoin='round';
  this.p=[];this.i=0;this.u=0;
  const giro=(R()-.5)*(.05+mal*.2),es=.97-mal*(.05+R()*.16),dx=(R()-.5)*mal*44,dy=(R()-.5)*mal*20+(1-es)*60,c=Math.cos(giro)*es,s=Math.sin(giro)*es;
  const lugar=([X,Y])=>{if(X<=1)X=-50;else if(X>=399)X=450;if(Y>=299)Y=360;return[200+dx+(X-200)*c-(Y-150)*s,150+dy+(X-200)*s+(Y-150)*c]};
  // pulso tembloroso: tres ondas al azar, distintas en cada pasada
  const tiembla=(o,a)=>{const f=[...Array(6)].map(()=>R()*6.3),w=[.035+R()*.02,.09+R()*.04,.21];return o.map(q=>{const[X,Y]=lugar(q),t=X+Y*1.3,v=X*1.2-Y;return[X+a*(Math.sin(t*w[0]+f[0])+.55*Math.sin(v*w[1]+f[1])+.25*Math.sin(t*w[2]+f[2])),Y+a*(Math.sin(v*w[0]+f[3])+.55*Math.sin(t*w[1]+f[4])+.25*Math.sin(v*w[2]+f[5]))]})};
  const amp=1+mal*5,tinta=alguno(['#3d2c5a','#1b1b2f','#5a3a22']),fino=alguno([3.6,4.4,5.2]),col={},linea=(o,c,w)=>this.p.push({o,c,w});
  const ray=(o,c,w,hueco,clip)=>{const X=o.map(p=>p[0]),Y=o.map(p=>p[1]),x0=Math.min(...X),x1=Math.max(...X),y0=Math.min(...Y),y1=Math.max(...Y),A=(R()-.5)*.9,H=x1-x0+(y1-y0)*.5;let f=0;const z=[];
   for(let y=y0-Math.abs(A)*H*.5;y<=y1+Math.abs(A)*H*.5+w*.3;y+=w*hueco,f^=1){const e=()=>(R()-.5)*w*.4,a=[x0-2,y-A*(x1-x0)/2+e()],b=[x1+2,y+A*(x1-x0)/2+e()];z.push(...(f?[b,a]:[a,b]))}
   this.p.push({o:z,c,w,clip})};
  // fondo: unos usan el bote, otros el rodillo y a veces quedan orillas blancas
  const base=alguno(PASTEL[D.r[0][1]]||['#c3e8ff']),marco=[[0,0],[400,0],[400,300],[0,300]],modo=R();
  if(modo<.2+m*.45)this.p.push({o:marco,c:base,todo:1});else if(modo<.93)ray([[8+R()*14,8],[392-R()*14,8],[390,290],[10,292-R()*20]],base,40,.82+mal*.38);
  D.r.forEach((r,i)=>{if(!i)return;const tr=puntosDe(r[2]);if(!tr.length)return;
   const c=col[r[1]]||(col[r[1]]=alguno(PASTEL[r[1]]||['#ffd6e7'])),chico=tr.every(q=>q.L<150);
   if(chico&&i>2&&R()<mal*.32)return; // se le olvidó
   // el color no cae justo dentro de la línea
   const mx=(R()-.5)*mal*20,my=(R()-.5)*mal*16,forma=tr.map(q=>tiembla(q.o,amp*.9).map(p=>[p[0]+mx,p[1]+my])),clip=new Path2D(forma.map(o=>'M'+o.map(p=>p[0].toFixed(1)+' '+p[1].toFixed(1)).join('L')+'Z').join(''));
   const caja=forma.flat(),h=Math.max(...caja.map(p=>p[1]))-Math.min(...caja.map(p=>p[1]));
   if(R()<.25+m*.45)this.p.push({clip,c,todo:1,o:forma[0]});else for(const o of forma)ray(o,c,h>70?17:h>30?11:7,.8+mal*.35*R(),clip);
   for(const q of tr)linea(tiembla(q.o,amp*(q.L<90?.45:.75)),tinta,fino);
  });
  if(D.d)for(const q of puntosDe(D.d))if(R()>mal*.55)linea(tiembla(q.o,amp*.4),tinta,fino*.7);
  // caras: unos usan los sellos del juego y otros las dibujan con dos puntos
  const sellos=R()<.45;for(const[X,Y,s0,r]of[...(D.caras||[]),...(PRE[k]?[PRE[k]]:[])]){const[a,b]=lugar([X+(R()-.5)*mal*14,Y+(R()-.5)*mal*8]),e=Math.max(6,s0);
   if(sellos&&s0)this.p.push({o:[[a,b],[a+20,b]],sello:[a,b,e/26*es]});
   else{for(const q of s0?[-1,1]:[0])linea([[a+q*e*es,b],[a+q*e*es+.5,b+r*(.3+R()*.5)]],tinta,r*(1.1+R()*.5));linea([[a-e*.4,b+r*1.1],[a-e*.15,b+r*1.9],[a+e*.15,b+r*(1.8+R()*.4)],[a+e*.45,b+r]],tinta,fino*.8)}}
  // a veces adorna el cielo con algo sencillo
  if(R()<.6){const n=2+R()*4|0,t=alguno([estre,(X,Y,r)=>el(X,Y,r*.7)]),cc=alguno(['#ffffff','#fff0a8','#ffc2da']);for(let i=0;i<n;i++){const X=20+R()*360,Y=16+R()*70,o=tiembla(puntosDe(t(X,Y,8+R()*8))[0].o,1);this.p.push({clip:new Path2D('M'+o.map(p=>p.join(' ')).join('L')+'Z'),c:cc,todo:1,o})}}
  for(const q of this.p){q.L=[0];for(let i=1;i<q.o.length;i++)q.L[i]=q.L[i-1]+Math.hypot(q.o[i][0]-q.o[i-1][0],q.o[i][1]-q.o[i-1][1]);q.n=(q.todo||q.sello?60:q.L.at(-1))+30}
  this.v=this.p.reduce((a,q)=>a+q.n,0)/time;
 }
 get done(){return this.i>=this.p.length}
 step(dt){const x=this.x;let d=this.v*dt;
  while(d>1e-3&&!this.done){const q=this.p[this.i],v=Math.min(q.n,this.u+d);d-=v-this.u;
   if(q.w){const F=q.L.at(-1),a=Math.min(F,this.u),b=Math.min(F,v);if(b>a||!this.u){const en=t=>{let j=1;while(j<q.o.length-1&&q.L[j]<t)j++;const k=(t-q.L[j-1])/Math.max(.001,q.L[j]-q.L[j-1]);return[q.o[j-1][0]+(q.o[j][0]-q.o[j-1][0])*k,q.o[j-1][1]+(q.o[j][1]-q.o[j-1][1])*k]};
     x.save();if(q.clip)x.clip(q.clip);x.strokeStyle=q.c;x.lineWidth=q.w;x.beginPath();x.moveTo(...en(a));q.o.forEach((p,j)=>{if(q.L[j]>a&&q.L[j]<b)x.lineTo(...p)});x.lineTo(...en(b));x.stroke();x.restore()}}
   this.u=v;
   if(v>=q.n){if(q.todo){x.fillStyle=q.c;q.clip?x.fill(q.clip):x.fillRect(0,0,400,300)}else if(q.sello){const[a,b,e]=q.sello;sella(x,'ojos',a,b,e,'#17161c');sella(x,'boca',a,b+24*e,e*.6,'#17161c')}this.i++;this.u=0}}}
}
