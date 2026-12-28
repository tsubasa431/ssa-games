// Pinturas, recetas y temas. Los dibujos usan un espacio de 400 x 300.
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v)),pick=a=>a[Math.random()*a.length|0];
const COLORS = {
  rojo:{n:'Rojo',h:'#e5322d'}, amarillo:{n:'Amarillo',h:'#ffcb1f'}, azul:{n:'Azul',h:'#2059e0'},
  blanco:{n:'Blanco',h:'#ffffff'}, negro:{n:'Negro',h:'#17161c'},
  naranja:{n:'Naranja',h:'#ff8420',m:['rojo','amarillo']}, verde:{n:'Verde',h:'#2fa84a',m:['amarillo','azul']},
  morado:{n:'Morado',h:'#7d3cc0',m:['rojo','azul']}, rosa:{n:'Rosa',h:'#ff8fb4',m:['rojo','blanco']},
  celeste:{n:'Celeste',h:'#74c8f5',m:['azul','blanco']}, gris:{n:'Gris',h:'#98a0a8',m:['negro','blanco']},
  crema:{n:'Crema',h:'#ffe79c',m:['amarillo','blanco']}, choco:{n:'Chocolate',h:'#70301f',m:['rojo','negro']},
  noche:{n:'Azul noche',h:'#1d2c78',m:['azul','negro']}
};
const BASES = ['rojo','amarillo','azul','blanco','negro'];
const el = (x,y,a,b=a) => `M${x-a} ${y}a${a} ${b} 0 1 0 ${2*a} 0a${a} ${b} 0 1 0 ${-2*a} 0Z`;
const re = (x,y,w,h) => `M${x} ${y}h${w}v${h}h${-w}Z`;
const FULL = re(0,0,400,300);

// r: zonas [nombre, color, trazo], de atrás hacia delante. d: líneas de detalle.
const THEMES = [
 {name:'Castillo al atardecer', r:[
  ['el cielo','naranja',FULL], ['el sol','amarillo',el(318,92,46)],
  ['la colina','verde','M0 232Q90 176 200 200T400 206V300H0Z'],
  ['el castillo','rosa','M92 232V126H138V150H156V138H172V150H190V138H210V150H228V138H244V150H262V126H308V232Q200 250 92 232Z'],
  ['los techos','morado','M82 128L115 66L148 128ZM252 128L285 66L318 128Z'],
  ['la puerta','choco','M176 240V204Q200 168 224 204V240Z'],
  ['las banderas','rojo','M115 66V28L150 40L115 52ZM285 66V28L320 40L285 52Z']],
  d:'M200 188V240M107 160h16v20h-16ZM277 160h16v20h-16ZM156 176h22M222 176h22'},
 {name:'Fiesta bajo el mar', r:[
  ['el agua','celeste',FULL], ['la arena','crema','M0 250Q60 226 130 246T270 244T400 236V300H0Z'],
  ['las algas','verde','M34 254Q14 214 36 180T30 110Q62 146 54 186T62 252ZM356 246Q338 200 358 166T350 96Q386 134 378 178T388 244Z'],
  ['el pulpo','morado','M226 208Q214 120 278 116T334 206Q352 232 334 246Q316 244 312 224Q306 252 288 250Q282 238 284 226Q272 254 252 248Q250 236 256 222Q240 246 218 236Q210 222 226 208Z'],
  ['la cola y la aleta','rojo','M80 118L34 78Q46 118 34 158ZM118 82Q134 44 176 62L170 90Z'],
  ['el pez','naranja','M72 118Q112 62 172 82Q210 98 218 120Q204 152 160 160Q104 164 72 118Z'],
  ['el coral','rosa','M108 256V222Q88 220 90 192H104Q104 206 112 206V176H128V212Q138 210 138 190H152Q154 224 128 230V256Z']],
  d:el(186,112,7)+el(262,164,8)+el(300,164,8)+'M266 190Q282 204 298 190M150 92Q136 118 150 148M196 134Q204 138 210 132'+el(226,74,7)+el(240,50,10)},
 {name:'Pastel gigante', r:[
  ['la pared','celeste',FULL], ['la mesa','choco',re(0,248,400,52)],
  ['el piso grande','rosa','M88 180H312V248H88Z'], ['el piso mediano','crema','M120 122H280V180H120Z'],
  ['el piso pequeño','blanco','M152 74H248V122H152Z'],
  ['el glaseado','morado','M88 176H312V198Q300 214 288 198Q274 220 258 198Q244 212 230 198Q214 222 198 198Q184 212 170 198Q154 220 140 198Q126 212 114 198Q100 216 88 198Z'],
  ['las velas','amarillo','M166 74V38H178V74ZM222 74V38H234V74Z'],
  ['la cereza','rojo',el(200,60,17)]],
  d:'M200 44Q204 24 220 20M172 38Q162 26 172 14Q182 26 172 38M228 38Q218 26 228 14Q238 26 228 38M120 150H280'+el(140,136,5)+el(180,136,5)+el(220,136,5)+el(260,136,5)},
 {name:'Viaje al espacio', r:[
  ['el espacio','noche',FULL], ['la luna','gris','M0 246Q120 202 250 238T400 232V300H0Z'],
  ['el planeta','morado',el(82,84,42)], ['el anillo','amarillo','M22 104Q84 118 146 58L152 68Q92 136 20 116Z'],
  ['el fuego','naranja','M206 196H254Q262 222 246 226Q242 246 230 256Q218 246 214 226Q198 222 206 196Z'],
  ['las alas','rojo','M196 138L160 184V210L200 190ZM264 138L300 184V210L260 190Z'],
  ['el cohete','blanco','M196 196Q180 92 230 28Q280 92 264 196Z'],
  ['la punta','rojo','M203 78Q212 50 230 28Q248 50 257 78Z'],
  ['la ventana','celeste',el(230,118,18)]],
  d:'M194 172H266M322 60l6 12 12 6-12 6-6 12-6-12-12-6 12-6ZM350 140l4 8 8 4-8 4-4 8-4-8-8-4 8-4ZM130 172l4 8 8 4-8 4-4 8-4-8-8-4 8-4Z'+el(80,262,14,6)+el(310,262,18,7)+el(230,118,11)},
 {name:'Dinosaurio y volcán', r:[
  ['el cielo','crema',FULL], ['el humo','gris','M230 70Q206 66 214 44Q218 20 246 28Q262 4 288 22Q318 14 320 42Q334 66 304 70Z'],
  ['el volcán','choco','M150 250L240 78H294L390 250Z'],
  ['la lava','rojo','M236 74H298L322 128Q312 150 300 126Q292 178 276 136Q264 160 254 124Q240 146 218 116Z'],
  ['el suelo','naranja','M0 240Q100 222 210 240T400 236V300H0Z'],
  ['el dinosaurio','verde','M58 92Q62 56 104 58Q142 58 142 88Q140 108 114 110Q112 128 124 146Q148 172 146 210Q184 226 206 196Q208 242 150 250V270H122V256H94V270H66V240Q44 204 66 156Q76 124 58 92Z'],
  ['la barriga','amarillo','M104 156Q134 182 122 236Q92 244 88 204Q88 172 104 156Z']],
  d:el(108,78,6)+'M118 98H138M62 100L46 108L62 120M62 134L44 142L58 154M56 168L38 178L54 190M94 190H122M94 212H122M112 140L132 134L128 146'},
 {name:'Helado de verano', r:[
  ['el cielo','celeste',FULL], ['el sol','amarillo',el(66,62,38)],
  ['el mar','azul','M0 196Q50 184 100 196T200 196T300 196T400 196V300H0Z'],
  ['la arena','crema','M0 256Q200 226 400 256V300H0Z'],
  ['el cono','naranja','M146 168H254L200 288Z'],
  ['la bola de fresa','rosa','M140 170Q126 118 172 112Q216 116 208 170Q198 186 186 172Q174 188 162 172Q150 184 140 170Z'],
  ['la bola de uva','morado','M194 170Q188 116 232 112Q274 120 260 170Q250 184 240 172Q228 188 216 172Q204 184 194 170Z'],
  ['la bola de menta','verde','M154 122Q146 58 200 54Q254 58 246 122Q234 136 222 122Q210 138 198 122Q186 138 176 122Q164 134 154 122Z'],
  ['la cereza','rojo',el(200,42,16)]],
  d:'M200 26Q204 12 222 8M164 208L232 172M182 248L248 184M236 208L168 172M218 248L152 184M320 196V120M320 124L372 180H320M302 196H384L372 214H314Z'},
 {name:'Gato en el tejado', r:[
  ['la noche','noche',FULL], ['la luna','crema',el(300,88,56)],
  ['el tejado','rojo','M0 230L200 206L400 230V300H0Z'],
  ['la chimenea','gris','M36 142H104V222L36 230Z'],
  ['el gato','naranja','M150 226Q132 172 160 142Q142 118 148 66L172 84Q194 76 216 84L240 66Q246 118 228 142Q250 166 244 206Q286 214 278 168Q274 146 292 146Q314 172 296 208Q278 236 238 228Z'],
  ['la barriga','blanco',el(194,190,26,32)],
  ['la bufanda','verde','M156 136Q194 160 232 136L236 152Q226 160 218 160L226 192H206L202 164Q176 164 152 152Z']],
  d:el(176,108,6)+el(212,108,6)+'M190 120H198L194 126ZM194 126Q186 136 178 128M194 126Q202 136 210 128M164 120L138 114M164 126L138 130M224 120L250 114M224 126L250 130M0 258L200 236L400 258M60 226V250M130 216V242M280 218V244M340 224V250M30 142H110'},
 {name:'Casa embrujada', r:[
  ['el cielo','morado',FULL], ['la luna','amarillo',el(76,72,42)],
  ['el pasto','verde','M0 240Q110 214 220 236T400 228V300H0Z'],
  ['la casa','gris','M150 244V130H206V90H262V130H318V244Z'],
  ['los techos','negro','M196 92L234 30L272 92ZM138 134L178 98H206V134ZM262 134V98H290L330 134Z'],
  ['la puerta','choco','M214 244V190Q234 164 254 190V244Z'],
  ['el fantasma','blanco','M58 238Q48 150 88 146Q128 150 118 238L106 226L96 240L86 226L74 240Z'],
  ['la calabaza','naranja','M326 256Q322 222 348 224Q360 216 372 224Q396 224 390 256Q384 280 358 278Q332 280 326 256Z']],
  d:el(78,178,5)+el(98,178,5)+el(88,194,6,8)+'M168 156h24v28h-24ZM276 156h24v28h-24ZM222 106h24v24h-24ZM180 156v28M288 156v28M358 222Q356 208 368 206M340 244l8-10 8 10ZM362 244l8-10 8 10ZM340 258Q358 272 378 258Z'}
];

const CW=768, CH=576, K=CW/400, GW=160, GH=120;
const mk=(w,h)=>{const c=document.createElement('canvas');c.width=w;c.height=h;return c};
const grid=mk(GW,GH), gx=grid.getContext('2d',{willReadFrequently:true});
const rgb=h=>[1,3,5].map(i=>parseInt(h.substr(i,2),16));

// Prepara un tema: máscaras por zona, mapa de zonas, líneas y muestra coloreada.
function buildArt(theme){
  if(theme.art) return theme.art;
  const paths=theme.r.map(r=>new Path2D(r[2])), det=new Path2D(theme.d);
  const masks=paths.map((p,i)=>{
    const c=mk(CW,CH),x=c.getContext('2d'); x.scale(K,K); x.fill(p);
    x.globalCompositeOperation='destination-out'; for(let j=i+1;j<paths.length;j++) x.fill(paths[j]);
    return c;
  });
  const map=new Uint8Array(GW*GH);
  masks.forEach((m,i)=>{gx.clearRect(0,0,GW,GH);gx.drawImage(m,0,0,GW,GH);
    const d=gx.getImageData(0,0,GW,GH).data; for(let k=0;k<map.length;k++) if(d[k*4+3]>127) map[k]=i;});
  const edge=new Uint8Array(GW*GH);
  for(let y=0;y<GH;y++)for(let x=0;x<GW;x++){const k=y*GW+x,v=map[k];
    for(let a=-2;a<=2;a++)for(let b=-2;b<=2;b++){const X=x+a,Y=y+b;if(X>=0&&Y>=0&&X<GW&&Y<GH&&map[Y*GW+X]!==v)edge[k]=1;}}
  const line=mk(CW,CH),lx=line.getContext('2d');
  lx.scale(K,K);lx.lineJoin=lx.lineCap='round';lx.strokeStyle='#241c33';lx.lineWidth=2.6;
  // cada contorno se borra donde lo tapa una zona posterior
  paths.forEach((p,i)=>{if(i){lx.globalCompositeOperation='destination-out';lx.fill(p);lx.globalCompositeOperation='source-over';lx.stroke(p);}});
  lx.lineWidth=2.2;lx.stroke(det);
  const ref=mk(CW,CH),rx=ref.getContext('2d');rx.scale(K,K);
  paths.forEach((p,i)=>{rx.fillStyle=COLORS[theme.r[i][1]].h;rx.fill(p);});
  rx.setTransform(1,0,0,1,0,0);rx.drawImage(line,0,0);
  const need=[...new Set(theme.r.map(r=>r[1]))];
  return theme.art={theme,masks,map,edge,line,ref,need,cols:theme.r.map(r=>rgb(COLORS[r[1]].h))};
}

// Mide un cuadro de verdad, píxel por píxel. Se usa igual para ti y para los rivales.
function measure(paint,art){
  gx.clearRect(0,0,GW,GH);gx.drawImage(paint,0,0,GW,GH);
  const d=gx.getImageData(0,0,GW,GH).data,N=art.cols.length,n=Array(N).fill(0),ok=Array(N).fill(0),pt=Array(N).fill(0);
  let en=0,eo=0;
  for(let k=0;k<art.map.length;k++){const r=art.map[k],c=art.cols[r],q=k*4;n[r]++;let g=0;
    if(d[q+3]>140){pt[r]++;g=Math.hypot(d[q]-c[0],d[q+1]-c[1],d[q+2]-c[2])<66;if(g)ok[r]++;}
    if(art.edge[k]){en++;if(g)eo++;}}
  const s=a=>a.reduce((x,y)=>x+y,0),T=art.map.length;
  return {cov:Math.min(1,s(pt)/T*1.02),acc:Math.min(1,(.5*s(ok)/T+.5*s(ok.map((v,i)=>v/Math.max(1,n[i])))/N)*1.03),
    clean:Math.min(1,eo/en*1.12),reg:ok.map((v,i)=>v/Math.max(1,n[i]))};
}

const TOOLS={
  pincel:{n:'Pincel',w:15}, brocha:{n:'Brocha',w:36}, rodillo:{n:'Rodillo',w:76}, espray:{n:'Espray',w:62}, borrar:{n:'Borrador',w:40}
};
const tmp=mk(CW,CH),tx=tmp.getContext('2d');
function rawSeg(x,tool,a,b,c,e,col){
  const w=TOOLS[tool].w,dx=c-a,dy=e-b,L=Math.hypot(dx,dy);
  x.strokeStyle=x.fillStyle=col;x.lineJoin='round';
  if(tool==='espray'){
    const n=Math.max(1,Math.ceil(L/9));
    for(let i=1;i<=n;i++){const X=a+dx*i/n,Y=b+dy*i/n;
      x.beginPath();x.arc(X,Y,w*.27,0,7);x.fill();
      for(let j=0;j<20;j++){const r=w*.62*Math.sqrt(Math.random()),t=Math.random()*6.28;x.beginPath();x.arc(X+Math.cos(t)*r,Y+Math.sin(t)*r,1+Math.random()*2.6,0,7);x.fill();}}
    return;
  }
  x.lineCap=tool==='rodillo'?'square':'round';x.lineWidth=tool==='rodillo'?w*.8:w;
  x.beginPath();x.moveTo(a,b);x.lineTo(c+.01,e);x.stroke();
  if(tool==='borrar'||L<1) return;
  // cerdas: vetas suaves que dan textura de pintura
  const nx=-dy/L,ny=dx/L,m=tool==='pincel'?2:6;x.lineCap='butt';x.lineWidth=w/26+.8;
  for(let i=0;i<m;i++){const o=((i+.5)/m-.5)*w*.82;x.strokeStyle=i%2?'rgba(255,255,255,.12)':'rgba(20,10,40,.09)';
    x.beginPath();x.moveTo(a+nx*o,b+ny*o);x.lineTo(c+nx*o,e+ny*o);x.stroke();}
}
// Pinta un tramo; con máscara, la pintura no sale de la zona.
function seg(x,tool,a,b,c,e,col,mask){
  x.save();
  if(!mask){if(tool==='borrar')x.globalCompositeOperation='destination-out';rawSeg(x,tool,a,b,c,e,col);}
  else{
    const w=TOOLS[tool].w+6,X=Math.max(0,Math.floor(Math.min(a,c)-w)),Y=Math.max(0,Math.floor(Math.min(b,e)-w)),
      W=Math.min(CW,Math.ceil(Math.max(a,c)+w))-X,H=Math.min(CH,Math.ceil(Math.max(b,e)+w))-Y;
    if(W>0&&H>0){tx.save();tx.beginPath();tx.rect(X,Y,W,H);tx.clip();tx.clearRect(X,Y,W,H);rawSeg(tx,tool,a,b,c,e,col);
      tx.globalCompositeOperation='destination-in';tx.drawImage(mask,0,0);tx.restore();
      if(tool==='borrar')x.globalCompositeOperation='destination-out';x.drawImage(tmp,X,Y,W,H,X,Y,W,H);}
  }
  x.restore();
}
