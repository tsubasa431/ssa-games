'use strict';
/* Segunda historia: tu vida en los Olímpicos. Llegas a tu hotel, compites por tu cuenta y en equipo, haces amigos y rivales */
function plot2(){const O='oli',H='hot';return[
 {c:0,oli:O,cast:['me','kiko'],t:[['kiko','¡Bienvenido a la Ciudad Olímpica! Soy Kiko y conozco todos los hoteles.','cheer'],['me','¡Por fin llegué a los Olímpicos! Hay gente de todo el mundo.','cheer'],['kiko','Ven, te llevo a tu hotel. Es el de tu bandera.']]},
 {c:0,oli:H,cast:['me','luma','kiko'],t:[['luma','¡Hola! Soy Luma. Vamos a estar en el mismo equipo.','cheer'],['me','¡Qué cuarto tan bonito! Y ya tengo equipo.'],['kiko','Deja la maleta. Hay una carrera de bienvenida por las nubes.','cheer']]},
 {c:0,e:'nubes',ros:['kiko','luma','gata'],win:2,d:-1,goal:'Carrera de bienvenida: queda entre los 2 primeros.'},
 {c:1,oli:O,cast:['me','luma','kiko'],t:[['luma','¡Qué divertido! Ya somos amigos.','cheer'],['kiko','Mañana empiezas a competir. Primero toca nadar, cada quien por su cuenta.'],['me','Tengo nervios, pero también muchas ganas.']]},
 {c:1,e:'swim',ros:['zafi','gata','toro'],win:2,d:-.9,goal:'Tu primera prueba olímpica: queda entre los 2 primeros.'},
 {c:2,cast:['me','zafi','luma'],t:[['zafi','Nadas muy bien. Soy Zafi y ya gané tres medallas de oro.'],['luma','¡Nadie en el mundo es mejor que Zafi!'],['me','Entonces quiero competir contigo.'],['zafi','Te espero en el tiro con arco. Un buen rival te hace mejor.','laugh']]},
 {c:2,e:'arch',ros:['zafi','kiko','gata'],win:2,d:-.8,goal:'Compite contra Zafi: queda entre los 2 primeros.'},
 {c:3,oli:O,cast:['me','sombra','garra'],t:[['sombra','¡Quítense! Llegó Sombra, la estrella de los Olímpicos.','laugh'],['garra','Ustedes no le ganan ni a una tortuga.','laugh'],['me','Aquí todos merecen respeto.']]},
 {c:3,oli:H,cast:['me','luma','kiko'],t:[['luma','Se burlaron de mí delante de todos. Quiero irme a casa.','sad'],['kiko','A mí me dijeron que juego horrible.','sad'],['me','No les hagan caso. Mañana compito por ustedes.','cheer'],['luma','¡Gracias! Para eso están los amigos.','cheer']]},
 {c:3,e:'biath',ros:['sombra','garra','zafi'],win:2,d:-.8,goal:'Compite contra los presumidos: queda entre los 2 primeros.'},
 {c:4,sn:1,cast:['me','sombra','garra'],t:[['garra','¡Sombra se cayó y nadie quiere ayudar!','sad'],['sombra','Es normal. Traté mal a todos.','sad'],['me','Yo sí te ayudo. Apóyate en mí.'],['sombra','¿Por qué me tratas bien? Yo me burlé de tus amigos.']]},
 {c:4,oli:H,ok:1,cast:['me','sombra','garra'],t:[['sombra','Perdón. Presumía tanto porque me daba miedo perder.','sad'],['garra','Y yo trataba mal a la gente para parecer fuerte.','sad'],['me','Pidan perdón en la fiesta de la ciudad. ¡Y bailen con todos!','cheer']]},
 {c:4,e:'ballet',ok:1,ros:['garra','luma','zafi'],win:2,d:-.9,goal:'La fiesta de la ciudad: queda entre los 2 primeros en el baile.'},
 {c:5,oli:O,ok:1,cast:['me','sombra','zafi'],t:[['zafi','Los vi pedir perdón. La gente sí puede cambiar.'],['sombra','Mi pie ya está bien. ¿Jugamos, por favor?'],['me','¡Va! Una tanda de penales entre amigos.','cheer']]},
 {c:5,e:'penales',ok:1,ros:['sombra','garra','zafi'],win:2,d:-.9,goal:'Queda entre los 2 primeros de la tanda.'},
 {c:5,ok:1,gift:60,cast:['me','sombra','garra'],t:[['sombra','¡Qué bien juegas! Antes nunca le decía eso a nadie.','cheer'],['me','Falta gente en mi equipo de soccer. ¿Juegan conmigo?'],['garra','¡Claro que sí!','cheer']]},
 {c:6,oli:H,ok:1,cast:['me','luma','sombra'],t:[['luma','Ahora toca jugar en equipo: octavos, cuartos, semifinal y final.'],['sombra','Kiko y yo jugamos contigo. Y Luma va a gritar más que nadie.','laugh'],['me','¡Juntos hasta el final!','cheer']]},
 ...cupSteps(6,'soccer',R4,-.7,{ok:1,mates:['sombra','kiko']}),
 {c:6,ok:1,cast:['me','zafi','sombra'],t:[['zafi','Me ganaste. Fue el mejor partido de mi vida.','cheer'],['sombra','Jugar con amigos es mucho mejor que presumir.','cheer']]},
 {c:6,oli:O,ok:1,prize:['capa','La Capa de héroe'],cast:['me','kiko','sombra'],t:[['kiko','Llegaste sin conocer a nadie y ahora tienes amigos de todo el mundo.','cheer'],['sombra','Y yo aprendí a tratar bien a todos.','cheer'],['me','Esa es mi mejor medalla.','cheer']]},
 /* más capítulos: van al final para no mover el avance guardado */
 {c:7,oli:O,ok:1,cast:['me','kiko','zafi'],t:[['kiko','¡Llegó una carta! Empiezan los Olímpicos de nieve.','cheer'],['me','¡Qué emoción! ¿Vamos todos juntos?','cheer'],['zafi','Claro. Ahora somos un equipo.']]},
 {c:7,e:'skate',ok:1,ros:['zafi','kiko','gata'],win:2,d:-.8,goal:'Primera carrera en el hielo: queda entre los 2 primeros.'},
 {c:8,sn:1,cast:['me','chispa','luma'],t:[['chispa','¡Abran paso! Soy Chispa y les voy a ganar a todos.','laugh'],['chispa','Luma, tú patinas como un pingüino dormido.','laugh'],['luma','Eso no se dice…','sad'],['me','Luma es mi amiga. Nos vemos en la pista de snowboard.']]},
 {c:8,e:'board',ros:['chispa','garra','zafi'],win:2,d:-.8,goal:'Compite contra Chispa: queda entre los 2 primeros.'},
 {c:9,oli:H,ok:1,cast:['me','luma','kiko'],t:[['luma','Mañana bajo la montaña y me da miedo caerme.','sad'],['kiko','Todos nos caemos alguna vez.'],['me','Bajamos contigo. Si te caes, te ayudamos.','cheer'],['luma','Con ustedes sí me atrevo.','cheer']]},
 {c:9,e:'slalom',ok:1,ros:['luma','kiko','garra'],win:2,d:-.8,goal:'Baja la montaña con Luma: queda entre los 2 primeros.'},
 {c:9,sn:1,cast:['me','luma','chispa'],t:[['luma','¡Lo hice! ¡Bajé toda la montaña!','cheer'],['chispa','A mí nadie me espera al final…','sad']]},
 {c:10,sn:1,ok:1,cast:['me','sombra','chispa'],t:[['sombra','Chispa, yo antes presumía igual que tú. Y no tenía amigos.'],['chispa','¿Y qué hiciste?','sad'],['sombra','Pedí perdón. Y alguien me dio la mano.'],['me','Nos falta gente para el curling. ¿Juegas con nosotros, Chispa?','cheer']]},
 {c:10,e:'curl',ok:1,ros:['zafi','garra','gata'],mates:['chispa','sombra'],win:1,d:-.9,goal:'Gana el partido de curling con tu equipo nuevo.'},
 {c:10,sn:1,ok:1,gift:60,cast:['me','chispa','luma'],t:[['chispa','Perdón por burlarme de ti, Luma.','sad'],['luma','Te perdono. ¡Y barres muy bien el hielo!','cheer'],['chispa','¡Es la primera vez que tengo un equipo!','cheer']]},
 {c:11,oli:H,ok:1,cast:['me','zafi','sombra'],t:[['zafi','Queda el hockey: octavos, cuartos, semifinal y final.'],['sombra','Chispa y yo jugamos contigo.','cheer'],['me','¡Somos el equipo de todos!','cheer']]},
 ...cupSteps(11,'hockey',R4,-.7,{ok:1,mates:['sombra','chispa']}),
 {c:11,oli:O,ok:1,prize:['alas','Las Alas de ángel'],cast:['me','kiko','chispa'],t:[['kiko','¡Oro en la nieve! ¡Y un equipo enorme!','cheer'],['chispa','¿Jugamos otra vez el próximo año?'],['me','¡Claro! La amistad no se acaba con los Olímpicos.','cheer']]}]}
function story2Label(){const p=prog('m'),L=plot0('m');return p.max>=L.length?'Completada: amigos de todo el mundo':p.max?`Capítulo ${L[Math.min(p.i,L.length-1)].c+1}: ${CHAPS.m[L[Math.min(p.i,L.length-1)].c]}`:'Mi vida en los Olímpicos'}
function story2Menu(){G0.story='2';G0.tour=null;if(cfg.world!='v'){cfg.world='v';save();document.body.dataset.world='v'}const p=prog(),L=plot0('m'),end=p.max>=L.length,cur=end&&p.i>=L.length?-1:L[Math.min(p.i,L.length-1)].c,top=end?CHAPS.m.length-1:L[p.max].c;$('#story .worlds').hidden=true;$('#sth').textContent='Mi vida en los Olímpicos';
 $('#schaps').innerHTML=CHAPS.m.map((n,i)=>`<li><button data-sc="${i}" ${i>top?'disabled':''} aria-pressed="${i==cur}"><em>${i<top||end?'✓':i+1}</em>${i>top?'Capítulo por descubrir':n}</button></li>`).join('');$('#stxt').textContent=end?'Hiciste amigos de todo el mundo. Puedes repetir cualquier capítulo.':'Llegas a tu hotel, compites y haces amigos y rivales. ¡Hasta los malos pueden cambiar!';$('#sgo').textContent=cur<0?'Jugar otra vez':p.max?'Continuar':'Empezar la historia';show('story');G0.scene=sceneTalk(['me','kiko'],false,false,'oli');G0.scene.who='me';G0.scene.mood='cheer';layout()}
