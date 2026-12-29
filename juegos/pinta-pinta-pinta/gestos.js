// Gestos de verdad: cada botón hace lo que dice. Y el carrusel de la feria.
const BUEN=s=>s.trim().replace(/^¡/,'');
/* qué gesto toca según las palabras del botón */
const GES=[[/^(Salud|Hola)/,'hola'],[/Acarici|cosquill|Abraz|mimo/i,'mimo'],[/^Bailar/,'baila'],[/^Dormir|siesta/,'duerme'],[/^(Descansar|Tomar el sol)/,'descansa'],[/^Sentarme a comer/,'come'],[/^(Sentarme|Ver un cap)/,'sienta'],[/^Leer/,'lee'],[/^(Abrir|Levantar)/,'abre'],[/foto/,'foto'],[/^(Lanzar|Darle)/,'lanza'],[/deseo/,'deseo'],[/^Escuchar/,'escucha'],[/^Oler/,'huele'],[/^Calentar/,'calienta'],[/^Regar/,'riega'],[/^Empujar/,'empuja'],[/^(Encender|Decorar|Hornear|Mojar|Tocar(lo|la| la bocina|))$|^(Encender|Decorar|Hornear|Tocar l)/,'usa'],[/^(Mirar|Preguntar|Asomar|Buscar|Contar)/,'mira'],[/^Jugar/,'juega'],[/^(Saltar|Subir|Trepar|Despegar|Rebotar|Desliz|Volar)/,'salta'],[/^(Probar|Comer|Merendar|Tomar|Servir|Pedir|Morder|Beber|Asar|Cenar|Desayunar)/,'come']];
const gesto3=s=>{const b=BUEN(s.b||'');if(s.ge)return s.ge;if(s.q==='musica'&&/^(Tocar|Cantar)$/.test(b))return'musica';for(const[r,g]of GES)if(r.test(b))return g;return{rico:'come',musica:'musica',baile:'baila',mimo:'mimo',siesta:'descansa',super:'salta',salto:'admira',giro:'admira'}[s.q]||'admira'};
const DURA={hola:2.4,mimo:2.8,baila:3.6,duerme:3.4,descansa:3.2,sienta:3,lee:3.4,abre:2,foto:2.2,lanza:2.2,deseo:2.8,escucha:3,huele:2.4,calienta:2.8,riega:2.8,empuja:2.2,usa:2,mira:2.4,juega:3,salta:1.7,come:3.2,musica:3.4,admira:2.2};
const DICE3={hola:'¡Hola, hola!',mimo:'Con mucho cariño…',baila:'¡A bailar!',duerme:'Zzz… zzz…',descansa:'Ahh, qué cómodo…',sienta:'Te sentaste un ratito.',lee:'Había una vez…',abre:'¿Qué habrá dentro?',foto:'Tres, dos, uno… ¡clic!',lanza:'¡Allá va!',deseo:'Cierra los ojos y pide algo…',escucha:'Shhh…',huele:'Mmm, qué rico huele…',calienta:'Qué calorcito…',riega:'Glu, glu, glu…',empuja:'¡Uf, uf, con fuerza!',usa:'A ver, a ver…',mira:'A ver de cerca…',juega:'¡Concentración!',salta:'¡Arriba!',come:'¡Ñam, ñam!',musica:'¡Suena la música!',admira:'¡Oooh!'};
/* la pose: P son brazos, piernas y cabeza */
function pose3(q,g,t,d){const{P,cu}=q.userData,S=Math.sin,A=(p,x,y,z)=>p.rotation.set(x,y,z),dos=(x,z)=>{A(P.bi,x,0,-z);A(P.bd,x,0,z)},sien=()=>{A(P.pi,-1.42,0,-.08);A(P.pd,-1.42,0,.08)};
 switch(g){
 case'hola':A(P.bd,0,0,2.55+S(t*11)*.42);A(P.cab,0,0,-.12+S(t*5.5)*.05);cu.position.y+=Math.abs(S(t*5.5))*1.6;break;
 case'mimo':A(P.bd,-1.25+S(t*7)*.18,0,-.15+S(t*7)*.4);cu.rotation.x=.16;A(P.cab,.12,0,S(t*3.5)*.1);break;
 case'baila':{const k=S(t*8);cu.position.y+=Math.abs(k)*3;A(P.bi,0,0,-1.6-k*.9);A(P.bd,0,0,1.6-k*.9);P.pi.rotation.x=Math.max(0,k)*.7;P.pd.rotation.x=Math.max(0,-k)*.7;A(P.cab,0,0,k*.16);break}
 case'duerme':A(P.cab,0,0,S(t*1.6)*.03);dos(-.35,.1);break;
 case'descansa':sien();dos(-.5,.12);A(P.cab,.14,0,.2+S(t*1.4)*.05);break;
 case'sienta':sien();P.pi.rotation.x+=S(t*5)*.22;P.pd.rotation.x-=S(t*5)*.22;dos(-.55,.05);A(P.cab,0,S(t*1.5)*.4,0);break;
 case'monta':A(P.pi,-.55,0,-.55);A(P.pd,-.55,0,.55);A(P.bi,-1.2,0,.2);A(P.bd,0,0,2.4+S(t*7)*.35);A(P.cab,0,S(t*1.3)*.3,.05);break;
 case'columpia':sien();P.pi.rotation.x+=S(t*2)*.4;P.pd.rotation.x+=S(t*2)*.4;A(P.bi,-.6,0,-2.2);A(P.bd,-.6,0,2.2);break;
 case'lee':dos(-1.15,-.12);A(P.cab,.2,S(t*2.2)*.16,0);break;
 case'abre':{const k=Math.min(1,Math.max(0,(t-.6)*4));dos(-1.2-k*1.5,.1+k*.3);cu.rotation.x=.18*(1-k);break}
 case'foto':dos(-1.75,-.2);A(P.cab,0,0,S(t*2)*.1);break;
 case'lanza':{const k=t<.8?-Math.min(1,t*1.6):Math.min(1,(t-.8)*9);A(P.bd,k<0?2.2*-k:-2.3*k+.4,0,k<0?.5:.1);A(P.bi,-.6,0,-.4);cu.rotation.x=k*.16;break}
 case'deseo':dos(-1.5,-.42);A(P.cab,.16,0,S(t*2)*.05);break;
 case'escucha':A(P.bd,-.5,0,2.35);A(P.cab,0,0,-.24+S(t*3)*.06);break;
 case'huele':dos(-1,-.2);cu.rotation.x=.1+S(t*3)*.1;A(P.cab,-.12+S(t*3)*.12,0,0);break;
 case'calienta':dos(-1.4,-.1+S(t*9)*.1);A(P.cab,.05,0,S(t*2)*.08);break;
 case'riega':A(P.bd,-1.35+S(t*4)*.12,0,.1);A(P.cab,.12,0,0);break;
 case'empuja':dos(-1.5,-.05);cu.rotation.x=.24+S(t*6)*.08;P.pi.rotation.x=.5;P.pd.rotation.x=-.3;break;
 case'usa':A(P.bd,-1.5+S(t*9)*.25,0,-.05);cu.rotation.x=.1;break;
 case'mira':A(P.bd,-2.2,0,-.55);cu.rotation.x=.1;A(P.cab,.04,S(t*2.4)*.4,0);break;
 case'juega':A(P.bi,-1.35+S(t*17)*.2,0,.1);A(P.bd,-1.35-S(t*15)*.2,0,-.1);cu.rotation.z=S(t*6)*.05;A(P.cab,.08,0,S(t*6)*.08);break;
 case'salta':dos(-.2,2.6);break;
 case'come':{const k=S(t*7.5);A(P.bd,-1.95-k*.16,0,-.5);A(P.bi,-1.2,0,.25);A(P.cab,.05+Math.max(0,k)*.1,0,0);break}
 case'mesa':sien();P.pi.rotation.x+=S(t*4)*.15;P.pd.rotation.x-=S(t*4)*.15;A(P.bd,-1.7-S(t*7)*.35,0,-.4);A(P.bi,-1.2,0,.1);A(P.cab,.04+Math.max(0,S(t*7))*.1,0,0);break;
 case'nada':dos(-.4,1.5+S(t*7)*.7);A(P.cab,0,0,S(t*3.5)*.12);break;
 case'musica':A(P.bi,-1.25+S(t*13)*.32,0,-.05+S(t*3)*.2);A(P.bd,-1.25-S(t*13)*.32,0,.05+S(t*3)*.2);A(P.cab,.05,0,S(t*6.5)*.14);cu.position.y+=Math.abs(S(t*6.5))*1.2;break;
 case'desfila':A(P.bd,0,0,2.4+S(t*9)*.35);break;
 case'admira':{const k=Math.abs(S(t*9));A(P.bi,-1.5,0,.55-k*.4);A(P.bd,-1.5,0,-.55+k*.4);cu.position.y+=Math.abs(S(t*4.5))*2;break}}
 if(g!=='empuja'&&g!=='juega')cu.rotation.z=0}
/* cositas que llevas en la mano mientras lo haces */
const COMI3=[[/té\b|café|chocolate caliente|\bagua|jugo|poci|beb|Aguas/i,'taza'],[/helado|barquillo|cono|paleta|gelato/i,'cono'],[/pizza|trozo|queso/i,'trozo'],[/malva/i,'malva'],[/pastel|cupcake|merien|sándwich|postre|dulce/i,'dulce'],[/fruta|manzana|mora|fresa/i,'fruta'],[/algod/i,'nube'],[/pan\b|croiss|hojuel|tortit|tortilla/i,'pan']];
const PROP3={taza(a){a('cyl','#ffffff',0,0,0,[.62,.6,.62]);a('cyl','#c98f6a',0,.28,0,[.52,.08,.52]);a('fat','#ff9ecb',.4,0,0,[.4,.4,.3])},cono(a){a('cone','#f2c08c',0,-.3,0,[.5,.8,.5],[Math.PI,0,0]);a('sph','#ffa8c4',0,.2,0,.66);a('sph','#ff6f7f',0,.6,0,.2)},trozo(a){a('cone','#ffd98a',0,-.1,0,[1,1,.22],[Math.PI,0,0]);a('soft','#e8a860',0,.42,0,[1,.24,.3]);for(const[x,y]of[[-.2,.15],[.2,.1],[0,-.2]])a('sph','#ff7f7f',x,y,.12,[.2,.2,.1])},malva(a){a('cyl','#b98a6a',0,-.6,0,[.09,1.4,.09]);a('soft','#fff3e8',0,.2,0,[.55,.6,.5]);a('soft','#e8bd90',0,.42,0,[.5,.2,.45])},dulce(a){a('cone','#ffc2da',0,-.2,0,[.7,.7,.7],[Math.PI,0,0]);a('sph','#fff3cf',0,.15,0,[.85,.55,.85]);a('sph','#ffffff',0,.4,0,[.55,.45,.55]);a('sph','#ff6f7f',0,.7,0,.24)},fruta(a){a('sph','#ff7f8f',0,0,0,[.75,.7,.7]);a('leaf','#8fd0a0',.12,.45,0,.35)},nube(a){a('cone','#ffffff',0,-.5,0,[.3,.9,.3],[Math.PI,0,0]);for(const[x,y]of[[0,.3],[.3,.1],[-.3,.1]])a('sph','#ffc2dc',x,y,0,.7)},pan(a){for(let i=0;i<3;i++)a('sph',i%2?'#e8b06a':'#f0c088',-.35+i*.35,i%2*.08,0,[.5,.5,.5])},galleta(a){a('cyl','#e8b88a',0,0,0,[.85,.2,.85],[1.57,0,0]);for(const[x,y]of[[-.2,.15],[.2,.12],[0,-.2],[.18,-.2]])a('sph','#8a5a4a',x,y,.12,.14)},
 libro(a){for(const s of[-1,1]){a('soft','#ff9ecb',s*.52,0,0,[1.05,1.3,.14],[0,-s*.35,0]);a('soft','#fffdf6',s*.5,.02,.1,[.92,1.15,.1],[0,-s*.35,0])}},camara(a){a('soft','#8e7dff',0,0,0,[1.1,.75,.4]);a('cyl','#ffffff',0,0,.25,[.55,.25,.55],[1.57,0,0]);a('cyl','#5a4f86',0,0,.36,[.38,.2,.38],[1.57,0,0]);a('soft','#ffd23f',.35,.45,0,[.25,.2,.25])},regadera(a){a('cyl','#8ecbff',0,0,0,[.8,.8,.8]);a('cyl','#8ecbff',.1,.1,.7,[.18,1,.18],[1,0,0]);a('cyl','#ffffff',.1,.4,1.1,[.4,.15,.4],[1,0,0]);a('fat','#5fa8e8',0,.45,0,[.7,.7,.3])},bola(a){a('sph','#ff9ecb',0,0,0,.8);a('fat','#ffffff',0,0,0,[.86,.86,.3])},aro(a){a('fat','#ffd23f',0,0,0,[1.3,1.3,.5])},moneda(a){a('cyl','#ffd23f',0,0,0,[.7,.14,.7],[1.57,0,0]);a('star','#fff3b0',0,0,.08,[.36,.36,.2])}};
const cosa3=(U,k,tam=1)=>{const f=new U.Fig();f.w=.045;PROP3[k]((q,c,x,y,z,s,r)=>f.add(q,c,[x,y,z],typeof s==='number'?[s,s,s]:s,r));const m=U.malla(f);m.scale.setScalar(tam);return m};
/* corazones, notas, estrellas y letras que suben flotando */
const TEXF=new Map();
function flota3(U,D,x,y,z,que,c='#ff7fa8',k=1){const T=U.T,ky=que+c;if(!TEXF.has(ky)){const v=document.createElement('canvas');v.width=v.height=96;const q=v.getContext('2d');q.translate(48,50);q.lineJoin='round';q.lineWidth=9;q.strokeStyle='#1b1b2f';q.fillStyle=c;q.beginPath();if(que==='cora'){q.moveTo(0,30);q.bezierCurveTo(-46,0,-28,-36,0,-14);q.bezierCurveTo(28,-36,46,0,0,30)}else if(que==='estre'){for(let i=0;i<10;i++){const a=i*Math.PI/5-Math.PI/2,r=i%2?15:34;q.lineTo(Math.cos(a)*r,Math.sin(a)*r)}q.closePath()}else if(que==='nota'){q.moveTo(24,-34);q.lineTo(24,16);q.ellipse(11,18,14,11,-.3,0,7);q.moveTo(14,-34);q.lineTo(14,10);q.lineTo(24,10);q.lineTo(24,-12);q.lineTo(36,-2);q.lineTo(36,-18);q.closePath()}else if(que==='flor'){for(let i=0;i<5;i++){const a=i*1.257;q.moveTo(Math.sin(a)*18+13,Math.cos(a)*18);q.arc(Math.sin(a)*18,Math.cos(a)*18,13,0,7)}}else{q.font='68px "Lilita One",sans-serif';q.textAlign='center';q.textBaseline='middle';q.strokeText(que,0,0);q.fillText(que,0,0)}if(que.length>1||'?!'.includes(que)&&0){q.stroke();q.fill()}const t=new T.CanvasTexture(v);t.encoding=T.sRGBEncoding;TEXF.set(ky,t)}
 const s=new T.Sprite(new T.SpriteMaterial({map:TEXF.get(ky),transparent:true,depthTest:false}));s.position.set(x,y,z);s.scale.setScalar(1.25*k);D.G.add(s);(D.flo=D.flo||[]).push({s,t:0,x,k,f:D.flo?.length||0})}
/* globito de texto: ¡Hola! */
function globito3(U,D,x,y,z,txt){const m=U.letra(txt,'#ff86b8'),s=new U.T.Sprite(new U.T.SpriteMaterial({map:m.map,transparent:true,depthTest:false}));s.position.set(x,y,z);s.scale.set(4.4,.96,1);D.G.add(s);(D.flo=D.flo||[]).push({s,t:0,x,fijo:1,map:1})}
const flotan3=(D,d)=>{if(!D.flo?.length)return;D.flo=D.flo.filter(f=>{f.t+=d;const m=f.s.material;if(f.fijo){m.opacity=Math.min(1,f.t*6,(2.1-f.t)*4);if(f.t<2.1)return true;m.map.dispose()}else{f.s.position.y+=d*1.7;f.s.position.x=f.x+Math.sin(f.t*4+f.f)*.3;f.s.scale.setScalar(1.25*f.k*Math.min(1,f.t*5));m.opacity=Math.min(1,(1.7-f.t)*2);if(f.t<1.7)return true}D.G.remove(f.s);m.dispose();return false})};
/* a qué altura está el asiento de un mueble */
const alto3=(U,m,x,z,max=3.4)=>{if(!m)return null;m.updateMatrixWorld(true);const r=new U.T.Raycaster(new U.T.Vector3(x,20,z),new U.T.Vector3(0,-1,0)),h=r.intersectObject(m,false).find(h=>h.point.y<max);return h?h.point.y:null};
/* ---------- carrusel de dos pisos con luces, espejos y animalitos ---------- */
const ANIC=[['uni','#ffffff',['#ff9ecb','#ffd98a','#a8e8cc','#b0dcfb','#cdb4ff']],['cone','#ffe3f0',['#ffffff','#ffc2da']],['uni','#e6dcff',['#8e7dff','#cdb4ff','#ff9ecb']],['gato','#ffe3b8',['#ffb98a','#ffffff']],['uni','#ffd9e8',['#ffffff','#ffe39a','#ff9ecb']],['oso','#f0c8a0',['#ffffff','#a8e8cc']],['uni','#d6f0ff',['#6fc3ff','#ffffff','#a8e8cc']],['cone','#ffffff',['#b0dcfb','#ffc2da']]];
function animalC(a,[t,c,M],i){const _s=Math.sin,W='#ffffff',cr=c===W?'#ffd6e6':W;
 a('cyl',ORO,0,1.2,-.05,[.24,8.6,.24]);for(let j=0;j<9;j++)a('sph',W,_s(j*1.3)*.14,-2.6+j*.95,-.05+Math.cos(j*1.3)*.14,.2);
 a('sph',c,0,0,0,[1.9,1.75,3.1]);for(const s of[-1,1]){a('cyl',c,s*.5,-1,1,[.5,1.3,.5],[-.75,0,0]);a('cyl',c,s*.5,-1.55,1.15,[.42,.95,.42],[.5,0,0]);a('cyl',c,s*.5,-1,-1,[.5,1.3,.5],[.65,0,0]);a('cyl',c,s*.5,-1.6,-1.3,[.42,.95,.42],[-.3,0,0]);a('sph',M[0],s*.5,-1.95,.95,[.5,.32,.55]);a('sph',M[0],s*.5,-2,-1.2,[.5,.32,.55])}
 a('sph',c,0,1.05,1.3,[1.15,2.2,1.25],[.4,0,0]);a('sph',c,0,2.35,1.85,[1.75,1.65,1.7]);a('sph',t==='uni'?cr:c,0,2,2.5,[1.15,.85,.95]);
 limpio(()=>{for(const s of[-1,1]){a('sph','#c98a9a',s*.2,2.08,2.96,[.12,.14,.08]);a('sph','#ff9cb8',s*.72,2,2.35,[.36,.24,.25])}});dos3b(a,0,2.55,2.58,.95);
 for(const s of[-1,1]){if(t==='cone'){a('sph',c,s*.42,3.75,1.7,[.42,1.7,.36],[0,0,-s*.15]);limpio(()=>a('sph','#ffb7d0',s*.42,3.78,1.9,[.2,1.25,.16],[0,0,-s*.15]))}else if(t==='oso')a('sph',c,s*.66,3.05,1.7,[.7,.7,.45]);else a('cone',c,s*.52,3.3,1.7,[.5,.85,.34],[0,0,-s*.25])}
 if(t==='uni'){a('cone',ORO,0,3.75,2.2,[.42,1.7,.42],[.3,0,0]);limpio(()=>{for(let j=0;j<3;j++)a('fat',W,0,3.35+j*.32,2.08+j*.09,[.4-j*.08,.4-j*.08,.12],[1.87,0,0])})}
 if(t!=='oso'&&t!=='gato')for(let j=0;j<6;j++)a('sph',M[j%M.length],(j%2?.2:-.2),3.1-j*.5,1.35-j*.22-(j<2?-.15:0),[.8,.85,.75]);else a('fat',M[0],0,1.55,1.5,[1.3,1.3,.7],[1.1,0,0]);
 if(t==='cone'||t==='oso')a('sph',M[0],0,.3,-1.7,.75);else for(let j=0;j<4;j++)a('sph',M[j%M.length],_s(j*1.4)*.2,.35-j*.42,-1.65-_s(j*.8)*.35,[.75-j*.09,.8,.7-j*.09]);
 a('soft',M[1]===W?'#ff9ecb':M[1],0,.72,-.05,[1.75,.5,1.7]);a('soft',ORO,0,.95,-.85,[1.4,.7,.28]);a('sph',M[0],0,.95,.65,[.5,.5,.4]);limpio(()=>{for(const s of[-1,1]){a('star',ORO,s*.97,.1,0,[.75,.75,.4],[0,s*1.57,0]);a('sph',W,s*.95,.1,.75,.24);a('sph',W,s*.95,.1,-.75,.24)}})}
function carrusel3(U,D,P,X,Z,k){const T=U.T,L=U.K.lin,S=Math.sin,C=Math.cos,V=['#ffb3d4','#fff6ee'],rs=[],gr=new T.Group(),qq=new T.Group();qq.position.set(X,0,Z);qq.scale.setScalar(k);D.G.add(qq);qq.add(gr);
 const mete=(f,g=gr)=>{const m=P.suelto(0,0,0,f);g.add(m);return m},aro=(n,r,f)=>{for(let i=0;i<n;i++){const t=i/n*Math.PI*2;f(S(t)*r,C(t)*r,i,t)}};
 /* base con escalones, moños y luces */
 mete(a=>{a('cyl','#ffd6e6',0,.35,0,[21,.7,21]);a('cyl','#ffffff',0,.95,0,[19.6,.6,19.6]);a('cyl',ORO,0,1.35,0,[19.8,.22,19.8]);aro(24,9.9,(x,z,i)=>a('sph',i%2?'#ffffff':'#ff9ecb',x,.8,z,[.9,.7,.9]));a('soft','#ffffff',0,.35,10.9,[5,.7,2]);a('soft','#ffb3d4',0,.75,10.4,[4.4,.7,1.6])},qq);
 /* piso que gira, columna con espejos y dibujos */
 mete((a,q)=>{a('cyl','#fff0dc',0,1.55,0,[19,.3,19]);limpio(()=>aro(16,6.2,(x,z,i,t)=>a('soft',i%2?'#ffd6e6':'#fff8ee',x,1.73,z,[2.2,.06,5.6],[0,t,0])));
  a('cyl','#fff6ee',0,6.4,0,[5.2,9.6,5.2]);a('cyl',ORO,0,1.95,0,[5.8,.6,5.8]);a('cyl',ORO,0,10.6,0,[5.8,.5,5.8]);aro(8,2.55,(x,z,i,t)=>{a('sph',ORO,x,6,z,[1.75,3.9,.4],[0,t,0]);a('sph',i%2?'#d8f4ff':'#ffe3f0',x*1.05,6,z*1.05,[1.35,3.4,.35],[0,t,0]);a('sph','#ffffff',x*1.13+C(t)*-.2,6.8,z*1.13+S(t)*.2,[.25,1,.12],[0,t,0]);a(i%2?'star':'sph',i%2?ORO:'#ff9ecb',x*1.04,9,z*1.04,[.9,.9,.5],[0,t,0])});
  /* toldo a rayas, hecho de gajos */
  const N=16,pt=(i,r,y)=>[S(i/N*6.2832)*r,y,C(i/N*6.2832)*r],gajo=(r0,y0,r1,y1)=>{for(let i=0;i<N;i++)for(let j=0;j<3;j++){const i0=i+j/3,i1=i+(j+1)/3,A=pt(i0,r0,y0),B=pt(i1,r0,y0),E=pt(i1,r1,y1),F=pt(i0,r1,y1),m=(i0+i1)/2/N*6.2832,h=y1-y0,e=r0-r1,l=Math.hypot(h,e),n=[S(m)*h/l,e/l,C(m)*h/l],c=L(V[i%2]);q.tri([A,B,E,A,E,F].map(p=>({p,n,c})))}};
  gajo(10.6,11.6,7.2,13.5);gajo(7.2,13.5,3.6,15);gajo(4.9,17.1,2.3,18.4);gajo(2.3,18.4,0.02,20.6);
  a('cyl','#fff6ee',0,11.5,0,[20.6,.5,20.6]);a('cyl',ORO,0,11.9,0,[21.2,.35,21.2]);aro(16,10.35,(x,z,i,t)=>{a('sph',i%2?'#ffe39a':'#ff9ecb',x,10.95,z,[3.6,2.1,.6],[0,t,0])});limpio(()=>aro(16,10.75,(x,z,i,t)=>a(i%2?'sph':'star',i%2?'#ffffff':ORO,x,10.7,z,[.7,.7,.4],[0,t,0])));
  /* segundo pisito */a('cyl','#fff6ee',0,15.9,0,[7.4,2.3,7.4]);a('cyl',ORO,0,14.9,0,[7.8,.35,7.8]);a('cyl',ORO,0,17,0,[9.4,.35,9.4]);aro(8,3.75,(x,z,i,t)=>{a('dome',i%2?'#b0dcfb':'#cdb4ff',x,15.2,z,[1.7,2.6,.4],[0,t,0]);a('sph','#ffffff',x*1.04,15.8,z*1.04,[.5,.8,.3],[0,t,0])});aro(12,4.6,(x,z,i,t)=>a('sph',i%2?'#ffe39a':'#ff9ecb',x,16.6,z,[1.4,1,.4],[0,t,0]));
  a('sph',ORO,0,20.8,0,1.2);a('cyl',ORO,0,21.8,0,[.2,1.6,.2]);a('star','#ffe39a',0,23.2,0,[2.4,2.4,1.6])});
 /* focos que parpadean por turnos */
 const luz=[0,1].map(j=>mete(a=>limpio(()=>{aro(28,10.62,(x,z,i)=>i%2===j&&a('sph',j?'#ffe27a':'#ffffff',x,11.9,z,.55));aro(12,4.72,(x,z,i)=>i%2===j&&a('sph',j?'#ffffff':'#ffe27a',x,17,z,.42))})));
 for(const l of luz)l.castShadow=false;
 const an=ANIC.map((A,i)=>{const m=mete(a=>animalC(a,A,i)),t=i/8*Math.PI*2;m.scale.setScalar(1.08);m.userData.t=t;return m});let ang=0,un=0,ex=0;
 const pon=n=>{const d=Math.min(.1,Math.max(0,n-un));un=n;ang+=d*(.32+ex);gr.rotation.y=ang;an.forEach((m,i)=>{const t=m.userData.t;m.position.set(S(t)*6.9,4.7+S(n*1.9+i*Math.PI*.75)*.75,C(t)*6.9);m.rotation.y=t+Math.PI/2});luz.forEach((l,j)=>l.visible=(Math.floor(n*2.2)+j)%2===0)};pon(0);D.mov.push(pon);
 const v=new T.Vector3();return{dur:12,di2:'¡Agárrate fuerte de tu unicornio!',pose:'monta',cam:[X,12*k+2,Z+37*k,X,6.4*k,Z],va:t=>{ex=t>=1?0:.42;if(t>=1)return[0,0,0,0];qq.updateMatrixWorld(true);v.set(0,.95,-.1);an[0].localToWorld(v);return[v.x,v.y-.95,v.z,gr.rotation.y+an[0].rotation.y]}}}

/* tobogán de la casa del árbol: subes por la escalera y bajas por las hojas */
const tobogan3=(X,Z,k)=>({dur:5,di2:'¡Sube, sube… y a deslizarse!',pose:'columpia',va:t=>{const u=Math.min(1,t/.3),i=Math.min(8.6,Math.max(0,(t-.42)/.4)*8.6);if(t<.3)return[X-7*k,(1+u*9)*k,Z+6*k,Math.PI,'sube'];if(t<.42){const w=(t-.3)/.12;return[X+(-7+13.4*w)*k,10.4*k,Z+5*k,1.57,'anda']}return[X+(7+i*.7)*k,Math.max(0,(9.9-i*1.1)*k-.5),Z+(4+i*.3)*k,1.2]}});
