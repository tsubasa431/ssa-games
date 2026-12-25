// Lecciones animadas de SSA Games. Cada bloque { … } es una lección.
const $ = id => document.getElementById(id);
const QUIETO = matchMedia('(prefers-reduced-motion: reduce)').matches;

function crea(etiqueta, clase, texto) {
  const e = document.createElement(etiqueta);
  if (clase) e.className = clase;
  if (texto !== undefined) e.textContent = texto;
  return e;
}
function boton(texto, clase, alPulsar) {
  const b = crea('button', clase, texto);
  b.type = 'button';
  b.onclick = alPulsar;
  return b;
}

// Un viaje: paradas arriba, un paquete que se mueve y botones para ir paso a paso.
// Cada paso: { en: parada, paquete, texto, pinta(panel) }. "pinta" puede devolver una función para parar lo que empezó.
function viaje(raiz, nodos, pasos) {
  let n = 0, para = null;
  const camino = crea('div', 'camino'), dice = crea('p', 'dice'), panel = crea('div', 'pantalla'), botones = crea('div', 'botones');
  dice.setAttribute('role', 'status');
  const paradas = nodos.map(([dibujo, nombre]) => {
    const d = crea('div', 'nodo'), i = crea('i', '', dibujo);
    i.setAttribute('aria-hidden', 'true');
    d.append(i, nombre);
    camino.append(d);
    return d;
  });
  const paquete = crea('div', 'paquete');
  paquete.setAttribute('aria-hidden', 'true');
  camino.append(paquete);
  const atras = boton('Atrás', '', () => ve(n - 1));
  const sigue = boton('', 'sun', () => ve(n === pasos.length - 1 ? 0 : n + 1));
  botones.append(sigue, atras);
  raiz.append(camino, dice, panel, botones);

  function coloca() {
    const p = paradas[pasos[n].en];
    paquete.style.left = p.offsetLeft + p.offsetWidth / 2 + 'px';
  }
  function ve(a) {
    para?.();
    n = a;
    const p = pasos[n];
    paquete.textContent = p.paquete;
    dice.textContent = p.texto;
    paradas.forEach((x, i) => x.classList.toggle('ya', i === p.en));
    panel.replaceChildren();
    para = p.pinta?.(panel) || null;
    atras.disabled = n === 0;
    sigue.textContent = n === pasos.length - 1 ? 'Otra vez' : p.boton || 'Siguiente';
    coloca();
  }
  addEventListener('resize', coloca);
  ve(0);
  return ve;
}

let desbloqueaUnicornio = () => {}; // el premio del reto (preguntas.js)

// 1. Del prompt al juego
{
  const IDEAS = {
    heroe: { titulo: 'Personaje', lista: [['🐈', 'un gato', 'gato'], ['🦖', 'un dinosaurio', 'dinosaurio'], ['🤖', 'un robot', 'robot']] },
    cosa: { titulo: 'Tiene que saltar', lista: [['🌵', 'cactus'], ['📦', 'cajas'], ['🍄', 'setas']] },
    lugar: { titulo: 'Lugar', lista: [['🌳', 'en el parque', '#8fe3ff', '#5cb85c'], ['🌙', 'en la Luna', '#1a1440', '#9a9ab8'], ['🏖️', 'en la playa', '#9be0ff', '#f3d58a']] }
  };
  const elegido = { heroe: 0, cosa: 0, lugar: 0 };
  const idea = k => IDEAS[k].lista[elegido[k]];
  const prompt = () => `Haz un juego de ${idea('heroe')[1]} que salta ${idea('cosa')[1]} ${idea('lugar')[1]}. Tiene 3 vidas.`;

  const elige = panel => {
    const mio = crea('p', 'miPrompt', prompt());
    for (const k in IDEAS) {
      const g = crea('fieldset', 'grupo'), fila = crea('div', 'botones');
      g.append(crea('legend', '', IDEAS[k].titulo), fila);
      IDEAS[k].lista.forEach((x, i) => {
        const b = boton(x[0] + ' ' + x[1], '', () => {
          elegido[k] = i;
          [...fila.children].forEach((c, j) => c.setAttribute('aria-pressed', j === i));
          mio.textContent = prompt();
        });
        b.setAttribute('aria-pressed', elegido[k] === i);
        fila.append(b);
      });
      panel.append(g);
    }
    panel.append(mio);
  };

  const trocea = panel => {
    const caja = crea('div', 'trozos');
    prompt().match(/[\p{L}]+|\d+|[.,]/gu).forEach((t, i) => {
      const s = crea('span', '', t);
      s.style.setProperty('--i', i);
      // Número inventado, pero siempre el mismo para el mismo trocito
      s.append(crea('small', '', [...t].reduce((a, c) => (a * 31 + c.codePointAt(0)) % 9000, 7) + 1000));
      caja.append(s);
    });
    panel.append(caja);
  };

  const lista = lineas => panel => {
    const ul = crea('ul', 'lista');
    lineas().forEach((t, i) => { const li = crea('li', '', t); li.style.setProperty('--i', i); ul.append(li); });
    panel.append(ul);
  };

  const escribe = panel => {
    const h = idea('heroe')[2];
    const codigo = `let ${h} = { altura: 0, velocidad: 0, vidas: 3 };\n\nfunction saltar() {\n  ${h}.velocidad = 12;\n}\n\nfunction chocar() {\n  ${h}.vidas = ${h}.vidas - 1;\n}`;
    const pre = crea('pre');
    panel.append(pre);
    if (QUIETO) { pre.textContent = codigo; return; }
    let i = 0;
    const reloj = setInterval(() => { pre.textContent = codigo.slice(0, i += 2); if (i >= codigo.length) clearInterval(reloj); }, 35);
    return () => clearInterval(reloj);
  };

  // El juego que "sale" del prompt. Funciona de verdad.
  const juega = panel => {
    const lienzo = crea('canvas'), c = lienzo.getContext('2d'), SUELO = 200;
    const LARGO = innerWidth < 600 ? 400 : 640; // en el móvil se ve más de cerca
    lienzo.width = LARGO; lienzo.height = 250; lienzo.tabIndex = 0;
    lienzo.setAttribute('role', 'img');
    lienzo.setAttribute('aria-label', 'Minijuego: salta los obstáculos con la barra espaciadora');
    const marcador = crea('b'), salto = boton('Empezar', 'red', () => pulsa());
    marcador.setAttribute('role', 'status');
    const bajo = crea('div', 'bajo');
    bajo.append(marcador, salto);
    panel.append(lienzo, bajo);
    let y, v, vidas, puntos, cosas, intocable, vivo = false, antes = 0, cuadro = 0;
    const cuenta = () => { marcador.textContent = `${'❤️'.repeat(vidas) || '💔'} ${puntos} ${puntos === 1 ? 'punto' : 'puntos'}`; };
    const nuevo = () => { y = 0; v = 0; vidas = 3; puntos = 0; intocable = 0; cosas = [{ x: LARGO + 60 }]; cuenta(); };
    function pulsa() {
      if (!vivo) { nuevo(); vivo = true; salto.textContent = 'Saltar'; antes = performance.now(); cuadro = requestAnimationFrame(bucle); return; }
      if (y === 0) v = 680;
    }
    function calcula(dt) {
      y += v * dt; v -= 1800 * dt;
      if (y <= 0) { y = 0; v = 0; }
      intocable -= dt;
      const rapidez = 230 + Math.min(puntos, 20) * 6;
      for (const o of cosas) {
        o.x -= rapidez * dt;
        if (!o.pasada && o.x < 50) { o.pasada = true; if (!o.dio) puntos++; cuenta(); }
        if (intocable <= 0 && Math.abs(o.x - 100) < 34 && y < 36) { o.dio = true; vidas--; intocable = 1; cuenta(); }
      }
      cosas = cosas.filter(o => o.x > -50);
      const ultima = cosas.at(-1);
      if (!ultima || ultima.x < LARGO - 340) cosas.push({ x: LARGO + 40 + Math.random() * 240 });
      if (vidas <= 0) { vivo = false; salto.textContent = 'Jugar otra vez'; }
    }
    function dibuja() {
      const [, , cielo, tierra] = idea('lugar');
      c.fillStyle = cielo; c.fillRect(0, 0, LARGO, 250);
      c.fillStyle = tierra; c.fillRect(0, SUELO, LARGO, 50);
      c.textAlign = 'center'; c.textBaseline = 'alphabetic'; c.fillStyle = '#000';
      c.font = '44px sans-serif';
      for (const o of cosas) c.fillText(idea('cosa')[0], o.x, SUELO + 6);
      c.save();
      c.translate(100, SUELO + 6 - y); c.scale(-1, 1); // el personaje mira a la derecha
      c.globalAlpha = intocable > 0 ? .45 : 1;
      c.font = '56px sans-serif'; c.fillText(idea('heroe')[0], 0, 0);
      c.restore();
    }
    function bucle(ahora) {
      const dt = Math.min(.04, Math.max(0, (ahora - antes) / 1000));
      antes = ahora;
      calcula(dt); dibuja();
      if (vivo) cuadro = requestAnimationFrame(bucle);
    }
    lienzo.onpointerdown = () => pulsa();
    lienzo.onkeydown = e => { if (e.code === 'Space' || e.code === 'ArrowUp') { e.preventDefault(); if (!e.repeat) pulsa(); } };
    nuevo(); cosas = [{ x: LARGO * .7 }]; dibuja();
    return () => cancelAnimationFrame(cuadro);
  };

  const ve = viaje(document.querySelector('#prompt .viaje'), [['🧒', 'Tú'], ['🧠', 'Claude'], ['🔧', 'Herramientas'], ['🎮', 'Tu juego']], [
    { en: 0, paquete: '💡', texto: '1. Tú tienes la idea. Elige las piezas y mira cómo cambia tu prompt.', pinta: elige, boton: 'Enviar a Claude' },
    { en: 1, paquete: '💌', texto: '2. Tu prompt viaja por internet hasta los ordenadores donde funciona Claude.', pinta: p => { p.append(crea('p', 'miPrompt', prompt())); } },
    { en: 1, paquete: '🧩', texto: '3. Lo divide en trocitos y los convierte en números, porque los ordenadores trabajan con números.', pinta: trocea },
    { en: 1, paquete: '🤔', texto: '4. Hace un plan: ¿qué necesita este juego?', pinta: lista(() => ['📝 Dibujar ' + idea('heroe')[1], '📝 Hacer que salte', '📝 Poner ' + idea('cosa')[1] + ' en el camino', '📝 Contar las 3 vidas']) },
    { en: 2, paquete: '⌨️', texto: '5. Claude Code es un agente: además de hablar, usa herramientas. Con una escribe el código.', pinta: escribe },
    { en: 2, paquete: '🔍', texto: '6. Lo prueba. Si algo falla, lo arregla y vuelve a probar.', pinta: lista(() => ['❌ Prueba 1: salta, ¡pero no vuelve a bajar!', '🔧 Arreglo: añadir la gravedad', '✅ Prueba 2: salta y baja']) },
    { en: 3, paquete: '🎉', texto: '7. ¡Listo! Ahora te toca a ti: juega y decide qué quieres mejorar.', pinta: juega }
  ]);
  desbloqueaUnicornio = si => {
    const lista = IDEAS.heroe.lista;
    if (si === lista.length > 3) return;
    if (si) lista.push(['🦄', 'un unicornio', 'unicornio']);
    else { lista.pop(); elegido.heroe = Math.min(elegido.heroe, 2); }
    ve(0);
  };
}

// 2. Cómo escribe la IA
{
  const FRASES = [
    ['El dragón', [['volaba', 60], ['dormía', 30], ['cocinaba', 10]], [['en el castillo', 55], ['en la playa', 35], ['en una pizza', 10]], [['y encontró un tesoro.', 65], ['y encontró un amigo.', 25], ['y encontró un calcetín.', 10]]],
    ['La astronauta', [['viajó', 65], ['saltó', 25], ['bailó', 10]], [['hasta la Luna', 70], ['hasta Marte', 25], ['hasta la cocina', 5]], [['con su cohete.', 60], ['con su perro.', 30], ['con su abuela.', 10]]]
  ];
  let f = 0, paso = 1, dicho = [], reloj;
  function pinta() {
    const fin = paso >= FRASES[f].length;
    $('frase').replaceChildren(dicho.slice(0, -1).join(' ') + ' ', dicho.length > 1 ? crea('mark', '', dicho.at(-1)) : dicho[0], fin ? '' : ' …');
    $('elige').disabled = fin;
    $('opciones').replaceChildren(...(fin ? [crea('p', '', 'Frase terminada. Prueba otra vez: ¡puede salir distinta!')] : FRASES[f][paso].map(([t, p]) => {
      const o = crea('div', 'opcion');
      o.style.setProperty('--p', p + '%');
      o.append(crea('span', '', t), crea('span', '', p + ' %'));
      return o;
    })));
  }
  function empieza() { clearTimeout(reloj); paso = 1; dicho = [FRASES[f][0]]; pinta(); }
  $('elige').onclick = () => {
    const opciones = FRASES[f][paso];
    let dado = Math.random() * 100, i = 0;
    while (i < opciones.length - 1 && (dado -= opciones[i][1]) >= 0) i++;
    $('opciones').children[i].classList.add('elegida');
    $('elige').disabled = true;
    reloj = setTimeout(() => { dicho.push(opciones[i][0]); paso++; pinta(); }, 900);
  };
  $('otraFrase').onclick = () => { f = (f + 1) % FRASES.length; empieza(); };
  empieza();
}

// 3. Programar: el robot y la estrella
{
  const ANCHO = 5, ALTO = 4, META = [4, 0], ROCAS = ['2,3', '2,2', '1,1', '3,0'], MAXIMO = 16;
  const PASOS = { '⬆️': [0, -1, 'Arriba'], '⬇️': [0, 1, 'Abajo'], '⬅️': [-1, 0, 'Izquierda'], '➡️': [1, 0, 'Derecha'] };
  let programa = [], x, y, pisadas, reloj = 0;
  const di = t => { $('diceRobot').textContent = t; };
  function mapa(choque) {
    const casillas = [];
    for (let j = 0; j < ALTO; j++) for (let i = 0; i < ANCHO; i++) {
      const d = crea('div', pisadas.has(i + ',' + j) ? 'pisada' : '');
      if (i === x && j === y) { const r = crea('span', '', '🤖'); r.id = 'robot'; d.append(r); if (choque) d.classList.add('choque'); if (i === META[0] && j === META[1]) d.classList.add('meta'); }
      else if (i === META[0] && j === META[1]) d.textContent = '⭐';
      else if (ROCAS.includes(i + ',' + j)) d.textContent = '🪨';
      casillas.push(d);
    }
    $('mapa').replaceChildren(...casillas);
    $('mapa').setAttribute('aria-label', `Tablero de ${ANCHO} columnas y ${ALTO} filas. Robot en columna ${x + 1}, fila ${y + 1}. Estrella en columna 5, fila 1. Rocas en: ${ROCAS.map(r => { const [a, b] = r.split(','); return `columna ${+a + 1}, fila ${+b + 1}`; }).join('; ')}.`);
  }
  function lista(ahora = -1) {
    $('programa').replaceChildren(...programa.map((p, i) => { const li = crea('li', i === ahora ? 'ahora' : '', p); li.setAttribute('aria-label', PASOS[p][2]); return li; }));
  }
  function ocupado(si) {
    for (const b of document.querySelectorAll('#flechas button')) b.disabled = si;
    $('ejecuta').disabled = $('borra').disabled = si;
  }
  function inicio() { clearTimeout(reloj); x = 0; y = 3; pisadas = new Set(['0,3']); mapa(); lista(); ocupado(false); }
  function da(i) {
    if (i >= programa.length) { di('El programa ha terminado, pero falta llegar a la estrella. Añade más pasos.'); ocupado(false); return; }
    lista(i);
    const [dx, dy] = PASOS[programa[i]], nx = x + dx, ny = y + dy;
    if (nx < 0 || ny < 0 || nx >= ANCHO || ny >= ALTO || ROCAS.includes(nx + ',' + ny)) {
      mapa(true); di(`🐛 ¡Un bug! En el paso ${i + 1} el robot choca. Borra desde ahí y prueba otro camino.`); ocupado(false); return;
    }
    x = nx; y = ny; pisadas.add(x + ',' + y); mapa();
    if (x === META[0] && y === META[1]) { di(`🎉 ¡Lo lograste con ${i + 1} instrucciones! Eso es programar.`); ocupado(false); return; }
    reloj = setTimeout(da, 450, i + 1);
  }
  for (const p in PASOS) {
    const b = boton(p, '', () => {
      if (programa.length >= MAXIMO) { di(`Caben ${MAXIMO} instrucciones. Borra alguna para seguir.`); return; }
      programa.push(p); lista(); di('');
    });
    b.setAttribute('aria-label', PASOS[p][2]);
    $('flechas').append(b);
  }
  $('ejecuta').onclick = () => {
    if (!programa.length) { di('Primero añade instrucciones con las flechas.'); return; }
    inicio(); ocupado(true); di('Ejecutando…'); reloj = setTimeout(da, 350, 0);
  };
  $('borra').onclick = () => { programa.pop(); inicio(); di(''); };
  $('vacia').onclick = () => { programa = []; inicio(); di(''); };
  inicio();
}

// 4. HTML, CSS y JavaScript
{
  const capas = { html: true, css: false, js: false };
  const CODIGO = {
    html: '<p>¡Hola! Soy Bubu</p>\n<button>Salta</button>',
    css: 'button {\n  background: pink;\n  border-radius: 16px;\n}',
    js: 'boton.onclick = () => bubu.saltar();'
  };
  const NOMBRE = { html: 'HTML', css: 'CSS', js: 'JavaScript' };
  function pinta() {
    const m = $('muestra');
    m.className = capas.html && capas.css ? 'css' : '';
    m.replaceChildren();
    if (capas.html) {
      const bicho = crea('span', 'bicho', '👾'), b = boton('Salta', '', () => {
        if (!capas.js) { $('diceCapas').textContent = 'No pasa nada… falta el cerebro. Enciende JavaScript.'; return; }
        bicho.classList.remove('salta'); void bicho.offsetWidth; bicho.classList.add('salta');
        $('diceCapas').textContent = '¡Bubu salta! JavaScript dice qué hacer cuando pulsas.';
      });
      m.append(bicho, crea('span', '', '¡Hola! Soy Bubu'), b);
    }
    $('diceCapas').textContent = !capas.html ? 'Sin HTML no hay nada que ver: es el esqueleto de la página.'
      : capas.css && capas.js ? '¡Página completa! Pulsa «Salta».'
      : capas.css ? 'CSS pone colores, tamaños y formas. Pero el botón todavía no hace nada.'
      : capas.js ? 'Funciona, aunque está sin decorar. Pulsa «Salta».'
      : 'HTML pone las cosas en la página: un dibujo, un texto y un botón.';
    $('codigoCapas').textContent = Object.keys(capas).filter(k => capas[k]).map(k => `${NOMBRE[k]}:\n${CODIGO[k]}`).join('\n\n') || 'Todo apagado';
  }
  for (const b of document.querySelectorAll('#capas button')) b.onclick = () => {
    const k = b.dataset.capa;
    capas[k] = !capas[k];
    b.setAttribute('aria-pressed', capas[k]);
    pinta();
  };
  pinta();
}

// 5. El bucle del juego
{
  const lienzo = $('pelota'), c = lienzo.getContext('2d'), cajas = [...$('pasosBucle').children];
  let anda = false, visible = true, cuadro = 0, antes = 0, resto = 0, t = 0;
  function dibuja() {
    const x = 40 + Math.abs((t * 200) % 1120 - 560), y = 180 - Math.abs(Math.sin(t * 3)) * 130;
    c.fillStyle = '#12305c'; c.fillRect(0, 0, 640, 220);
    c.fillStyle = '#28a745'; c.fillRect(0, 200, 640, 20);
    c.font = '44px sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle';
    c.fillStyle = '#000'; c.fillText('⚽', x, y);
  }
  function bucle(ahora) {
    const dt = Math.min(.1, Math.max(0, (ahora - antes) / 1000)), vuelta = 1 / $('fps').value;
    antes = ahora; t += dt; resto += dt;
    if (resto >= vuelta) { resto %= vuelta; dibuja(); }
    // Con muchas vueltas por segundo las cajas se encienden todas: así no parpadean
    const paso = Math.floor(resto / vuelta * 3);
    cajas.forEach((x, i) => x.classList.toggle('ahora', $('fps').value > 3 || i === paso));
    cuadro = requestAnimationFrame(bucle);
  }
  function ajusta() {
    cancelAnimationFrame(cuadro);
    $('pausa').textContent = anda ? 'Parar' : 'Empezar';
    if (anda && visible) { antes = performance.now(); cuadro = requestAnimationFrame(bucle); }
  }
  $('pausa').onclick = () => { anda = !anda; ajusta(); };
  $('fps').oninput = () => { $('nfps').textContent = $('fps').value; };
  $('nfps').textContent = $('fps').value;
  new IntersectionObserver(([e]) => { visible = e.isIntersecting; ajusta(); }).observe(lienzo);
  dibuja();
}

// 6 y 7. Los viajes por internet
viaje(document.querySelector('#web .viaje'), [['🧒', 'Tú'], ['📒', 'DNS'], ['🔥', 'Servidor']], [
  { en: 0, paquete: '⌨️', texto: '1. Escribes ssagames.net en el navegador.' },
  { en: 1, paquete: '❓', texto: '2. El navegador pregunta al DNS, la agenda de internet: «¿Qué número tiene ssagames.net?»' },
  { en: 0, paquete: '🔢', texto: '3. El DNS contesta: 199.36.158.100. Ese número es la dirección del servidor.' },
  { en: 2, paquete: '🙋', texto: '4. El navegador va a esa dirección y pide la página. El servidor es un ordenador que está siempre encendido.' },
  { en: 0, paquete: '📦', texto: '5. El servidor envía los archivos: HTML, CSS, JavaScript e imágenes.' },
  { en: 0, paquete: '🎮', texto: '6. El navegador los junta y dibuja la página. ¡A jugar!' }
]);
viaje(document.querySelector('#publicar .viaje'), [['💻', 'Tu ordenador'], ['📦', 'GitHub'], ['🔥', 'Firebase'], ['🌍', 'El mundo']], [
  { en: 0, paquete: '💾', texto: '1. Guardas tu trabajo con un commit. Es como un punto de guardado: siempre puedes volver.' },
  { en: 1, paquete: '⬆️', texto: '2. Lo envías a GitHub, donde está guardado todo el proyecto y su historia.' },
  { en: 1, paquete: '🤖', texto: '3. GitHub Actions, un robot, ve el cambio y se pone a trabajar solo.' },
  { en: 2, paquete: '🚚', texto: '4. El robot lleva los archivos a Firebase Hosting, el servidor de Google que guarda la página.' },
  { en: 3, paquete: '🎉', texto: '5. En un minuto, cualquiera puede entrar en ssagames.net y jugar a tu juego.' }
]);
