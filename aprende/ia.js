// Lecciones sobre la IA, los agentes, GitHub y los pipelines. Usa las funciones de aprende.js.

// Qué es la IA: una máquina pequeña que aprende de verdad con tus ejemplos
{
  const COMIDAS = ['🍕', '🍦'], RASGOS = ['los cuernos', 'los ojos', 'el color'];
  // Cada monstruo son tres datos: ¿tiene cuernos?, ¿tiene tres ojos?, ¿es morado?
  const ENSENA = [[0, 0, 0], [0, 1, 1], [1, 0, 1], [1, 1, 0], [1, 1, 1]], ADIVINA = [[1, 0, 0], [0, 1, 0], [0, 0, 1]];
  let cambio, ejemplos, n, aciertos;

  function monstruo([cuernos, ojos, morado]) {
    const d = crea('div', 'monstruo'), ojo = x => `<circle cx="${x}" cy="62" r="11" fill="#fff"/><circle cx="${x}" cy="63" r="5" fill="#14213d"/>`;
    d.setAttribute('role', 'img');
    d.setAttribute('aria-label', `Monstruo ${morado ? 'morado' : 'verde'}, ${cuernos ? 'con' : 'sin'} cuernos y con ${ojos ? 'tres ojos' : 'un ojo'}`);
    d.innerHTML = `<svg viewBox="0 0 120 120">${cuernos ? '<path d="M30 40 18 6l30 22zM90 40l12-34-30 22z" fill="#ffd23f"/>' : ''}<path d="M16 112V66a44 44 0 0 1 88 0v46l-15-11-14 11-15-11-15 11-14-11z" fill="${morado ? '#a57cf5' : '#5fd07a'}"/>${ojos ? ojo(34) + ojo(60) + ojo(86) : ojo(60)}<path d="M44 84q16 14 32 0" fill="none" stroke="#14213d" stroke-width="5" stroke-linecap="round"/></svg>`;
    return d;
  }
  // Cuenta en cuántos ejemplos de cada comida aparece cada rasgo y compara
  function predice(m) {
    const pesos = [0, 1].map(comida => {
      const suyos = ejemplos.filter(e => e.comida === comida);
      return { total: (suyos.length + 1) / (ejemplos.length + 2), rasgos: m.map((v, i) => (suyos.filter(e => e.m[i] === v).length + 1) / (suyos.length + 2)) };
    });
    const nota = pesos.map(p => p.rasgos.reduce((a, b) => a * b, p.total)), comida = nota[1] > nota[0] ? 1 : 0;
    const fuerza = m.map((_, i) => Math.log(pesos[comida].rasgos[i] / pesos[1 - comida].rasgos[i]));
    return { comida, seguro: Math.round(nota[comida] / (nota[0] + nota[1]) * 100), rasgo: RASGOS[fuerza.indexOf(Math.max(...fuerza))] };
  }
  const gira = m => m.map((v, i) => v ^ cambio[i]);

  function pinta() {
    const caja = $('laboratorio'), fila = crea('div', 'botones');
    if (n < ENSENA.length) {
      const m = gira(ENSENA[n]);
      COMIDAS.forEach((c, i) => fila.append(boton(c + (i ? ' Helado' : ' Pizza'), '', () => { ejemplos.push({ m, comida: i }); n++; pinta(); })));
      caja.replaceChildren(crea('p', '', `Ejemplo ${n + 1} de ${ENSENA.length}: ¿qué come este monstruo?`), monstruo(m), fila);
    } else if (n < ENSENA.length + ADIVINA.length) {
      const m = gira(ADIVINA[n - ENSENA.length]), p = predice(m);
      const responde = bien => { ejemplos.push({ m, comida: bien ? p.comida : 1 - p.comida }); aciertos += bien; n++; pinta(); };
      fila.append(boton('✅ Sí, acertó', '', () => responde(true)), boton('❌ No, falló', '', () => responde(false)));
      caja.replaceChildren(crea('p', '', 'Este no lo había visto nunca. La máquina dice:'), monstruo(m), crea('p', 'adivina', `«Creo que come ${COMIDAS[p.comida]}. Estoy segura al ${p.seguro} %. Me fijé sobre todo en ${p.rasgo}».`), fila);
    } else {
      fila.append(boton('Enseñarle otra cosa', 'sun', empieza));
      caja.replaceChildren(crea('p', 'adivina', `Acertó ${aciertos} de ${ADIVINA.length}.`), crea('p', '', aciertos === ADIVINA.length
        ? '¡Aprendió tu regla sin que se la dijeras! Solo miró tus ejemplos. Eso es aprender con datos.'
        : 'Con pocos ejemplos, o con ejemplos que no siguen una regla, la máquina se equivoca. A las IA grandes también les pasa.'), fila);
    }
  }
  function empieza() { cambio = [0, 0, 0].map(() => Math.random() < .5 ? 1 : 0); ejemplos = []; n = 0; aciertos = 0; pinta(); }
  empieza();
}

// Claude, ChatGPT y Gemini
viaje(document.querySelector('#chats .viaje'), [['📚', 'Leer'], ['🧑‍🏫', 'Practicar'], ['💬', 'Conversar'], ['🔧', 'Actuar']], [
  { en: 0, paquete: '📖', texto: '1. Primero, el modelo lee muchísimos textos y aprende patrones: cómo se escribe, qué ideas van juntas, cómo es el código.' },
  { en: 1, paquete: '👍', texto: '2. Después practica. Se le enseña qué respuestas son útiles, sinceras y seguras, y cuáles no.' },
  { en: 2, paquete: '💌', texto: '3. Cuando le escribes, lee tu mensaje y la conversación, y construye la respuesta trocito a trocito.' },
  { en: 3, paquete: '🛠️', texto: '4. Si le dan herramientas, también puede buscar en internet, leer archivos o escribir código.' },
  { en: 2, paquete: '🤨', texto: '5. No es una persona y no lo sabe todo. A veces inventa cosas y parece muy segura. Por eso hay que comprobar.' }
]);

// Qué es un agente: ahora el agente eres tú
{
  const HERRAMIENTAS = { leer: '📖 Leer el código', editar: '✏️ Cambiar el código', probar: '🧪 Probar', enviar: '⬆️ Enviar a GitHub' };
  const PASOS = [
    ['leer', 'Todavía no sabes cómo está hecho el botón.', 'Pista: antes de tocar nada, mira qué hay.', '📖 El archivo dice: color = rojo'],
    ['editar', 'Ya sabes dónde está el color.', 'Pista: toca cambiar el color.', '✏️ Escribes: color = verdde'],
    ['probar', 'Has cambiado el código. ¿Funcionará?', 'Pista: nunca te fíes sin comprobar.', '❌ La prueba falla: «verdde» no es un color'],
    ['editar', 'Hay una letra de más.', 'Pista: arregla el error en el código.', '✏️ Lo corriges: color = verde'],
    ['probar', 'Lo has arreglado… o eso crees.', 'Pista: después de arreglar, comprueba otra vez.', '✅ ¡El botón es verde!'],
    ['enviar', 'Funciona. Falta guardarlo en el proyecto.', 'Pista: envíalo a GitHub.', '⬆️ Enviado. ¡Misión cumplida!']
  ];
  let n = 0;
  const botones = Object.entries(HERRAMIENTAS).map(([k, t]) => boton(t, '', () => {
    const [buena, , pista, resultado] = PASOS[n];
    if (k !== buena) { $('diceAgente').textContent = pista; return; }
    $('diario').append(crea('li', '', resultado));
    n++;
    situa();
  }));
  function situa() {
    const fin = n === PASOS.length;
    $('diceAgente').textContent = fin ? '🎉 Pensar, usar una herramienta, mirar el resultado y repetir: eso hace un agente.' : '🤔 ' + PASOS[n][1] + ' ¿Qué herramienta usas?';
    botones.forEach(b => { b.disabled = fin; });
    $('otraMision').hidden = !fin;
  }
  $('herramientas').append(...botones);
  $('otraMision').onclick = () => { n = 0; $('diario').replaceChildren(); situa(); };
  situa();
}

// Cómo llega el código a GitHub: lo haces tú o lo hace Claude Code
{
  const COLORES = { rojo: ['🔴', '#e8353f'], verde: ['🟢', '#7dff8a'], azul: ['🔵', '#8fc7ff'] };
  let quien = 'tu', web = 'rojo', color = 'azul', paso = 0, reloj = 0;
  const consola = $('consola');
  const escribe = (t, clase) => { consola.append(crea('div', clase, t)); consola.scrollTop = consola.scrollHeight; };
  const di = t => { $('diceIde').textContent = t; };
  const pintaWeb = () => { const b = $('webFalsa'); b.textContent = 'Jugar'; b.style.background = COLORES[web][1]; b.setAttribute('aria-label', 'Botón ' + web + ' de la página de ejemplo'); };

  function confirma() {
    const yo = quien === 'tu' ? 'tú' : 'Claude';
    escribe(`${yo} $ git add boton.css`, 'orden');
    escribe(`${yo} $ git commit -m "Botón ${color}"`, 'orden');
    escribe('Punto de guardado creado en este ordenador');
  }
  function envia() {
    escribe(`${quien === 'tu' ? 'tú' : 'Claude'} $ git push`, 'orden');
    escribe('GitHub: ¿quién eres? 🔑');
    escribe('GitHub: tu cuenta tiene permiso. ¡Recibido! ✅');
    paso = 9; pinta();
    di('GitHub ya tiene el código. El pipeline lo está publicando…');
    reloj = setTimeout(() => {
      web = color; pintaWeb(); escribe('GitHub Actions: publicado 🚀'); paso = 10; pinta();
      di(quien === 'tu' ? '¡Lo has publicado tú! Prueba ahora a pedírselo a Claude Code.' : 'Claude usó las mismas órdenes que usarías tú. Solo pudo hacerlo porque le diste permiso.');
    }, 1600);
  }
  function pinta() {
    const f = $('accionesIde');
    for (const b of document.querySelectorAll('#quien button')) b.setAttribute('aria-pressed', b.dataset.quien === quien);
    $('editor').textContent = `/* boton.css */\n.boton {\n  color: ${paso || quien === 'tu' ? color : web}; ${COLORES[paso || quien === 'tu' ? color : web][0]}\n}`;
    f.replaceChildren();
    if (paso === 0) {
      for (const c in COLORES) if (c !== web) {
        const b = boton(COLORES[c][0] + ' ' + c, '', () => { color = c; pinta(); });
        b.setAttribute('aria-pressed', c === color);
        f.append(b);
      }
      if (quien === 'tu') f.append(boton('💾 Hacer commit', 'sun', () => { confirma(); paso = 1; pinta(); di('Guardado en tu ordenador. GitHub todavía no lo sabe: falta el push.'); }));
      else f.append(boton(`💌 «Pon el botón ${color}»`, 'sun', () => {
        escribe(`Tú: Pon el botón ${color}`); escribe('Claude: cambio boton.css y lo pruebo ✏️'); confirma(); paso = 1; pinta();
        di('Claude ha hecho el cambio y te pregunta: ¿puedo enviarlo a GitHub?');
      }));
    } else if (paso === 1) {
      if (quien === 'tu') f.append(boton('⬆️ Hacer push', 'red', envia));
      else f.append(boton('👍 Permitir', 'red', envia), boton('✋ No', '', () => { escribe('Tú: No. El código no sale del ordenador.'); reinicia(); di('Tú mandas: sin tu permiso, no se envía.'); }));
    } else if (paso === 10) f.append(boton('Hacer otro cambio', 'sun', () => { consola.replaceChildren(); reinicia(); }));
  }
  function reinicia() {
    clearTimeout(reloj); paso = 0;
    color = Object.keys(COLORES).find(c => c !== web && c !== color) || 'verde';
    pinta(); pintaWeb();
    di(quien === 'tu' ? 'Elige un color, guarda con un commit y envíalo con un push.' : 'Elige un color y pídeselo a Claude Code con tus palabras.');
  }
  for (const b of document.querySelectorAll('#quien button')) b.onclick = () => { quien = b.dataset.quien; consola.replaceChildren(); reinicia(); };
  reinicia();
}

// Pipeline: los pasos de verdad de .github/workflows/firebase-hosting-merge.yml
{
  const ESTACIONES = [['📥', 'Copiar el código'], ['🧰', 'Preparar herramientas'], ['🔑', 'Pedir permiso a Google'], ['🔥', 'Publicar en Firebase']], FALLO = 2;
  let reloj = 0;
  const cajas = ESTACIONES.map(([dibujo, nombre]) => {
    const li = crea('li'), i = crea('i', '', dibujo), estado = crea('span', 'estado', 'Esperando');
    i.setAttribute('aria-hidden', 'true');
    li.append(i, crea('b', '', nombre), estado);
    $('cinta').append(li);
    return li;
  });
  const marca = (i, clase, texto) => { cajas[i].className = clase; cajas[i].lastChild.textContent = texto; };
  function arranca(falla) {
    clearTimeout(reloj);
    cajas.forEach((_, i) => marca(i, '', 'Esperando'));
    $('dicePipeline').textContent = 'Ha llegado un push: el pipeline arranca solo.';
    const da = i => {
      if (i === cajas.length) { $('dicePipeline').textContent = '✅ Todo verde: la versión nueva está en ssagames.net.'; return; }
      marca(i, 'ahora', 'Trabajando…');
      reloj = setTimeout(() => {
        if (falla && i === FALLO) {
          marca(i, 'mal', '❌ Falló');
          for (let j = i + 1; j < cajas.length; j++) marca(j, 'nada', 'No se hace');
          $('dicePipeline').textContent = '❌ Un paso falló y el pipeline se para. La página no se rompe: sigue la versión anterior.';
          return;
        }
        marca(i, 'bien', '✅ Hecho');
        da(i + 1);
      }, 850);
    };
    da(0);
  }
  $('arranca').onclick = () => arranca(false);
  $('arrancaMal').onclick = () => arranca(true);
}
