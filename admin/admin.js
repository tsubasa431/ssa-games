// Panel de administración. Esconder esta página no protege nada: quien decide es firestore.rules.
import { CONFIG, LOCAL, ACTIVO } from '../nube/config.js';
import { ANIMALES, apodo, soyAdmin, listaPerfiles, cuentaPerfiles, borraComoAdmin } from '../nube/nube.js';

const $ = id => document.getElementById(id), di = t => { $('dice').textContent = t; };
let auth, sigue = '', turno = 0;
const pase = () => auth.currentUser.getIdToken();
const fecha = t => t ? new Date(t).toLocaleDateString('es', { dateStyle: 'medium' }) : '';

function fila(p) {
  const tr = document.createElement('tr'), b = document.createElement('button'), fin = document.createElement('td');
  const nombre = ANIMALES[p.animal] ? apodo(p) : 'Perfil';
  for (const t of [`${ANIMALES[p.animal]?.[0] || ''} ${nombre}`, p.puntos.ia, p.puntos.codigo, p.puntos.internet, fecha(p.creado), fecha(p.visto)]) { const td = document.createElement('td'); td.textContent = t; tr.append(td); }
  b.textContent = 'Borrar';
  b.setAttribute('aria-label', 'Borrar a ' + nombre);
  b.onclick = async () => {
    if (!confirm(`¿Borrar a ${nombre} y todo su progreso? No se puede deshacer.`)) return;
    b.disabled = true;
    try { await borraComoAdmin(p.id, await pase()); tr.remove(); $('cuantos').textContent = await cuentaPerfiles(await pase()); di('Perfil borrado.'); } catch { b.disabled = false; di('No se pudo borrar.'); }
  };
  fin.append(b); tr.append(fin);
  return tr;
}
async function carga(desdeCero) {
  const mio = turno;
  try {
    const t = await pase(), [r, n] = await Promise.all([listaPerfiles(t, desdeCero ? '' : sigue), cuentaPerfiles(t)]);
    if (mio !== turno) return;
    if (desdeCero) $('filas').replaceChildren();
    $('filas').append(...r.perfiles.map(fila));
    $('cuantos').textContent = n; sigue = r.sigue; $('mas').hidden = !sigue;
  } catch { di('No se pudieron cargar los perfiles.'); }
}
async function cambia(persona) {
  const mio = ++turno;
  $('entra').hidden = !!persona; $('sale').hidden = !persona; $('panel').hidden = true; $('filas').replaceChildren();
  if (!persona) { di('Solo para quien administra SSA Games.'); return; }
  di('Comprobando el permiso…');
  try {
    const si = await soyAdmin(persona.uid, await persona.getIdToken());
    if (mio !== turno) return;
    if (!si) { di(`Esta cuenta no tiene permiso. Si eres quien administra, crea en Firestore el documento admins/${persona.uid}`); return; }
    di('Sesión de administración abierta.'); $('panel').hidden = false; await carga(true);
  } catch { if (mio === turno) di('No se pudo comprobar el permiso. Prueba a recargar.'); }
}

if (!ACTIVO) di('Los perfiles todavía no están activados.');
else try {
  const V = 'https://www.gstatic.com/firebasejs/13.5.1/';
  const [{ initializeApp }, A] = await Promise.all([import(V + 'firebase-app.js'), import(V + 'firebase-auth.js')]);
  auth = A.getAuth(initializeApp(CONFIG));
  if (LOCAL) A.connectAuthEmulator(auth, 'http://127.0.0.1:9099', { disableWarnings: true });
  await A.setPersistence(auth, A.browserSessionPersistence); // al cerrar la pestaña, se cierra la sesión
  $('entra').onclick = async () => {
    const google = new A.GoogleAuthProvider();
    google.setCustomParameters({ prompt: 'select_account' });
    try { await A.signInWithPopup(auth, google); } catch (e) { if (!/popup-closed|cancelled-popup/.test(e.code)) di('No se pudo entrar: ' + (e.code || 'error')); }
  };
  $('sale').onclick = () => A.signOut(auth);
  $('mas').onclick = () => carga(false);
  $('recarga').onclick = () => carga(true);
  A.onAuthStateChanged(auth, cambia);
} catch { di('No se pudo cargar el acceso de Google. Comprueba la conexión.'); }
