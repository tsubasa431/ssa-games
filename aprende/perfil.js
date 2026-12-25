// Perfiles sin datos personales: un animal, un apodo y un código secreto. "reto" viene de preguntas.js.
import { ACTIVO } from '../nube/config.js';
import { ANIMALES, ADJETIVOS, TEMAS, PALABRAS, apodo, alAzar, nuevoCodigo, limpiaCodigo, creaPerfil, guardaPerfil, buscaPerfil, borraPerfil } from '../nube/nube.js';

const CLAVE = 'ssa-perfiles-v1', CERO = () => Object.fromEntries(TEMAS.map(t => [t, 0]));
const zona = $('zonaPerfil');
const entero = (n, tope) => Number.isInteger(n) && n >= 0 && n <= tope;
const puntosBien = p => Object.fromEntries(TEMAS.map(t => [t, entero(p?.[t], 40) ? p[t] : 0]));

// Perfiles que se han usado en este aparato. pendiente: '' | 'sumar' | 'poner'
let datos = { activo: null, perfiles: [] };
try {
  const d = JSON.parse(localStorage.getItem(CLAVE));
  datos.perfiles = (d?.perfiles || []).filter(p => limpiaCodigo(String(p.codigo)) === p.codigo && entero(p.animal, ANIMALES.length - 1) && entero(p.adjetivo, ADJETIVOS.length - 1))
    .map(p => ({ codigo: p.codigo, animal: p.animal, adjetivo: p.adjetivo, puntos: puntosBien(p.puntos), pendiente: ['sumar', 'poner'].includes(p.pendiente) ? p.pendiente : '' }));
  if (datos.perfiles.some(p => p.codigo === d.activo)) datos.activo = d.activo;
} catch { /* no había nada guardado */ }
const guardaAqui = () => { try { localStorage.setItem(CLAVE, JSON.stringify(datos)); } catch { /* sin almacenamiento */ } };
const actual = () => datos.perfiles.find(p => p.codigo === datos.activo);
const maximo = (a, b) => Object.fromEntries(TEMAS.map(t => [t, Math.max(a[t], b[t])]));

let mensaje = '', cola = Promise.resolve();
const di = t => { mensaje = t; const d = $('dicePerfil'); if (d) d.textContent = t; };
const enCola = f => (cola = cola.then(f, f)); // de uno en uno, para que no se pisen

// Pone de acuerdo este aparato y la nube
const sincroniza = p => enCola(async () => {
  if (!datos.perfiles.includes(p)) return;
  try {
    const nube = await buscaPerfil(p.codigo);
    if (!nube) { if (p === actual()) di('Este perfil ya no está en la nube. Puedes quitarlo de este aparato.'); return; }
    if (p.pendiente) {
      const manda = p.pendiente === 'sumar' ? maximo(p.puntos, nube.puntos) : { ...p.puntos };
      const antes = JSON.stringify(p.puntos);
      await guardaPerfil(p.codigo, { ...p, puntos: manda });
      if (JSON.stringify(p.puntos) === antes) { p.puntos = manda; p.pendiente = ''; }
    } else p.puntos = nube.puntos;
    guardaAqui();
    if (p === actual()) { reto.pon(p.puntos); di('☁️ Progreso guardado.'); }
  } catch { if (p === actual()) di('📴 Ahora no se puede guardar en la nube. Tu progreso sigue en este aparato.'); }
});

function activa(p) { datos.activo = p ? p.codigo : null; guardaAqui(); reto.pon(p ? p.puntos : CERO()); mensaje = ''; pinta(); if (p) sincroniza(p); }

function selector(elegido, alCambiar) {
  const animales = crea('div', 'botones'), nombre = crea('p', 'adivina'), otro = boton('🎲 Otro apodo', '', () => { let n; do n = alAzar(ADJETIVOS.length); while (n === elegido.adjetivo); elegido.adjetivo = n; pon(); });
  const pon = () => { nombre.textContent = `${ANIMALES[elegido.animal][0]} ${apodo(elegido)}`; [...animales.children].forEach((b, i) => b.setAttribute('aria-pressed', i === elegido.animal)); alCambiar?.(); };
  ANIMALES.forEach(([dibujo, n], i) => { const b = boton(dibujo, 'cara', () => { elegido.animal = i; pon(); }); b.setAttribute('aria-label', n); animales.append(b); });
  nombre.setAttribute('role', 'status');
  pon();
  return [animales, nombre, otro];
}

function pantallaCrear() {
  const elegido = { animal: alAzar(ANIMALES.length), adjetivo: alAzar(ADJETIVOS.length) };
  const crear = boton('Crear mi perfil', 'sun', async () => {
    crear.disabled = true; di('Creando…');
    const p = { ...elegido, codigo: nuevoCodigo(), puntos: actual() ? CERO() : reto.lee(), pendiente: '' };
    try { await creaPerfil(p.codigo, p); } catch { crear.disabled = false; di('No se pudo crear. Comprueba la conexión y prueba otra vez.'); return; }
    datos.perfiles.push(p); activa(p); muestraCodigo(p, true);
  });
  const fila = crea('div', 'botones');
  fila.append(crear, boton('Volver', '', pinta));
  monta(crea('h3', '', 'Elige tu animal y tu apodo'), ...selector(elegido), fila);
}

function pantallaEntrar() {
  const f = crea('form'), l = crea('label', '', 'Tu código secreto'), i = crea('input'), fila = crea('div', 'botones'), entrar = crea('button', 'sun', 'Entrar');
  i.id = 'codigoSecreto'; l.htmlFor = i.id; i.autocomplete = 'off'; i.autocapitalize = 'none'; i.spellcheck = false; i.placeholder = 'cinco animales y cuatro números';
  fila.append(entrar, boton('Volver', '', pinta));
  f.append(l, i, fila);
  f.onsubmit = async e => {
    e.preventDefault();
    const codigo = limpiaCodigo(i.value);
    if (!codigo) { const mal = i.value.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').match(/[a-z]+/g)?.find(p => !PALABRAS.includes(p)); di(mal ? `No conozco el animal «${mal}». Revisa cómo está escrito.` : 'El código son cinco animales y cuatro números.'); return; }
    const ya = datos.perfiles.find(p => p.codigo === codigo);
    if (ya) { activa(ya); return; }
    entrar.disabled = true; di('Buscando…');
    try {
      const n = await buscaPerfil(codigo);
      if (!n) { entrar.disabled = false; di('No hay ningún perfil con ese código.'); return; }
      const p = { codigo, animal: Math.min(n.animal, ANIMALES.length - 1), adjetivo: Math.min(n.adjetivo, ADJETIVOS.length - 1), puntos: puntosBien(n.puntos), pendiente: '' };
      const aqui = reto.lee();
      if (!actual() && TEMAS.some(t => aqui[t] > p.puntos[t]) && confirm(`¿Añadir a ${apodo(p)} los puntos que hay en este aparato?`)) { p.puntos = maximo(p.puntos, aqui); p.pendiente = 'sumar'; }
      datos.perfiles.push(p); activa(p);
    } catch { entrar.disabled = false; di('No hay conexión. Prueba otra vez.'); }
  };
  monta(crea('h3', '', 'Entrar con mi código'), f);
  i.focus();
}

function muestraCodigo(p, nuevo) {
  const copia = boton('Copiar', '', async () => { try { await navigator.clipboard.writeText(p.codigo); di('Código copiado.'); } catch { di('No se pudo copiar. Apúntalo en un papel.'); } });
  const fila = crea('div', 'botones');
  fila.append(boton('Descargar como imagen', 'sun', () => imagenCodigo(p)), copia, boton('Ya lo he guardado', '', pinta));
  monta(crea('h3', nuevo ? 'premio' : '', nuevo ? `¡Hola, ${apodo(p)}!` : 'Tu código secreto'), crea('p', '', 'Con este código sigues jugando en otro aparato. Guárdalo bien: si lo pierdes, no se puede recuperar. No se lo des a nadie.'), crea('p', 'codigo', p.codigo), fila);
}
async function imagenCodigo(p) {
  const l = crea('canvas'), c = l.getContext('2d');
  l.width = 1080; l.height = 720;
  try { await document.fonts.load('60px "Lilita One"'); } catch { /* se usa otra letra */ }
  c.fillStyle = '#1fb6c4'; c.fillRect(0, 0, 1080, 720);
  c.fillStyle = '#ffd23f'; c.strokeStyle = '#14213d'; c.lineWidth = 12; c.beginPath(); c.roundRect(50, 50, 980, 620, 50); c.fill(); c.stroke();
  c.fillStyle = '#14213d'; c.textAlign = 'center';
  const pon = (t, y, n) => { c.font = `${n}px "Lilita One", sans-serif`; c.fillText(t, 540, y, 900); }, partes = p.codigo.split('-');
  pon(`${ANIMALES[p.animal][0]} ${apodo(p)}`, 170, 74); pon('Mi código secreto', 270, 44);
  pon(partes.slice(0, 3).join(' - '), 380, 66); pon(partes.slice(3).join(' - '), 470, 66);
  pon('No se lo enseñes a nadie', 570, 40); pon('ssagames.net/aprende', 630, 36);
  const a = crea('a'); a.href = l.toDataURL('image/png'); a.download = 'codigo-secreto-ssa-games.png'; a.click(); di('Imagen descargada.');
}

function monta(...cosas) {
  const d = crea('p', 'dice', mensaje); d.id = 'dicePerfil'; d.setAttribute('role', 'status');
  zona.replaceChildren(...cosas, d);
}
function pinta() {
  const p = actual(), cosas = [];
  mensaje = mensaje || '';
  if (p) {
    const fila = crea('div', 'botones');
    fila.append(boton('🔑 Ver mi código', '', () => muestraCodigo(p)), boton('Quitar de este aparato', '', () => {
      if (!confirm(`¿Quitar a ${apodo(p)} de este aparato? Para volver necesitarás el código secreto.${p.pendiente ? ' OJO: hay puntos sin guardar en la nube y se perderán.' : ''}`)) return;
      datos.perfiles = datos.perfiles.filter(x => x !== p); activa(null);
    }), boton('Borrar para siempre', '', async () => {
      if (!confirm(`¿Borrar a ${apodo(p)} y todo su progreso, también en la nube? No se puede deshacer.`)) return;
      di('Borrando…');
      await enCola(async () => {
        try { await borraPerfil(p.codigo); datos.perfiles = datos.perfiles.filter(x => x !== p); activa(null); di('Perfil borrado.'); } catch { di('No se pudo borrar. Comprueba la conexión y prueba otra vez.'); }
      });
    }));
    cosas.push(crea('h3', '', `${ANIMALES[p.animal][0]} ${apodo(p)}`), fila);
  } else cosas.push(crea('p', '', 'Crea un perfil para guardar tus puntos y seguir en otro aparato. No hace falta tu nombre ni tu correo.'));
  const otros = datos.perfiles.filter(x => x !== p);
  if (otros.length) {
    const fila = crea('div', 'botones');
    otros.forEach(x => fila.append(boton(`${ANIMALES[x.animal][0]} ${apodo(x)}`, '', () => activa(x))));
    cosas.push(crea('p', 'etiqueta', p ? 'Cambiar de perfil:' : 'Perfiles de este aparato:'), fila);
  }
  const abajo = crea('div', 'botones');
  abajo.append(boton(p ? 'Crear otro perfil' : 'Crear mi perfil', p ? '' : 'sun', () => { mensaje = ''; pantallaCrear(); }), boton('Tengo un código', '', () => { mensaje = ''; pantallaEntrar(); }));
  cosas.push(abajo);
  monta(...cosas);
}

if (ACTIVO) {
  $('perfil').hidden = false;
  reto.alCambiar = (puntos, desdeCero) => {
    const p = actual();
    if (!p) return;
    p.puntos = { ...puntos };
    if (desdeCero) p.pendiente = 'poner'; else p.pendiente ||= 'sumar';
    guardaAqui(); sincroniza(p);
  };
  addEventListener('online', () => { const p = actual(); if (p) sincroniza(p); });
  if (actual()) { reto.pon(actual().puntos); sincroniza(actual()); }
  pinta();
}
