// Datos de la app web de Firebase (consola > Configuración del proyecto > Tus apps).
// No son secretos: lo que protege los datos son las reglas de firestore.rules.
// Mientras apiKey esté vacía, los perfiles no aparecen en la página publicada.
const REAL = {
  apiKey: 'AIzaSyCGj3vMRe-WQgPmXcV5KEBt31pwO1xaR44',
  authDomain: 'ssagames.firebaseapp.com',
  projectId: 'ssagames'
};
// En tu ordenador se usa el simulador de Firebase, nunca los datos de verdad
export const LOCAL = ['localhost', '127.0.0.1'].includes(location.hostname);
export const CONFIG = LOCAL ? { apiKey: 'demo', authDomain: 'localhost', projectId: 'demo-ssagames' } : REAL;
export const ACTIVO = !!CONFIG.apiKey;
