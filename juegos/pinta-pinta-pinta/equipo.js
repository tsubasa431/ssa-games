// Equipo de pintura: herramientas con efectos, diseños del equipo y paletas de colores.
const EQUIPOS=[
 {id:'madera',n:'Clásico',a:'#f2b98c',b:'#dfe4ee',m:'#ffb3d4',s:''},
 {id:'unicornio',n:'Unicornio',a:'#cdb4ff',b:'#ffd23f',m:'#cdb4ff',s:'<path d="M20 -2L23 9H17Z" fill="#fff"/><path d="M17.6 6L22.4 4M18.6 2.6L21.4 1.4" stroke-width="1"/>'},
 {id:'gatito',n:'Gatito',a:'#ff9ccf',b:'#ffffff',m:'#ff86b8',s:'<path d="M15 9V1L18 4H22L25 1V9Q20 13 15 9Z" fill="#fff"/><path d="M18 7v.4M22 7v.4" stroke-width="1.8"/>'},
 {id:'oro',n:'De oro',a:'#ffcb3f',b:'#fff3b8',m:'#ffd23f',s:'<path d="M15 9L14 2L17.5 5L20 0L22.5 5L26 2L25 9Z" fill="#ff5fa2"/>'},
 {id:'galaxia',n:'Galaxia',a:'#5a48c8',b:'#9be8ff',m:'#6f5de0',s:'<path d="M20 0L21.6 4L26 4.3L22.6 7L23.8 11L20 8.8L16.2 11L17.4 7L14 4.3L18.4 4Z" fill="#ffe89a"/>'},
 {id:'sandia',n:'Sandía',a:'#ff7d92',b:'#9be8c8',m:'#8fdcae',s:'<path d="M13 3H27Q26 11 20 11Q14 11 13 3Z" fill="#ff5f7a"/><path d="M17 6v.6M20 7.6v.6M23 6v.6" stroke-width="1.6"/>'}];
const VERT=f=>(c,q)=>`<g transform="rotate(45 20 20)">${f(c,q)}</g>`;
const ICO={
 pincel:VERT((c,q)=>`<path d="M17 -4H23L22 22H18Z" fill="${q.a}"/><path d="M16 20H24V28H16Z" fill="${q.b}"/><path d="M16 28H24Q25 35 20 42Q15 35 16 28Z" fill="${c}"/>${q.s}`),
 brocha:VERT((c,q)=>`<path d="M16.5 -4H23.5V14H16.5Z" fill="${q.a}"/><path d="M9 14H31V23H9Z" fill="${q.b}"/><path d="M9 23H31V38L27 36L24 41L20 37L16 41L13 36L9 38Z" fill="${c}"/>${q.s}`),
 rodillo:VERT((c,q)=>`<path d="M20 10V17H35V31H31" fill="none"/><path d="M16.5 -4H23.5V11H16.5Z" fill="${q.a}"/><rect x="6" y="25" width="25" height="14" rx="4" fill="${c}"/><path d="M10 29H26" stroke="#fff" stroke-width="2" opacity=".6"/>${q.s}`),
 espray:VERT((c,q)=>`<rect x="10" y="-5" width="20" height="26" rx="4" fill="${q.a}"/><path d="M10 9H30" stroke="${c}" stroke-width="5"/><path d="M14 21H26V28H14Z" fill="${q.b}"/>${[[20,33],[14,36],[26,36],[20,40]].map(p=>`<circle cx="${p[0]}" cy="${p[1]}" r="2.4" fill="${c}" stroke-width="1"/>`).join('')}${q.s}`),
 acuarela:VERT((c,q)=>`<path d="M17.5 -4H22.5L22 18H18Z" fill="${q.a}"/><path d="M14 18H26V26H14Z" fill="${q.b}"/><path d="M14 26H26Q32 34 20 43Q8 34 14 26Z" fill="${c}" fill-opacity=".65"/>${q.s}`),
 crayon:VERT((c,q)=>`<path d="M13 -4H27V28H13Z" fill="${c}"/><path d="M13 2H27V21H13Z" fill="${q.b}"/><path d="M13 28H27L22 41H18Z" fill="${c}"/><path d="M16 8H24M16 14H24" stroke="${q.a}" stroke-width="3"/>`),
 neon:VERT((c,q)=>`<circle cx="20" cy="36" r="9" fill="${c}" opacity=".4" stroke="none"/><rect x="14" y="-5" width="12" height="28" rx="5" fill="${q.a}"/><path d="M15 23H25L22 39H18Z" fill="#fff" stroke="${c}" stroke-width="2.6"/>${q.s}`),
 brillo:VERT((c,q)=>`<path d="M18 -4H22V24H18Z" fill="${q.a}"/><path d="${estre(20,31,12)}" fill="${c}"/><path d="M8 18v5M5.500 20.500h5M33 14v5M30.500 16.500h5" stroke="#ffb700" stroke-width="1.8"/>${q.s}`),
 arco:VERT((c,q)=>`<path d="M16.5 -4H23.5V14H16.5Z" fill="${q.a}"/><path d="M9 14H31V22H9Z" fill="${q.b}"/>${['#ff5f7a','#ffb03f','#ffe14d','#5fd68a','#5fb4ff','#a87dff'].map((k,i)=>`<path d="M${9+i*3.67} 22h3.67v${i%2?17:14}h-3.67z" fill="${k}" stroke="none"/>`).join('')}<path d="M9 22H31V36L27.300 39L23.700 36L20 39L16.300 36L12.700 39L9 36Z" fill="none"/>${q.s}`),
 relleno:(c,q)=>`<path d="M9 13H32L29 35H13Z" fill="${q.a}"/><path d="M9 13Q20 0 32 13" fill="none"/><ellipse cx="20.500" cy="13" rx="11.500" ry="4" fill="${c}"/><path d="M10 13Q3 15 4 26Q4 34 8 33Q11 32 10 25Q10 19 14 16Z" fill="${c}"/><path d="M18 22q2 3 4 0q2 3 4 0" fill="none" stroke-width="1.600"/>`,
 borrar:VERT((c,q)=>`<rect x="11" y="0" width="18" height="38" rx="5" fill="#fff"/><path d="M11 5Q11 0 16 0H24Q29 0 29 5V22H11Z" fill="${q.a}"/><path d="M11 18H29V23H11Z" fill="${q.b}"/>`),
 undo:()=>'<path d="M15 8L6 17L15 26M6 17H25A8 8 0 0 1 25 33H17" fill="none" stroke-width="5"/>'};
const HERR={pincel:['Pincel',15],brocha:['Brocha',36],rodillo:['Rodillo',76],espray:['Espray',62],acuarela:['Acuarela',46],crayon:['Crayón',24],neon:['Neón',14],brillo:['Brillitos',30],arco:['Arcoíris',36],relleno:['Relleno',0],borrar:['Borrador',40]};
const icono=(k,c,q)=>`<svg viewBox="-1 -1 42 42" stroke="#1b1b2f" stroke-width="2" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true">${ICO[k](c,q)}</svg>`;
let tono=0,resto=0,hilo=[];
/* pinta un tramo con cualquier herramienta */
function efecto(x,k,a,b,c,d,col,s){
 const w=HERR[k][1]*s,L=Math.hypot(c-a,d-b);
 if(TOOLS[k]){const t=TOOLS[k],o=t.w;t.w=w;seg(x,k,a,b,c,d,col);t.w=o;return}
 x.save();x.lineCap=x.lineJoin='round';
 if(k==='arco'){const n=Math.max(1,Math.ceil(L/7));for(let i=0;i<n;i++){tono=(tono+Math.max(1.500,L/n*.7))%360;x.strokeStyle=`hsl(${tono} 95% 66%)`;x.lineWidth=w;x.beginPath();x.moveTo(a+(c-a)*i/n,b+(d-b)*i/n);x.lineTo(a+(c-a)*(i+1)/n+.01,b+(d-b)*(i+1)/n);x.stroke()}}
 else if(k==='neon'){x.strokeStyle=col;x.shadowColor=col;x.shadowBlur=w*1.800;x.lineWidth=w;x.beginPath();x.moveTo(a,b);x.lineTo(c+.01,d);x.stroke();x.shadowBlur=0;const u=hilo[hilo.length-1];if(!u||u[0]!==a||u[1]!==b)hilo=[[a,b]];hilo.push([c,d]);let k0=hilo.length-1,m=0;while(k0>0&&m<w*6){m+=Math.hypot(hilo[k0][0]-hilo[k0-1][0],hilo[k0][1]-hilo[k0-1][1]);k0--}hilo=hilo.slice(k0);x.strokeStyle='#fff';x.lineWidth=w*.42;x.beginPath();hilo.forEach((p,i)=>i?x.lineTo(p[0]+.01,p[1]):x.moveTo(p[0],p[1]));x.stroke()}
 else if(k==='brillo'){x.strokeStyle=col;x.lineWidth=w;x.beginPath();x.moveTo(a,b);x.lineTo(c+.01,d);x.stroke();const n=Math.max(1,Math.round(L/7));for(let i=0;i<n;i++){const t=Math.random(),r=w*.46*Math.sqrt(Math.random()),g=Math.random()*6.28,X=a+(c-a)*t+Math.cos(g)*r,Y=b+(d-b)*t+Math.sin(g)*r;x.fillStyle=['#fff','#fff6b0','#ffe14d','#ffffff'][Math.random()*4|0];x.fill(new Path2D(estre(X,Y,1.500+Math.random()*w*.13)))}}
 else{const paso=k==='crayon'?3:Math.max(3,w*.14),n=Math.max(1,Math.floor((L+resto)/paso));if(L>0)resto=(L+resto)%paso;x.fillStyle=col;
  for(let i=1;i<=n;i++){const X=a+(c-a)*i/n,Y=b+(d-b)*i/n;
   if(k==='crayon'){for(let j=0;j<w*.9;j++){const r=w*.5*Math.sqrt(Math.random()),g=Math.random()*6.28;x.fillRect(X+Math.cos(g)*r,Y+Math.sin(g)*r,2.400,2.400)}}
   else{const g=x.createRadialGradient(X,Y,0,X,Y,w*.62);g.addColorStop(0,col+'22');g.addColorStop(.75,col+'1c');g.addColorStop(1,col+'00');x.fillStyle=g;x.beginPath();x.arc(X,Y,w*.62,0,7);x.fill()}}}
 x.restore();
}
/* paletas */
const PALS=[
 {n:'Arcoíris',c:PALETA.map(k=>COLORS[k].h)},
 {n:'Pastel',c:['#ffb3c7','#ffc9de','#ffcfb3','#ffe0b8','#fff3b0','#e6f5b0','#c4efc0','#b5f0dc','#b8ecf2','#b8dcff','#c3caff','#d9c4ff','#efc4f5','#ffd9ec','#f7e3d0','#e6d3c8','#dfe3ee','#ffffff','#a89cc0','#5b4a6e']},
 {n:'Neón',c:['#ff1f5a','#ff2fb3','#ff5cf4','#c42bff','#7a2bff','#3d4bff','#1f9bff','#16e0ff','#14ffd0','#1fff7a','#7dff1f','#d4ff1f','#fff01f','#ffc01f','#ff8a1f','#ff551f','#ffffff','#8b8ba8','#2a1a5e','#0d0d1a']},
 {n:'Dulces',c:['#ff7fa8','#ff4f7d','#d42a5b','#ffd1a6','#ffab5c','#ff7f3f','#fff1c9','#ffd84d','#a8e6a0','#5cc98a','#a6e3f5','#4fb3e8','#c7a6f5','#8a5cd6','#f5d9b8','#d99a5c','#8a4b2d','#4d2417','#ffffff','#2b1720']},
 {n:'Mar',c:['#e8fbff','#b0f0f5','#6fdde0','#2fbfc4','#148a99','#0c5c78','#8fcbff','#4a9cf0','#2462d4','#163a9c','#0e1f5c','#c4b8f5','#ff9c8a','#ff6b6b','#ffd1a6','#ffe9b8','#e0c088','#7fc99a','#2f8a5c','#ffffff']},
 {n:'Naturaleza',c:['#d4f0a0','#9cd65c','#5cad3c','#2f7d32','#1f5230','#a6b86a','#f7e07a','#f0b03c','#e07a2f','#c4452f','#8a2f2f','#f3cfae','#d99a6c','#a9683a','#6e4024','#3d2417','#a8dcff','#8a949c','#ffffff','#1c1c1c']}];
