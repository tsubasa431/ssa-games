// Habla con Cloud Firestore por su dirección web (REST), sin cargar ninguna biblioteca.
import { CONFIG, LOCAL } from './config.js';

const DOCS = `projects/${CONFIG.projectId}/databases/(default)/documents`;
const RAIZ = (LOCAL ? 'http://127.0.0.1:8080' : 'https://firestore.googleapis.com') + '/v1/' + DOCS;

export const ANIMALES = [['🦊', 'Zorro'], ['🐼', 'Panda'], ['🐸', 'Rana'], ['🐙', 'Pulpo'], ['🐱', 'Gato'], ['🦄', 'Unicornio'], ['🦁', 'León'], ['🐯', 'Tigre'], ['🐨', 'Koala'], ['🐧', 'Pingüino'], ['🦉', 'Búho'], ['🐢', 'Tortuga']];
export const ADJETIVOS = ['Veloz', 'Valiente', 'Genial', 'Feliz', 'Audaz', 'Amable', 'Brillante', 'Increíble', 'Gigante', 'Elegante', 'Sonriente', 'Estelar', 'Espacial', 'Invencible', 'Alegre', 'Sensacional'];
export const TEMAS = ['ia', 'codigo', 'internet'];
export const apodo = p => ANIMALES[p.animal][1] + ' ' + ADJETIVOS[p.adjetivo];

// 64 palabras: 5 palabras y 4 números dan más de 10 billones de códigos distintos
export const PALABRAS = 'zorro panda rana pulpo gato leon tigre koala buho tortuga perro lobo oso raton conejo ardilla caballo cebra jirafa elefante mono gorila loro tucan pato cisne aguila paloma gallo pavo oveja cabra vaca toro burro camello llama alce ciervo erizo topo castor nutria foca morsa delfin ballena tiburon cangrejo langosta caracol abeja hormiga mariposa libelula grillo mosca lagarto iguana cobra camaleon dragon canguro mapache'.split(' ');

function azar(n) { // al azar de verdad, sin favorecer a ningún número
  const tope = Math.floor(2 ** 32 / n) * n, caja = new Uint32Array(1);
  do crypto.getRandomValues(caja); while (caja[0] >= tope);
  return caja[0] % n;
}
export const alAzar = azar;
export const nuevoCodigo = () => [...Array.from({ length: 5 }, () => PALABRAS[azar(64)]), String(azar(10000)).padStart(4, '0')].join('-');

// Acepta mayúsculas, acentos y espacios. Devuelve null si no es un código.
export function limpiaCodigo(texto) {
  const partes = texto.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().match(/[a-z]+|\d+/g) || [];
  return partes.length === 6 && partes.slice(0, 5).every(p => PALABRAS.includes(p)) && /^\d{4}$/.test(partes[5]) ? partes.join('-') : null;
}
async function huella(codigo) {
  const b = await crypto.subtle.digest('SHA-256', new TextEncoder().encode('ssagames:' + codigo));
  return [...new Uint8Array(b)].map(x => x.toString(16).padStart(2, '0')).join('');
}

async function pide(ruta, opciones = {}, pase) {
  const r = await fetch(RAIZ + ruta + (ruta.includes('?') ? '&' : '?') + 'key=' + encodeURIComponent(CONFIG.apiKey), {
    ...opciones,
    signal: AbortSignal.timeout(10000),
    headers: { 'Content-Type': 'application/json', ...(pase && { Authorization: 'Bearer ' + pase }) }
  });
  if (r.status === 404) return null;
  if (!r.ok) throw Object.assign(new Error('Firestore ' + r.status), { estado: r.status });
  return r.json();
}
const numero = v => Number(v?.integerValue ?? 0);
export function lee(doc) {
  const f = doc.fields, p = f.puntos?.mapValue?.fields || {};
  return {
    id: doc.name.split('/').pop(), animal: numero(f.animal), adjetivo: numero(f.adjetivo),
    puntos: Object.fromEntries(TEMAS.map(t => [t, numero(p[t])])),
    creado: f.creado?.timestampValue, visto: f.visto?.timestampValue
  };
}
async function escribe(codigo, perfil, nuevo) {
  const entero = n => ({ integerValue: String(n) }), campos = ['animal', 'adjetivo', 'puntos'];
  const hora = campo => ({ fieldPath: campo, setToServerValue: 'REQUEST_TIME' });
  await pide(':commit', { method: 'POST', body: JSON.stringify({ writes: [{
    update: { name: `${DOCS}/perfiles/${await huella(codigo)}`, fields: {
      animal: entero(perfil.animal), adjetivo: entero(perfil.adjetivo),
      puntos: { mapValue: { fields: Object.fromEntries(TEMAS.map(t => [t, entero(perfil.puntos[t])])) } }
    } },
    updateMask: { fieldPaths: campos },
    updateTransforms: nuevo ? [hora('creado'), hora('visto')] : [hora('visto')],
    currentDocument: { exists: !nuevo }
  }] }) });
}
export const creaPerfil = (codigo, perfil) => escribe(codigo, perfil, true);
export const guardaPerfil = (codigo, perfil) => escribe(codigo, perfil, false);
export async function buscaPerfil(codigo) { const d = await pide('/perfiles/' + await huella(codigo)); return d && lee(d); }
export async function borraPerfil(codigo) { await pide('/perfiles/' + await huella(codigo), { method: 'DELETE' }); }

// Solo para administrar: necesitan el pase de una persona administradora
export async function soyAdmin(uid, pase) { return !!await pide('/admins/' + encodeURIComponent(uid), {}, pase); }
export async function listaPerfiles(pase, pagina = '') {
  const r = await pide(`/perfiles?pageSize=50&orderBy=${encodeURIComponent('visto desc')}${pagina && '&pageToken=' + encodeURIComponent(pagina)}`, {}, pase);
  return { perfiles: (r?.documents || []).map(lee), sigue: r?.nextPageToken || '' };
}
export async function cuentaPerfiles(pase) {
  const r = await pide(':runAggregationQuery', { method: 'POST', body: JSON.stringify({ structuredAggregationQuery: { structuredQuery: { from: [{ collectionId: 'perfiles' }] }, aggregations: [{ alias: 'n', count: {} }] } }) }, pase);
  return numero(r[0].result.aggregateFields.n);
}
export async function borraComoAdmin(id, pase) { await pide('/perfiles/' + encodeURIComponent(id), { method: 'DELETE' }, pase); }
