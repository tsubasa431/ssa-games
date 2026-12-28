// Modo historia: la Nube Gris se llevó los colores de Villa Pastel.
const TILA=C('Abuela Tila',U('camisa','#ffe9c9','#b0569a','corazon','#b0569a','none','#ffffff','#8d6fb0'),'none','#ffffff',1,'moño','#e4e9f2','#6b3a1e','tierno','pastel','');
const YO='*',NUBE='Nube Gris';
/* q: quién te acompaña · i: tema · g: reglas · a: antes · b: después · m: meta */
const HIST=[
 {t:'La heladería de Italia',q:'Zoe',i:1,g:{},m:'Pinta el helado que tú quieras para la heladería.',a:[
  ['Zoe','¡Mira mi heladería de Italia! Quedó gris, gris, gris.'],[YO,'Traje la caja mágica de la abuela. Encontré tres ideas buenísimas.'],['Zoe','¡Entonces inventa el helado que quieras!']],
  b:[['Zoe','¡Ese helado no existía! ¡Todos van a querer uno!'],[YO,'¡La caja de la abuela funciona!'],['Zoe','Vi a la nube volar hacia Francia. ¡Corre!']]},
 {t:'El castillo de Francia',q:'Mila',i:7,g:{},m:'Pinta algo de un cuento para el castillo.',a:[
  ['Mila','Mi castillo de Francia parece una piedra. ¡Hasta los cuentos se borraron!'],[YO,'¿Quieres un castillo nuevo, o un dragón, o algo más raro?'],['Mila','¡Sorpréndeme! Aquí todo es posible.']],
  b:[['Mila','¡Es el cuento más bonito del mundo!'],[NUBE,'¿Colores? ¡Hmpf! Yo me voy a México, al mar.'],['Mila','¿Oíste? La nube suena un poco triste…']]},
 {t:'La fiesta de México',q:'Lía',i:3,g:{t:1},m:'Pinta algo del mar antes de que suba la marea.',a:[
  ['Lía','Hoy hay fiesta en la playa de México, pero no llegó ningún invitado.'],[YO,'¡Yo pinto a los invitados!'],['Lía','Date prisa: cuando suba la marea se mojará el lienzo.']],
  b:[['Lía','¡Mira cómo baila lo que pintaste!'],[YO,'¡Esta fiesta está buenísima!'],['Lía','Toma este traje. Lo usan los magos del color.']]},
 {t:'Los dulces de Japón',q:'Alba',i:6,g:{h:1},m:'Pinta un dulce y sácalo del horno en la zona verde.',a:[
  ['Alba','Mañana es el gran festival de Japón y mis dulces salieron grises.'],[YO,'Yo invento uno y lo horneamos juntos.'],['Alba','¡Cuidado con el horno! Tiene que salir en su punto.']],
  b:[['Alba','¡Calentito y perfecto!'],[NUBE,'Huele rico… A mí nunca me invitan a las fiestas.'],[YO,'¿Nube? ¡Espera, no te vayas!']]},
 {t:'El bosque sin animales',q:'Mía',i:0,g:{t:1},m:'Pinta un animal antes de que se haga de noche.',a:[
  ['Mía','¡Miau! Los animales del bosque se borraron.'],[YO,'¿Y si pinto uno nuevo? Puede ser de cualquier color.'],['Mía','¡Con alas! ¡O con lunares! Rápido, que se hace de noche.']],
  b:[['Mía','¡Me siguió hasta aquí! ¿Me lo puedo quedar?'],[YO,'¡Claro! Creo que ya te quiere.'],['Mía','La nube se metió en la sala de juegos. ¡Síguela!']]},
 {t:'El videojuego apagado',q:'Dani',i:2,g:{negro:1},m:'La pantalla está negra: pinta tu videojuego encima.',a:[
  ['Dani','¡La nube se metió en mi videojuego y la pantalla quedó negra!'],[YO,'Entonces lo hago de nuevo. ¿Quién es el héroe?'],['Dani','¡Tú decides! El héroe, el jefe final, todo.']],
  b:[['Dani','¡Funciona! ¡Y es mejor que el de antes!'],[NUBE,'Jo… Yo solo quería jugar con alguien.'],['Dani','Toma estas orejitas de ratón. ¡Son del nivel secreto!']]},
 {t:'Carrera al espacio',q:'Gala',i:4,g:{t:1,duelo:1},m:'Haz un cuadro del espacio que guste más que el de Gala.',a:[
  ['Luna','La nube subió hasta las estrellas. ¡Tenemos que seguirla!'],['Gala','Yo pinto el viaje. Soy la mejor del pueblo.'],[YO,'¿Hacemos un duelo? El mejor cuadro despega.'],['Gala','¡Acepto! No llores cuando pierdas.']],
  b:[['Gala','Vaya… ganaste. Tu cuadro es increíble.'],[YO,'El tuyo también. ¿Vienes con nosotros?'],['Gala','¡Claro que sí! Agárrate fuerte.']]},
 {t:'La casa de la nube',q:'Noa',i:5,g:{t:1},m:'Pinta un monstruo amigo antes de medianoche.',a:[
  ['Noa','Aquí vive la Nube Gris, sola. Me tiemblan las orejas.'],[YO,'¡Pobrecita! ¿Y si le pintamos un amigo?'],['Noa','¡Un monstruo amigo! Que sea sorpresa, antes de medianoche.']],
  b:[[NUBE,'¿Quién…? ¿Quién hizo este monstruo para mí?'],[YO,'Nosotros. Es tu nuevo amigo.'],[NUBE,'Me llevé los colores porque yo nunca tuve uno. Perdón.']]},
 {t:'El gran arcoíris',q:NUBE,i:24,g:{},m:'Pinta un arcoíris a tu manera. ¡Usa muchos colores!',a:[
  [NUBE,'Quiero devolver los colores, pero no sé cómo.'],['Abuela Tila','Un arcoíris nace cuando una nube y el sol se hacen amigos.'],[YO,'¡Entonces pintemos uno!'],['Zoe','¡Todos te ayudamos, {n}!']],
  b:[[NUBE,'¡Mírenme! ¡Tengo un arcoíris!'],['Abuela Tila','Villa Pastel vuelve a brillar, y ahora tiene una amiga más.'],['Gala','Lo admito: eres la estrella de la pintura.'],[YO,'¡Gracias a todos! ¡A pintar otra vez!']]}];

const INTRO=[['Abuela Tila','¡{n}, despierta! Algo raro pasó en Villa Pastel.'],[NUBE,'¡Brrrum! ¡Me llevo todos los colores!'],['Abuela Tila','La Nube Gris pasó volando y dejó el pueblo gris.'],[YO,'¡Oh, no! ¿Y cómo los recuperamos?'],['Abuela Tila','Con mi caja de pinturas mágica: todo lo que tú pintes se hace realidad.'],['Abuela Tila','Sube al globo, busca tres ideas en cada lugar y pinta con tus amigos. ¡Sigue la estrella!']];
