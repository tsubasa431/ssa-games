// Lo que usa perfil.js para guardar el progreso en la nube
const reto = { lee: null, pon: null, alCambiar: null };

// El reto: preguntas, puntos, insignias y la imagen para compartir.
// Cada pregunta: [pregunta, respuesta buena, mala, mala, explicación]
{
  const TEMAS = {
    ia: { nombre: 'Inteligencia artificial', insignia: 'Cerebro de IA', dibujo: '🧠', preguntas: [
      ['¿Cómo aprende una IA?', 'Buscando patrones en muchos ejemplos', 'Yendo al colegio', 'Alguien le escribe todas las respuestas', 'Igual que la máquina de los monstruos: mira ejemplos y encuentra lo que se repite.'],
      ['¿Qué es un prompt?', 'Lo que le pides a la IA con tus palabras', 'Un tipo de ordenador', 'Un error del programa', 'Cuanto más claro es el prompt, mejor puede ayudarte.'],
      ['¿Qué puede hacer un agente que un chat sin herramientas no puede?', 'Usar herramientas, como leer archivos o probar código', 'Tener sentimientos', 'No equivocarse nunca', 'Un agente piensa, usa una herramienta, mira el resultado y repite.'],
      ['Claude, ChatGPT o Gemini te dan un dato. ¿Qué haces?', 'Comprobarlo, porque pueden equivocarse', 'Creerlo siempre', 'Darles tu contraseña', 'Las IA pueden inventar cosas y parecer muy seguras.']
    ] },
    codigo: { nombre: 'Programar', insignia: 'Mente programadora', dibujo: '💻', preguntas: [
      ['¿Qué es programar?', 'Dar instrucciones a un ordenador', 'Arreglar pantallas', 'Jugar muchas horas', 'El ordenador hace exactamente lo que dicen las instrucciones.'],
      ['El robot choca contra una roca. ¿Qué tiene el programa?', 'Un bug', 'Un dominio', 'Un servidor', 'Un bug es un error. Todos los programadores los tienen y los arreglan.'],
      ['¿Qué lenguaje pone los colores y las formas de una página?', 'CSS', 'HTML', 'DNS', 'HTML es el esqueleto, CSS la ropa y JavaScript el cerebro.'],
      ['¿Qué repite un juego sin parar?', 'Leer, calcular y dibujar', 'Comprar, vender y guardar', 'Encender, apagar y dormir', 'Ese es el bucle del juego. Suele dar unas 60 vueltas por segundo.']
    ] },
    internet: { nombre: 'Internet y GitHub', insignia: 'Estrella de internet', dibujo: '🚀', preguntas: [
      ['¿Qué hace el DNS?', 'Convierte un nombre en el número de un servidor', 'Dibuja los juegos', 'Escribe el código', 'Es la agenda de contactos de internet.'],
      ['¿Qué hace «git push»?', 'Envía tus cambios a GitHub', 'Borra el proyecto', 'Apaga el ordenador', 'Commit guarda en tu ordenador; push lo envía.'],
      ['¿Por qué Claude Code puede enviar código a GitHub?', 'Porque una persona le da permiso', 'Porque adivina la contraseña', 'Porque GitHub acepta a cualquiera', 'Usa las mismas órdenes que tú, con el permiso que tú le das.'],
      ['En un pipeline falla un paso. ¿Qué pasa?', 'Se para y no publica la versión nueva', 'Se borra internet', 'Publica igual', 'Así la página sigue funcionando con la versión anterior.']
    ] }
  };
  const CLAVE = 'ssa-aprende-v1', MAXIMO = 40, PARA_INSIGNIA = 30, CARAS = ['🐱', '🦊', '🐼', '🦄', '🐸', '🐙'];
  const DIRECCION = 'https://ssagames.net/aprende/#reto';
  const zona = $('zonaReto');
  const guardado = (() => { try { return JSON.parse(localStorage.getItem(CLAVE)) || {}; } catch { return {}; } })();
  const puntos = {};
  for (const k in TEMAS) { const p = Number(guardado.puntos?.[k]); puntos[k] = p >= 0 && p <= MAXIMO ? p : 0; }
  let cara = CARAS.includes(guardado.cara) ? guardado.cara : CARAS[0], vuelta = 0;

  const guarda = () => { try { localStorage.setItem(CLAVE, JSON.stringify({ puntos, cara })); } catch { /* sin almacenamiento */ } };
  const gana = k => puntos[k] >= PARA_INSIGNIA;
  const total = () => Object.values(puntos).reduce((a, b) => a + b, 0);
  const insignias = () => Object.keys(TEMAS).filter(gana);
  const baraja = a => { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const cuantas = n => n === 1 ? '1 insignia' : n + ' insignias';
  const titulo = t => { const h = crea('h3', '', t); h.tabIndex = -1; return h; };

  function pregunta(k, i, suma) {
    const [texto, buena, mala1, mala2, porque] = TEMAS[k].preguntas[i], h = titulo(texto), dice = crea('p', 'dice'), ops = crea('div', 'respuestas');
    let valor = 10;
    dice.setAttribute('role', 'status');
    for (const r of baraja([buena, mala1, mala2])) {
      const b = boton(r, '', () => {
        if (r !== buena) { b.disabled = true; b.classList.add('mala'); valor = valor === 10 ? 5 : 0; dice.textContent = 'Casi. Prueba otra vez.'; return; }
        b.classList.add('buena');
        for (const o of ops.children) o.disabled = true;
        dice.textContent = `✅ +${valor} puntos. ${porque}`;
        const ultima = i === TEMAS[k].preguntas.length - 1, sigue = boton(ultima ? 'Ver mi resultado' : 'Siguiente pregunta', 'sun', () => ultima ? resultado(k, suma + valor) : pregunta(k, i + 1, suma + valor));
        zona.append(sigue);
        sigue.focus({ preventScroll: true });
      });
      ops.append(b);
    }
    zona.replaceChildren(crea('p', 'nota', `${TEMAS[k].nombre}: pregunta ${i + 1} de ${TEMAS[k].preguntas.length}. Llevas ${suma} puntos.`), h, ops, dice);
    h.focus({ preventScroll: true });
  }

  function resultado(k, suma) {
    const antes = insignias().length;
    puntos[k] = Math.max(puntos[k], suma);
    guarda();
    reto.alCambiar?.({ ...puntos });
    const nueva = insignias().length > antes, t = TEMAS[k];
    const h = titulo(suma >= PARA_INSIGNIA ? `${t.dibujo} ¡${suma} puntos! ${nueva ? 'Has ganado una insignia: ' + t.insignia : 'La insignia es tuya'}` : `${suma} puntos. ¡Ya casi!`);
    if (nueva) h.className = 'premio';
    const texto = suma >= PARA_INSIGNIA ? (insignias().length === 3 ? '¡Las tienes todas! Has desbloqueado un premio: el unicornio 🦄 en «Del prompt al juego».' : 'Prueba otro tema para conseguir la siguiente.') : `Necesitas ${PARA_INSIGNIA} puntos para la insignia. Repasa las lecciones y repite cuando quieras.`;
    premia();
    const fila = crea('div', 'botones');
    fila.append(boton('Elegir otro tema', 'sun', menu), boton('Repetir', '', () => pregunta(k, 0, 0)));
    zona.replaceChildren(h, crea('p', '', texto), fila);
    h.focus({ preventScroll: true });
    pintaPremios();
  }

  function menu() {
    const fila = crea('div', 'respuestas');
    for (const k in TEMAS) fila.append(boton(`${TEMAS[k].dibujo} ${TEMAS[k].nombre}${puntos[k] ? ` (${puntos[k]} de ${MAXIMO})` : ''}`, '', () => pregunta(k, 0, 0)));
    zona.replaceChildren(titulo('Elige un tema'), fila);
  }

  // El premio por tener las tres insignias: un personaje nuevo (está en aprende.js)
  function premia() { desbloqueaUnicornio(insignias().length === 3); }

  function pintaPremios() {
    $('marcador').textContent = `${total()} de ${MAXIMO * 3} puntos`;
    $('vitrina').replaceChildren(...Object.entries(TEMAS).map(([k, t]) => {
      const li = crea('li', gana(k) ? 'ganada' : ''), i = crea('i', '', gana(k) ? t.dibujo : '🔒');
      i.setAttribute('aria-hidden', 'true');
      li.append(i, crea('b', '', t.insignia), crea('small', '', gana(k) ? 'Conseguida' : `${PARA_INSIGNIA} puntos en ${t.nombre}`));
      return li;
    }));
    $('compartir').hidden = !insignias().length;
    if (insignias().length) tarjeta();
  }

  // Dibuja la insignia como imagen
  let imagen = null;
  async function tarjeta() {
    const mia = ++vuelta, l = crea('canvas'), c = l.getContext('2d'), n = insignias();
    l.width = l.height = 1080;
    try { await document.fonts.load('80px "Lilita One"'); } catch { /* se usa otra letra */ }
    if (mia !== vuelta) return;
    for (let x = 0; x < 1080; x += 180) { c.fillStyle = '#1fb6c4'; c.fillRect(x, 0, 90, 1080); c.fillStyle = '#18a5b3'; c.fillRect(x + 90, 0, 90, 1080); }
    c.fillStyle = '#ffd23f'; c.strokeStyle = '#14213d'; c.lineWidth = 14;
    c.beginPath(); c.roundRect(70, 70, 940, 940, 70); c.fill(); c.stroke();
    c.textAlign = 'center'; c.fillStyle = '#14213d';
    const pon = (t, y, tam) => { c.font = `${tam}px "Lilita One", sans-serif`; c.fillText(t, 540, y, 860); };
    pon('SSA Games', 190, 80);
    pon(cara, 400, 180);
    pon(n.length === 3 ? '¡Reto completo!' : '¡Reto conseguido!', 510, 68);
    n.forEach((k, i) => {
      const x = 540 + (i - (n.length - 1) / 2) * 290;
      c.fillStyle = '#fff'; c.lineWidth = 9; c.beginPath(); c.arc(x, 660, 92, 0, 7); c.fill(); c.stroke();
      c.fillStyle = '#14213d'; c.font = '96px sans-serif'; c.fillText(TEMAS[k].dibujo, x, 694);
      c.font = '40px "Lilita One", sans-serif'; c.fillText(TEMAS[k].insignia, x, 806, 275);
    });
    pon(`${total()} de ${MAXIMO * 3} puntos`, 890, 58);
    pon('ssagames.net/aprende', 960, 42);
    const v = $('tarjeta');
    v.src = l.toDataURL('image/png');
    v.alt = `Tarjeta con ${cuantas(n.length)} y ${total()} puntos: ${n.map(k => TEMAS[k].insignia).join(', ')}`;
    l.toBlob(b => {
      if (mia !== vuelta || !b) return;
      imagen = new File([b], 'mi-insignia-ssa-games.png', { type: 'image/png' });
      $('comparte').hidden = !navigator.canShare?.({ files: [imagen] });
    });
  }
  const mensaje = () => `¡He ganado ${cuantas(insignias().length)} y ${total()} puntos aprendiendo cómo funcionan la IA y los juegos! ¿Y tú? ${DIRECCION}`;
  const avisa = t => { $('diceCompartir').textContent = t; };
  $('comparte').onclick = async () => {
    try { await navigator.share({ files: [imagen], text: mensaje() }); } catch (e) { if (e.name !== 'AbortError') avisa('No se pudo compartir. Prueba a descargar la imagen.'); }
  };
  $('descarga').onclick = () => { const a = crea('a'); a.href = $('tarjeta').src; a.download = 'mi-insignia-ssa-games.png'; a.click(); avisa('Imagen descargada.'); };
  $('copia').onclick = async () => { try { await navigator.clipboard.writeText(mensaje()); avisa('Mensaje copiado. Pégalo donde quieras.'); } catch { avisa(mensaje()); } };
  $('borraReto').onclick = () => {
    if (!confirm('¿Borrar tus puntos y tus insignias?')) return;
    for (const k in puntos) puntos[k] = 0;
    guarda(); menu(); pintaPremios(); premia(); avisa('');
    reto.alCambiar?.({ ...puntos }, true);
  };
  $('caras').append(...CARAS.map(x => {
    const b = boton(x, '', () => { cara = x; guarda(); [...$('caras').children].forEach(o => o.setAttribute('aria-pressed', o === b)); tarjeta(); });
    b.setAttribute('aria-pressed', x === cara);
    return b;
  }));
  reto.lee = () => ({ ...puntos });
  reto.pon = nuevos => {
    if (Object.keys(puntos).every(k => puntos[k] === nuevos[k])) return;
    for (const k in puntos) puntos[k] = nuevos[k];
    guarda(); pintaPremios(); premia();
  };
  menu(); pintaPremios(); premia();
}
