'use strict';
/* Segunda historia: tu vida en los Olímpicos. Llegas a tu hotel, compites por tu cuenta y en equipo, haces amigos y rivales */
function plot2(){const O='oli',H='hot',G='Queda entre los 2 primeros.';return[
 /* Parte 1 */
 {c:0,oli:O,cast:['me','kiko'],t:[['kiko','¡Bienvenido a la Ciudad Olímpica! Soy Kiko y conozco todos los hoteles.','cheer'],['me','¡Por fin llegué a los Olímpicos! Hay gente de todo el mundo.','cheer'],['kiko','Ven, te llevo a tu hotel. Es el de tu bandera.']]},
 {c:0,oli:H,cast:['me','luma','kiko'],t:[['luma','¡Hola! Soy Luma. Vamos a estar en el mismo equipo.','cheer'],['me','¡Qué cuarto tan bonito! Y ya tengo equipo.'],['kiko','Deja la maleta. Hay una carrera de bienvenida por las nubes.','cheer']]},
 {c:0,e:'nubes',ros:['kiko','luma','gata'],win:2,d:-1,goal:'Carrera de bienvenida: queda entre los 2 primeros.'},
 {c:1,rest:1,oli:O,cast:['me','luma','kiko'],t:[['luma','¡Qué divertido! Ya somos amigos.','cheer'],['kiko','Mañana empiezas a competir. Primero toca nadar, cada quien por su cuenta.'],['me','Tengo nervios, pero también muchas ganas.'],['me','Voy a descansar un rato y luego exploro la ciudad.']]},
 {c:1,e:'swim',ros:['zafi','gata','toro'],win:2,d:-1,goal:'Tu primera prueba olímpica: queda entre los 2 primeros.'},
 {c:2,cast:['me','zafi','luma'],t:[['zafi','Nadas muy bien. Soy Zafi y ya gané tres medallas de oro.'],['luma','¡Nadie en el mundo es mejor que Zafi!'],['me','Entonces quiero competir contigo.'],['zafi','Te espero en el tiro con arco. Un buen rival te hace mejor.','laugh']]},
 {c:2,e:'arch',ros:['zafi','kiko','gata'],win:2,d:-.95,goal:'Compite contra Zafi: queda entre los 2 primeros.'},
 {c:3,oli:O,cast:['me','sombra','garra'],t:[['sombra','¡Quítense! Llegó Sombra, la estrella de los Olímpicos.','laugh'],['garra','Ustedes no le ganan ni a una tortuga.','laugh'],['me','Aquí todos merecen respeto.']]},
 {c:3,rest:1,oli:H,cast:['me','luma','kiko'],t:[['luma','Se burlaron de mí delante de todos. Quiero irme a casa.','sad'],['kiko','A mí me dijeron que juego horrible.','sad'],['me','No les hagan caso. Mañana compito por ustedes.','cheer'],['luma','¡Gracias! Para eso están los amigos.','cheer'],['me','Voy a descansar a mi cuarto.']]},
 {c:3,e:'biath',ros:['sombra','garra','zafi'],win:2,d:-.9,goal:'Compite contra los presumidos: queda entre los 2 primeros.'},
 {c:3,oli:O,cast:['me','sombra','garra'],t:[['sombra','Fue suerte. A mí nadie me gana.'],['me','Ganar no sirve de nada si tratas mal a la gente.'],['garra','¡Qué aburrido! Vámonos, Sombra.','laugh']]},
 {c:4,cast:['me','kiko','luma'],t:[['kiko','Si entrenamos juntos, todos mejoramos.'],['luma','Yo pongo las vallas y tú las saltas.','cheer']]},
 {c:4,e:'hurdle',ros:['luma','kiko','gata'],win:2,d:-.95,goal:'Entrena con tus amigos: queda entre los 2 primeros.'},
 {c:4,cast:['me','kiko','luma'],t:[['kiko','¡Parecía que volabas! Ahora, salto de longitud.','cheer'],['me','¡Otra vez!','cheer']]},
 {c:4,e:'long',ros:['kiko','luma','toro'],win:2,d:-.9,goal:'Entrena con tus amigos: queda entre los 2 primeros.'},
 {c:5,oli:O,cast:['me','zafi','luma'],t:[['zafi','Hoy no hay medallas. Solo diversión.'],['me','¡Va! Una tanda de penales entre amigos.','cheer']]},
 {c:5,e:'penales',ros:['zafi','kiko','luma'],win:2,d:-.9,goal:'Queda entre los 2 primeros de la tanda.'},
 {c:5,rest:1,oli:O,gift:60,cast:['me','luma','zafi'],t:[['luma','Así es como más me gusta jugar.','cheer'],['zafi','Descansa bien. Mañana empieza lo difícil.'],['me','Voy a descansar un rato y luego exploro la ciudad.']]},
 /* Parte 2 */
 {c:6,oli:H,cast:['me','luma'],t:[['luma','Mañana te miran los jueces en gimnasia.'],['me','Voy a respirar hondo y a disfrutarlo.']]},
 ...cupSteps(6,'gym',R3,-.85),
 {c:6,oli:O,cast:['me','sombra','garra'],t:[['garra','Los jueces se equivocaron.','laugh'],['sombra','Disfruta tu medalla. La próxima es mía.','laugh']]},
 {c:7,oli:O,cast:['me','sombra','kiko'],t:[['sombra','¡Oigan todos! Este es el equipo más flojo de la ciudad.','laugh'],['kiko','Todo el mundo lo oyó…','sad'],['me','Entonces que todo el mundo vea cómo corremos.','cheer']]},
 {c:7,e:'sprint',ros:['sombra','garra','toro'],win:2,d:-.85,goal:'Corre contra Sombra: queda entre los 2 primeros.'},
 {c:7,cast:['me','sombra'],t:[['me','Corriste muy bien, Sombra.'],['sombra','Ya lo sé. Y yo no felicito a nadie.']]},
 {c:8,oli:H,cast:['me','luma','kiko'],t:[['luma','Extraño mi casa. ¿Y si no sirvo para esto?','sad'],['kiko','¡Tengo una idea! Una fiesta con baile para Luma.','cheer']]},
 {c:8,e:'ballet',ros:['luma','kiko','zafi'],win:2,d:-.9,goal:'La fiesta de la ciudad: queda entre los 2 primeros en el baile.'},
 {c:8,rest:1,oli:O,cast:['me','luma','kiko'],t:[['luma','¡Bailar con ustedes me quitó la tristeza!','cheer'],['me','Aquí nadie se queda solo.','cheer'],['me','Voy a descansar a mi cuarto.']]},
 {c:9,cast:['me','zafi','sombra'],t:[['zafi','Me lastimé la mano. Hoy no puedo competir.','sad'],['sombra','¡Mejor! Una medalla más para mí.','laugh'],['me','Descansa, Zafi. Hoy compito por ti.','cheer']]},
 {c:9,e:'arch',ros:['sombra','gata','toro'],win:2,d:-.85,goal:'Compite por Zafi: queda entre los 2 primeros.'},
 {c:9,oli:H,cast:['me','zafi'],t:[['zafi','Eso solo lo hace un amigo de verdad.','cheer'],['me','Tú harías lo mismo por mí.']]},
 {c:10,oli:O,cast:['me','toro','gata'],t:[['me','Para el soccer me falta gente. ¿Juegan conmigo?'],['toro','Solo si nos ganas en una carrera.','laugh'],['gata','¡Y en la lluvia de medallas!','laugh']]},
 {c:10,e:'sprint',ros:['toro','gata','kiko'],win:2,d:-.85,goal:'Reto de Toro y Gata: queda entre los 2 primeros.'},
 {c:10,e:'lluvia',ros:['gata','toro','kiko'],win:2,d:-.85,goal:'Reto de Toro y Gata: queda entre los 2 primeros.'},
 {c:10,oli:O,gift:60,cast:['me','toro','gata'],t:[['toro','¡Trato hecho! Somos tu equipo.','cheer'],['gata','¡Los Olímpicos no saben lo que les espera!','cheer']]},
 {c:11,oli:H,cast:['me','luma','toro'],t:[['luma','Ahora toca jugar en equipo: octavos, cuartos, semifinal y final.'],['toro','Kiko y yo defendemos. ¡Tú mete los goles!'],['me','¡Juntos hasta el final!','cheer']]},
 ...cupSteps(11,'soccer',R4,-.75,{mates:['toro','kiko']}),
 {c:11,rest:1,prize:['capa','La Capa de héroe'],cast:['me','zafi','sombra'],t:[['zafi','Me ganaste. Fue el mejor partido de mi vida.','cheer'],['sombra','Un trofeo de verano no es nada. Espera a la nieve.','laugh'],['me','Necesito descansar un poco.']]},
 /* Parte 3 */
 {c:12,oli:O,cast:['me','kiko','zafi'],t:[['kiko','¡Llegó una carta! Empiezan los Olímpicos de nieve.','cheer'],['me','¡Qué emoción! ¿Vamos todos juntos?','cheer'],['zafi','Claro. Ahora somos un equipo.']]},
 {c:12,e:'skate',ros:['zafi','kiko','gata'],win:2,d:-.85,goal:'Primera carrera en el hielo: queda entre los 2 primeros.'},
 {c:13,sn:1,cast:['me','chispa','luma'],t:[['chispa','¡Abran paso! Soy Chispa y les voy a ganar a todos.','laugh'],['chispa','Luma, tú patinas como un pingüino dormido.','laugh'],['luma','Eso no se dice…','sad'],['me','Luma es mi amiga. Nos vemos en la pista de snowboard.']]},
 {c:13,e:'board',ros:['chispa','garra','zafi'],win:2,d:-.85,goal:'Compite contra Chispa: queda entre los 2 primeros.'},
 {c:13,sn:1,cast:['me','sombra','chispa'],t:[['sombra','Chispa, tú eres como yo. Únete a mi equipo.','laugh'],['chispa','¡Con Sombra voy a ganar siempre!','cheer'],['me','Eso ya lo veremos.']]},
 {c:14,rest:1,oli:H,cast:['me','luma','kiko'],t:[['luma','Mañana bajo la montaña y me da miedo caerme.','sad'],['kiko','Todos nos caemos alguna vez.'],['me','Bajamos contigo. Si te caes, te ayudamos.','cheer'],['luma','Con ustedes sí me atrevo.','cheer'],['me','Voy a descansar a mi cuarto.']]},
 {c:14,e:'slalom',ros:['luma','kiko','garra'],win:2,d:-.85,goal:'Baja la montaña con Luma: queda entre los 2 primeros.'},
 {c:14,sn:1,cast:['me','luma','kiko'],t:[['luma','¡Lo hice! ¡Bajé toda la montaña!','cheer'],['kiko','¡Y todos te esperamos abajo!','cheer']]},
 {c:15,sn:1,cast:['me','kiko','zafi'],t:[['kiko','El trampolín es altísimo. ¡Desde arriba se ve toda la ciudad!'],['zafi','Mira lejos y disfruta el vuelo.']]},
 ...cupSteps(15,'skij',R3,-.8),
 {c:16,sn:1,cast:['me','sombra','luma'],t:[['sombra','¿Curling? Mi equipo te gana con los ojos cerrados.','laugh'],['luma','Kiko y yo barremos. ¡Tú apunta!','cheer']]},
 {c:16,e:'curl',ros:['sombra','garra','chispa'],mates:['luma','kiko'],win:1,d:-.9,goal:'Gana el partido contra el Equipo Sombra.'},
 {c:16,sn:1,cast:['me','sombra','chispa'],t:[['sombra','¡Chispa, perdimos por tu culpa!'],['chispa','Yo hice lo que pude…','sad'],['me','En un equipo nadie tiene la culpa.']]},
 {c:17,oli:H,cast:['me','luma','zafi'],t:[['luma','Hoy toca patinaje artístico. ¡Vamos a aplaudirte!','cheer'],['zafi','Patina como si nadie te mirara.']]},
 ...cupSteps(17,'figure',R3,-.75),
 {c:17,rest:1,sn:1,cast:['me','sombra'],t:[['sombra','Yo también gané una medalla. Nadie vino a verme.','sad'],['me','Si quieres, la celebramos contigo.'],['sombra','¡No necesito a nadie!'],['me','Necesito descansar un poco.']]},
 /* Parte 4 */
 {c:18,oli:O,cast:['me','kiko','zafi'],t:[['kiko','¡Falta la Copa de Todos! Es la última y la más grande.','cheer'],['zafi','Hay pruebas en las nubes, en el agua y en la nieve.']]},
 {c:18,e:'nubes',ros:['zafi','gata','toro'],win:2,d:-.75,goal:'Empieza la Copa de Todos: queda entre los 2 primeros.'},
 {c:19,cast:['me','luma','sombra'],t:[['luma','Hoy son tres pruebas seguidas. ¡Trajimos agua y fruta!','cheer'],['sombra','Yo gano las tres sin cansarme.','laugh']]},
 {c:19,e:'swim',ros:['sombra','zafi','gata'],win:2,d:-.8,goal:'Primera de tres pruebas seguidas: queda entre los 2 primeros.'},
 {c:19,e:'hurdle',ros:['garra','sombra','toro'],win:2,d:-.8,goal:'Segunda de tres pruebas seguidas: queda entre los 2 primeros.'},
 {c:19,e:'biath',ros:['chispa','sombra','garra'],win:2,d:-.8,goal:'Última de tres pruebas seguidas: queda entre los 2 primeros.'},
 {c:19,rest:1,sn:1,gift:60,cast:['me','luma','kiko'],t:[['me','¡Terminé las tres! Ya no siento las piernas.','laugh'],['kiko','¡Eres increíble!','cheer'],['me','Voy a descansar a mi cuarto.']]},
 {c:20,sn:1,cast:['me','chispa','luma'],ok:['chispa'],t:[['chispa','Sombra me gritó otra vez. Ya no quiero ser así.','sad'],['chispa','Perdón por burlarme de ti, Luma.','sad'],['luma','Te perdono. ¡Ven a jugar con nosotros!','cheer']]},
 {c:20,e:'board',ok:['chispa'],ros:['chispa','luma','gata'],win:2,d:-.75,goal:'Una carrera con Chispa: queda entre los 2 primeros.'},
 {c:20,sn:1,ok:['chispa'],cast:['me','chispa','luma'],t:[['chispa','¡Es la primera vez que tengo un equipo!','cheer']]},
 {c:21,oli:O,ok:['chispa'],cast:['me','garra','sombra'],t:[['garra','Ya no quiero burlarme de nadie, Sombra.','sad'],['sombra','¡Pues vete! Yo gano sin ayuda.'],['me','Garra, ven con nosotros.','cheer']]},
 {c:21,e:'penales',ok:['chispa','garra'],ros:['garra','kiko','chispa'],win:2,d:-.75,goal:'Queda entre los 2 primeros de la tanda.'},
 {c:21,rest:1,oli:O,ok:['chispa','garra'],cast:['me','garra','luma'],t:[['garra','Yo trataba mal a la gente para parecer fuerte.','sad'],['luma','Eso ya pasó. Ahora somos amigos.','cheer'],['me','Voy a descansar un rato y luego exploro la ciudad.']]},
 {c:22,oli:H,ok:['chispa','garra'],cast:['me','zafi','chispa'],t:[['zafi','Queda el hockey: octavos, cuartos, semifinal y final.'],['zafi','Sombra también va, y es muy fuerte.'],['chispa','Garra y yo jugamos contigo.','cheer']]},
 ...cupSteps(22,'hockey',R4,-.65,{ok:['chispa','garra'],mates:['garra','chispa'],riv:'sombra'}),
 {c:22,sn:1,ok:['chispa','garra'],cast:['me','sombra','kiko'],t:[['kiko','¡Oro en la nieve! ¡Y un equipo enorme!','cheer'],['sombra','Perdí la final. Y no tengo a quién contárselo…','sad']]},
 {c:23,sn:1,ok:['chispa','garra'],cast:['me','garra','sombra'],t:[['garra','¡Sombra se cayó y nadie quiere ayudar!','sad'],['sombra','Es normal. Traté mal a todos.','sad'],['me','Yo sí te ayudo. Apóyate en mí.'],['sombra','¿Por qué me tratas bien? Yo me burlé de tus amigos.']]},
 {c:23,oli:H,ok:1,cast:['me','sombra','luma'],t:[['sombra','Perdón. Presumía tanto porque me daba miedo perder.','sad'],['sombra','Perdón, Luma. Perdón, Kiko. Perdón a todos.','sad'],['luma','Te perdonamos. ¿Una última carrera, todos juntos?','cheer']]},
 {c:23,e:'skate',ok:1,ros:['sombra','luma','kiko'],win:2,d:-.75,goal:'La última carrera, entre amigos: queda entre los 2 primeros.'},
 {c:23,sn:1,ok:1,cast:['me','sombra','garra'],t:[['sombra','¡Qué bien juegas! Antes nunca le decía eso a nadie.','cheer'],['sombra','Jugar con amigos es mucho mejor que presumir.','cheer']]},
 {c:23,oli:O,ok:1,prize:['alas','Las Alas de ángel'],cast:['me','kiko','sombra'],t:[['kiko','Llegaste sin conocer a nadie y ahora tienes amigos de todo el mundo.','cheer'],['sombra','Y yo aprendí a tratar bien a todos.','cheer'],['me','Esa es mi mejor medalla.','cheer'],['kiko','¿Jugamos otra vez el próximo año?'],['me','¡Claro! La amistad no se acaba con los Olímpicos.','cheer']]}]}
const PART2=['Parte 1: los nuevos amigos','Parte 2: los Olímpicos de verano','Parte 3: los Olímpicos de nieve','Parte 4: la Copa de Todos'];
/* Avance de la versión corta (12 capítulos): lo que estaba abierto sigue abierto y se sigue donde empieza lo nuevo */
{const b=book.m;if(b&&!b.v){if(b.max){const S=[0,3,5,7,10,13,16,23,25,27,30,33],T=[0,1,2,3,4,5,11,12,13,14,16,22],L=plot2(),f=n=>{const c=S.reduce((m,a,i)=>n>=a?i:m,0),at=L.findIndex(q=>q.c==T[c]);return c<3?at+n-S[c]:at};b.max=f(b.max);b.i=Math.min(f(b.i),L.findIndex(q=>q.c==4))}b.cup=null;b.lose=0;b.v=2;keepBook()}else if(!b){book.m={i:0,max:0,lose:0,v:2}}}
/* Elegir otro juego: se guarda por paso (o por copa entera) y solo cambia la prueba, no la historia */
const swKey=q=>q.c+(q.cup?'copa':'-'+plot0(stW()).indexOf(q));
/* Juegos quitados por el jugador: el torneo se los salta y las historias ponen otro del mismo mundo */
cfg.off??=[];const evOn=id=>!cfg.off.includes(id),evAlt=q=>{const w=EVENTS.find(e=>e.id==q.e).w,A=EVENTS.filter(e=>e.w==w&&evOn(e.id));return A.length?A[(q.c*3+plot0(stW()).findIndex(x=>x.c==q.c&&x.e==q.e))%A.length].id:q.e};
function offView(){$('#pickL').innerHTML=['v','i'].map(w=>`<h3>${w=='v'?'Verano':'Invierno'}</h3>`+EVENTS.filter(e=>e.w==w).map(e=>`<button data-off="${e.id}" aria-pressed="${evOn(e.id)}"><em aria-hidden="true">${evOn(e.id)?'✓':'✕'}</em><span><b>${e.name}</b><i>${evOn(e.id)?'Lo juego':'No lo juego'}</i></span></button>`).join('')).join('')}
const offNote=t=>{const n=$('#note');n.textContent=t;n.hidden=false;clearTimeout(offNote.t);offNote.t=setTimeout(()=>n.hidden=true,4500)};
function offSet(id,on){const e=EVENTS.find(q=>q.id==id);if(!on&&EVENTS.filter(q=>q.w==e.w&&evOn(q.id)).length<2){offNote('Deja al menos un juego en cada mundo.');SND.play('bad');return false}cfg.off=on?cfg.off.filter(q=>q!=id):[...cfg.off.filter(q=>q!=id),id];save();return true}
/* botón "No quiero este juego", antes de empezar una prueba */
const offCan=()=>!!G0.ev&&G0.ev.w!='x'&&(!!G0.tour||!!G0.story);
function offNow(){const id=G0.ev.id,T=G0.tour,q=G0.story&&stepNow();if(q&&q.e!=(q.e0||q.e)&&prog().sw?.[swKey(q.q0)]){delete prog().sw[swKey(q.q0)];keepBook()}if(T&&T.list.length<2||evOn(id)&&!offSet(id,false))return offNote('Deja al menos un juego en cada mundo.');SND.play('click');if(T){T.list.splice(T.i,1);if(T.i>=T.list.length){T.i=T.list.length-1;standings()}else openEvent(T.list[T.i])}else openEvent(stepNow().e,q.final?2:0);offNote('Listo, ese juego ya no saldrá. En el menú puedes volver a ponerlo.')}
function swStep(q){const e=q?.e&&(prog().sw?.[swKey(q)]||(evOn(q.e)?null:evAlt(q)));if(!e||e==q.e)return q;const m=['soccer','hockey','curl'].includes(e);return{...q,e,e0:q.e,q0:q,goal:q.cup?q.goal:m||q.win==1?'Gana para seguir.':'Queda entre los 2 primeros.'}}
function swView(){const b=$('#swap'),o=$('#swaps'),on=!!G0.story&&!!stepNow()?.e;$('#noq').hidden=!offCan();b.hidden=!on;o.hidden=true;b.setAttribute('aria-expanded','false');if(!on)return;const q=stepNow(),e0=q.e0||q.e;o.innerHTML=EVENTS.map(e=>`<button data-sx="${e.id}" aria-pressed="${e.id==q.e}"><span><b>${e.name}</b>${e.id==e0?'<i>El de la historia</i>':''}</span></button>`).join('')}
function swOpen(){const o=$('#swaps');o.hidden=!o.hidden;$('#swap').setAttribute('aria-expanded',String(!o.hidden));if(!o.hidden)o.scrollIntoView({block:'nearest'})}
function swPick(e){const p=prog(),q=stepNow(),k=swKey(q.q0||q);(p.sw??={})[k]=e;if(e==(q.e0||q.e))delete p.sw[k];keepBook();openEvent(stepNow().e,q.final?2:0);$('#how').scrollTop=0}
function story2Label(){const p=prog('m'),L=plot0('m');return p.max>=L.length?'Completada: amigos de todo el mundo':p.max?`Capítulo ${L[Math.min(p.i,L.length-1)].c+1}: ${CHAPS.m[L[Math.min(p.i,L.length-1)].c]}`:'Mi vida en los Olímpicos'}
function story2Menu(){G0.story='2';G0.tour=null;if(cfg.world!='v'){cfg.world='v';save();document.body.dataset.world='v'}const p=prog(),L=plot0('m'),end=p.max>=L.length,cur=end&&p.i>=L.length?-1:L[Math.min(p.i,L.length-1)].c,top=end?CHAPS.m.length-1:L[p.max].c;$('#story .worlds').hidden=true;$('#sfree').hidden=false;$('#sth').textContent='Mi vida en los Olímpicos';
 $('#schaps').innerHTML=CHAPS.m.map((n,i)=>(i%6?'':`<li class="part">${PART2[i/6]}</li>`)+`<li><button data-sc="${i}" ${i>top?'disabled':''} aria-pressed="${i==cur}"><em>${i<top||end?'✓':i+1}</em>${i>top?'Capítulo por descubrir':n}</button></li>`).join('');$('#stxt').textContent=end?'Hiciste amigos de todo el mundo. Puedes repetir cualquier capítulo.':'Llegas a tu hotel, compites y haces amigos y rivales. ¡Hasta los malos pueden cambiar!';$('#sgo').textContent=cur<0?'Jugar otra vez':p.max?'Continuar':'Empezar la historia';show('story');$('#schaps [aria-pressed=true]')?.scrollIntoView({block:'center'});G0.scene=sceneTalk(['me','kiko'],false,false,'oli');G0.scene.who='me';G0.scene.mood='cheer';layout()}

/* ---------- Descansar y explorar: cuando dices que vas a descansar, vas de verdad y sigues cuando tú quieras ---------- */
const FRS={kiko:['¿Ya fuiste al Parque de diversiones? ¡La rueda gigante es altísima!','Descansa todo lo que quieras. La historia te espera.','Los restaurantes de aquí tienen comida de todos los países.'],luma:['Me gusta pasear contigo.','En el Acuario les puedes dar de comer a los peces.','Cuando estés listo, pulsa Ya estoy listo.'],zafi:['Un campeón también sabe descansar.','Desde la Torre Mirador se ve toda la ciudad.','¿Nadamos un rato en la alberca de tu hotel?']};
function restGo(city){G0.story='2';const fr=['kiko','luma','zafi'].map(k=>({...who(k),fr:k}));G0.rest={fr};oliAdd('h',cfg.nat);if(city)return enterCity('h-'+cfg.nat);cityOpen('h-'+cfg.nat);G0.scene.go('cua',2.35,-1.2,1);G0.scene.talkT=0;layout()}
/* tus amigos también están en la ciudad y en tu hotel */
function restCast(s,P){if(!G0.rest)return;const F=G0.rest.fr,to=P.oc=='city'?[[1,0],[2,1],[3,2]]:P.oc=='hot'&&P.oli=='h-'+cfg.nat?[[2,1]]:[];for(const[i,j]of to)if(s.ath[i])Object.assign(s.ath[i],{ch:F[j].ch,nat:F[j].nat,fr:F[j].fr});if(P.oc=='city'&&s.ath[1]){s.talkA=s.ath[1];s.talkT=6;s.txt=FRS.kiko[0]}}
function restAsk(){const L=$('#listo');L.hidden=false;L.querySelector('button').focus()}
function restEnd(){G0.rest=null;G0.free=null;G0.story='2';storyGo()}
document.addEventListener('click',e=>{const b=e.target.closest?.('[data-rs]');if(!b)return;$('#listo').hidden=true;if(b.dataset.rs=='si')restEnd();else if(b.dataset.rs=='ir')restGo(1)});
