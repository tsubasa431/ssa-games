// Menús, editor de personajes, ropero, guardado y arranque.
const CLAVE = 'escondite3d', leerLocal = () => { try { return JSON.parse(localStorage.getItem(CLAVE)); } catch { return null; } };
const G = Object.assign({ v: 1, t: 0, ganado: 30, ropa: [], chars: [personajeBase('f'), personajeBase('m')], cur: 0, sonido: true, ult: { mapa: 'parque', modo: 'normal', rol: 'azar', dif: 1 } }, leerLocal());
const saldo = () => Math.max(0, G.ganado - G.ropa.reduce((s, k) => s + precio(k), 0));
const tengo = (k, id) => !precio(k + ':' + id) || G.ropa.includes(k + ':' + id);
function guardar() {
  G.t = Date.now(); try { localStorage.setItem(CLAVE, JSON.stringify(G)); } catch { }
}

// --- fotos pequeñas en 3D para los menús
const foto = (() => {
  let r; const esc2 = new THREE.Scene(), c = new THREE.PerspectiveCamera(30, 1, .1, 200), sol = new THREE.DirectionalLight('#fff3dd', 2.1);
  sol.position.set(3, 5, 6); esc2.add(new THREE.HemisphereLight('#ffffff', '#d8c8e8', 2), sol);
  return (o, pos, mira, w, h, fov = 30) => {
    r ||= new THREE.WebGLRenderer({ alpha: true, antialias: true, preserveDrawingBuffer: true });
    r.setSize(w, h, false); c.aspect = w / h; c.fov = fov; c.updateProjectionMatrix(); c.position.set(...pos); c.lookAt(...mira);
    if (o.isScene) r.render(o, c); else { esc2.add(o); r.render(esc2, c); soltarMuneco(o); }
    return o.isScene ? r.domElement.toDataURL('image/jpeg', .85) : r.domElement.toDataURL();
  };
})();
const caras = {};
function retrato(d) { const k = JSON.stringify({ ...d, name: 0 }); return caras[k] ||= foto(crearMuneco(d), [.3, 1.24, 2.7], [0, 1.12, 0], 112, 112); }
const VISTA = { hair: [[.7, 1.2, 3], [0, 1.05, 0]], hat: [[.5, 1.45, 3], [0, 1.28, 0]], top: [[.5, .85, 2.6], [0, .52, 0]], bot: [[.45, .5, 2], [0, .28, 0]], shoe: [[.5, .45, 1.2], [0, .12, 0]], acc: [[-.9, 1.1, 3.4], [0, .85, 0]] };
function fotoPrenda(d, k, id) {
  const x = { ...d, [k]: id }; if (k === 'acc' && ['mochila', 'capa', 'alas'].includes(id)) return foto(crearMuneco(x), [1.6, 1.4, -3.2], [0, .85, 0], 128, 128);
  return foto(crearMuneco(x), ...VISTA[k], 128, 128);
}
const fotosMapa = {};
const fotoMapa = m => { HUECO.uAbre.value = 0; const M = traerMapa(m.id), a = M.anillo.visible; M.anillo.visible = false; fotosMapa[m.id] = foto(M.scene, m.foto, [0, 0, 1], 480, 300, 46); M.anillo.visible = a; return fotosMapa[m.id]; };
const fotosModo = {};
function fotoModo(id) {
  if (fotosModo[id]) return fotosModo[id];
  const g = new THREE.Group(), d = G.chars[G.cur], pon = (o, x, z, ry = 0) => { o.position.set(x, 0, z); o.rotation.y = ry; g.add(o); return o; };
  const nino = () => { const o = crearMuneco(d); animarMuneco(o, 1, 0, null); return o; };
  if (id === 'normal') { const v = nino(), w = nino(); animarMuneco(v, 1, 0, 'agachado'); pon(v, -.75, -.6, .3); pon(dibujar('caja'), -1.35, .1); animarMuneco(w, .1, 4, null); pon(w, .75, .2, 1); const b = new Geo(); b.add('cyl', '#8a5a36', [0, 1, 0], [.14, 2, .14]); b.add('soft', '#ff5a5f', [.35, 1.65, 0], [.7, .5, .06]); pon(b.mesh(), 1.6, -.2); }
  if (id === 'objeto') { pon(nino(), -.95, 0, .3); pon(dibujar('perro'), .15, .2, -.4); pon(dibujar('maceta'), 1.15, 0); }
  if (id === 'pintar') { const v = nino(); pintar(v, '#48a83f'); pon(dibujar('arbusto'), .9, -.5); pon(v, .15, .55, .1); pon(nino(), -1.2, .2, .4); }
  if (id === 'todo') { pon(dibujar('barril'), -1.25, -.3); const v = nino(); pintar(v, '#ff9a2e'); pon(v, -.1, .3); pon(dibujar('gato'), 1.05, .5, -.4); }
  return fotosModo[id] = foto(g, [0, 1.8, 7], [0, .85, 0], 400, 240, 22);
}

// --- escena del menú: el parque con tu personaje
let menu = null, pantalla = '', edita = null;
function abrirMenu() {
  if (!menu) menu = { M: traerMapa('parque'), t: 0, gente: [] };
  HUECO.uAbre.value = 0; limpiarGente(); const M = menu.M; M.anillo.visible = false; M.mirarSol(0, 5);
  const pon = (d, x, z, ry, pose) => { const o = crearMuneco(d); o.position.set(x, 0, z); o.rotation.y = ry; M.scene.add(o); menu.gente.push({ o, pose, t: x * 3 }); return o; };
  menu.yo = pon(edita || G.chars[G.cur], 0, 6.5, .1, 'saluda');
  const a = G.chars.find((_, i) => i !== G.cur) || personajeBase('m');
  if (!edita) { pon(a, 1.15, .2, .3, null); pon(personajeAzar('', 'f'), 3.4, 1.4, -.4, 'fiesta'); }
}
function limpiarGente() { if (menu) { for (const p of menu.gente) soltarMuneco(p.o); menu.gente = []; } }
function cambiarYo() { const p = menu.gente[0], o = crearMuneco(edita); o.position.copy(p.o.position); o.rotation.copy(p.o.rotation); soltarMuneco(p.o); menu.M.scene.add(o); p.o = menu.yo = o; }
function pasoMenu(dt) {
  menu.t += dt; const an = innerWidth > 760, w = innerWidth, h = innerHeight, ed = pantalla === 'editor';
  for (const p of menu.gente) animarMuneco(p.o, p.t + menu.t, 0, ed ? null : p.pose);
  if (ed) { menu.yo.rotation.y += (menu.giro - menu.yo.rotation.y) * Math.min(1, dt * 8); }
  const quieto = matchMedia('(prefers-reduced-motion:reduce)').matches, s = ed || quieto ? 0 : Math.sin(menu.t * .25) * .5, z = ed ? 4.3 : an ? 5.4 : 6.6;
  cam.position.set(s, ed ? 1.35 : 1.6, 6.5 + z); cam.lookAt(0, ed ? .95 : 1.15, 6.5);
  const ox = ed ? (an ? Math.min(470, w * .52) / 2 : 0) : (an ? -w * .2 : 0), oy = ed ? (an ? 0 : h * .22) : 0;
  cam.setViewOffset(w, h, ox, oy, w, h);
}
const ui = h => { $('ui').innerHTML = h; };
const icono = { atras: '<svg viewBox="0 0 24 24"><path d="M15 5l-7 7 7 7"/></svg>', candado: '<svg class="candado" viewBox="0 0 24 24"><path d="M6 11h12v9H6zM8 11V8a4 4 0 0 1 8 0v3"/></svg>', son: () => G.sonido ? '<svg viewBox="0 0 24 24"><path d="M4 10v4h4l5 4V6l-5 4zM17 9a4 4 0 0 1 0 6"/></svg>' : '<svg viewBox="0 0 24 24"><path d="M4 10v4h4l5 4V6l-5 4zM17 10l4 4M21 10l-4 4"/></svg>' };

function pantallaInicio() {
  terminar(); pantalla = 'inicio'; edita = null; abrirMenu();
  ui(`<section class="inicio"><div class="info"><span class="monedas">${saldo()}</span><button class="redondo" data-a="sonido" aria-label="Sonido">${icono.son()}</button></div>
  <div class="bloque"><h1>Escondite<br>3D</h1><div class="fila"><button class="grande" data-a="jugar">Jugar</button><button class="medio" data-a="editor">Personajes y ropa</button><button class="medio" data-a="ayuda">Cómo se juega</button></div></div></section>`);
}
function pantallaJugar() {
  terminar(); pantalla = 'jugar'; const u = G.ult, seg = (k, L) => `<div class="seg">${L.map(([v, t]) => `<button data-u="${k}" data-v="${v}" aria-pressed="${String(u[k]) === String(v)}">${t}</button>`).join('')}</div>`;
  ui(`<section class="hoja"><header><button class="redondo" data-a="inicio" aria-label="Volver">${icono.atras}</button><h2>Escoge tu juego</h2><span class="monedas">${saldo()}</span></header>
  <h3>Mapa</h3><div class="cartas">${MAPAS.map(m => `<button class="carta" data-u="mapa" data-v="${m.id}" aria-pressed="${u.mapa === m.id}">${fotosMapa[m.id] ? `<img alt="" src="${fotosMapa[m.id]}">` : `<i class="hueco" data-f="${m.id}"></i>`}<b>${m.nombre}</b></button>`).join('')}</div>
  <h3>Modo</h3><div class="cartas">${MODOS.map(m => `<button class="carta modo" data-u="modo" data-v="${m.id}" aria-pressed="${u.modo === m.id}"><img alt="" src="${fotoModo(m.id)}"><b>${m.nombre}</b><span>${m.texto}</span></button>`).join('')}</div>
  <div class="pie"><div class="opciones"><div><h3>¿Qué te toca?</h3>${seg('rol', [['azar', 'Al azar'], ['esconder', 'Esconderme'], ['buscar', 'Buscar']])}</div><div><h3>Dificultad</h3>${seg('dif', DIF.map((d, i) => [i, d.nombre]))}</div></div><button class="grande" data-a="empezar">¡A jugar!</button></div></section>`);
  const falta = MAPAS.filter(m => !fotosMapa[m.id]);
  (function otra() { const m = falta.shift(); if (!m) return; setTimeout(() => { if (P || pantalla !== 'jugar') return; const s = fotoMapa(m), h = document.querySelector(`[data-f="${m.id}"]`); if (h) { const i = new Image(); i.alt = ''; i.src = s; h.replaceWith(i); } otra(); }, 40); })();
}
const TABS = [['cuerpo', 'Cuerpo'], ['hair', 'Pelo'], ['top', 'Arriba'], ['bot', 'Abajo'], ['shoe', 'Zapatos'], ['hat', 'Gorros'], ['acc', 'Extras']];
let tab = 'cuerpo', prueba = null, ultFoto = '';
function pantallaEditor() {
  terminar(); pantalla = 'editor'; edita = { ...G.chars[G.cur] }; prueba = null; menu && (menu.giro = .1); abrirMenu(); menu.giro = .1; dibujarEditor();
}
function dibujarEditor() {
  const y = document.querySelector('.cosas')?.scrollTop || 0, x = document.querySelector('.pestanas')?.scrollLeft || 0, d = edita;
  let c = '';
  if (tab === 'cuerpo') c = `<h3>Es</h3><div class="seg" style="margin-bottom:14px"><button data-d="g" data-v="f" aria-pressed="${d.g === 'f'}">Niña</button><button data-d="g" data-v="m" aria-pressed="${d.g === 'm'}">Niño</button></div>
    <h3>Piel</h3><div class="colores">${pastillas('skin', PIEL)}</div><h3>Ojos</h3><div class="seg" style="margin-bottom:10px">${MIRADAS.map(([v, t]) => `<button data-d="eyeS" data-v="${v}" aria-pressed="${(d.eyeS || (d.g === 'f' ? 'tierno' : 'chico')) === v}">${t}</button>`).join('')}</div><div class="colores">${pastillas('eye', OJOS)}</div>${G.chars.length > 1 ? '<button data-a="borrar">Borrar este personaje</button>' : ''}`;
  else {
    const L = tab === 'hair' ? PELOS : ROPA[tab], col = tab + 'C';
    c = `<h3>Color</h3><div class="colores">${pastillas(col, tab === 'hair' ? PELO_C : TELA)}</div><div class="rejilla">${L.map(([id, n, p]) => { const ok = tab === 'hair' || tengo(tab, id); return `<button class="prenda ${ok ? '' : 'cerrada'}" data-p="${id}" aria-pressed="${d[tab] === id}"><img alt="" src="${fotoPrenda(d, tab, id)}">${n}${ok ? '' : `<br><span class="precio">${p}</span>${icono.candado}`}</button>`; }).join('')}</div>`;
  }
  const falta = prueba && precio(prueba) - saldo();
  ui(`<section class="editor"><div class="elenco"><button class="redondo" data-a="inicio" aria-label="Volver">${icono.atras}</button>${G.chars.map((q, i) => `<button class="cara" data-c="${i}" aria-pressed="${i === G.cur}" aria-label="${esc(q.name)}"><img alt="" src="${retrato(q)}"></button>`).join('')}${G.chars.length < 6 ? '<button class="cara" data-a="nuevo" aria-label="Crear otro personaje"><svg viewBox="0 0 24 24"><path d="M12 5v14M5 12h14"/></svg></button>' : ''}</div>
  <div class="panel"><div class="cab"><input id="nombre" maxlength="14" aria-label="Nombre del personaje" value="${esc(d.name)}"><span class="monedas">${saldo()}</span></div>
  <div class="pestanas">${TABS.map(([k, n]) => `<button data-tab="${k}" aria-pressed="${tab === k}">${n}</button>`).join('')}</div><div class="cosas">${c}</div>
  ${prueba ? `<div class="comprar"><span>${falta > 0 ? `Te faltan ${falta} monedas. ¡Juega para ganarlas!` : 'Te la estás probando'}</span><button class="medio" data-a="comprar" ${falta > 0 ? 'disabled' : ''}>Desbloquear por ${precio(prueba)}</button></div>` : ''}</div></section>`);
  document.querySelector('.cosas').scrollTop = y; document.querySelector('.pestanas').scrollLeft = x;
}
const pastillas = (k, L) => L.map(c => `<button class="color" data-d="${k}" data-v="${c}" style="background:${c}" aria-label="Color ${c}" aria-pressed="${edita[k] === c}"></button>`).join('');
function aplicar() { // Guarda solo lo que ya está desbloqueado
  const lim = { ...edita }; for (const k in ROPA) if (!tengo(k, lim[k])) lim[k] = G.chars[G.cur][k];
  G.chars[G.cur] = lim; for (const k in fotosModo) delete fotosModo[k]; guardar();
}
function pantallaPausa() {
  if (!P) return; P.pausa = true; pantalla = 'pausa';
  ui(`<section class="velo"><div class="tarjeta"><h2>Pausa</h2><button class="grande" data-a="seguir">Seguir</button><div class="fila"><button class="medio" data-a="sonido">Sonido: ${G.sonido ? 'sí' : 'no'}</button><button class="medio" data-a="inicio">Salir</button></div></div></section>`);
}
function seguir() { if (P) { P.pausa = false; pantalla = ''; ui(''); } }
function pantallaFin(p) {
  pantalla = 'fin'; letrero(''); const L = [...p.lineas, ['Ganaste', p.premio]];
  const sig = Object.entries(ROPA).flatMap(([k, a]) => a.map(i => [k, ...i])).filter(i => !tengo(i[0], i[1])).sort((a, b) => a[3] - b[3])[0], f = sig && sig[3] - saldo();
  ui(`<section class="velo"><div class="tarjeta"><img alt="" src="${retrato(G.chars[G.cur])}"><h2>${p.gano ? '¡Ganaste!' : p.como === 'atrapado' ? '¡Te encontraron!' : '¡Casi!'}</h2><ul>${L.map(([a, b]) => `<li><span>${esc(a)}</span><span>${b}</span></li>`).join('')}</ul>
  <p>${sig ? (f > 0 ? `Tienes ${saldo()} monedas. Te faltan ${f} para: ${sig[2]}.` : `Tienes ${saldo()} monedas. ¡Ya puedes desbloquear ropa!`) : `Tienes ${saldo()} monedas y toda la ropa.`}</p>
  <button class="grande" data-a="empezar">Otra vez</button><div class="fila"><button class="medio" data-a="jugar">Cambiar juego</button><button class="medio" data-a="editor">Ver ropa</button></div></div></section>`);
}
function pantallaAyuda() {
  pantalla = 'ayuda'; const t = matchMedia('(pointer:coarse)').matches;
  ui(`<section class="velo"><div class="tarjeta"><h2>Cómo se juega</h2><ul class="ayuda" style="list-style:disc">
  ${(t ? ['Mueve el dedo en la parte izquierda para caminar.', 'Mueve el dedo en la derecha para mirar alrededor.', 'Toca el botón amarillo para esconderte o buscar.'] : ['Camina con las flechas o con W, A, S y D.', 'Arrastra el ratón para mirar alrededor.', 'Pulsa E para esconderte o buscar.']).concat('Para transformarte o copiar un color, toca algo del mapa.', 'En el modo Normal, escóndete detrás de algo y agáchate. Si te ven, gana quien llegue primero a la base.', 'Si buscas en el modo Normal, di «¡Te vi!» y corre a la base antes que tu amigo.', 'Transformado puedes moverte. Los animales llaman menos la atención.', 'Que no te vea la luz amarilla de quien busca.', 'Si buscas en los otros modos, escucha las risas y encuentra a todos.').map(s => `<li style="display:list-item;border:0;font:inherit;padding:3px 0">${s}</li>`).join('')}</ul><button class="grande" data-a="inicio">Entendido</button></div></section>`);
}
const A = {
  inicio: pantallaInicio, jugar: pantallaJugar, editor: pantallaEditor, ayuda: pantallaAyuda, seguir,
  empezar() { pantalla = ''; limpiarGente(); cam.clearViewOffset(); ui(''); guardar(); empezar(G.ult); },
  sonido() { G.sonido = !G.sonido; guardar(); son('tic'); pantalla === 'pausa' ? pantallaPausa() : pantallaInicio(); },
  nuevo() { const g = G.chars.length % 2 ? 'm' : 'f', usados = G.chars.map(c => c.name), n = NOMBRES.find(([n, q]) => q === g && !usados.includes(n)) || ['Amigo']; G.chars.push({ ...personajeAzar(n[0], g), top: 'camiseta', bot: g === 'f' ? 'falda' : 'pantalon', shoe: 'tenis', hat: 'no', acc: 'no' }); G.cur = G.chars.length - 1; guardar(); tab = 'cuerpo'; pantallaEditor(); },
  borrar(b) { if (!b.dataset.si) { b.dataset.si = 1; b.textContent = '¿Seguro? Toca otra vez para borrar'; return; } G.chars.splice(G.cur, 1); G.cur = 0; guardar(); pantallaEditor(); },
  comprar() { if (!prueba || precio(prueba) > saldo()) return; G.ropa.push(prueba); prueba = null; aplicar(); son('ganar'); dibujarEditor(); },
};
$('ui').addEventListener('click', ev => {
  const b = ev.target.closest('button'); if (!b || b.disabled) return; const D = b.dataset;
  if (D.a) { son('tic'); return A[D.a](b); }
  if (D.u) { G.ult[D.u] = D.u === 'dif' ? +D.v : D.v; for (const o of document.querySelectorAll(`[data-u="${D.u}"]`)) o.setAttribute('aria-pressed', o === b); son('tic'); return guardar(); }
  if (D.c) { G.cur = +D.c; guardar(); return pantallaEditor(); }
  if (D.tab) { tab = D.tab; if (prueba) { const k = prueba.split(':')[0]; edita[k] = G.chars[G.cur][k]; prueba = null; cambiarYo(); } menu.giro = .1; son('tic'); dibujarEditor(); document.querySelector('.cosas').scrollTop = 0; return; }
  if (D.d) edita[D.d] = D.v;
  if (D.p) { edita[tab] = D.p; prueba = tab !== 'hair' && !tengo(tab, D.p) ? tab + ':' + D.p : null; menu.giro = tab === 'acc' && ['mochila', 'capa', 'alas'].includes(D.p) ? 2.6 : .1; }
  if (D.d || D.p) { son('meter'); aplicar(); cambiarYo(); dibujarEditor(); }
});
$('ui').addEventListener('input', ev => { if (ev.target.id === 'nombre') { edita.name = ev.target.value.trim() || 'Sin nombre'; aplicar(); } });

let antes = 0, parar = false;
function ciclo(t) {
  if (!parar) requestAnimationFrame(ciclo);
  const dt = Math.min(.05, (t - antes) / 1000 || 0); antes = t;
  if (P) { paso(dt); if (P) render.render(P.mapa.scene, cam); }
  else if (menu && pantalla !== 'jugar') { pasoMenu(dt); render.render(menu.M.scene, cam); }
}
setTimeout(() => { pantallaInicio(); requestAnimationFrame(ciclo); }, 30);
