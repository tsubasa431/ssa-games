// Por dentro: platos, recuerdos, mesas y decoración que llenan cada casa, restaurante y tienda.
/* el plato estrella de cada destino, sobre una mesita */
const PLATO=[
 a=>{pizza3(a,0,.3,0,1.05);a('sph','#ffe39a',0,1.1,-.6,[1.9,1.1,1.5]);for(let i=0;i<5;i++)a('fat','#ffd873',Math.sin(i*1.3)*.4,1.2+i*.08,-.5+Math.cos(i*1.3)*.3,[1.1,1,.6],[Math.PI/2+i*.3,i,0]);a('sph','#e87f6a',0,1.8,-.5,.8)},
 a=>{for(let i=0;i<7;i++){const t=(i-3)*.42;a('sph',i%2?'#e8a86a':'#f0bd82',Math.sin(t)*1.6,.5+Math.cos(t)*.6,0,[.9,1.5-Math.abs(i-3)*.22,1.2-Math.abs(i-3)*.15],[0,0,-t])}['#ffb3d4','#c9adff','#b9ecd4'].forEach((c,i)=>{const x=-1+i;for(const y of[.35,.85])a('cyl',c,x,y,1,[.9,.32,.9]);a('cyl','#fff',x,.6,1,[.8,.2,.8])})},
 a=>{for(let i=0;i<3;i++){const x=-1.2+i*1.2;for(const z of[-.25,.35])a('cyl','#ffd36b',x,.7,z,[1.9,.18,1.9],[Math.PI/2+(z>0?.25:-.25),0,0]);for(let j=0;j<4;j++)a('sph',['#a8dc8e','#ff8f7f','#ffffff','#c98a70'][j],x-.6+j*.4,1.55,.05,.55)}},
 a=>{a('cyl','#ff9fa8',0,.7,0,[2.9,1.3,2.6]);a('cyl','#ffffff',0,1.3,0,[3.2,.25,2.9]);a('cyl','#ffdf9e',0,1.42,0,[2.8,.15,2.5]);for(let i=0;i<5;i++)a('fat','#fff0b8',Math.sin(i*1.3)*.6,1.5,Math.cos(i*1.3)*.5,[1.2,1.1,.7],[Math.PI/2,0,0]);a('sph','#ffffff',.7,1.75,.5,[.9,.45,.8]);a('sph','#ffb04a',.7,1.95,.5,.4);a('cyl','#ffffff',-.7,1.7,.5,[.8,.15,.8]);a('sph','#ff9ecb',-.7,1.8,.5,[.4,.12,.4]);a('soft','#4f7a5c',0,2.1,-1,[1,1.3,.12]);for(const s of[0,.35])a('cyl','#c99a86',1.3+s,2.3,-.2,[.12,3,.12],[0,0,-.7])},
 a=>{a('sph','#d9a98a',0,.9,0,[2.2,2,2]);a('dome','#b5805f',0,1.2,0,[2.5,1.7,2.3]);a('cyl','#8d5a3b',0,2.2,0,[.25,.7,.25]);a('leaf','#a8dcae',1.2,.5,.8,1.2);a('leaf','#c3e8a8',-1.2,.5,.8,1)},
 a=>{a('dome','#ffc98a',0,1.5,0,[2.8,2.2,2.5]);a('soft','#a8dc8e',0,1.35,0,[3,.35,2.7]);a('soft','#ff8f7f',0,1.05,0,[2.7,.3,2.4]);a('soft','#c98a70',0,.75,0,[2.9,.45,2.6]);a('soft','#ffc98a',0,.35,0,[2.7,.55,2.4]);for(const[x,z]of[[-.6,.6],[.5,.7],[0,.1]])a('soft','#fff6e0',x,2.45,z,.25)},
 a=>{a('sph','#ffc2dc',0,1.4,0,2.3);a('fat','#ffe27a',0,1.4,0,[3.8,3.8,.9],[1.2,.25,0]);for(let i=0;i<6;i++)a('star',['#ffffff','#9be8ff'][i%2],Math.sin(i)*1,1.4+Math.cos(i)*.9,1.05,.4)},
 a=>{for(let i=-2;i<3;i++)a('sph','#ffb98a',i*.5,1,-Math.abs(i)*.1,[1.1,1.9,2]);a('cyl','#a8dcae',0,2.1,0,[.3,.7,.3]);for(const s of[-1,1])a('cone','#5a4478',s*.45,1.2,1,[.4,.45,.2]);a('soft','#ffffff',0,.7,1,[.9,.2,.2])},
 a=>{a('cone','#c9ecff',0,.9,0,[2.6,1.9,2.4],[Math.PI,0,0]);for(const[x,y,c]of[[-.6,2,'#ffb3cf'],[.6,2,'#b9ecd4'],[0,2.8,'#fff0b8']])a('sph',c,x,y,0,1.5);a('sph','#ff6f8d',0,3.6,0,.5);a('cyl','#e8a86a',1.1,3,0,[.3,1.8,.3],[0,0,-.4])},
 a=>{for(let i=0;i<3;i++){a('cyl',['#ffd0e2','#fff3cf','#ddccff'][i],0,.5+i*.8,0,[2.8-i*.8,.85,2.6-i*.75]);for(let j=0;j<7;j++)a('sph','#ffffff',Math.sin(j*.9)*(1.35-i*.4),.9+i*.8,Math.cos(j*.9)*(1.25-i*.38),.35)}for(let i=0;i<5;i++)a('cone',ORO,Math.sin(i*1.257)*.4,3,Math.cos(i*1.257)*.4,[.35,.7,.35])},
 a=>{for(let i=0;i<4;i++){const x=-1.05+i%2*2.1,z=-.6+(i>>1)*1.3;a('cyl','#4f6a7a',x,.55,z,[1.4,.9,1.3]);a('cyl','#ffffff',x,.75,z,[1.25,.65,1.15]);a('sph',['#ff9f80','#ffe04f','#ff9ecb','#a8dc8e'][i],x,1.15,z,.65)}a('sph','#ff9f80',0,1.6,.1,[1.9,.7,.9]);a('cone','#ff9f80',-1.1,1.6,.1,[.9,.8,.3],[0,0,-1.57])},
 a=>{for(const[x,c,h]of[[-1,'#ffb3d4',2.4],[.9,'#b9e4ff',2.9],[0,'#fff0b8',1.8]]){a('cone','#ffffff',x,h*.35,0,[.5,h*.9,.5],[Math.PI,0,0]);for(const[u,v]of[[0,0],[.45,-.25],[-.45,-.25],[0,.4]])a('sph',c,x+u,h+v,0,1.1)}}];
/* el recuerdo de cada destino, mide como 2 de alto */
const RECUE=[
 (a,d)=>{a('soft','#8fb4ff',0,.4,0,[2,.45,.8]);a('soft','#fff3cf',0,.62,0,[1.7,.15,.6]);for(const s of[-1,1]){a('soft','#8fb4ff',s*1.05,.62,0,[.6,.3,.45],[0,0,s*.6]);a('soft','#8fb4ff',s*1.25,1.05,0,[.18,.7,.3]);a('sph',ORO,s*1.25,1.45,0,.24)}a('soft','#ff9fa8',-.35,.85,0,[.6,.5,.45]);a('cyl','#ffffff',.5,.95,0,[.4,.6,.4]);a('cyl','#ff9fa8',.5,.95,0,[.42,.14,.42]);a('sph','#ffe0c8',.5,1.45,0,.55);a('cyl','#ffe39a',.5,1.7,0,[.8,.1,.8]);a('cyl','#ffe39a',.5,1.8,0,[.45,.22,.45]);d(.5,1.45,.26,.2)},
 (a,d)=>{for(const s of[-1,1])a('soft','#ffb3d4',s*.5,.6,0,[.35,1.5,.5],[0,0,-s*.35]);a('soft','#ff9cc6',0,1,0,[1.1,.25,.7]);a('soft','#ffb3d4',0,1.6,0,[.45,1.3,.45]);a('cone',ORO,0,2.4,0,[.4,.8,.4])},
 (a,d)=>{a('sph','#ffd36b',0,1.1,0,1.2);for(let i=0;i<6;i++)a('cone',['#ff9ecb','#8fe0d0','#a9c8ff'][i%3],Math.sin(i*1.047)*.9,1.1+Math.cos(i*1.047)*.9,0,[.55,.95,.55],[0,0,-i*1.047]);d(0,1.15,.62,.4)},
 (a,d)=>{a('sph','#ffffff',0,.6,0,[1.4,1.2,1.1]);a('sph','#ffffff',0,1.5,0,[1.3,1.1,1]);for(const s of[-1,1])a('cone','#ff9ecb',s*.4,2.1,0,[.4,.5,.3]);a('sph','#ffffff',.75,1.7,.1,[.4,.9,.4]);a('sph',ORO,0,.8,.55,.45);d(0,1.55,.5,.4)},
 (a,d)=>{a('sph','#b8c4b0',0,.9,0,[1.5,1.8,1.3]);a('sph','#f3f0e0',0,.7,.3,[1.1,1.2,.9]);for(const s of[-1,1])a('sph','#b8c4b0',s*.35,1.95,0,[.25,.8,.25]);a('leaf','#8fd0a0',0,1.9,.1,.8);d(0,1.3,.6,.4)},
 a=>{a('cyl',ORO,0,1.1,0,[2,.4,2],[Math.PI/2,0,0]);a('star','#fff3b0',0,1.1,.22,[1.2,1.2,.6])},
 a=>{a('cyl','#d8eaff',0,.9,0,[1.4,1.7,1.4]);a('cyl','#c99adf',0,1.9,0,[1.1,.35,1.1]);for(let i=0;i<5;i++)a('star','#ffe27a',Math.sin(i*2)*.4,.4+i*.28,.68,.5)},
 (a,d)=>{a('sph','#ffffff',0,1.2,0,[1.5,1.7,1.2]);for(let i=0;i<3;i++)a('sph','#ffffff',-.5+i*.5,.4,0,.55);d(0,1.3,.6,.5);a('sph','#ffb3cf',.5,1,.55,.25)},
 (a,d)=>{a('cone','#f2c08c',0,.7,0,[.9,1.5,.9],[Math.PI,0,0]);a('sph','#ffb3cf',0,1.6,0,1.3);a('sph','#b9ecd4',0,2.3,0,1);d(0,1.65,.64,.4)},
 a=>{a('cyl','#c9adff',0,.8,0,[.22,1.8,.22],[0,0,.2]);a('star',ORO,-.2,2,0,[1.4,1.4,1.2]);a('leaf','#ff9ecb',0,1.35,.15,.5)},
 a=>{for(const s of[-1,1])a('dome','#ffc2dc',0,.5,s*.1,[2,1.8,.9],[s*.5-.2,0,0]);a('sph','#ffffff',0,.8,.4,.8)},
 a=>{a('cyl','#ffffff',0,.8,0,[.18,1.8,.18]);a('cyl','#ff9ecb',0,1.9,0,[1.5,.35,1.5],[Math.PI/2,0,0]);a('fat','#ffffff',0,1.9,.1,[.9,.9,.8])}];
const enchico=(e,x,y,z,k)=>(q,c,a,b,d,s,r)=>e(q,c,x+a*k,y+b*k,z+d*k,(typeof s==='number'?[s,s,s]:s).map(v=>v*k),r);
Object.assign(MUEBLE,{
 gelateria(e){e('soft','#ffb09a',0,1.1,0,[6.6,2.2,2.6]);for(let i=0;i<7;i++)e('soft',i%2?'#ffffff':'#ffd9c8',-2.7+i*.9,1.1,1.25,[.6,1.9,.2]);e('soft','#ffffff',0,2.3,0,[6.9,.35,2.9]);['#ffb3cf','#c9f0a8','#fff0a0','#a8785a','#ffcf9e','#c9adff'].forEach((c,i)=>{const x=-2.5+i;e('sph',c,x,2.8,.4,[1,.9,1.3]);e('sph',shade(c,.2),x,3.2,.3,[.6,.5,.7])});e('soft','#d8f2ff',0,3.6,1.35,[6.6,.15,.3]);for(const s of[-1,1])e('cyl','#ffffff',s*3.2,4.4,0,[.22,4.4,.22]);for(let i=0;i<8;i++)e('soft',i%2?'#ffffff':'#ff9fa0',-3.3+i*.95,6.7,.5,[.95,.3,2.6],[.3,0,0])},
 hornopizza(e){e('soft','#ffe0c8',0,1.5,0,[6,3,3.2]);e('dome','#f0a080',0,2.8,-.1,[6,6.6,3.8]);for(let i=0;i<11;i++){const t=(i-5)*.27;e('soft',i%2?'#f0a080':'#ffc4a8',Math.sin(t)*2.2,2.9+Math.cos(t)*1.8,1.7,[.7,.8,.4],[0,0,-t])}e('soft','#6b4a5c',0,3.1,1.65,[2.9,1.8,.3]);e('cyl','#6b4a5c',0,3.7,1.65,[2.9,.3,2.1],[Math.PI/2,0,0]);for(let i=0;i<3;i++)e('cone',['#ffb04a','#ff8f6a','#ffe04f'][i],-.8+i*.8,3,1.85,[.9,1.6,.4]);e('cyl','#c99a86',1.3,6.4,-.4,[1,2,1]);pizza3(e,-1.6,3.1,1.7,.5);e('cyl','#dcb394',2.6,3.4,1.7,[.2,4.6,.2],[0,0,.15])},
 mesar(e,d,i,te){e('cyl','#ffffff',0,2,0,[4,.3,3.1]);for(let j=0;j<14;j++){const t=j*.449;e('soft',j%2?'#ffffff':te[0],Math.sin(t)*1.95,1.55,Math.cos(t)*1.5,[.9,1,.2],[0,t,0])}e('cyl','#c99a86',0,.8,0,[.5,1.6,.5]);PLATO[i](enchico(e,-.5,2.1,.1,.62));e('cyl',te[1],1.35,2.8,-.2,[.45,1.2,.45]);e('leaf','#ff86b8',1.35,3.6,-.2,.8);e('sph','#ffe39a',1.1,2.35,.9,.4)},
 estrella2(e,d,i,te){e('cyl',te[1],0,.8,0,[4.4,1.6,3.4]);e('cyl','#ffffff',0,1.65,0,[4.8,.3,3.8]);for(let j=0;j<5;j++)e('star',ORO,-1.6+j*.8,.9,1.72-Math.abs(j-2)*.12,.7);PLATO[i](enchico(e,0,1.8,0,1.25))},
 repisa(e,d,i,te){e('soft','#dcb394',0,2.6,-.4,[5.4,5.2,1.4]);for(let r=0;r<2;r++){e('soft','#fff6e6',0,1.6+r*2.4,.15,[4.9,2,.7]);for(let j=0;j<3;j++)RECUE[i](enchico(e,-1.55+j*1.55,.7+r*2.4,.75,.62),()=>{})}for(let j=0;j<6;j++)e('soft',j%2?'#ffffff':te[0],-2.35+j*.94,5.5,.3,[.94,.5,1.6],[.3,0,0])},
 recuerdote(e,d,i,te){e('cyl',te[0],0,.5,0,[4.2,1,3.4]);e('cyl','#ffffff',0,1.05,0,[4.5,.25,3.7]);RECUE[i](enchico(e,0,1.1,0,1.75),(x,y,z,k)=>d(x*1.75,1.1+y*1.75,z*1.75,k*1.75))}});
/* decoración de cada cuarto; tipo: l casa del destino, r restaurante, t tienda, otro = casa del pueblo */
const adorna3=(U,D,R,id,S,hueco)=>{
 const{g,G}=D,i=/^[lrt]\d/.test(id)?+id.slice(1):-1,q=i<0?'':id[0],te=i<0?[R.t,'#ffe39a','#ffb3d4']:LUGAR[i].te,e=(k,c,x,y,z,s,r)=>g.add(k,c,[x,y,z],typeof s==='number'?[s,s,s]:s,r),pa=shade(R.t,.3);
 /* zócalo de madera pintada */
 for(let j=0;j<11;j++){const x=-12.6+j*2.5;if(x>-13&&x<-12||x>-7.4)e('soft',pa,x,2,-6.95,[2.3,3,.25])}e('soft','#ffffff',2.6,3.7,-6.85,[21.6,.35,.4]);
 /* cortinas y macetas de la ventana */
 if(hueco){for(const s of[-1,1]){for(let j=0;j<3;j++)e('cyl',j%2?te[0]:shade(te[0],.25),8+s*(4-j*.6),8.2,-6.5,[.8,5,.6]);e('soft',ORO,8+s*3.6,7.2,-6.2,[2,.3,.4])}e('cyl',ORO,8,10.6,-6.4,[.25,9,.25],[0,0,Math.PI/2]);for(let j=0;j<5;j++){e('cyl','#f0a080',5.4+j*1.3,6.2,-6.4,[.8,.7,.7]);e('leaf',['#ff86b8','#ffe04f','#c9adff'][j%3],5.4+j*1.3,6.9,-6.3,.9)}}
 const DE=CASA3[id];if(!DE){/* techo y paredes con el estilo del destino */if(i>=0){TEM3[i].techo(e);q==='r'?TEM3[i].der(lado(e,1,-1.6,6.6)):TEM3[i].izq(lado(e,-1,1.4,6.4))}else/* banderines */
 for(let j=0;j<19;j++)e('cone',[te[0],te[1],'#ffffff',te[2]][j%4],-12.6+j*1.4,10.3-Math.abs(Math.sin(j*.52))*.7,-6.3,[1,1.2,.25],[Math.PI,0,0]);
 /* lámparas */
 for(const x of q==='r'?[-7.4,-1.4]:[-7.4]){e('cyl','#ffffff',x,10.4,-5.4,[.12,2.4,.12]);e('dome',te[1],x,8.7,-5.4,[2.4,1.9,2.2]);e('sph','#fff6c9',x,8.6,-5.4,1)}
 }
 if(DE)DE.f(e,{U,D,S,R});else{/* planta y alfombra con borde de bolitas */
 for(const[a,b]of[[12.4,-5.6],[-12.7,2.4]]){if(id==='ropa'&&a>0)continue;e('cyl','#ffffff',a,.7,b,[1.5,1.4,1.4]);e('cyl',ORO,a,1.3,b,[1.65,.25,1.55]);for(const[u,v,r]of[[0,2.6,2],[.5,2.1,1.4],[-.5,2.1,1.4],[0,3.6,1.3]])e('sph','#8fd0a0',a+u,v,b,r);for(let j=0;j<4;j++)e('leaf',te[0],a+Math.sin(j*1.6)*.7,2.2+j*.45,b+.85,.5);D.tapa(a-.8,b-.8,a+.8,b+.8)}
 }
 g.liso(()=>{for(let j=0;j<30;j++)e('sph','#ffffff',Math.sin(j*.2094)*6.5,.12,2.2+Math.cos(j*.2094)*3.2,.4);e('star',shade(R.t,.15),0,.1,2.2,[4,.2,4])});
 /* repisa con cositas */
 const rx=q==='r'?2:1.6;if(q!=='r'&&!DE){e('soft','#dcb394',rx,7.2,-6.4,[5,.35,1.2]);for(const s of[-1,1])e('soft','#dcb394',rx+s*1.9,6.8,-6.6,[.3,.7,.7]);if(i>=0)for(let j=0;j<3;j++)RECUE[i](enchico(e,rx-1.6+j*1.6,7.4,-6.3,.75),()=>{});else{for(let j=0;j<5;j++)e('soft',['#ffb3cf','#b9ecd4','#fff3cf','#ddccff','#a9dcf5'][j],rx-1.9+j*.5,8.1,-6.3,[.42,1.4+j%2*.3,.9]);e('cyl','#ffc9a8',rx+1.5,7.8,-6.3,[.9,.8,.8]);e('sph','#8fd0a0',rx+1.5,8.6,-6.3,1.2)}}
 if(q==='r'){/* pizarra con el menú y sartenes colgadas */e('soft','#dcb394',rx,7.3,-6.8,[4.4,4.2,.3]);e('soft','#5c6f78',rx,7.3,-6.6,[3.8,3.6,.25]);PLATO[i]((k,c,a,b,d,s,r)=>{const v=typeof s==='number'?[s,s,s]:s;e(k,c,rx+a*.55,7.4+b*.55,-6.35+d*.1,[v[0]*.55,v[1]*.55,v[2]*.12],r)});for(let j=0;j<3;j++)e('soft','#ffffff',rx,6.8-j*.45,-6.45,[2.4-j*.5,.14,.08]);
  e('cyl',ORO,-4.8,8.9,-6.4,[.18,5,.18],[0,0,Math.PI/2]);for(let j=0;j<4;j++){const x=-6.6+j*1.2;e('cyl','#8f86b8',x,8.3,-6.4,[.14,1.1,.14]);e('cyl',[te[0],'#b8b0d8',te[2],'#ffc4a8'][j],x,7.3,-6.4,[1+j%2*.3,.3,1+j%2*.3],[Math.PI/2,0,0])}}
 if(q==='t'){/* techo con recuerdos colgando */for(let j=0;j<4;j++){const x=-6.4+j*1.6,f=new U.Fig();f.w=.04;f.add('cyl','#ffffff',[0,1.7,0],[.07,2.6,.07]);RECUE[i](enchico((k,c,a,b,d,s,r)=>f.add(k,c,[a,b,d],s,r),0,-1,0,.75),()=>{});const m=U.malla(f);m.position.set(x,8.4+j%2*.5,-5.2);G.add(m);D.mov.push(n=>m.rotation.y=Math.sin(n*.9+j)*.6)}}
};
/* Italia y todos los destinos: más cosas adentro */
{const m0=CUARTO.l0.m;m0[0]=['gelateria','Vitrina de gelatos','Pistacho, limón, fresa, mango y chocolate.','Probar uno','rico','¡Mamma mia! ¡Qué rico!'];
 PUEBLO.forEach((p,i)=>{const r=CUARTO['r'+i],t=CUARTO['t'+i],l=CUARTO['l'+i],nom=['Pizza gigante','Croissant gigante','Tacos del chef','Súper ramen','Bellota de chocolate','Hamburguesa de cuadritos','Dona planeta','Calabaza dulce','Copa imposible','Pastel real','Sushi del capitán','Algodón de azúcar'][i];
  if(!i)r.m[0]=['hornopizza','Horno de leña','Las pizzas salen en un minuto.','Hornear una','rico','¡Crujiente y con mucho queso!'];for(const j of[1,3])r.m[j][0]='mesar';r.m.push(['estrella2',nom,'El plato más famoso de la casa.','Probar','rico','¡Increíble! ¡Diez de diez!']);r.vis=1;
  t.m.push(['repisa','Repisa de recuerdos','Todos hechos a mano.','Mirar de cerca','giro','¡Qué difícil elegir!'],['recuerdote','El más grande del mundo','Está aquí para las fotos.','Hacer una foto','salto','¡Clic! ¡Qué foto!']);
  l.m.push(['sofa','Rincón para descansar','Con cojines de estrellas.','Descansar','siesta','¡Listo para seguir!'],['recuerdote','Adorno gigante','Lo hizo un vecino artista.','Admirarlo','baile','¡Es precioso!'])})}
