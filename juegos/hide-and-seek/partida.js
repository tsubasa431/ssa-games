// La partida: reglas, amigos y buscador automáticos, cámara y controles.
const $ = id => document.getElementById(id);
const esc = s => String(s).replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`);
const lejos = (a, b) => Math.hypot(a.x - b.x, a.z - b.z);
const baraja = a => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };

const MODOS = [
  { id: 'normal', nombre: 'Normal', texto: 'Escóndete detrás de las cosas, agáchate y corre a la base.' },
  { id: 'objeto', nombre: 'Transformarse', texto: 'Toca un animal o una cosa, conviértete y muévete así.' },
  { id: 'pintar', nombre: 'Pintarse', texto: 'Elige cualquier color, píntate y camúflate.' },
  { id: 'todo', nombre: 'Todo junto', texto: 'Métete en escondites, transfórmate y píntate.' },
];
const DIF = [
  { nombre: 'Fácil', amigos: 4, busca: 130, esconde: 75, anda: 2.6, corre: 4, ve: 8, risa: 9 },
  { nombre: 'Normal', amigos: 5, busca: 120, esconde: 90, anda: 3.1, corre: 4.7, ve: 11, risa: 14 },
  { nombre: 'Difícil', amigos: 6, busca: 115, esconde: 105, anda: 3.6, corre: 5.1, ve: 13.5, risa: 22 },
];
const NOMBRES = [['Sofía', 'f'], ['Mateo', 'm'], ['Valentina', 'f'], ['Hugo', 'm'], ['Emma', 'f'], ['Bruno', 'm'], ['Lucía', 'f'], ['Tomás', 'm']];
const VEL = 5.2;

let audio; // Efectos de sonido hechos con osciladores
function son(tipo) {
  if (!G.sonido) return;
  try {
    audio ||= new (window.AudioContext || window.webkitAudioContext)(); audio.resume();
    const N = { tic: [[660, 0, .08]], ya: [[880, 0, .25]], moneda: [[988, 0, .07], [1319, .07, .16]], risa: [[900, 0, .06], [1150, .08, .06], [900, .2, .06], [1150, .28, .08]], hallar: [[523, 0, .1], [659, .1, .1], [784, .2, .2]], nada: [[260, 0, .1], [200, .1, .16]],
      alerta: [[700, 0, .1], [520, .12, .1], [700, .24, .16]], latido: [[70, 0, .1], [62, .16, .12]], meter: [[300, 0, .06], [420, .06, .08]], pintar: [[500, 0, .05], [620, .05, .05], [760, .1, .08]], magia: [[600, 0, .06], [900, .06, .06], [1200, .12, .14]],
      ganar: [[523, 0, .12], [659, .13, .12], [784, .26, .12], [1047, .39, .4]], perder: [[440, 0, .18], [370, .2, .18], [294, .4, .4]] }[tipo];
    for (const [f, t, d] of N) {
      const o = audio.createOscillator(), g = audio.createGain(), a = audio.currentTime + t;
      o.type = tipo === 'latido' ? 'sine' : 'triangle'; o.frequency.value = f; g.gain.setValueAtTime(tipo === 'latido' ? .5 : .16, a); g.gain.exponentialRampToValueAtTime(.001, a + d);
      o.connect(g).connect(audio.destination); o.start(a); o.stop(a + d);
    }
  } catch { }
}

const render = new THREE.WebGLRenderer({ canvas: $('lienzo'), antialias: true, powerPreference: 'high-performance' });
render.shadowMap.enabled = true; render.shadowMap.type = THREE.PCFSoftShadowMap;
const cam = new THREE.PerspectiveCamera(50, 1, .1, 200), rayo = new THREE.Raycaster();
function medir() { render.setPixelRatio(Math.min(devicePixelRatio, 1.75)); render.setSize(innerWidth, innerHeight, false); cam.aspect = innerWidth / innerHeight; cam.fov = innerWidth < innerHeight ? 62 : 50; cam.updateProjectionMatrix(); }
addEventListener('resize', medir); medir();

let P = null; // partida en curso
const cono = (() => { const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(new Float32Array(31 * 9), 3)); const m = new THREE.Mesh(g, new THREE.MeshBasicMaterial({ color: '#ffe35a', transparent: true, opacity: .4, depthWrite: false, side: THREE.DoubleSide })); m.frustumCulled = false; return m; })();

const flecha = (() => { const g = new Geo(); g.add('cone', '#ffd23e', [0, .12, 1.75], [.7, .7, .16], [DIR, 0, 0]); g.add('box', '#ffd23e', [0, .12, 1.2], [.26, .12, .6]); return g.mesh(MAT_GLOW, false); })();
function nuevo(data, x, z) {
  const e = { data, x, z, ry: 0, v: 0, t: Math.random() * 9, pose: null, spot: null, tipo: null, forma: null, tinta: null, talla: 1, camu: 0, camino: null, hallado: false, sosp: 0, risa: 5 + Math.random() * 8, sale: 22 + Math.random() * 60, anda: 2 + Math.random() * 6 };
  e.obj = crearMuneco(data); P.mapa.scene.add(e.obj); return e;
}
function empezar(cfg) {
  terminar();
  const mapa = traerMapa(cfg.mapa), d = DIF[cfg.dif], rol = cfg.rol === 'azar' ? azar(['esconder', 'buscar']) : cfg.rol;
  P = { cfg, mapa, d, rol, modo: cfg.modo, fase: 'intro', t: 2.4, monedas: [], bolsa: 0, burbujas: [], marcas: [], pistas: 3, yaw: 0, alto: .82, zoom: 7.5, zoomReal: 7.5, sinTocar: 9, pausa: false, usado: 0, herramienta: cfg.modo === 'pintar' ? 'pintar' : 'objeto', color: '#4fae45', pincel: 'grueso', hoja: 'color', pasos: [] };
  for (const e of mapa.esc) Object.assign(e, { quien: null, visto: 0, mueve: 0 });
  for (const e of mapa.cosas) Object.assign(e, { visto: 0, mueve: 0 });
  const I = mapa.inicio, otros = G.chars.filter((_, i) => i !== G.cur), nombres = baraja(NOMBRES), gente = [];
  while (gente.length < d.amigos + 1) gente.push(otros.length ? otros.shift() : personajeAzar(...nombres[gente.length % nombres.length]));
  P.yo = nuevo(G.chars[G.cur], I.x, I.z); P.yo.yo = true; P.yo.ry = rol === 'buscar' ? Math.PI : 0;
  P.amigos = gente.slice(0, d.amigos).map((c, i) => nuevo(c, I.x + Math.sin(i * 1.1 - 2) * 2.2, I.z + 1.4 + Math.cos(i * 1.1 - 2) * .6));
  if (rol === 'esconder') { P.malo = nuevo(gente[d.amigos], I.x, I.z - .3); P.malo.ry = Math.PI; P.malo.revisados = new Set(); P.yo.z += 2; mapa.scene.add(cono); cono.visible = false; }
  for (const b of P.amigos) planear(b);
  for (const k of baraja(mapa.celdas)) {
    const p = mapa.centro(k); if (P.monedas.length >= 12) break;
    if (lejos(p, mapa.base) < 6 || P.monedas.some(m => lejos(m, p) < 5)) continue;
    const g = new Geo(); g.add('cyl', '#ffc52e', [0, 0, 0], [.55, .1, .55], [DIR, 0, 0]); g.add('star', '#fff0a8', [0, 0, 0], [.36, .36, .9]);
    const o = g.mesh(); o.position.set(p.x, .75, p.z); mapa.scene.add(o); P.monedas.push({ ...p, o });
  }
  mapa.anillo.visible = rol === 'esconder' || P.modo === 'normal'; mapa.anillo.material.opacity = .8; mapa.scene.add(flecha); flecha.visible = false;
  letrero(rol === 'esconder' ? 'Te toca esconderte' : 'Te toca buscar', MODOS.find(m => m.id === P.modo).nombre === 'Normal' ? '' : 'Modo ' + MODOS.find(m => m.id === P.modo).nombre.toLowerCase());
  $('hud').hidden = false; pintarHud(); botones(true); return P;
}
function terminar() {
  if (!P) return;
  for (const e of [P.yo, ...P.amigos, P.malo]) if (e) { soltarMuneco(e.obj); if (e.forma) soltarMuneco(e.forma); }
  for (const m of [...P.monedas, ...P.marcas]) soltarMuneco(m.o);
  cono.removeFromParent(); flecha.removeFromParent(); $('burbujas').textContent = ''; $('hud').hidden = true; $('tapa').hidden = true; $('peligro').style.opacity = 0; letrero(''); P = null;
}

const puede = que => P.modo === que || P.modo === 'todo'; // 'meter' (entrar en escondites) solo existe en Todo junto
const fuera = e => e.hallado || e.salvo;
// --- transformarse y pintarse
function convertir(e, tipo, color) {
  if (e.forma) { soltarMuneco(e.forma); e.forma = null; }
  e.tipo = tipo; e.colorForma = color;
  if (tipo) { e.forma = dibujar(tipo, color); P.mapa.scene.add(e.forma); if (e.base) pintar(e.forma, e.base); }
  if (e.yo) { son('magia'); botones(); }
}
function tenir(e, color) {
  if (e.yo && color && P.fase !== 'fin') recordar();
  e.tinta = e.base = color; e.lista = []; pintar(e.obj, color); if (e.forma) pintar(e.forma, color);
  if (e.yo) { son('pintar'); botones(true); }
}
function recordar() { // Guarda cómo estabas pintado, para poder deshacer
  const { yo } = P, o = yo.forma || yo.obj, M = [];
  o.traverse(m => { const a = m.geometry?.attributes.color; if (a && !m.userData.linea) M.push([m, a.array.slice(), m.userData.pin?.slice()]); });
  P.pasos.push({ o, M, base: yo.base, tinta: yo.tinta, lista: [...yo.lista || []] }); if (P.pasos.length > 12) P.pasos.shift();
}
function deshacer() {
  const { yo } = P, p = P.pasos.pop(); if (!p) return;
  if (p.o !== (yo.forma || yo.obj)) { P.pasos = []; return botones(true); }
  for (const [m, c, pin] of p.M) { m.geometry.attributes.color.array.set(c); m.geometry.attributes.color.needsUpdate = true; m.userData.pin = pin || null; }
  yo.base = p.base; yo.tinta = p.tinta; yo.lista = p.lista; aspecto(yo); son('meter'); botones(true); P.camuT = 0;
}
function trazo(x, y, inicio) { // Pinta al personaje donde toca el dedo o el ratón; true si lo tocó
  const { yo } = P; if (P.rol !== 'esconder' || yo.spot || !puede('pintar') || P.herramienta !== 'pintar' || !['contar', 'jugar'].includes(P.fase)) return false;
  rayo.setFromCamera(new THREE.Vector2(x / innerWidth * 2 - 1, 1 - y / innerHeight * 2), cam);
  const o = yo.forma || yo.obj; o.updateMatrixWorld(true); const h = rayo.intersectObject(o, true).find(h => !h.object.userData.linea && !h.object.userData.cara); if (!h) return false;
  const era = yo.tinta && P.pasos.length; if (inicio) { recordar(); for (const m of P.pasos.at(-1).M) m[0].userData.orig ||= m[1]; }
  pincelar(o, h.point, P.color, P.pincel === 'grueso' ? .15 : .065, yo.lista ||= [], P.pincel === 'cubeta' ? h : null); yo.tinta ||= P.color; if (inicio) son('pintar'); aspecto(yo); if (!era) botones(true); P.camuT = 0; return true;
}
function aspecto(e) { // Al ir pintándote, la línea y la cara se disimulan
  const o = e.forma || e.obj, { total, usos } = contarPintura(o, e.lista), f = e.base ? 1 : usos.reduce((a, b) => a + b, 0) / total;
  o.traverse(m => { if (m.userData.linea) m.visible = f < .75; if (m.userData.cara) m.material.opacity = 1 - .72 * f; });
}
function camuflado(e) { // Media de todos los colores que llevas, según cuánto cuerpo cubren
  const M = P.mapa, { total, usos } = contarPintura(e.forma || e.obj, e.lista || []); let s = 0, resto = total;
  usos.forEach((n, i) => { if (n) { s += n * M.camuflaje(e.x, e.z, e.lista[i]); resto -= n; } });
  if (e.base) s += resto * M.camuflaje(e.x, e.z, e.base);
  return Math.min(1, s / total * (e.base ? 1 : 1.3)); // a mano hay partes tapadas que no se alcanzan
}
function planear(b) { // Dónde y cómo se esconde un amigo
  const M = P.mapa, lejosDeOtros = p => P.amigos === undefined || P.amigos.every(o => o === b || !o.plan || lejos(o.plan, p) > 3);
  const como = P.modo === 'todo' ? azar(['meter', 'objeto', 'pintar']) : P.modo;
  if (como === 'meter') {
    const libres = baraja(M.esc).filter(s => !s.quien && lejos(s, M.base) > 6);
    if (libres.length && Math.random() < .78) { const s = libres[0]; s.quien = b; b.plan = { x: s.frente.x, z: s.frente.z, spot: s }; }
  }
  if (como === 'objeto') {
    const p = baraja(M.celdas).map(k => M.centro(k)).find(p => lejos(p, M.base) > 8 && lejosDeOtros(p) && !M.choca(p.x, p.z, .75));
    const m = Math.random() < .8 ? azar(M.cosas) : azar(M.esc.filter(s => s.r < 1));
    b.plan = { ...p, tipo: m.tipo, color: m.color };
  }
  if (!b.plan) {
    const p = baraja(M.rincones).find(lejosDeOtros) || M.centro(azar(M.celdas)); b.plan = { ...p };
    if (como === 'pintar') {
      const cerca = M.g.manchas.filter(({ b: q }) => q[1] < 1 && q[4] > .7 && Math.max(q[0] - p.x, p.x - q[3], q[2] - p.z, p.z - q[5]) < .85);
      b.plan.tinta = cerca.length ? azar(cerca).color : '#7ecb52';
    }
  }
  b.camino = M.camino(b, b.plan);
}
function colocar(b) { // El amigo ya llegó: se esconde
  const p = b.plan; b.camino = null; b.v = 0; b.x = p.x; b.z = p.z; b.listo = true; b.ry = Math.random() * 6.28;
  if (p.spot) { b.spot = p.spot; p.spot.mueve = .5; }
  else if (p.tipo) convertir(b, p.tipo, p.color);
  else { b.pose = 'agachado'; if (p.tinta) { b.pose = azar(POSES)[0]; b.talla = .7 + Math.random() * .6; tenir(b, p.tinta); b.camu = P.mapa.camuflaje(b.x, b.z, p.tinta); } }
}
const salir = e => { if (e.spot) { e.spot.quien = null; e.spot.mueve = .5; e.x = e.spot.frente.x; e.z = e.spot.frente.z; e.spot = null; } };
function hallar(e) {
  if (e.hallado) return;
  e.talla = 1; salir(e); if (e.forma) convertir(e, null); if (e.tinta) tenir(e, null);
  e.hallado = true; e.pose = 'fiesta'; e.susto = 1.1; e.camino = null;
  burbuja(e, e.yo ? '¡Ay!' : azar(['¡Me viste!', '¡Oh, no!', '¡Qué buena vista!']), 1.6);
  son('hallar'); pintarHud();
  if (e.yo) return acabar('atrapado');
  if (P.rol === 'buscar' && P.amigos.every(fuera)) acabar(P.amigos.every(a => a.hallado) ? 'todos' : 'mixto');
}

// --- modo Normal: escondidas con carrera a la base
const enBase = e => lejos(e, P.mapa.base) < 2.75;
function correrABase(a) { a.corre = true; a.pose = null; a.camino = P.mapa.camino(a, P.mapa.inicio); }
function salvar(a) {
  if (fuera(a)) return; a.salvo = true; a.corre = false; a.v = 0; a.pose = 'saluda'; a.camino = null; burbuja(a, '¡Por mí!', 1.6); son('ya');
  const i = P.amigos.indexOf(a), B = P.mapa.base; a.x = B.x + Math.sin(i) * 2.6; a.z = B.z + Math.cos(i) * 2.6; a.ry = i; pintarHud();
  if (P.rol === 'buscar' && P.amigos.every(fuera)) acabar(P.amigos.every(a => a.hallado) ? 'todos' : 'mixto');
}
function teVi(quien, e) { // Lo vieron: empieza la carrera
  if (e.visto || fuera(e)) return; e.visto = true; burbuja(quien, '¡Te vi, ' + e.data.name + '!', 1.5); son('alerta');
  if (e.yo || quien.yo) { letrero('¡Corre a la base!'); P.quitar = 1.4; }
  if (e.yo) { e.agachado = false; e.pose = null; }
  if (!e.yo) { e.espera = .7; if (!e.corre) correrABase(e); }
}
function carreras(dt) {
  const { yo, malo, mapa: M } = P, cazador = malo || yo;
  if (!enBase(yo) && lejos(yo, M.base) > 8) P.fueLejos = true;
  for (const a of P.amigos) if (!fuera(a)) {
    if (a.espera > 0) { a.espera -= dt; a.v = 0; continue; }
    if (a.corre) { if (moverPor(a, malo ? 4.5 : [3.7, 4.3, 4.8][P.cfg.dif], dt)) salvar(a); if (P.fase === 'fin') return; continue; }
    if ((a.sale -= dt) <= 0) { if (lejos(cazador, M.base) > 12 && lejos(cazador, a) > 8) correrABase(a); else a.sale = 4; } // aprovecha que no lo miran
    else if (!malo && P.cfg.dif > 0 && lejos(a, yo) < 4 && M.ve(yo, a, .75)) correrABase(a);
  }
  if (malo) { if (enBase(yo) && P.fueLejos && P.total - P.t > 8) acabar('base'); return; }
  for (const a of P.amigos) if (!fuera(a) && lejos(a, yo) < 1.1) { hallar(a); if (P.fase === 'fin') return; }
  if (enBase(yo)) for (const a of P.amigos) if (a.visto && !fuera(a)) { hallar(a); if (P.fase === 'fin') return; }
}
function aLaVista() { // Amigo que el jugador puede ver ahora mismo
  const { yo, mapa: M } = P;
  return P.amigos.filter(a => { if (fuera(a) || a.visto || lejos(a, yo) > 10) return false; V.set(a.x, .7, a.z).project(cam); return V.z < 1 && Math.abs(V.x) < .95 && Math.abs(V.y) < .95 && M.ve(yo, a, altoDe(a) < 1.12 ? .45 : 1.1); }).sort((a, b) => lejos(a, yo) - lejos(b, yo))[0];
}

// --- acción principal
const V = new THREE.Vector3();
function objetivo() { // Lo que el jugador puede hacer aquí
  const { yo, mapa: M } = P;
  if (P.modo === 'normal') {
    if (P.rol === 'esconder') return { txt: yo.agachado ? 'Levantarme' : 'Agacharme', f() { yo.agachado = !yo.agachado; yo.pose = yo.agachado ? 'agachado' : null; son('meter'); } };
    const a = P.fase === 'jugar' && aLaVista(); return a ? { txt: '¡Te vi, ' + a.data.name + '!', f: () => teVi(yo, a) } : null;
  }
  if (P.rol === 'esconder') {
    if (yo.spot) return { txt: 'Salir', f: () => { salir(yo); son('meter'); } };
    if (P.fase === 'jugar' && P.total - P.t > 15 && lejos(yo, M.base) < 2.9) return { txt: '¡Por mí y por todos!', f: () => acabar('base') };
    if (!puede('meter') || yo.tipo) return null;
    const s = M.esc.filter(s => lejos(s, yo) < s.r + 1.1).sort((a, b) => lejos(a, yo) - lejos(b, yo))[0];
    if (!s) return null;
    return s.quien ? { txt: 'Ya hay alguien aquí', f() { son('nada'); } } : { txt: 'Esconderme en ' + s.nombre, f() { yo.spot = s; s.quien = yo; s.mueve = .5; son('meter'); } };
  }
  if (P.fase !== 'jugar' || P.ocupado > 0) return null;
  const L = [];
  for (const s of M.esc) if (lejos(s, yo) < s.r + 1.1) L.push({ d: lejos(s, yo) - s.r + (s.visto > 0 ? 1.2 : 0), ver: s, txt: (puede('meter') ? 'Mirar en ' : 'Tocar ') + s.nombre });
  if (puede('objeto')) for (const c of M.cosas) if (lejos(c, yo) < c.r + 1.1) L.push({ d: lejos(c, yo) - c.r + (c.visto > 0 ? 1.2 : 0), ver: c, txt: 'Tocar ' + c.nombre });
  for (const a of P.amigos) if (!a.hallado && !a.spot && lejos(a, yo) < 1.9) { const i = a.tipo && infoCosa(a.tipo); L.push({ d: i ? lejos(a, yo) - i[1] : -5, amigo: a, txt: i ? (ESC[a.tipo] && puede('meter') ? 'Mirar en ' : 'Tocar ') + i[0] : '¡Te encontré!' }); }
  const o = L.sort((a, b) => a.d - b.d)[0]; if (!o) return null;
  o.f = () => {
    if (o.amigo) return hallar(o.amigo);
    o.ver.mueve = .5; P.ocupado = .45; son('meter');
    P.luego = () => {
      if (o.ver.quien) return hallar(o.ver.quien);
      marcar(o.ver); son('nada');
      if (P.modo !== 'normal') { P.t = Math.max(1, P.t - 2); burbuja(o.ver, 'Nadie: 2 segundos menos', 1.2); } else burbuja(o.ver, 'Aquí no hay nadie', 1.2);
    };
  };
  return o;
}
function accion() { if (P && !P.pausa && P.obj) { const f = P.obj.f; P.obj = null; f(); } }
function pista() {
  const a = P.amigos.filter(a => !fuera(a)).sort((a, b) => lejos(a, P.yo) - lejos(b, P.yo))[0];
  if (!a || !P.pistas) return; P.pistas--; reir(a, 3); botones(true);
}
function reir(a, seg = 1.7) { burbuja(a, '¡Ji, ji!', seg); if (a.spot) a.spot.mueve = .6; a.brinca = .5; son('risa'); }
function marcar(s) {
  s.visto = 25; const g = new Geo(); for (const r of [-1, 1]) g.add('soft', '#ff5a4e', [0, 0, 0], [.7, .17, .17], [0, 0, r * .785]);
  const o = g.mesh(MAT, false); o.position.set(s.x, (infoCosa(s.tipo)[2]) + .7, s.z); P.mapa.scene.add(o); P.marcas.push({ o, s, t: 25 });
}
function burbuja(e, txt, t) { const el = document.createElement('b'); el.textContent = txt; $('burbujas').append(el); P.burbujas.push({ e, el, t }); }
function letrero(a, b = '') { $('letrero').innerHTML = esc(a) + (b ? `<small>${esc(b)}</small>` : ''); }

// --- animales y amigos transformados que caminan
function paseo(e, vel, dt, max) {
  if (e.camino?.length) { if (moverPor(e, vel, dt)) { e.v = 0; e.anda = 2 + Math.random() * 5; } return; }
  e.v = 0; if ((e.anda -= dt) > 0) return; e.anda = 1.5;
  const M = P.mapa, a = Math.random() * 6.283, d = 1.5 + Math.random() * max, q = { x: e.x + Math.sin(a) * d, z: e.z + Math.cos(a) * d };
  if (Math.abs(q.x) < M.sx - 1 && Math.abs(q.z) < M.sz - 1 && lejos(q, M.base) > 4 && M.libre[M.celda(q.x, q.z)] && M.recta(e, q)) e.camino = [q];
}
function pasear(dt) {
  for (const a of P.amigos) if (a.tipo && !fuera(a)) {
    if (COSA[a.tipo]?.[4]) paseo(a, 1.4, dt, 4); // como un animal más
    else if (a.camino?.length || lejos(a, P.malo || P.yo) > 7) paseo(a, 1.8, dt * .4, 1.5); // las cosas se mueven poquito, si no las miran
  }
}

// --- buscador automático
function moverPor(e, vel, dt) { // Sigue su camino; true al llegar
  if (!e.camino?.length) { e.v = 0; return true; }
  const p = e.camino[0], dx = p.x - e.x, dz = p.z - e.z, d = Math.hypot(dx, dz), paso = vel * dt; e.v = vel; girar(e, Math.atan2(dx, dz), dt * 9);
  if (d <= paso) { e.x = p.x; e.z = p.z; e.camino.shift(); } else { e.x += dx / d * paso; e.z += dz / d * paso; }
  return !e.camino.length;
}
function girar(e, a, k) { const d = Math.atan2(Math.sin(a - e.ry), Math.cos(a - e.ry)); e.ry += d * Math.min(1, k); }
function seNota(e, d) { // 0 = invisible para el buscador, 1 = se ve clarísimo
  if (e.spot) return 0;
  const cerca = d < 2.2 ? .3 : 0;
  if (e.tipo) return e.v < .5 ? cerca : COSA[e.tipo]?.[4] ? (d < 3.5 ? .3 : .06) : (d < 5 ? .6 : .25); // un animal que camina casi no llama la atención
  if (e.v > .5) return e.agachado ? .6 : 1;
  if (e.tinta) return Math.min(1, (Math.max(0, 1 - e.camu * 1.25) + cerca) * Math.max(.45, Math.min(1.3, altoDe(e) / 1.6))); // bajito o acostado se nota menos
  return 1;
}
function otraMeta(s) {
  const M = P.mapa, gente = [P.yo, ...P.amigos].filter(e => !fuera(e)), L = [];
  if (puede('meter')) for (const e of M.esc) L.push({ x: e.x, z: e.z, ir: e.frente, k: e, ver: e });
  if (puede('objeto')) { for (const e of M.cosas) L.push({ x: e.x, z: e.z, ir: e, k: e, ver: e }); if (P.modo === 'objeto') for (const e of M.esc) L.push({ x: e.x, z: e.z, ir: e.frente, k: e, ver: e }); }
  if (P.modo === 'normal') for (const p of baraja(M.rincones).slice(0, 14)) L.push({ ...p, ir: p, k: p });
  if (puede('pintar')) for (const p of baraja(M.rincones).slice(0, 8)) L.push({ ...p, ir: p, k: p });
  for (const e of gente) if (!e.spot && (e.tipo || (P.modo === 'normal' && Math.random() < [.25, .4, .55][P.cfg.dif]) || (e.tinta && Math.random() > e.camu))) L.push({ x: e.x, z: e.z, ir: { x: e.x, z: e.z }, k: e, e });
  let libres = L.filter(m => !s.revisados.has(m.k) && lejos(m, s) > 1.5);
  if (P.cfg.dif === 0 && P.t > P.total * .6) libres = libres.filter(m => m.e !== P.yo && m.ver?.quien !== P.yo);
  if (!libres.length) { s.revisados.clear(); libres = L.length ? L : [{ ir: M.centro(azar(M.celdas)), k: {} }]; }
  const pasea = Math.random() < .3 ? { ir: M.centro(azar(M.celdas)), k: {} } : null;
  s.meta = pasea || libres.map(m => ({ m, p: lejos(m, s) * (.5 + Math.random()) * (P.cfg.dif === 2 && (m.e || m.ver?.quien) ? .7 : 1) })).sort((a, b) => a.p - b.p)[0].m;
  s.revisados.add(s.meta.k); s.estado = 'va'; s.camino = P.mapa.camino(s, s.meta.ir);
}
function cerebro(s, dt) {
  const M = P.mapa, D = P.d, gente = [P.yo, ...P.amigos].filter(e => !fuera(e)), rango = D.ve;
  let veYo = false;
  for (const e of gente) {
    const d = lejos(e, s), a = Math.atan2(e.x - s.x, e.z - s.z) - s.ry, enCono = Math.abs(Math.atan2(Math.sin(a), Math.cos(a))) < .62, n = seNota(e, d);
    const siguiendo = s.estado === 'sigue' && s.presa === e && e.v > .2;
    const mira = n > 0 && d < rango && (enCono || siguiendo) && M.ve(s, e, altoDe(e) < 1.12 ? .75 : altoDe(e) < 1.35 ? 1 : 1.25);
    if (mira) { e.sosp = Math.min(1, e.sosp + dt * n * (e.yo ? 1.9 : .55) * (1.4 - d / rango)); if (e.yo) veYo = true; } else e.sosp = Math.max(0, e.sosp - dt * .35);
    if (P.modo === 'normal') { if (mira && e.sosp >= 1 && !e.visto) { teVi(s, e); if (s.estado !== 'carrera') { s.estado = 'carrera'; s.t2 = 1; s.camino = M.camino(s, M.inicio); } } continue; }
    if (mira && (e.sosp >= 1 || siguiendo) && (s.estado !== 'sigue' || s.presa === e)) {
      if (s.estado !== 'sigue') { s.estado = 'sigue'; s.presa = e; s.repath = 0; burbuja(s, '¡Te vi!', 1.3); if (e.yo) son('alerta'); }
      s.ultimo = { x: e.x, z: e.z }; s.visto = 0;
    }
  }
  P.veYo = veYo;
  if (s.estado === 'carrera') { // Corre a la base a decir a quién vio
    if ((s.t2 -= dt) > 0) { s.v = 0; return; }
    if (moverPor(s, D.corre, dt)) { gente.filter(e => e.visto && !fuera(e)).forEach(hallar); s.estado = null; } return;
  }
  if (s.estado === 'sigue') {
    s.visto += dt; s.repath -= dt; const e = s.presa;
    if (e.hallado) { s.estado = null; return; }
    if (e.spot && s.visto < .7) { s.meta = { ir: e.spot.frente, ver: e.spot, k: e.spot }; s.estado = 'va'; s.prisa = true; s.camino = M.camino(s, e.spot.frente); return; }
    if (lejos(e, s) < 1.05 && !e.spot && s.visto < 1.2) { s.v = 0; hallar(e); s.estado = 'espera'; s.t2 = 1.4; return; }
    if (s.repath <= 0) { s.camino = M.camino(s, s.ultimo); s.repath = .3; }
    const llego = moverPor(s, D.corre, dt);
    if (s.visto > .4 && llego) { e.sosp = 0; s.estado = 'espera'; s.t2 = 1; burbuja(s, '¿Dónde se metió?', 1.5); }
    return;
  }
  if (s.estado === 'espera') { s.v = 0; s.t2 -= dt; s.ry += Math.sin(s.t2 * 5) * dt * 2.2; if (s.t2 <= 0) s.estado = null; return; }
  if (s.estado === 'va') {
    if (!moverPor(s, s.prisa ? D.corre : D.anda, dt)) return;
    s.prisa = false; s.estado = 'mira'; s.t2 = 1; if (s.meta.ver) s.meta.ver.mueve = 1; return;
  }
  if (s.estado === 'mira') {
    s.v = 0; s.t2 -= dt; if (s.meta.x !== undefined) girar(s, Math.atan2(s.meta.x - s.x, s.meta.z - s.z), dt * 8);
    if (s.t2 > 0) return;
    const m = s.meta, aqui = gente.filter(e => (m.ver && e.spot === m.ver) || (!e.spot && lejos(e, m.x === undefined ? s : m) < 1.25 && lejos(e, s) < 2.6));
    if (m.ver?.quien && !aqui.length) m.ver.quien = null;
    if (m.ver && !aqui.length) marcar(m.ver);
    if (P.modo === 'normal') { s.estado = null; for (const e of aqui) { teVi(s, e); s.estado = 'carrera'; s.t2 = 1; s.camino = M.camino(s, M.inicio); } return; }
    aqui.forEach(hallar); s.estado = null; return;
  }
  otraMeta(s);
}
function dibujarCono(s) {
  const M = P.mapa, a = cono.geometry.attributes.position, R = P.d.ve, n = 31, A = 1.24, borde = i => { const q = s.ry - A / 2 + A * i / n, f = { x: s.x + Math.sin(q) * R, z: s.z + Math.cos(q) * R }, t = M.corte(s, f); return [s.x + (f.x - s.x) * t, s.z + (f.z - s.z) * t]; };
  let u = borde(0);
  for (let i = 0; i < n; i++) { const v = borde(i + 1); a.array.set([s.x, .09, s.z, u[0], .09, u[1], v[0], .09, v[1]], i * 9); u = v; }
  a.needsUpdate = true; cono.material.color.set(s.estado === 'sigue' ? '#ff5a4e' : '#ffe35a');
}

// --- un paso del juego
const teclas = new Set(), palo = { x: 0, y: 0 };
function mover(dt) {
  const { yo } = P; let x = palo.x, y = palo.y;
  if (teclas.has('KeyA') || teclas.has('ArrowLeft')) x--; if (teclas.has('KeyD') || teclas.has('ArrowRight')) x++;
  if (teclas.has('KeyW') || teclas.has('ArrowUp')) y--; if (teclas.has('KeyS') || teclas.has('ArrowDown')) y++;
  const l = Math.hypot(x, y); if (l > 1) { x /= l; y /= l; }
  if (yo.spot || P.ocupado > 0 || (P.rol === 'buscar' && P.fase === 'contar')) { yo.v = 0; return; }
  const vel = VEL * Math.min(1, l) * (yo.agachado ? .5 : 1), s = Math.sin(P.yaw), c = Math.cos(P.yaw);
  yo.v += (vel - yo.v) * Math.min(1, dt * 14); if (yo.v < .05) yo.v = 0;
  if (l > .08) {
    const dx = x * c + y * s, dz = -x * s + y * c; girar(yo, Math.atan2(dx, dz), dt * 13);
    if (P.sinTocar > 1.1) P.yaw -= x * dt * 1.15;
    yo.x += dx / Math.min(1, l) * yo.v * dt; yo.z += dz / Math.min(1, l) * yo.v * dt; P.mapa.empujar(yo, .36);
  }
}
function paso(dt) {
  if (!P || P.pausa) return;
  const { yo, mapa: M, malo } = P; P.sinTocar += dt; P.reloj = (P.reloj || 0) + dt;
  if (P.fase !== 'fin') {
    P.t -= dt;
    if (P.fase === 'intro' && P.t <= 0) { letrero(''); P.fase = 'contar'; P.t = P.rol === 'buscar' ? 8 : P.modo === 'normal' ? 18 : P.modo === 'objeto' ? 25 : 45; P.dicho = 99; }
    if (P.fase === 'contar') {
      const n = Math.ceil(P.t);
      if (n !== P.dicho) { P.dicho = n; if (P.rol === 'buscar' || n <= 5) son('tic'); $('cuenta').textContent = n; }
      for (const b of P.amigos) if (!b.listo && moverPor(b, 4.6, dt)) colocar(b);
      if (P.t <= 0) {
        for (const b of P.amigos) if (!b.listo) colocar(b);
        P.fase = 'jugar'; P.t = P.total = P.rol === 'buscar' ? P.d.busca : P.d.esconde; son('ya'); botones(true);
        letrero(P.rol === 'buscar' ? '¡Listos o no, allá voy!' : '¡Ya te buscan!'); P.quitar = 1.5; if (malo) cono.visible = true;
      }
    } else if (P.fase === 'jugar') {
      if (P.quitar > 0 && (P.quitar -= dt) <= 0) letrero('');
      if (P.t <= 0) return acabar(P.rol === 'buscar' ? 'tiempo' : 'aguanto');
      if (P.modo === 'normal') carreras(dt);
      if (P.fase === 'fin') return;
      if (malo) cerebro(malo, dt);
      pasear(dt);
      if (P.fase === 'fin') return;
    }
    const tapa = P.rol === 'buscar' && P.fase === 'contar'; if ($('tapa').hidden === tapa) $('tapa').hidden = !tapa;
    if (P.fase !== 'intro') mover(dt);
    if (P.ocupado > 0 && (P.ocupado -= dt) <= 0) { const f = P.luego; P.luego = null; f?.(); if (P.fase === 'fin') return; }
    for (const m of [...P.monedas]) if (lejos(m, yo) < .95 && !yo.spot && P.fase !== 'intro') { soltarMuneco(m.o); P.monedas.splice(P.monedas.indexOf(m), 1); P.bolsa += 2; son('moneda'); pintarHud(); }
    if (P.rol === 'buscar' && P.fase === 'jugar') for (const a of P.amigos) if (!fuera(a)) {
      a.risa -= dt; if (a.risa <= 0) { a.risa = P.d.risa * (.8 + Math.random() * .7); reir(a); }
      if (P.modo !== 'normal' && !a.spot && !a.tipo && !a.tinta) { // Los que no tienen escondite corren si te ven llegar
        const d = lejos(a, yo); if (d < 1.1) { hallar(a); if (P.fase === 'fin') return; continue; }
        if (P.cfg.dif > 0 && d < 5.5 && !a.camino?.length && !(a.descansa > 0) && M.ve(a, yo)) { a.pose = null; const p = baraja(M.celdas).slice(0, 40).map(k => M.centro(k)).sort((p, q) => (lejos(q, yo) - lejos(q, a) * .4) - (lejos(p, yo) - lejos(p, a) * .4))[0]; a.camino = M.camino(a, p); burbuja(a, '¡Corre!', 1); }
        if (a.descansa > 0) a.descansa -= dt;
        if (a.camino?.length && moverPor(a, P.cfg.dif === 2 ? 4.5 : 3.9, dt)) { a.pose = 'agachado'; a.descansa = 2; }
      }
    }
    P.camuT = (P.camuT || 0) - dt; if (yo.tinta && P.camuT <= 0) { P.camuT = .25; yo.camu = camuflado(yo); const i = $('camu'); if (i) { i.style.width = Math.round(yo.camu * 100) + '%'; i.style.background = yo.camu > .7 ? '#53c04b' : yo.camu > .45 ? '#ffb52e' : '#ff5a4e'; } }
    P.obj = P.fase === 'intro' ? null : objetivo(); botones(); relojear();
    if (malo && P.fase === 'jugar') {
      const d = lejos(malo, yo), pel = (malo.estado === 'sigue' && malo.presa === yo) || yo.visto ? .9 : Math.max(yo.sosp * .7, d < 6 ? (6 - d) / 6 * .5 : 0);
      $('peligro').style.opacity = pel; P.lat = (P.lat || 0) - dt; if (pel > .15 && P.lat <= 0) { son('latido'); P.lat = 1.1 - pel * .6; }
    }
  } else if ((P.t -= dt) <= 0 && !P.mostrado) { P.mostrado = true; pantallaFin(P); }
  // --- mostrar
  for (const e of [yo, ...P.amigos, malo]) if (e) {
    if (e.hallado && !e.yo) { if (e.susto > 0) { e.susto -= dt; if (e.susto <= 0) { const i = P.amigos.indexOf(e); e.camino = M.camino(e, { x: M.base.x + Math.sin(i) * 2.6, z: M.base.z + Math.cos(i) * 2.6 }); e.pose = null; } } else if (moverPor(e, 3.4, dt)) { e.pose = P.rol === 'buscar' || P.fase === 'fin' ? 'saluda' : null; e.ry = Math.atan2(e.x - M.base.x, e.z - M.base.z); } }
    e.t += dt * (e.v > .3 ? Math.min(1.1, .55 + e.v / 9) : 1);
    e.obj.visible = !e.spot && !e.tipo; e.obj.position.set(e.x, 0, e.z); e.obj.rotation.y = e.ry; e.tallaV = (e.tallaV || 1) + (e.talla - (e.tallaV || 1)) * Math.min(1, dt * 12); e.obj.scale.setScalar(e.tallaV);
    if (e.brinca > 0) e.brinca -= dt;
    animarMuneco(e.obj, e.t, e.v, e === malo && (P.fase === 'contar' || P.fase === 'intro') ? 'contar' : e.brinca > 0 ? 'saluda' : e.pose);
    if (e.forma) { const an = infoCosa(e.tipo)[4]; e.forma.position.set(e.x, (e.v > .3 || e.brinca > 0 ? Math.abs(Math.sin(e.t * 9)) * .22 : 0), e.z); e.forma.rotation.set(0, e.ry, e.v > .3 ? Math.sin(e.t * 9) * .1 : 0); e.forma.scale.setScalar(e.tallaV); if (an) e.forma.scale.y *= 1 + Math.sin(e.t * 2.4) * .025; }
  }
  for (const s of [...M.esc, ...M.cosas]) {
    if (s.mueve > 0) { s.mueve -= dt; s.o.rotation.z = s.mueve > 0 ? Math.sin(s.mueve * 38) * .09 : 0; }
    if (s.visto > 0) s.visto -= dt;
    if (s.animal && P.fase !== 'intro') { paseo(s, 1.4, dt, 4); s.o.position.set(s.x, s.v ? Math.abs(Math.sin(P.reloj * 9 + s.fase)) * .12 : 0, s.z); s.o.rotation.y = s.ry; }
    if (s.animal) s.o.scale.y = 1 + Math.sin(P.reloj * 2.4 + s.fase) * .025;
  }
  for (const m of P.monedas) { m.o.rotation.y += dt * 2.6; m.o.position.y = .75 + Math.sin(P.reloj * 3 + m.x) * .08; }
  for (const m of [...P.marcas]) { m.o.rotation.y = P.yaw; m.o.position.x = m.s.x; m.o.position.z = m.s.z; if ((m.t -= dt) <= 0) { soltarMuneco(m.o); P.marcas.splice(P.marcas.indexOf(m), 1); } }
  { const c = P.modo === 'normal' && P.fase === 'jugar' && (yo.visto || (!malo && P.amigos.some(a => a.visto && !fuera(a)))); flecha.visible = c; if (c) { flecha.position.set(yo.x, 0, yo.z); flecha.rotation.y = Math.atan2(M.base.x - yo.x, M.base.z - yo.z); } }
  if (malo) { cono.visible = P.fase === 'jugar'; if (cono.visible) dibujarCono(malo); M.anillo.material.opacity = P.fase === 'jugar' && P.total - P.t > (P.modo === 'normal' ? 8 : 15) ? .65 + Math.sin(P.reloj * 5) * .3 : .2; }
  M.vivo?.(dt); camara(dt); globos(dt);
}
function camara(dt) {
  const { yo, mapa: M } = P, foco = yo.spot || yo, cerca = P.rol === 'esconder' && P.fase === 'contar' && P.herramienta === 'pintar' && puede('pintar') && yo.v < .1 && !yo.spot, zoom = cerca ? Math.min(P.zoom, 4.1 * Math.max(.7, yo.talla)) : P.zoom, oy = cerca ? Math.max(.4, altoDe(yo) * .53) : 1.15, sy = Math.sin(P.yaw), cy = Math.cos(P.yaw);
  const libre = a => { // distancia sin paredes con esta inclinación
    for (let i = 1; i <= 20; i++) {
      const q = zoom * i / 20, D = Math.cos(a) * q, x = foco.x + sy * D, z = foco.z + cy * D, y = oy + Math.sin(a) * q;
      if (M.cols.some(c => c.h > 1.7 && !(c.r < .8) && y < c.h + .5 && !(yo.spot && c.x === foco.x && c.z === foco.z) && (c.r ? Math.hypot(x - c.x, z - c.z) < c.r + .3 : Math.abs(x - c.x) < c.w + .35 && Math.abs(z - c.z) < c.d + .35))) return q - .5;
    }
    return zoom;
  };
  let a = cerca ? Math.min(P.alto, .5) : P.alto, z = libre(a); // si una pared tapa, la cámara sube antes que acercarse
  for (let b = a + .12; z < zoom * .7 && b < 1.5; b += .12) { const q = libre(b); if (q > z) { z = q; a = b; } }
  z = Math.max(2.4, z);
  P.altoReal = P.altoReal === undefined ? a : P.altoReal + (a - P.altoReal) * Math.min(1, dt * (P.sinTocar < .2 ? 20 : 6));
  P.zoomReal += (z - P.zoomReal) * Math.min(1, dt * (z < P.zoomReal ? 14 : 4));
  const q = P.zoomReal, D = Math.cos(P.altoReal), Y = Math.sin(P.altoReal);
  P.fx = P.fx === undefined ? foco.x : P.fx + (foco.x - P.fx) * Math.min(1, dt * 12); P.fz = P.fz === undefined ? foco.z : P.fz + (foco.z - P.fz) * Math.min(1, dt * 12);
  cam.position.set(P.fx + sy * D * q, oy + Y * q, P.fz + cy * D * q); cam.lookAt(P.fx, oy, P.fz);
  P.sube = (P.sube || 0) + ((cerca && innerWidth < innerHeight ? .2 : innerWidth < innerHeight ? .1 : .05) - (P.sube || 0)) * .12;
  cam.setViewOffset(innerWidth, innerHeight, 0, innerHeight * P.sube, innerWidth, innerHeight); HUECO.uFoco.value.set(P.fx, .9, P.fz); HUECO.uAbre.value = 1; M.mirarSol(P.fx, P.fz);
}
function globos(dt) {
  cam.updateMatrixWorld();
  for (const b of [...P.burbujas]) {
    if ((b.t -= dt) <= 0) { b.el.remove(); P.burbujas.splice(P.burbujas.indexOf(b), 1); continue; }
    const e = b.e.spot || b.e; V.set(e.x, 2.1, e.z).project(cam); const at = V.z > 1; let x = (at ? -V.x : V.x) * .5 + .5, y = at ? .9 : .5 - V.y * .5;
    const w = b.el.offsetWidth; x = Math.max(8, Math.min(innerWidth - w - 8, x * innerWidth - 14)); y = Math.max(120, Math.min(innerHeight - 170, y * innerHeight - 40));
    b.el.style.transform = `translate(${x}px,${y}px)`;
  }
}
function acabar(como) {
  if (P.fase === 'fin') return;
  const { rol, amigos } = P, hall = amigos.filter(a => a.hallado).length, L = [];
  P.gano = como !== 'atrapado' && !(como === 'tiempo' && hall < amigos.length) && !(como === 'mixto' && hall * 2 <= amigos.length); P.como = como;
  if (rol === 'buscar') { L.push([`Encontraste a ${hall} de ${amigos.length}`, hall * 10]); if (como === 'todos') L.push(['Los encontraste a todos', 25], ['Tiempo que sobró', Math.round(P.t / 5)]); }
  else if (como === 'base') L.push(['Llegaste a la base', 50], ['Amigos que salvaste', hall * 10]);
  else if (como === 'aguanto') L.push(['Nadie te encontró', 45]);
  else L.push(['Aguantaste escondido', Math.round((P.total - P.t) / 5)]);
  if (P.bolsa) L.push(['Monedas del mapa', P.bolsa]);
  P.lineas = L; P.premio = L.reduce((s, l) => s + l[1], 0); G.ganado += P.premio; guardar();
  P.fase = 'fin'; P.t = 2.2; P.yo.v = 0; P.obj = null; cono.visible = flecha.visible = false; $('peligro').style.opacity = 0; $('tapa').hidden = true;
  if (P.gano) { salir(P.yo); if (P.yo.tipo) convertir(P.yo, null); if (P.yo.tinta) tenir(P.yo, null); P.yo.talla = 1; P.yo.pose = 'fiesta'; P.yo.ry = P.yaw; if (como === 'base') for (const a of amigos) a.pose = 'fiesta'; }
  letrero({ todos: '¡Los encontraste a todos!', tiempo: 'Se acabó el tiempo', mixto: P.gano ? '¡Ganaste la carrera!' : '¡Se te escaparon!', base: '¡Por mí y por todos!', aguanto: '¡No te encontraron!', atrapado: '¡Te encontraron!' }[como]);
  setTimeout(() => son(P?.gano ? 'ganar' : 'perder'), 350); botones(true);
}

// --- marcadores y botones
function relojear() { const t = Math.max(0, Math.ceil(P.t)), s = P.fase === 'intro' ? '' : `${Math.floor(t / 60)}:${String(t % 60).padStart(2, '0')}`, r = $('reloj'); if (r.textContent !== s) { r.textContent = s; r.classList.toggle('poco', t <= 10 && P.fase === 'jugar'); } }
function pintarHud() {
  $('bolsa').textContent = P.bolsa;
  $('amigos').innerHTML = P.amigos.map(a => `<span class="${a.hallado ? (P.rol === 'buscar' ? 'ya' : 'no') : a.salvo ? (P.rol === 'buscar' ? 'no' : 'ya') : ''}" title="${esc(a.data.name)}"><img alt="${esc(a.data.name)}${a.hallado ? ', encontrado' : a.salvo ? ', salvado' : ''}" src="${retrato(a.data)}"></span>`).join('');
}
let ultimo = '';
function botones(forzar) {
  if (!P) return;
  const { yo, rol, fase } = P, B = [], es = rol === 'esconder' && fase !== 'fin' && fase !== 'intro', o = P.obj;
  if (o) B.push(['accion', esc(o.txt) + '<kbd>E</kbd>', P.modo === 'normal' && rol === 'esconder' && !yo.agachado ? '' : 'accion']);
  if (es && !yo.spot && puede('objeto') && yo.tipo) B.push(['yo', 'Volver a ser yo']);
  if (es && !yo.spot && P.modo === 'todo') B.push(['objeto', 'Transformarme', P.herramienta === 'objeto' ? 'activo' : ''], ['pintar', 'Pintarme', P.herramienta === 'pintar' ? 'activo' : '']);
  if (es && fase === 'contar' && (yo.spot || yo.tipo || yo.tinta || yo.pose)) B.push(['listo', '¡Ya estoy!']);
  if (rol === 'buscar' && fase === 'jugar' && P.pistas) B.push(['pista', `Pista (${P.pistas})`]);
  const pinta = es && puede('pintar') && !yo.spot && P.herramienta === 'pintar';
  const clave = JSON.stringify([B, pinta, yo.tinta, fase, yo.tipo, yo.visto]); if (clave === ultimo && !forzar) return; ultimo = clave;
  $('botones').innerHTML = B.map(([id, t, c]) => `<button class="medio ${c || ''}" data-b="${id}">${t}</button>`).join('');
  const seg = (k, sel, L) => `<div class="seg">${L.map(([v, t]) => `<button data-${k}="${v}" aria-pressed="${v === sel}">${t}</button>`).join('')}</div>`;
  $('tinta').innerHTML = pinta ? seg('h', P.hoja, [['color', 'Pintar'], ['pose', 'Posición y estatura']]) + (yo.tinta ? `<div class="medidor" title="Tu camuflaje"><i id="camu" style="width:${Math.round((yo.camu || 0) * 100)}%"></i></div>` : '') + (P.hoja === 'color'
    ? `<canvas id="paleta" width="360" height="90" aria-label="Todos los colores"></canvas>
      <div class="fila"><i id="muestra"></i>${seg('pin', P.pincel, [['grueso', 'Grueso'], ['fino', 'Fino'], ['cubeta', 'Cubeta']])}</div>
      <div class="fila"><button data-b="llenar">Pintar todo</button>${P.pasos.length ? '<button data-b="deshacer">Deshacer</button>' : ''}${yo.tinta ? '<button data-b="limpiar">Quitar</button>' : ''}</div>`
    : `<div class="poses">${yo.tipo ? '' : POSES.map(([id, n]) => `<button data-pose="${id}" aria-pressed="${(yo.pose || 'pie') === id}"><img alt="" src="${fotoPose(id)}">${n}</button>`).join('')}</div>
      <label class="talla"><span>Bajito</span><input id="talla" type="range" min="0.55" max="1.6" step="0.01" value="${yo.talla}" aria-label="Estatura"><span>Alto</span></label>`) : '';
  if (pinta && P.hoja === 'color') { $('paleta').getContext('2d').drawImage(ARCOIRIS, 0, 0); elegir(P.color); }
  const tx = { objeto: 'Toca un animal o una cosa para convertirte', pintar: 'Píntate como lo que tienes al lado y no te muevas', todo: 'Métete en un escondite, transfórmate o píntate', normal: 'Escóndete detrás de algo. Agachado te tapan hasta las cosas bajitas' }[P.modo];
  $('aviso').textContent = es ? (fase === 'contar' ? tx : P.modo === 'normal' ? (yo.visto ? '¡Te vieron! Llega a la base antes que quien busca' : 'Cuando se aleje, corre a la base') : yo.tipo ? (COSA[yo.tipo]?.[4] ? 'Puedes caminar entre los animales sin que te noten' : 'Puedes moverte, pero mejor cuando no te miren') : yo.tinta && !yo.spot ? 'No te muevas y no te notarán' : '') : '';
  P.camuT = 0;
}
// Paleta con todos los colores: a lo ancho cambia el tono, a lo alto va de claro a oscuro; a la derecha, los grises
const ARCOIRIS = (() => {
  const c = document.createElement('canvas'); c.width = 360; c.height = 90; const x = c.getContext('2d'), im = x.createImageData(360, 90), q = new THREE.Color(), o = {};
  for (let j = 0; j < 90; j++) for (let i = 0; i < 360; i++) {
    const l = .97 - j / 89 * .92; i < 324 ? q.setHSL(i / 324, j < 45 ? 1 : 1 - (j - 45) / 45 * .25, l, THREE.SRGBColorSpace) : q.setHSL(0, 0, 1 - j / 89, THREE.SRGBColorSpace);
    q.getRGB(o, THREE.SRGBColorSpace); im.data.set([o.r * 255, o.g * 255, o.b * 255, 255], (j * 360 + i) * 4);
  }
  x.putImageData(im, 0, 0); return c;
})();
const fotosPose = {};
function fotoPose(id) { const k = id + G.cur + JSON.stringify(P.yo.data); if (fotosPose[k]) return fotosPose[k]; const g = new THREE.Group(), o = crearMuneco(P.yo.data); animarMuneco(o, 1, 0, id); g.add(o); return fotosPose[k] = foto(g, id === 'acostado' ? [3.6, 2.2, 1.6] : [1, 1.5, 4.6], [0, id === 'acostado' ? .3 : .8, 0], 96, 96, id === 'acostado' ? 26 : 25); }
function elegir(c) { P.color = c; const m = $('muestra'); if (m) m.style.background = c; }
{
  let bajo = false; const T = $('tinta');
  T.addEventListener('input', e => { if (e.target.id === 'talla' && P) { P.yo.talla = +e.target.value; P.camuT = 0; } });
  T.addEventListener('change', e => e.target.blur());
  const toma = e => { const r = $('paleta').getBoundingClientRect(), f = (v, n) => Math.max(0, Math.min(n - 1, Math.floor(v * n))), d = ARCOIRIS.getContext('2d').getImageData(f((e.clientX - r.left) / r.width, 360), f((e.clientY - r.top) / r.height, 90), 1, 1).data; elegir('#' + [d[0], d[1], d[2]].map(v => v.toString(16).padStart(2, '0')).join('')); };
  T.addEventListener('pointerdown', e => { if (e.target.id === 'paleta' && P) { bajo = true; try { e.target.setPointerCapture(e.pointerId); } catch { } toma(e); } });
  T.addEventListener('pointermove', e => { if (bajo && P && $('paleta')) toma(e); });
  for (const t of ['pointerup', 'pointercancel']) addEventListener(t, () => { bajo = false; });
}
$('hud').addEventListener('click', ev => {
  const b = ev.target.closest('button'); if (!b || !P || P.fase === 'fin') return;
  if (b.id === 'pausa') return pantallaPausa();
  if (b.dataset.h) { P.hoja = b.dataset.h; return botones(true); }
  if (b.dataset.pin) { P.pincel = b.dataset.pin; return botones(true); }
  if (b.dataset.pose) { P.yo.agachado = false; P.yo.pose = b.dataset.pose; son('meter'); return botones(true); }
  ({ accion, pista, yo: () => convertir(P.yo, null), objeto: () => { P.herramienta = 'objeto'; botones(true); }, pintar: () => { P.herramienta = 'pintar'; botones(true); }, limpiar: () => tenir(P.yo, null), llenar: () => tenir(P.yo, P.color), deshacer, listo: () => { P.t = Math.min(P.t, .1); } })[b.dataset.b]?.();
  b.blur();
});

// --- controles
function tocar(x, y) { // Toque en el mundo: transformarse o copiar un color
  if (!P || P.pausa || P.rol !== 'esconder' || P.yo.spot || !['contar', 'jugar'].includes(P.fase)) return;
  rayo.setFromCamera(new THREE.Vector2(x / innerWidth * 2 - 1, 1 - y / innerHeight * 2), cam);
  const M = P.mapa, cosas = [...M.cosas, ...M.esc], mallas = cosas.map(c => c.o);
  if (puede('objeto') && P.herramienta === 'objeto') {
    const h = rayo.intersectObjects(mallas)[0]; let c = h && cosas.find(c => c.o === h.object);
    if (!c) { let m = 46; for (const q of cosas) { V.set(q.x, .5, q.z).project(cam); if (V.z > 1) continue; const d = Math.hypot((V.x * .5 + .5) * innerWidth - x, (.5 - V.y * .5) * innerHeight - y); if (d < m) { m = d; c = q; } } }
    if (c) { convertir(P.yo, c.tipo, c.color); burbuja(P.yo, '¡Ahora soy ' + c.nombre + '!', 1.4); }
  } else if (puede('pintar') && P.herramienta === 'pintar') {
    const h = rayo.intersectObjects([M.piso, ...mallas])[0]; if (!h) return;
    const a = (h.object.userData.orig ? { array: h.object.userData.orig } : h.object.geometry.attributes.color).array, i = h.face.a * 3;
    elegir('#' + new THREE.Color(a[i], a[i + 1], a[i + 2]).getHexString()); son('pintar'); burbuja(P.yo, 'Color copiado', 1);
  }
}
const dedos = new Map(), L = $('lienzo');
L.addEventListener('pointerdown', e => {
  if (!P) return; L.focus({ preventScroll: true }); try { L.setPointerCapture(e.pointerId); } catch { }
  const pin = !P.pausa && trazo(e.clientX, e.clientY, true);
  const pal = !pin && e.pointerType !== 'mouse' && e.clientX < innerWidth * .45 && e.clientY > innerHeight * .3 && ![...dedos.values()].some(d => d.pal);
  dedos.set(e.pointerId, { x: e.clientX, y: e.clientY, x0: e.clientX, y0: e.clientY, t: performance.now(), pal, pin });
});
L.addEventListener('pointermove', e => {
  const d = dedos.get(e.pointerId); if (!d || !P) return;
  const lejitos = Math.hypot(e.clientX - d.x0, e.clientY - d.y0); if (lejitos > 9) d.arr = true;
  if (d.pin) { const n = Math.min(12, Math.ceil(Math.hypot(e.clientX - d.x, e.clientY - d.y) / 7)); for (let i = 1; i <= n; i++) trazo(d.x + (e.clientX - d.x) * i / n, d.y + (e.clientY - d.y) * i / n); }
  else if (d.pal) { if (d.arr) { const x = e.clientX - d.x0, y = e.clientY - d.y0, k = Math.min(1, 50 / (Math.hypot(x, y) || 1)); palo.x = x * k / 50; palo.y = y * k / 50; const p = $('palanca'); p.hidden = false; p.style.left = d.x0 + 'px'; p.style.top = d.y0 + 'px'; p.firstElementChild.style.transform = `translate(${x * k}px,${y * k}px)`; } }
  else if (d.arr) { P.yaw -= (e.clientX - d.x) * .0062; P.alto = Math.max(.25, Math.min(1.25, P.alto + (e.clientY - d.y) * .005)); P.sinTocar = 0; }
  d.x = e.clientX; d.y = e.clientY;
});
const soltar = e => { const d = dedos.get(e.pointerId); dedos.delete(e.pointerId); if (!d) return; if (d.pal) { palo.x = palo.y = 0; $('palanca').hidden = true; } if (!d.pin && !d.arr && e.type === 'pointerup' && performance.now() - d.t < 450) tocar(e.clientX, e.clientY); };
L.addEventListener('pointerup', soltar); L.addEventListener('pointercancel', soltar);
L.addEventListener('wheel', e => { if (P) P.zoom = Math.max(4, Math.min(12, P.zoom + Math.sign(e.deltaY) * .6)); }, { passive: true });
addEventListener('contextmenu', e => { if (e.target === L) e.preventDefault(); });
addEventListener('keydown', e => {
  if (!P || e.target.tagName === 'INPUT') return;
  if (/^Arrow|^Space$/.test(e.code)) e.preventDefault();
  if (e.repeat) return; teclas.add(e.code);
  if (e.code === 'KeyE' || (e.code === 'Space' && e.target.tagName !== 'BUTTON')) accion();
  if (e.code === 'Escape' && P.fase !== 'fin') P.pausa ? seguir() : pantallaPausa();
});
addEventListener('keyup', e => teclas.delete(e.code));
addEventListener('blur', () => { teclas.clear(); });
document.addEventListener('visibilitychange', () => { if (document.hidden && P && !P.pausa && P.fase !== 'fin') pantallaPausa(); });
