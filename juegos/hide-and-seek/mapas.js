// Los cuatro mapas. Cada uno devuelve: escena, choques, escondites, base y navegación.
const DIR = Math.PI / 2;
// Material del mapa: abre un hueco redondo en lo que tape al jugador (copas, techos, paredes)
const HUECO = { uFoco: { value: new THREE.Vector3() }, uAbre: { value: 0 } }, MAT_MAPA = MAT.clone();
MAT_MAPA.onBeforeCompile = s => {
  Object.assign(s.uniforms, HUECO);
  s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 vMundo;').replace('#include <project_vertex>', '#include <project_vertex>\nvMundo = (modelMatrix * vec4(transformed, 1.)).xyz;');
  s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nvarying vec3 vMundo; uniform vec3 uFoco; uniform float uAbre;')
    .replace('void main() {', 'void main() {\nvec3 eje = uFoco - cameraPosition; float lar = length(eje); eje /= lar; vec3 q = vMundo - cameraPosition; float av = dot(q, eje);\nif (uAbre > .5 && vMundo.y > .5 && av < lar - .75 && length(q - eje * av) < 1.25 * clamp(av / lar + .25, .3, 1.)) discard;');
};
const ESC = { // Escondites: dibujo en el origen, radio del choque y alto
  arbusto: ['el arbusto', .95, 1.3, (g, c = '#ff7eb6') => { for (const [x, y, z, s] of [[0, .6, 0, 1.6], [-.6, .45, .2, 1.1], [.6, .45, .15, 1.15], [.1, .42, .6, 1], [-.1, .45, -.55, 1.1]]) g.add('leaf', z > .3 ? '#5fbf4a' : '#48a83f', [x, y, z], s); for (let i = 0; i < 9; i++) { const a = i * 2.4; g.add('leaf', c, [Math.cos(a) * .72, .55 + (i % 4) * .22, Math.sin(a) * .72], .17); } }],
  barril: ['el barril', .65, 1.3, g => { g.add('cyl', '#a8652f', [0, .62, 0], [1.05, 1.2, 1.05]); g.add('sph', '#a8652f', [0, .62, 0], [1.24, 1.5, 1.24]); for (const y of [.25, .62, 1]) g.add('cyl', '#5b5566', [0, y, 0], [1.25 - Math.abs(y - .62) * .2, .09, 1.25 - Math.abs(y - .62) * .2]); g.add('cyl', '#7f4a22', [0, 1.3, 0], [.95, .12, .95]); }],
  caja: ['la caja', .75, 1.25, g => { g.add('box', '#d99a52', [0, .62, 0], [1.3, 1.24, 1.3]); for (const s of [-1, 1]) for (const y of [.09, 1.17]) { g.add('box', '#b87635', [0, y, s * .66], [1.4, .18, .08]); g.add('box', '#b87635', [s * .66, y, 0], [.08, .18, 1.4]); } for (const s of [-1, 1]) g.add('box', '#b87635', [0, .62, s * .66], [.16, 1.5, .06], [0, 0, .78]); }],
  carpa: ['la carpa', 1.25, 1.7, (g, c = '#ff9a2e') => { g.add('prism', c, [0, 0, 0], [2.4, 2.1, 2.5]); g.add('prism', '#3a2440', [0, 0, .05], [1.2, 1.35, 2.46]); g.add('box', '#ffffff', [0, 1.83, 0], [.12, .12, 2.6]); }],
  casita: ['la casita del perro', 1, 1.6, g => { g.add('box', '#ffd9a0', [0, .55, 0], [1.6, 1.1, 1.6]); g.add('prism', '#e14b42', [0, 1.05, 0], [2.05, .9, 1.95]); g.add('cyl', '#33203a', [0, .55, .79], [.8, .05, .8], [DIR, 0, 0]); g.add('box', '#33203a', [0, .28, .79], [.8, .55, .05]); g.add('soft', '#ffffff', [0, 1.12, .82], [.7, .2, .06]); }],
  tronco: ['el tronco hueco', 1, 1.5, g => { g.add('cyl', '#8a5a36', [0, .75, 0], [1.6, 1.5, 1.6]); g.add('cyl', '#d9ab72', [0, 1.51, 0], [1.5, .04, 1.5]); g.add('cyl', '#3a2424', [0, 1.535, 0], [1.1, .03, 1.1]); g.add('sph', '#3a2424', [0, .6, .72], [.7, .95, .3]); for (let i = 0; i < 5; i++) g.add('leaf', '#8a5a36', [Math.cos(i * 1.26 + .3) * .8, .12, Math.sin(i * 1.26 + .3) * .8], [.6, .35, .6]); g.add('dome', '#e8453c', [.95, .22, .5], [.4, .3, .4]); g.add('cyl', '#fff3df', [.95, .12, .5], [.12, .24, .12]); }],
  helados: ['el carrito de helados', 1.15, 2, g => { g.add('soft', '#ff8fb8', [0, .75, 0], [2, 1.05, 1.15]); g.add('soft', '#ffffff', [0, 1.28, 0], [2.1, .12, 1.25]); for (const s of [-1, 1]) { g.add('cyl', '#3a3550', [s * .6, .28, .58], [.55, .1, .55], [DIR, 0, 0]); g.add('cyl', '#ffffff', [s * .9, 1.8, 0], [.07, 1.1, .07]); } g.add('dome', '#ff5a4e', [0, 2.3, 0], [2.4, .7, 1.8]); g.add('cone', '#e2a35c', [0, .7, .62], [.3, .45, .12], [Math.PI, 0, 0]); g.add('sph', '#fff3df', [0, .98, .62], [.34, .32, .14]); }],
  cofre: ['el cofre', .95, 1.2, g => { g.add('box', '#9a5528', [0, .4, 0], [1.7, .8, 1.1]); g.add('cyl', '#b06a34', [0, .8, 0], [1.1, 1.7, .9], [0, 0, DIR]); for (const x of [-.75, 0, .75]) { g.add('cyl', '#ffc52e', [x, .8, 0], [1.14, .16, .94], [0, 0, DIR]); g.add('box', '#ffc52e', [x, .4, 0], [.16, .82, 1.14]); } g.add('soft', '#fff0b8', [0, .72, .6], [.26, .3, .1]); }],
  bote: ['el bote volteado', 1.3, 1.1, (g, c = '#1fb6c4') => { g.add('sph', c, [0, .1, 0], [1.9, 1.9, 3.4]); g.add('sph', '#ffffff', [0, .1, 0], [1.98, .5, 3.5]); g.add('soft', '#8a5a36', [0, 1.04, 0], [.14, .14, 2.5]); }],
  palma: ['la choza', 1.3, 2.2, g => { g.add('cyl', '#d9ab72', [0, .7, 0], [2.1, 1.4, 2.1]); for (let i = 0; i < 14; i++) g.add('cyl', '#b98549', [Math.cos(i * .449) * 1.05, .7, Math.sin(i * .449) * 1.05], [.1, 1.4, .1]); g.add('cone', '#e8c15a', [0, 1.9, 0], [3.1, 1.3, 3.1]); g.add('cone', '#f3d57a', [0, 2.2, 0], [2.1, .95, 2.1]); g.add('soft', '#4a2c2a', [0, .55, 1], [.8, 1.1, .3]); }],
  iglu: ['el iglú', 1.5, 1.7, g => { g.add('dome', '#f4fbff', [0, 0, 0], [2.9, 3.3, 2.9]); for (const y of [.45, .9, 1.3]) { const r = 2.9 * Math.sqrt(1 - (y / 1.65) ** 2); g.add('ring', '#c4dcf0', [0, y, 0], [r, r, .4], [DIR, 0, 0]); } g.add('cyl', '#e6f3fc', [0, .1, 1.35], [1.4, .9, 1.5], [DIR, 0, 0]); g.add('cyl', '#2f3b66', [0, .1, 1.78], [1.02, .1, 1.1], [DIR, 0, 0]); }],
  nieve: ['el muñeco de nieve', .95, 1.9, g => { g.add('sph', '#ffffff', [0, .7, 0], 1.7); g.add('sph', '#ffffff', [0, 1.75, 0], 1.15); for (const s of [-1, 1]) { g.add('sph', '#2c2636', [s * .2, 1.88, .5], .12); g.add('cyl', '#7a4a2c', [s * .95, 1.05, 0], [.07, .9, .07], [0, 0, s * -1]); } g.add('cone', '#ff8a2e', [0, 1.74, .72], [.16, .5, .16], [DIR, 0, 0]); g.add('fat', '#e8353b', [0, 1.3, 0], [.95, .95, .9], [DIR, 0, 0]); g.add('cyl', '#2c2636', [0, 2.22, 0], [1, .07, 1]); g.add('cyl', '#2c2636', [0, 2.5, 0], [.65, .55, .65]); g.add('cyl', '#e8353b', [0, 2.3, 0], [.67, .1, .67]); }],
  regalo: ['el regalo gigante', .85, 1.4, (g, c = '#e8353b') => { g.add('box', c, [0, .6, 0], [1.4, 1.2, 1.4]); g.add('box', oscuro(c, .85), [0, 1.2, 0], [1.55, .25, 1.55]); for (const r of [0, DIR]) g.add('box', '#ffe27a', [0, .67, 0], [.24, 1.33, 1.58], [0, r, 0]); for (const s of [-1, 1]) g.add('fat', '#ffe27a', [s * .25, 1.5, 0], [.42, .3, .5], [0, 0, s * .5]); }],
  lena: ['la leña', 1.05, 1.3, g => { [[-.55, .25], [0, .25], [.55, .25], [-.28, .72], [.28, .72], [0, 1.17]].forEach(([x, y]) => { g.add('cyl', '#8a5a36', [x, y, 0], [.52, 1.7, .52], [DIR, 0, 0]); g.add('cyl', '#e9c08a', [x, y, 0], [.42, 1.72, .42], [DIR, 0, 0]); }); g.add('leaf', '#ffffff', [0, 1.42, 0], [.6, .18, 1.6]); }],
  armario: ['el armario', .9, 2.3, g => { g.add('box', '#c98a4b', [0, 1.15, 0], [1.7, 2.3, .9]); for (const s of [-1, 1]) { g.add('box', '#e0a565', [s * .41, 1.18, .46], [.74, 2, .05]); g.add('sph', '#ffd23e', [s * .12, 1.15, .52], .1); } g.add('box', '#a86d36', [0, 2.33, 0], [1.85, .12, 1.05]); }],
  cama: ['la cama', 1.2, .9, (g, c = '#3478e5') => { g.add('box', '#c98a4b', [0, .3, 0], [1.9, .3, 2.7]); g.add('soft', '#ffffff', [0, .55, 0], [1.8, .35, 2.6]); g.add('soft', c, [0, .62, .4], [1.94, .36, 1.9]); g.add('soft', '#fff7e8', [0, .8, -.95], [1.2, .25, .6]); g.add('box', '#c98a4b', [0, .75, -1.35], [2, 1.5, .14]); }],
  cortina: ['la cortina', .8, 2.3, (g, c = '#8a55d8') => { for (let i = -3; i <= 3; i++) g.add('cyl', i % 2 ? c : oscuro(c, .85), [i * .24, 1.1, 0], [.34, 2.15, .42]); g.add('cyl', '#ffd23e', [0, 2.25, 0], [.08, 2, .08], [0, 0, DIR]); }],
  cesto: ['el cesto de ropa', .7, 1.2, g => { g.add('cyl', '#e8c88f', [0, .5, 0], [1.15, 1, 1.15]); for (const y of [.15, .45, .75, 1]) g.add('ring', '#c99b56', [0, y, 0], [1.15, 1.15, 1], [DIR, 0, 0]); [['#ff5a4e', -.2, .1], ['#1fb6c4', .22, -.1], ['#ffffff', 0, .25]].forEach(([c, x, z]) => g.add('leaf', c, [x, 1.05, z], [.65, .4, .6])); }],
  mesa: ['la mesa con mantel', 1.15, 1.05, g => { g.add('soft', '#ffffff', [0, .5, 0], [2.1, 1, 1.6]); g.add('soft', '#ff5a4e', [0, .95, 0], [2.2, .16, 1.7]); g.add('cyl', '#ffffff', [-.4, 1.06, .1], [.5, .04, .5]); g.add('sph', '#ffb43e', [.35, 1.16, 0], .24); g.add('sph', '#5fbf4a', [.55, 1.16, .16], .24); }],
  juguetes: ['la caja de juguetes', .9, 1.2, g => { g.add('soft', '#4cc06a', [0, .45, 0], [1.6, .95, 1.1]); g.add('star', '#ffd23e', [0, .5, .56], [.5, .5, .2]); g.add('leaf', '#c98a4b', [-.3, 1.05, 0], .6); for (const s of [-1, 1]) g.add('leaf', '#c98a4b', [-.3 + s * .22, 1.32, 0], .24); g.add('sph', '#ff5a4e', [.38, 1.02, .05], .5); g.add('sph', '#ffffff', [.38, 1.02, .05], [.52, .12, .52]); }],
};

// Animales y cosas sueltas en los que te puedes convertir: [nombre, radio, alto, dibujo, es animal]
const ojos = (g, x, y, z, s = .07) => { for (const q of [-1, 1]) { g.add('sph', '#1c1420', [q * x, y, z], s); g.add('sph', '#ffffff', [q * x + s * .2, y + s * .25, z + s * .4], s * .35); } };
const COSA = {
  perro: ['el perro', .5, .9, g => { g.add('soft', '#c98a4b', [0, .42, -.05], [.4, .38, .75]); for (const s of [-1, 1]) for (const z of [-.3, .22]) g.add('cyl', '#c98a4b', [s * .13, .14, z], [.13, .3, .13]); g.add('sph', '#c98a4b', [0, .72, .38], [.48, .45, .45]); g.add('sph', '#fff3df', [0, .63, .57], [.26, .2, .24]); g.add('sph', '#1c1420', [0, .69, .69], .08); for (const s of [-1, 1]) g.add('sph', '#7a4a2c', [s * .25, .72, .34], [.12, .34, .2], [0, 0, s * .25]); ojos(g, .11, .79, .56); g.add('cyl', '#ff5a4e', [0, .56, .25], [.36, .07, .36], [.9, 0, 0]); g.add('sph', '#c98a4b', [0, .66, -.48], [.1, .36, .1], [-.5, 0, 0]); }, 1],
  gato: ['el gato', .42, .8, g => { g.add('soft', '#ff9a2e', [0, .36, -.05], [.32, .32, .62]); for (const s of [-1, 1]) for (const z of [-.24, .18]) g.add('cyl', '#ffffff', [s * .1, .11, z], [.1, .22, .1]); g.add('sph', '#ff9a2e', [0, .62, .3], [.44, .4, .4]); g.add('sph', '#ffffff', [0, .55, .46], [.2, .14, .12]); g.add('sph', '#ff7e9a', [0, .59, .52], .05); for (const s of [-1, 1]) g.add('cone', '#ff9a2e', [s * .14, .84, .28], [.17, .2, .1], [0, 0, s * -.2]); ojos(g, .1, .66, .46); g.add('sph', '#ff9a2e', [0, .68, -.4], [.09, .56, .09], [-.25, 0, 0]); g.add('sph', '#ffffff', [0, .92, -.47], .11); for (const z of [-.2, 0]) g.add('soft', '#d9731c', [0, .5, z], [.26, .06, .08]); }, 1],
  conejo: ['el conejo', .38, .8, g => { g.add('sph', '#f4ede6', [0, .28, -.06], [.44, .48, .56]); g.add('sph', '#f4ede6', [0, .55, .2], [.38, .36, .36]); for (const s of [-1, 1]) { g.add('sph', '#f4ede6', [s * .09, .86, .14], [.1, .42, .07], [-.15, 0, s * -.15]); g.add('sph', '#ffb3c4', [s * .092, .86, .172], [.055, .32, .04], [-.15, 0, s * -.15]); g.add('sph', '#f4ede6', [s * .12, .06, .12], [.13, .11, .28]); } ojos(g, .1, .59, .35, .06); g.add('sph', '#ff7e9a', [0, .53, .385], .045); g.add('leaf', '#ffffff', [0, .28, -.36], .18); }, 1],
  pato: ['el pato', .38, .7, g => { g.add('sph', '#ffd23e', [0, .28, -.04], [.42, .4, .62]); g.add('cone', '#ffd23e', [0, .4, -.34], [.2, .26, .14], [-1, 0, 0]); g.add('sph', '#ffd23e', [0, .6, .2], .34); g.add('soft', '#ff8a2e', [0, .56, .4], [.18, .06, .18]); ojos(g, .09, .65, .33, .055); for (const s of [-1, 1]) { g.add('sph', '#f2b81e', [s * .21, .3, -.05], [.08, .24, .38]); g.add('soft', '#ff8a2e', [s * .1, .04, .05], [.13, .05, .2]); } }, 1],
  pinguino: ['el pingüino', .4, .95, g => { g.add('sph', '#2f3557', [0, .42, 0], [.54, .82, .5]); g.add('sph', '#ffffff', [0, .38, .08], [.42, .66, .4]); g.add('sph', '#2f3557', [0, .8, 0], .4); g.add('sph', '#ffffff', [0, .77, .08], [.3, .24, .28]); ojos(g, .08, .83, .185, .055); g.add('cone', '#ff9a2e', [0, .75, .26], [.1, .16, .08], [DIR, 0, 0]); for (const s of [-1, 1]) { g.add('sph', '#2f3557', [s * .29, .44, 0], [.08, .42, .2], [0, 0, s * .3]); g.add('soft', '#ff9a2e', [s * .12, .04, .1], [.17, .07, .24]); } g.add('fat', '#ff5a4e', [0, .62, 0], [.34, .34, .4], [DIR, 0, 0]); }, 1],
  oveja: ['la oveja', .55, 1, g => { for (let i = 0; i < 12; i++) g.add('leaf', '#fbf6ee', [Math.cos(i * 2.4) * .2, .5 + Math.sin(i * 1.7) * .15, -.35 + i * .055], .46); for (const s of [-1, 1]) for (const z of [-.25, .2]) g.add('cyl', '#3a3550', [s * .15, .14, z], [.1, .3, .1]); g.add('sph', '#3a3550', [0, .68, .48], [.28, .36, .32]); g.add('leaf', '#fbf6ee', [0, .88, .4], .28); for (const s of [-1, 1]) { g.add('sph', '#3a3550', [s * .2, .74, .4], [.2, .08, .1], [0, 0, s * -.4]); g.add('sph', '#ffffff', [s * .08, .73, .61], .08); g.add('sph', '#1c1420', [s * .08, .73, .645], .04); } }, 1],
  cangrejo: ['el cangrejo', .45, .5, g => { g.add('sph', '#ff5a4e', [0, .24, 0], [.66, .36, .46]); for (const s of [-1, 1]) { g.add('cyl', '#ff5a4e', [s * .1, .46, .12], [.04, .2, .04]); g.add('sph', '#ffffff', [s * .1, .57, .12], .12); g.add('sph', '#1c1420', [s * .1, .57, .17], .06); g.add('sph', '#ff7a6e', [s * .42, .3, .26], [.24, .2, .28]); g.add('cone', '#ff7a6e', [s * .4, .36, .44], [.1, .2, .08], [DIR, 0, 0]); for (const z of [-.14, 0, .12]) g.add('cyl', '#d9433a', [s * .36, .12, z], [.05, .28, .05], [0, 0, s * .7]); } }, 1],
  tortuga: ['la tortuga', .5, .55, g => { g.add('dome', '#3b9c5a', [0, .14, 0], [.8, .8, .9]); g.add('cyl', '#e6cf8a', [0, .14, 0], [.84, .08, .94]); for (const [x, z] of [[0, 0], [.2, .17], [-.2, .17], [.2, -.17], [-.2, -.17]]) g.add('leaf', '#66c272', [x, x ? .39 : .5, z], [.2, .1, .2]); g.add('sph', '#a5d86e', [0, .28, .56], [.26, .26, .28]); ojos(g, .07, .33, .665, .05); for (const s of [-1, 1]) for (const z of [-.3, .3]) g.add('sph', '#a5d86e', [s * .36, .08, z], [.26, .12, .2]); }, 1],
  loro: ['el loro', .36, .85, g => { g.add('sph', '#e8353b', [0, .4, 0], [.36, .6, .36]); g.add('sph', '#e8353b', [0, .74, .04], .34); g.add('sph', '#ffffff', [0, .74, .13], [.27, .18, .2]); ojos(g, .08, .77, .205, .05); g.add('cone', '#ffd23e', [0, .69, .27], [.13, .2, .12], [2.2, 0, 0]); for (const s of [-1, 1]) { g.add('sph', '#3478e5', [s * .19, .4, -.03], [.09, .46, .28]); g.add('sph', '#ffd23e', [s * .2, .5, -.02], [.09, .2, .26]); g.add('soft', '#6b5d52', [s * .08, .05, .03], [.08, .12, .16]); } g.add('soft', '#3478e5', [0, .17, -.25], [.16, .45, .06], [.7, 0, 0]); }, 1],
  pelota: ['la pelota', .4, .7, g => { g.add('sph', '#ffffff', [0, .36, 0], .72); for (const r of [0, 1.05, 2.1]) g.add('fat', ['#ff5a4e', '#3478e5', '#ffd23e'][Math.round(r)], [0, .36, 0], [.63, .63, .5], [0, r, 0]); }],
  maceta: ['la maceta', .4, 1, g => { g.add('cyl', '#d9693e', [0, .22, 0], [.5, .44, .5]); g.add('cyl', '#e8805a', [0, .44, 0], [.6, .12, .6]); g.add('cyl', '#5fbf4a', [0, .68, 0], [.05, .45, .05]); for (let i = 0; i < 6; i++) g.add('sph', '#ff8fb8', [Math.cos(i * 1.05) * .15, .93 + Math.sin(i * 1.05) * .15, .02], [.18, .18, .1]); g.add('sph', '#ffd23e', [0, .93, .05], .16); for (const s of [-1, 1]) g.add('sph', '#5fbf4a', [s * .14, .62, 0], [.26, .1, .12], [0, 0, s * .5]); }],
  cono: ['el cono', .4, .85, g => { g.add('soft', '#ff7a2e', [0, .05, 0], [.66, .1, .66]); g.add('cone', '#ff7a2e', [0, .46, 0], [.5, .84, .5]); g.add('cyl', '#ffffff', [0, .42, 0], [.29, .13, .29]); }],
  hongo: ['el hongo', .42, .85, g => { g.add('cyl', '#fff3df', [0, .24, 0], [.34, .5, .34]); g.add('dome', '#e8453c', [0, .42, 0], [.86, .8, .86]); for (let i = 0; i < 6; i++) g.add('sph', '#ffffff', [Math.cos(i * 1.05) * .32, .62, Math.sin(i * 1.05) * .32], .14); g.add('sph', '#ffffff', [0, .81, 0], [.18, .08, .18]); }],
  osito: ['el osito', .42, .9, g => { const c = '#b9773f'; g.add('sph', c, [0, .32, 0], [.5, .56, .46]); g.add('sph', '#f0cfa0', [0, .32, .13], [.32, .36, .26]); g.add('sph', c, [0, .72, .02], .46); g.add('sph', '#f0cfa0', [0, .65, .2], [.22, .17, .14]); g.add('sph', '#1c1420', [0, .69, .27], .06); ojos(g, .1, .77, .21, .06); for (const s of [-1, 1]) { g.add('sph', c, [s * .18, .92, 0], .17); g.add('sph', c, [s * .27, .4, .1], [.16, .32, .16], [0, 0, s * .6]); g.add('sph', c, [s * .18, .1, .24], [.2, .2, .34]); } }],
  silla: ['la silla', .45, 1.1, g => { g.add('soft', '#ff5a4e', [0, .5, 0], [.62, .12, .6]); for (const s of [-1, 1]) { for (const z of [-.23, .23]) g.add('cyl', '#c98a4b', [s * .23, .24, z], [.08, .48, .08]); g.add('cyl', '#c98a4b', [s * .23, .82, -.25], [.08, .62, .08]); } g.add('soft', '#c98a4b', [0, .98, -.25], [.6, .26, .08]); }],
  balde: ['el balde', .38, .7, g => { g.add('cyl', '#1fb6c4', [0, .26, 0], [.54, .52, .54]); g.add('cyl', '#17919e', [0, .52, 0], [.62, .08, .62]); g.add('leaf', '#f2cf85', [0, .55, 0], [.54, .26, .54]); g.add('cyl', '#ff5a4e', [.12, .82, 0], [.06, .5, .06], [0, 0, -.3]); g.add('soft', '#ff5a4e', [.2, 1.08, 0], [.2, .1, .1], [0, 0, -.3]); }],
  cocos: ['los cocos', .42, .6, g => { for (const [x, y, z] of [[-.2, .2, .1], [.2, .2, .12], [0, .2, -.2], [0, .52, .02]]) { g.add('leaf', '#7a4a2c', [x, y, z], .42); for (const s of [-1, 1]) g.add('sph', '#3a2424', [x + s * .05, y + .06, z + .19], .05); } }],
  paquete: ['el regalito', .4, .75, g => { g.add('box', '#8a55d8', [0, .28, 0], [.6, .56, .6]); for (const r of [0, DIR]) g.add('box', '#ffd23e', [0, .285, 0], [.13, .58, .62], [0, r, 0]); for (const s of [-1, 1]) g.add('fat', '#ffd23e', [s * .11, .65, 0], [.2, .16, .3], [0, 0, s * .5]); }],
  trineo: ['el trineo', .55, .6, g => { for (const s of [-1, 1]) { g.add('soft', '#e8353b', [s * .25, .08, 0], [.08, .1, 1.2]); g.add('arch', '#e8353b', [s * .25, .1, .55], [.28, .34, .5], [0, DIR, 0]); for (const z of [-.3, .25]) g.add('cyl', '#8a5a36', [s * .25, .2, z], [.06, .26, .06]); } for (const x of [-.2, 0, .2]) g.add('soft', '#d99a52', [x, .35, 0], [.17, .07, 1.05]); }],
};

const colorRGB = (cache => q => cache[q] ||= new THREE.Color(q).getRGB({}, THREE.SRGBColorSpace))({});
const infoCosa = t => COSA[t] || ESC[t];
function dibujar(tipo, color) { const g = new Geo(); infoCosa(tipo)[3](g, color); return g.mesh(); }

class Mapa {
  constructor(sx, sz, luz) {
    Object.assign(this, { sx, sz, luz, cols: [], esc: [], cosas: [] });
    this.g = new Geo(); this.brillo = new Geo(); this.scene = new THREE.Scene();
  }
  c(x, z, r, h = 3) { this.cols.push({ x, z, r, h }); }
  b(x, z, w, d, h = 3) { this.cols.push({ x, z, w: w / 2, d: d / 2, h }); }
  caja(color, x, z, w, d, h) { this.g.add('box', color, [x, h / 2, z], [w, h, d]); this.b(x, z, w, d, h); }
  spot(tipo, x, z, ry = 0, color) {
    const [nombre, r, h, dibujo] = ESC[tipo], g = new Geo(); dibujo(g, color);
    const o = g.mesh(); o.position.set(x, 0, z); o.rotation.y = ry; this.scene.add(o); this.c(x, z, r, h);
    this.esc.push({ tipo, color, x, z, r, h, nombre, o, ry, mueve: 0, visto: 0, quien: null });
    for (const q of g.manchas) this.g.manchas.push({ color: q.color, b: [q.b[0] + x, q.b[1], q.b[2] + z, q.b[3] + x, q.b[4], q.b[5] + z] });
  }
  regar(tipos, n) { // Reparte animales y cosas sin tapar el paso
    for (let i = 0, intentos = 0; i < n && intentos < 900; intentos++) {
      const x = (Math.random() * 2 - 1) * (this.sx - 1.5), z = (Math.random() * 2 - 1) * (this.sz - 1.5);
      if (Math.hypot(x - this.base.x, z - this.base.z) < 5 || (Math.abs(x) < 4 && z > 0 && z < 12) || this.choca(x, z, 1.35) || this.cosas.some(c => Math.hypot(c.x - x, c.z - z) < 1.6)) continue;
      const tipo = tipos[i++ % tipos.length], [nombre, r, h, , animal] = COSA[tipo], o = dibujar(tipo), ry = Math.random() * 6.28;
      o.position.set(x, 0, z); o.rotation.y = ry; this.scene.add(o); if (!animal) this.c(x, z, r * .8, h);
      this.cosas.push({ tipo, nombre, x, z, r, o, ry, animal, mueve: 0, visto: 0, fase: Math.random() * 6, anda: Math.random() * 7, v: 0 });
    }
  }
  // Qué tan parecido es un color a lo que hay alrededor (0 a 1)
  camuflaje(x, z, color) {
    const a = new THREE.Color(color).getRGB({}, THREE.SRGBColorSpace); let mejor = 0;
    for (const { b, color: q } of this.g.manchas) {
      if (b[1] > 1.3 || b[4] < -.02 || Math.max(b[0] - x, x - b[3], b[2] - z, z - b[5]) > .85) continue;
      const c = colorRGB(q), d = Math.hypot(a.r - c.r, a.g - c.g, a.b - c.b), alto = b[4] - Math.max(0, b[1]) > .35;
      mejor = Math.max(mejor, Math.max(0, 1 - d * 1.7) * (alto ? 1 : .72));
    }
    return mejor;
  }
  suelo(color, borde) {
    this.g.add('box', color, [0, -.5, 0], [this.sx * 2 + 1, 1, this.sz * 2 + 1]);
    if (borde) this.g.add('box', borde, [0, -.56, 0], [260, .5, 260]);
  }
  cerrar() {
    const { scene, luz } = this;
    scene.background = new THREE.Color(luz.cielo); scene.fog = new THREE.Fog(luz.cielo, luz.niebla || 45, 110);
    scene.add(new THREE.HemisphereLight(luz.arriba, luz.abajo, luz.amb));
    const sol = this.sol = new THREE.DirectionalLight(luz.sol, luz.fuerza);
    sol.castShadow = true; sol.shadow.mapSize.setScalar(matchMedia('(pointer:coarse)').matches ? 1024 : 2048);
    Object.assign(sol.shadow.camera, { left: -20, right: 20, top: 20, bottom: -20, near: 1, far: 80 });
    sol.shadow.bias = -.0006; sol.shadow.normalBias = .04; scene.add(sol, sol.target); const cara = new THREE.DirectionalLight(luz.sol, .75); cara.position.set(3, 6, 20); scene.add(cara); this.mirarSol(0, 0);
    scene.add(this.piso = this.g.mesh(MAT_MAPA)); if (this.brillo.p.length) scene.add(this.brillo.mesh(MAT_GLOW, false));
    this.anillo = new THREE.Mesh(new THREE.RingGeometry(1.9, 2.2, 40).rotateX(-DIR), new THREE.MeshBasicMaterial({ color: '#ffd23e', transparent: true, opacity: .9, depthWrite: false }));
    this.anillo.position.set(this.base.x, .07, this.base.z); scene.add(this.anillo);
    if (this.tipos) this.regar(this.tipos, this.cuantos); this.navegar(); return this;
  }
  mirarSol(x, z) { const d = this.luz.dir; this.sol.position.set(x + d[0], d[1], z + d[2]); this.sol.target.position.set(x, 0, z); }
  // --- navegación en cuadrícula de medio metro
  navegar() {
    const n = this.nx = this.sx * 4, m = this.nz = this.sz * 4, libre = this.libre = new Uint8Array(n * m);
    for (let j = 0; j < m; j++) for (let i = 0; i < n; i++) { const p = this.centro(j * n + i); libre[j * n + i] = this.choca(p.x, p.z, .42) ? 0 : 1; }
    const ini = this.cercana(this.inicio.x, this.inicio.z), ok = new Uint8Array(n * m), cola = [ini]; ok[ini] = 1;
    while (cola.length) { const k = cola.pop(), i = k % n; for (const v of [i ? k - 1 : -1, i < n - 1 ? k + 1 : -1, k - n, k + n]) if (v >= 0 && v < n * m && libre[v] && !ok[v]) { ok[v] = 1; cola.push(v); } }
    this.libre = ok; this.celdas = [...ok.keys()].filter(k => ok[k]);
    for (const e of this.esc) e.frente = this.centro(this.cercana(e.x + Math.sin(e.ry) * (e.r + .5), e.z + Math.cos(e.ry) * (e.r + .5)));
    this.esc = this.esc.filter(e => Math.hypot(e.frente.x - e.x, e.frente.z - e.z) < e.r + 1.3);
    // Rincones: pegados a algo alto y sin línea de vista a la base
    this.rincones = this.celdas.map(k => this.centro(k)).filter(p => Math.hypot(p.x - this.base.x, p.z - this.base.z) > 9 && !this.ve(this.inicio, p) && this.choca(p.x, p.z, .75, 1.7));
  }
  centro(k) { return { x: (k % this.nx + .5) / 2 - this.sx, z: (Math.floor(k / this.nx) + .5) / 2 - this.sz }; }
  celda(x, z) { const f = (v, n) => Math.max(0, Math.min(n - 1, Math.floor(v))); return f((z + this.sz) * 2, this.nz) * this.nx + f((x + this.sx) * 2, this.nx); }
  cercana(x, z) {
    const k = this.celda(x, z); if (this.libre[k]) return k;
    let mejor = k, d = 1e9;
    for (let c = 0; c < this.libre.length; c++) if (this.libre[c]) { const p = this.centro(c), q = (p.x - x) ** 2 + (p.z - z) ** 2; if (q < d) { d = q; mejor = c; } }
    return mejor;
  }
  choca(x, z, r, alto = 0) {
    if (Math.abs(x) > this.sx - r || Math.abs(z) > this.sz - r) return !alto;
    return this.cols.some(c => c.h >= alto && (c.r ? Math.hypot(x - c.x, z - c.z) < c.r + r : Math.hypot(Math.max(0, Math.abs(x - c.x) - c.w), Math.max(0, Math.abs(z - c.z) - c.d)) < r));
  }
  empujar(e, r = .36) {
    for (let n = 0; n < 2; n++) for (const c of this.cols) {
      const dx = e.x - c.x, dz = e.z - c.z;
      if (c.r) { const d = Math.hypot(dx, dz) || .001, q = c.r + r - d; if (q > 0) { e.x += dx / d * q; e.z += dz / d * q; } continue; }
      const px = c.w + r - Math.abs(dx), pz = c.d + r - Math.abs(dz);
      if (px <= 0 || pz <= 0) continue;
      const ox = Math.abs(dx) - c.w, oz = Math.abs(dz) - c.d;
      if (ox > 0 && oz > 0) { const d = Math.hypot(ox, oz); if (d < r) { e.x += Math.sign(dx) * ox / d * (r - d); e.z += Math.sign(dz) * oz / d * (r - d); } }
      else if (px < pz) e.x += Math.sign(dx || 1) * px; else e.z += Math.sign(dz || 1) * pz;
    }
    e.x = Math.max(r - this.sx, Math.min(this.sx - r, e.x)); e.z = Math.max(r - this.sz, Math.min(this.sz - r, e.z));
  }
  // Distancia (0..1) hasta el primer objeto alto entre a y b; 1 = se ve
  corte(a, b, min = 1.25) {
    let t = 1; const dx = b.x - a.x, dz = b.z - a.z, L = dx * dx + dz * dz || 1e-6;
    for (const c of this.cols) {
      if (c.h < min) continue;
      const fx = a.x - c.x, fz = a.z - c.z;
      if (c.r) { const B = (fx * dx + fz * dz) / L, C = (fx * fx + fz * fz - c.r * c.r) / L, D = B * B - C; if (D > 0) { const s = -B - Math.sqrt(D); if (s > 0 && s < t) t = s; } continue; }
      let t0 = 0, t1 = 1, si = true;
      for (const [f, d, w] of [[fx, dx, c.w], [fz, dz, c.d]]) {
        if (Math.abs(d) < 1e-6) { if (Math.abs(f) > w) si = false; continue; }
        const u = (-w - f) / d, v = (w - f) / d; t0 = Math.max(t0, Math.min(u, v)); t1 = Math.min(t1, Math.max(u, v));
      }
      if (si && t0 < t1 && t0 < t) t = t0;
    }
    return t;
  }
  ve(a, b, min) { return this.corte(a, b, min) >= 1; }
  recta(a, b) { const n = Math.ceil(Math.hypot(b.x - a.x, b.z - a.z) / .2); for (let i = 1; i < n; i++) if (!this.libre[this.celda(a.x + (b.x - a.x) * i / n, a.z + (b.z - a.z) * i / n)]) return false; return true; }
  camino(a, b) {
    const n = this.nx, ini = this.cercana(a.x, a.z), fin = this.cercana(b.x, b.z), F = this.centro(fin);
    if (ini === fin) return [F];
    const g = new Float32Array(this.libre.length).fill(1e9), de = new Int32Array(this.libre.length).fill(-1), hecho = new Uint8Array(this.libre.length), H = [[0, ini]]; g[ini] = 0;
    const mete = x => { let i = H.push(x) - 1; while (i) { const p = (i - 1) >> 1; if (H[p][0] <= x[0]) break; H[i] = H[p]; i = p; } H[i] = x; };
    const saca = () => { const r = H[0], x = H.pop(); if (H.length) { let i = 0; for (;;) { let c = 2 * i + 1; if (c >= H.length) break; if (c + 1 < H.length && H[c + 1][0] < H[c][0]) c++; if (H[c][0] >= x[0]) break; H[i] = H[c]; i = c; } H[i] = x; } return r; };
    while (H.length) {
      const k = saca()[1]; if (k === fin) break; if (hecho[k]) continue; hecho[k] = 1; const i = k % n;
      for (let dz = -1; dz < 2; dz++) for (let dx = -1; dx < 2; dx++) {
        const v = k + dz * n + dx;
        if ((!dx && !dz) || i + dx < 0 || i + dx >= n || v < 0 || v >= this.libre.length || !this.libre[v] || (dx && dz && !(this.libre[k + dx] && this.libre[k + dz * n]))) continue;
        const q = g[k] + (dx && dz ? 1.414 : 1); if (q < g[v]) { g[v] = q; de[v] = k; const p = this.centro(v); mete([q + Math.hypot(p.x - F.x, p.z - F.z) * 2, v]); }
      }
    }
    if (de[fin] < 0) return [];
    const pts = []; for (let k = fin; k >= 0; k = de[k]) pts.unshift(this.centro(k));
    const out = []; let i = 0; while (i < pts.length - 1) { let j = pts.length - 1; while (j > i + 1 && !this.recta(pts[i], pts[j])) j--; out.push(pts[j]); i = j; } return out;
  }
  // --- adornos
  arbol(x, z, s = 1, c = '#4fae45') { const g = this.g; g.at(x, z, x * 3 + z, () => { g.add('cyl', '#8a5a36', [0, .9 * s, 0], [.5 * s, 1.9 * s, .5 * s]); g.add('leaf', oscuro(c, .85), [0, 2.4 * s, 0], [2.7 * s, 2 * s, 2.7 * s]); g.add('leaf', c, [.35 * s, 3.1 * s, .2 * s], 2 * s); g.add('leaf', c, [-.7 * s, 2.7 * s, .5 * s], 1.4 * s); }); this.c(x, z, .4 * s); }
  pino(x, z, s = 1, nieve = true) { const g = this.g; g.add('cyl', '#7a4a2c', [x, .4 * s, z], [.4 * s, .9 * s, .4 * s]); [[2.6, 1.5, 1.4], [2, 1.35, 2.3], [1.35, 1.2, 3.1]].forEach(([w, h, y]) => { g.add('cone', '#2f7f66', [x, y * s, z], [w * s, h * s, w * s]); if (nieve) g.add('cone', '#f4fbff', [x, (y + h * .26) * s, z], [w * .56 * s, h * .56 * s, w * .56 * s]); }); this.c(x, z, .75 * s); }
  palmera(x, z, s = 1) { const g = this.g, r = x * 2 + z; g.at(x, z, r, () => { for (let i = 0; i < 6; i++) g.add('cyl', i % 2 ? '#b98549' : '#a67440', [i * i * .035 * s, (.3 + i * .58) * s, 0], [(.46 - i * .03) * s, .64 * s, (.46 - i * .03) * s], [0, 0, -.07 * i]); for (let i = 0; i < 7; i++) { const a = i * .9; g.at(.95 * s, 0, a, () => { g.add('leaf', i % 2 ? '#3fae5a' : '#58c465', [0, 3.6 * s, .75 * s], [.6 * s, .12 * s, 1.7 * s], [.25, 0, 0]); g.add('leaf', i % 2 ? '#3fae5a' : '#58c465', [0, 3.15 * s, 1.75 * s], [.45 * s, .1 * s, 1.1 * s], [.9, 0, 0]); }); } for (const a of [0, 2, 4]) g.add('leaf', '#7a4a2c', [(.95 + Math.cos(a) * .22) * s, 3.4 * s, Math.sin(a) * .22 * s], .3 * s); }); this.c(x, z, .4 * s); }
  roca(x, z, s = 1, c = '#a39aa8') { this.g.add('rock', c, [x, .4 * s, z], [1.9 * s, 1.7 * s, 1.7 * s], [.3, x, .2]); this.g.add('rock', oscuro(c, .88), [x + .7 * s, .25 * s, z + .4 * s], [1.1 * s, .9 * s, 1 * s], [0, z, .4]); this.c(x + .15 * s, z + .1 * s, .95 * s, s > 1.2 ? 1.6 : 1); }
  seto(x, z, w, d) { const n = Math.ceil(Math.max(w, d) / .9), g = this.g; g.add('box', '#3d9440', [x, .7, z], [w, 1.4, d]); for (let i = 0; i < n; i++) { const t = (i + .5) / n - .5; g.add('leaf', '#4fae45', [x + (w > d ? t * w : 0), 1.35, z + (w > d ? 0 : t * d)], [1.25, .7, 1.25]); } this.b(x, z, w, d, 1.6); }
  valla(c = '#ffffff') { const { sx, sz, g } = this; for (const s of [-1, 1]) { for (const y of [.45, .85]) { g.add('box', c, [0, y, s * sz], [sx * 2, .1, .08]); g.add('box', c, [s * sx, y, 0], [.08, .1, sz * 2]); } for (let x = -sx; x <= sx; x += 1.5) g.add('box', c, [x, .55, s * sz], [.2, 1.1, .14]); for (let z = -sz; z <= sz; z += 1.5) g.add('box', c, [s * sx, .55, z], [.14, 1.1, .2]); } }
  farol(x, z) { const g = this.g; g.add('cyl', '#3a3550', [x, 1.5, z], [.12, 3, .12]); g.add('cyl', '#3a3550', [x, .12, z], [.45, .25, .45]); g.add('cone', '#3a3550', [x, 3.45, z], [.6, .35, .6]); this.brillo.add('sph', '#fff0b0', [x, 3.12, z], .42); this.c(x, z, .22, 1); }
  banca(x, z, ry = 0) { this.g.at(x, z, ry, g => { g.add('soft', '#d98a48', [0, .5, 0], [1.9, .1, .6]); g.add('soft', '#d98a48', [0, .9, -.28], [1.9, .4, .08]); for (const s of [-1, 1]) g.add('box', '#3a3550', [s * .75, .25, 0], [.1, .5, .5]); }); const l = Math.abs(Math.sin(ry)) > .5; this.b(x, z, l ? .7 : 1.9, l ? 1.9 : .7, .9); }
  nubes(c = '#ffffff') { for (let i = 0; i < 11; i++) { const a = i * .571, x = Math.cos(a) * 58, z = Math.sin(a) * 58, y = 13 + (i * 7) % 9; for (const [dx, s] of [[0, 7], [-4, 4.6], [4.2, 5]]) this.brillo.add('leaf', c, [x - Math.sin(a) * dx, y, z + Math.cos(a) * dx], [s, s * .55, s]); } }
}

function mapaParque() {
  const M = new Mapa(24, 22, { cielo: '#8edbf2', arriba: '#e4f8ff', abajo: '#8fbf5a', amb: 1.9, sol: '#fff0c9', fuerza: 2.3, dir: [14, 24, 12] }), g = M.g;
  M.base = { x: 0, z: 0, nombre: 'el gran árbol' }; M.inicio = { x: 0, z: 1.6 };
  M.suelo('#7ecb52', '#6dbb49'); M.valla(); M.nubes();
  for (let i = 0; i < 26; i++) { const a = i / 26 * Math.PI * 2; g.add('leaf', i % 2 ? '#5aaf4c' : '#69bb55', [Math.cos(a) * 40, -1, Math.sin(a) * 38], [14, 8 + i % 4 * 2, 12]); }
  for (const [x, z, w, d] of [[0, 0, 2.6, 40], [0, 0, 44, 2.6]]) g.add('box', '#f2d9a2', [x, .01, z], [w, .05, d]);
  g.add('cyl', '#f2d9a2', [0, .015, 0], [9, .06, 9]);
  // Gran árbol (base)
  g.add('cyl', '#8a5a36', [0, 1.6, 0], [1.5, 3.4, 1.5]); for (let i = 0; i < 6; i++) g.add('leaf', '#8a5a36', [Math.cos(i * 1.05) * .75, .15, Math.sin(i * 1.05) * .75], [.8, .6, .8]);
  for (const [x, y, z, s, c] of [[0, 4.6, 0, 5, '#3f9c40'], [-1.8, 4.2, .8, 3, '#4fae45'], [1.8, 4.3, .6, 3.2, '#4fae45'], [.2, 5.8, .2, 3.4, '#66c052'], [0, 4.2, -1.8, 3, '#3f9c40']]) g.add('leaf', c, [x, y, z], s);
  M.c(0, 0, .85, 3);
  // Estanque
  g.add('cyl', '#e8dcc0', [-14, .03, 12], [10, .12, 8.6]); M.brillo.add('cyl', '#4cc3e0', [-14, .07, 12], [9, .1, 7.6]); M.brillo.add('cyl', '#7fdcef', [-15, .1, 11.3], [4, .07, 2.4]);
  for (const [x, z] of [[-12.5, 13], [-16, 13.6], [-13.4, 10.2]]) g.add('cyl', '#4fae45', [x, .13, z], [.9, .05, .9]); g.add('leaf', '#ff8fb8', [-12.5, .22, 13], .35); M.c(-14, 12, 4.2, .1);
  for (const [x, z] of [[-15.6, 11.6], [-13.9, 12.4]]) { g.add('sph', '#ffffff', [x, .3, z], [.7, .45, .5]); g.add('sph', '#ffffff', [x + .3, .62, z], .34); g.add('cone', '#ff9a2e', [x + .52, .6, z], [.12, .2, .12], [0, 0, -DIR]); }
  // Juegos
  g.add('cyl', '#f7e3b0', [14, .02, -12], [13, .07, 12]);
  g.at(15, -14, 0, () => { for (const [x, z] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) g.add('cyl', '#3478e5', [x, 1.4, z], [.18, 2.8, .18]); g.add('box', '#ffd23e', [0, 1.5, 0], [2.3, .15, 2.3]); g.add('pyr', '#ff5a4e', [0, 3.2, 0], [2.9, 1, 2.9]); g.add('soft', '#ff5a4e', [0, .8, 2.3], [.95, .12, 3], [.5, 0, 0]); for (const s of [-1, 1]) g.add('soft', '#ff8a7e', [s * .48, .92, 2.3], [.1, .28, 3], [.5, 0, 0]); for (let i = 0; i < 4; i++) g.add('box', '#ffffff', [-1.25, .3 + i * .36, 0], [.1, .08, 1]); });
  M.b(15, -14, 2.2, 2.2, 2.8); M.b(15, -11.7, 1.1, 2.6, 1);
  g.at(10, -14, 0, () => { for (const s of [-1, 1]) for (const q of [-1, 1]) g.add('cyl', '#8a55d8', [s * 2, 1.35, q * .5], [.14, 2.9, .14], [q * -.35, 0, 0]); g.add('cyl', '#8a55d8', [0, 2.7, 0], [.14, 4.2, .14], [0, 0, DIR]); for (const x of [-.9, .9]) { for (const s of [-1, 1]) g.add('cyl', '#6f6a80', [x + s * .3, 1.65, 0], [.04, 2.1, .04]); g.add('soft', '#ff9a2e', [x, .6, 0], [.8, .1, .4]); } }); M.b(10, -14, 4.2, 1, .9);
  // Quiosco
  g.add('cyl', '#ffffff', [-14, .12, -12], [6.4, .25, 6.4]); for (let i = 0; i < 6; i++) { const x = -14 + Math.cos(i * 1.047) * 2.8, z = -12 + Math.sin(i * 1.047) * 2.8; g.add('cyl', '#ffffff', [x, 1.5, z], [.24, 2.8, .24]); M.c(x, z, .2, 1); } g.add('cone', '#ff8a5e', [-14, 3.7, -12], [7.6, 1.9, 7.6]); g.add('sph', '#ffd23e', [-14, 4.7, -12], .4);
  M.seto(-7, -8, 1, 7); M.seto(-10, -4.5, 5, 1); M.seto(7, 8, 1, 7); M.seto(10.5, 5, 6, 1); M.seto(7, -7, 1, 5); M.seto(-6, 9, 1, 5); M.seto(3.6, 16.5, 5, 1); M.seto(-4.5, -16, 5, 1);
  for (const [x, z, s] of [[-20, -18, 1.2], [-21, -6, 1], [-20, 4, 1.15], [-21, 18.5, 1.1], [-7, 18, 1.2], [8, 19, 1.1], [20.5, 18, 1.25], [21, 7, 1], [20, -4, 1.2], [21.5, -18, 1], [6, -18.5, 1.15], [-9, -18.5, 1], [4.5, -11.5, .95], [14, 15, 1.1], [-4.5, 5, .9], [16, .4 + 4, .9]]) M.arbol(x, z, s, azar(['#4fae45', '#5dbb4a', '#7cc24a']));
  M.arbol(-17, -3.5, 1, '#ff9fc4'); M.arbol(12, -4.5, 1, '#ff9fc4');
  for (const [x, z] of [[2.2, 9], [-2.2, -9], [-10, 2.2], [10, -2.2]]) M.farol(x, z);
  M.banca(-2.6, 11.5, DIR); M.banca(2.6, -6, -DIR); M.banca(12, 2.2, Math.PI);
  M.spot('arbusto', -9, -10.5); M.spot('arbusto', 10, 10.5, 0, '#ffd23e'); M.spot('arbusto', -18, 0.5, 1, '#ffffff'); M.spot('arbusto', 18, 12, 0); M.spot('arbusto', 2.8, 19.5, Math.PI, '#ff9a2e'); M.spot('arbusto', 20, -9, -DIR, '#ffd23e'); M.spot('arbusto', -10, 19, Math.PI, '#ffffff');
  M.spot('carpa', -19, 8, DIR); M.spot('carpa', 11, 18.6, Math.PI, '#1fb6c4'); M.spot('tronco', -5, -19, 0); M.spot('tronco', 17.5, 7.6, 0); M.spot('casita', -18, -16, .8); M.spot('casita', 9.5, 2.9 + .2, 0); M.spot('helados', 5, 4.4, 0); M.spot('caja', 18.8, -16.5, -.6); M.spot('barril', -11, -7, 0);
  for (let i = 0; i < 90; i++) { const x = Math.sin(i * 12.9) * 22.5, z = Math.cos(i * 7.7) * 20.5; if (Math.abs(x) < 2 || Math.abs(z) < 2 || Math.hypot(x + 14, z - 12) < 5.5) continue; g.add('leaf', ['#ffffff', '#ffd23e', '#ff7eb6'][i % 3], [x, .14, z], [.18, .12, .18]); g.add('cone', '#5fb544', [x + .3, .12, z + .1], [.12, .3, .12]); }
  M.tipos = ['perro', 'gato', 'pato', 'conejo', 'pelota', 'hongo', 'maceta', 'cono']; M.cuantos = 26;
  return M.cerrar();
}

function mapaCasa() {
  const M = new Mapa(18, 14, { cielo: '#ffd9b8', arriba: '#fff6e8', abajo: '#c9a27a', amb: 2.1, sol: '#fff1d6', fuerza: 1.7, dir: [10, 26, 9], niebla: 60 }), g = M.g, W = 2.2;
  M.base = { x: 0, z: -.6, nombre: 'el reloj' }; M.inicio = { x: 0, z: 1.1 };
  M.suelo('#d9a066', '#8fce6a');
  const piso = (c, x, z, w, d) => g.add('box', c, [x, .005, z], [w, .04, d]);
  piso('#ffd6e2', -12, -8.2, 11.6, 11.2); piso('#bfe6ea', 0, -8.2, 11.6, 11.2); piso('#cdd8ff', 12, -8.2, 11.6, 11.2); piso('#f7ecd4', -9, 8.4, 17.6, 10.8);
  for (let i = 0; i < 8; i++) for (let j = 0; j < 5; j++) piso((i + j) % 2 ? '#ffffff' : '#ffd98a', 1.4 + i * 2.2 + .3, 4.4 + j * 2.1, 2.2, 2.1);
  for (let i = -8; i < 9; i++) g.add('box', '#c58b52', [i * 2.1, .02, .3], [.05, .03, 5.4]);
  const pared = (x, z, w, d, c = '#fff4e2') => { M.caja(c, x, z, w, d, W); g.add('box', '#ff8a5e', [x, W + .05, z], [w + .06, .12, d + .06]); };
  pared(0, -14, 36, .4); pared(0, 14, 36, .4); pared(-18, 0, .4, 28); pared(18, 0, .4, 28);
  // Pared de arriba (z=-2.5) con tres puertas, y de abajo (z=3) con dos
  pared(-15.7, -2.5, 4.6, .3); pared(-6, -2.5, 9.6, .3); pared(6, -2.5, 7.2, .3); pared(15.2, -2.5, 5.6, .3);
  pared(-14.4, 3, 7.2, .3); pared(-2.6, 3, 11.2, .3); pared(12, 3, 12, .3);
  pared(-6, -8.2, .3, 11.4); pared(6, -11, .3, 6); pared(6, -4, .3, 3); pared(0, 10.6, .3, 6.8); pared(0, 3.9, .3, 1.8);
  // Reloj (base)
  g.at(0, -.6, 0, () => { g.add('box', '#8a4b2a', [0, .2, 0], [1.2, .4, .9]); g.add('box', '#a35d34', [0, 1.3, 0], [.9, 2.2, .7]); g.add('box', '#8a4b2a', [0, 2.6, 0], [1.2, 1, .85]); g.add('prism', '#8a4b2a', [0, 3.05, 0], [1.4, .7, .9]); for (const s of [-1, 1]) { g.add('cyl', '#fff7e0', [0, 2.6, s * .43], [.8, .04, .8], [DIR, 0, 0]); g.add('box', '#2c2636', [0, 2.72, s * .46], [.05, .28, .02]); g.add('box', '#2c2636', [.09, 2.6, s * .46], [.2, .05, .02]); g.add('box', '#3a2030', [0, 1.3, s * .36], [.5, 1.5, .02]); g.add('cyl', '#ffd23e', [0, .9, s * .38], [.3, .03, .3], [DIR, 0, 0]); g.add('box', '#ffd23e', [0, 1.4, s * .375], [.04, 1, .02]); } });
  M.b(0, -.6, 1.2, .9, 3);
  g.add('soft', '#e8604f', [-9, .03, .3], [8, .06, 2.4]); g.add('soft', '#ffd98a', [-9, .045, .3], [7.2, .06, 1.7]); g.add('soft', '#e8604f', [9, .03, .3], [8, .06, 2.4]); g.add('soft', '#ffd98a', [9, .045, .3], [7.2, .06, 1.7]);
  const cuadro = (x, z, ry, c) => g.at(x, z, ry, () => { g.add('box', '#ffd23e', [0, 1.45, 0], [1.1, .85, .06]); g.add('box', c, [0, 1.45, .035], [.9, .65, .04]); g.add('leaf', '#4cc06a', [-.1, 1.25, .06], [.6, .25, .02]); g.add('sph', '#ffffff', [.22, 1.6, .06], [.18, .18, .02]); });
  cuadro(-4.5, -2.31, 0, '#4cc3e0'); cuadro(6, -2.31, 0, '#ff9a2e'); cuadro(3, 2.81, Math.PI, '#8a55d8'); cuadro(-13.7, 2.81, Math.PI, '#ff7eb6');
  // Cuarto de juegos (izquierda arriba)
  g.add('cyl', '#ff9fc4', [-12, .04, -8], [5, .05, 5]); g.add('cyl', '#ffffff', [-12, .05, -8], [3.8, .05, 3.8]);
  M.spot('cama', -16, -12, 0, '#ff7eb6'); M.spot('armario', -11, -13.2, 0); M.spot('juguetes', -7.2, -12.6, -.5); M.spot('carpa', -7.8, -6.2, -DIR, '#8a55d8');
  M.caja('#e0a565', -17.2, -6.5, 1, 3, 1.9); for (let i = 0; i < 9; i++) g.add('box', azar(TELA), [-16.75, .5 + (i % 3) * .55, -7.5 + Math.floor(i / 3) * .9], [.2, .4, .5]);
  g.add('sph', '#ff5a4e', [-13, .4, -6.6], .75); g.add('sph', '#ffffff', [-13, .4, -6.6], [.77, .16, .77]);
  // Baño
  g.add('soft', '#ffffff', [-3.8, .5, -12], [3, 1, 1.8]); M.brillo.add('soft', '#7fdcef', [-3.8, .93, -12], [2.6, .18, 1.4]); for (const [x, z] of [[-4.4, -12], [-3.8, -11.7], [-3.3, -12.2]]) g.add('leaf', '#ffffff', [x, 1.05, z], .5); M.b(-3.8, -12, 3, 1.8, 1);
  g.add('cyl', '#ffffff', [4.8, .3, -5.4], [.8, .6, .8]); g.add('cyl', '#ffffff', [4.7, .62, -5.4], [1, .12, 1]); g.add('soft', '#ffffff', [5.4, .95, -5.4], [.45, .8, 1]); M.b(4.9, -5.4, 1.3, 1.1, .9);
  g.add('soft', '#1fb6c4', [2, .5, -13.2], [2.2, 1, 1]); g.add('soft', '#ffffff', [2, 1.03, -13.2], [2.3, .12, 1.1]); g.add('cyl', '#cdeef5', [2, 1.7, -13.75], [1.3, .05, 1.3], [DIR, 0, 0]); M.b(2, -13.2, 2.2, 1, 1);
  M.spot('cortina', -.8, -13, 0, '#1fb6c4'); M.spot('cesto', 5, -12.9, -.7); M.spot('cesto', -5, -4.2, DIR);
  // Cuarto grande
  M.spot('cama', 12, -12, 0, '#3478e5'); M.spot('armario', 16.9, -8, -DIR); M.spot('cortina', 16, -13, 0, '#ff9a2e'); M.spot('juguetes', 7.3, -12.7, 0);
  for (const x of [10.2, 13.8]) { M.caja('#c98a4b', x, -13.2, .8, .8, .8); g.add('cyl', '#ffd23e', [x, 1, -13.2], [.1, .5, .1]); M.brillo.add('cone', '#fff0b0', [x, 1.4, -13.2], [.6, .5, .6]); }
  g.add('cyl', '#7f93f0', [12, .04, -7], [4.6, .05, 3.6]); M.caja('#c98a4b', 7, -6.8 + .6, 1, 1.6, 1);
  // Sala
  g.at(-9, 12.4, Math.PI, () => { g.add('soft', '#ff5a4e', [0, .45, 0], [4.2, .7, 1.4]); g.add('soft', '#e8453c', [0, 1, -.55], [4.2, 1, .45]); for (const s of [-1, 1]) { g.add('soft', '#e8453c', [s * 2, .7, 0], [.5, .75, 1.4]); g.add('soft', '#ffd23e', [s * 1.3, 1, -.2], [.7, .65, .25], [-.2, 0, s * .2]); } }); M.b(-9, 12.5, 4.6, 1.5, 1.4);
  g.add('cyl', '#4cc06a', [-9, .04, 8.7], [6, .05, 4.4]); g.add('cyl', '#a86d36', [-9, .5, 8.7], [2, .12, 1.4]); g.add('cyl', '#8a4b2a', [-9, .25, 8.7], [.4, .5, .4]); M.c(-9, 8.7, .8, .6);
  M.caja('#c98a4b', -9, 3.8, 3, .8, .8); g.add('soft', '#2c2636', [-9, 1.4, 3.8], [2.2, 1.2, .18]); M.brillo.add('box', '#5cc8ff', [-9, 1.4, 3.9], [1.95, .95, .04]);
  M.spot('cortina', -16.8, 9, DIR, '#e8604f'); M.spot('armario', -14.5, 13.1, Math.PI); M.spot('caja', -1.3, 12.7, Math.PI); M.spot('mesa', -4, 6.6, 0); M.spot('cesto', -16.6, 4.5, .8);
  for (const [x, z] of [[-1.2, 4.2], [-17, 1.9], [17, -1.4], [17, 13]]) { g.add('cyl', '#ff8a5e', [x, .35, z], [.6, .7, .6]); for (let i = 0; i < 6; i++) g.add('leaf', i % 2 ? '#4cae55' : '#3b9648', [x + Math.cos(i) * .3, 1.2, z + Math.sin(i) * .3], [.25, 1.1, .3], [Math.sin(i) * .5, 0, -Math.cos(i) * .5]); M.c(x, z, .4, 1); }
  // Cocina
  M.caja('#1fb6c4', 8, 13.2, 9, 1.1, 1); g.add('box', '#ffffff', [8, 1.04, 13.2], [9.1, .1, 1.2]); g.add('box', '#d5dae4', [8, 1.08, 13.2], [1.2, .06, .7]); for (const x of [10.4, 11, 11.6]) g.add('cyl', '#3a3550', [x, 1.1, 13.1], [.42, .04, .42]);
  g.add('soft', '#ff8a8a', [13.8, 1.1, 13], [1.6, 2.2, 1.4]); g.add('soft', '#ffffff', [13.3, 1.4, 12.28], [.08, .6, .08]); M.b(13.8, 13, 1.6, 1.4, 2.2);
  M.spot('mesa', 9, 8, 0); M.spot('barril', 16.8, 9.4, -DIR); M.spot('caja', 1.4, 12.9, Math.PI); M.spot('armario', 14, 4, 0);
  for (const [x, z] of [[7, 8], [11, 8], [9, 6.3], [9, 9.7]]) { g.add('cyl', '#ffd23e', [x, .5, z], [.6, .1, .6]); g.add('cyl', '#c98a4b', [x, .25, z], [.12, .5, .12]); }
  M.tipos = ['gato', 'osito', 'silla', 'pelota', 'maceta', 'perro', 'pato']; M.cuantos = 18;
  return M.cerrar();
}

function mapaPlaya() {
  const M = new Mapa(25, 20, { cielo: '#7fe0ee', arriba: '#effcff', abajo: '#f0cd8a', amb: 1.9, sol: '#ffedbe', fuerza: 2.3, dir: [-13, 24, 11] }), g = M.g;
  M.base = { x: 0, z: 0, nombre: 'la bandera pirata' }; M.inicio = { x: 0, z: 1.6 };
  g.add('sph', '#f7dc9c', [0, -2.52, 0], [72, 5, 60]); M.brillo.add('box', '#25b9cf', [0, -1.3, 0], [260, .5, 260]); M.brillo.add('cyl', '#7fe6e6', [0, -1.18, 0], [80, .5, 68]); g.add('box', '#f7dc9c', [0, -.5, 0], [51, 1, 41]); M.nubes();
  for (const [x, z, s] of [[-48, -40, 1.6], [50, -34, 1.2]]) g.add('leaf', '#5fbf6a', [x, 0, z], [18 * s, 9 * s, 12 * s]);
  g.add('cyl', '#c98a4b', [0, .15, 0], [2.2, .3, 2.2]); g.add('cyl', '#8a5a36', [0, 3, 0], [.4, 6, .4]); g.add('soft', '#2c2636', [1.3, 5, 0], [2.4, 1.5, .08]); g.add('sph', '#ffffff', [1.3, 5.1, .05], [.6, .55, .12]); for (const s of [-1, 1]) { g.add('soft', '#ffffff', [1.3, 4.65, .05], [1.1, .13, .1], [0, 0, s * .4]); g.add('sph', '#2c2636', [1.3 + s * .13, 5.1, .1], [.14, .16, .08]); } g.add('sph', '#ffd23e', [0, 6.1, 0], .5); M.c(0, 0, .95, 3);
  for (let i = 0; i < 14; i++) g.add('cyl', '#e3b872', [Math.cos(i * .45) * 3.4, .02, Math.sin(i * .45) * 3.4], [.5, .05, .5]);
  // Barco encallado: se puede entrar
  const madera = '#a8652f', bx = -14, bz = -10;
  g.add('box', '#c98a4b', [bx, .04, bz], [12, .08, 6]); for (const s of [-1, 1]) for (const [w, x] of s < 0 ? [[12, 0]] : [[4.4, -3.8], [4.4, 3.8]]) { M.caja(madera, bx + x, bz + s * 3, w, .4, 1.9); g.add('box', '#ffd23e', [bx + x, 1.95, bz + s * 3], [w + .1, .16, .55]); g.add('box', '#c9803f', [bx + x, 1, bz + s * 3.02], [w, .16, .46]); }
  M.caja('#8a4b2a', bx - 6, bz, .5, 6.3, 2.8); g.add('box', '#ffd23e', [bx - 6, 2.85, bz], [.7, .16, 6.5]); g.add('pyr', madera, [bx + 7.1, .95, bz], [6, 2.4, 1.9], [0, 0, -DIR]); g.add('box', madera, [bx + 6.1, .95, bz], [.4, 1.9, 6.2]); M.b(bx + 7, bz, 2.2, 5.6, 1.9);
  g.add('cyl', '#8a5a36', [bx, 3.6, bz], [.45, 7.2, .45]); M.c(bx, bz, .32, 3); g.add('soft', '#fff7e8', [bx, 4.6, bz + .4], [5, 3, .2], [.15, 0, 0]); for (const y of [4, 5.2]) g.add('soft', '#ff5a4e', [bx, y, bz + .43 - (y - 4.6) * -.15], [5.05, .5, .22], [.15, 0, 0]); g.add('cyl', '#8a5a36', [bx, 6.2, bz + .2], [.18, 5.4, .18], [0, 0, DIR]);
  // Muelle
  g.add('box', '#c98a4b', [17, .12, 15], [3, .2, 10]); for (const s of [-1, 1]) for (const z of [11, 14, 17, 19.5]) { g.add('cyl', '#8a5a36', [17 + s * 1.6, .6, z], [.3, 1.4, .3]); M.c(17 + s * 1.6, z, .15, .9); }
  // Muro de rocas y cueva
  for (const [x, z, s] of [[12, -8, 1.8], [14.5, -9.5, 2.1], [17.5, -9, 1.9], [20, -7, 1.8], [11, -11, 1.6], [-8, 6, 1.5], [-10, 7.6, 1.8], [8, 7, 1.5], [-20, 4, 1.6], [5, -15, 1.7], [7, -14, 1.4], [23, 4, 1.4]]) M.roca(x, z, s, '#c0a58e');
  for (const [x, z, s] of [[-22, -17, 1.2], [-22.5, 12, 1.1], [-12, 12, 1.2], [-5, 17, 1], [9.5, 12, 1.15], [22, 10, 1.1], [23, -16, 1.2], [9, -17, 1.1], [-3.5, -9, 1], [5.5, -5.5, 1.05], [14, 3, 1.1], [-7, -17.5, 1.1], [-15, 1, 1.15], [18, -2, 1]]) M.palmera(x, z, s);
  // Sombrillas, toallas, castillo de arena
  for (const [x, z, c] of [[6, 14, '#ff5a4e'], [-1.5, 12, '#3478e5'], [20, 5.5, '#ffd23e']]) { g.add('cyl', '#ffffff', [x, 1.3, z], [.1, 2.6, .1]); g.add('cone', c, [x, 2.7, z], [3.2, .8, 3.2]); g.add('cone', '#ffffff', [x, 2.93, z], [1.6, .4, 1.6]); g.add('soft', c, [x + 1.4, .05, z + .6], [1, .06, 2]); M.c(x, z, .15, 1); }
  g.at(1.5, 7, 0, () => { g.add('box', '#eec676', [0, .45, 0], [2, .9, 2]); for (const [x, z] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) { g.add('cyl', '#eec676', [x, .7, z], [.75, 1.4, .75]); g.add('cone', '#ff8a5e', [x, 1.65, z], [.8, .6, .8]); } g.add('soft', '#a86d36', [0, .3, 1.02], [.5, .6, .06]); }); M.b(1.5, 7, 2.7, 2.7, 1.4);
  M.seto(-9, -1.5, 5, .9); M.seto(10, -2, .9, 4.5);
  M.spot('barril', bx - 4.6, bz - 1.8, 0); M.spot('cofre', bx + 3.6, bz - 1.9, 0); M.spot('barril', 20, 14, -DIR); M.spot('barril', 3.8, -9.5); M.spot('cofre', 15.8, -12.5, 0); M.spot('caja', 20, -13, -.7); M.spot('caja', -18.5, -4, .3); M.spot('caja', 13.6, 14, DIR);
  M.spot('bote', -20, 8.5, .6); M.spot('bote', 3, 17.6, 2.4, '#ff5a4e'); M.spot('palma', -5.5, 10.5, 0); M.spot('palma', 13.5, -4 + .2, 0); M.spot('palma', -19, 16.5, 2.4); M.spot('arbusto', 21, .5, -DIR, '#ff9a2e'); M.spot('arbusto', -11, 4.3, Math.PI, '#ff5a4e'); M.spot('cofre', -10, 17, 2.8);
  for (let i = 0; i < 40; i++) { const x = Math.sin(i * 9.1) * 24, z = Math.cos(i * 5.3) * 19; g.add(i % 3 ? 'dome' : 'star', ['#ff9f8a', '#ffffff', '#ffc1cf'][i % 3], [x, .04, z], i % 3 ? [.26, .16, .22] : [.4, .4, .3], i % 3 ? [0, i, 0] : [DIR, 0, i]); }
  M.tipos = ['cangrejo', 'tortuga', 'loro', 'balde', 'cocos', 'pelota']; M.cuantos = 26;
  return M.cerrar();
}

function mapaNieve() {
  const M = new Mapa(24, 21, { cielo: '#6f6bb8', arriba: '#b9b8ff', abajo: '#7a86c9', amb: 1.75, sol: '#ffc9a0', fuerza: 1.8, dir: [-15, 20, 12] }), g = M.g;
  M.base = { x: 0, z: 0, nombre: 'el árbol de Navidad' }; M.inicio = { x: 0, z: 2.4 };
  M.suelo('#eaf3ff', '#dbe7fb');
  for (let i = 0; i < 18; i++) { const a = i * .349, s = 16 + (i * 5) % 9; g.add('cone', '#8f8fd0', [Math.cos(a) * 56, 3, Math.sin(a) * 56], [s * 1.5, s, s * 1.5]); g.add('cone', '#f0f3ff', [Math.cos(a) * 56, 3 + s * .3, Math.sin(a) * 56], [s * .62, s * .42, s * .62]); }
  for (let i = 0; i < 70; i++) M.brillo.add('leaf', '#ffffff', [Math.sin(i * 3.7) * 75, 24 + (i * 13) % 30, Math.cos(i * 5.1) * 75], .35);
  for (const [x, z, w, d] of [[0, 0, 3, 38], [0, 0, 44, 3]]) g.add('box', '#c9d3ee', [x, .01, z], [w, .05, d]); g.add('cyl', '#c9d3ee', [0, .015, 0], [10, .06, 10]);
  // Árbol de Navidad (base)
  g.add('cyl', '#7a4a2c', [0, .5, 0], [.8, 1, .8]); [[4, 2, 1.9], [3.3, 1.9, 3.1], [2.5, 1.7, 4.2], [1.6, 1.5, 5.2]].forEach(([w, h, y], k) => { g.add('cone', '#2a8060', [0, y, 0], [w, h, w]); for (let i = 0; i < 9 - k * 2; i++) { const a = i / (9 - k * 2) * 6.283 + k; M.brillo.add('leaf', ['#ff5a4e', '#ffd23e', '#5cc8ff', '#ff8fd0'][i % 4], [Math.cos(a) * w * .43, y - h * .38, Math.sin(a) * w * .43], .3); } }); M.brillo.add('star', '#ffe35a', [0, 6.3, 0], [1.2, 1.2, 1]); M.c(0, 0, 1.5, 3);
  const casa = (x, z, ry, c, w = 5.4, d = 4.6) => {
    g.at(x, z, ry, () => { g.add('box', c, [0, 1.4, 0], [w, 2.8, d]); g.add('prism', '#8a4b4b', [0, 2.75, 0], [w + .9, 2.6, d + .8]); g.add('prism', '#f7fbff', [0, 2.98, 0], [w + .7, 2.6, d + 1]); g.add('box', '#7a4a2c', [0, .95, d / 2 + .03], [1.1, 1.9, .1]); g.add('sph', '#ffd23e', [.35, .95, d / 2 + .1], .12); g.add('ring', '#2a8060', [0, 1.45, d / 2 + .11], [.5, .5, .9]); g.add('box', '#a35d4d', [w * .28, 4.4, 0], [.7, 1.7, .7]); g.add('leaf', '#ffffff', [w * .28, 5.25, 0], [.9, .3, .9]); for (const s of [-1, 1]) { g.add('box', '#ffffff', [s * w * .32, 1.5, d / 2 + .03], [1.1, 1.1, .08]); g.add('leaf', '#ffffff', [s * w * .32, .95, d / 2 + .15], [1.3, .22, .35]); } });
    M.brillo.at(x, z, ry, b => { for (const s of [-1, 1]) for (const q of [-1, 1]) b.add('box', '#ffd98a', [s * w * .32 + q * .24, 1.5, d / 2 + .08], [.4, .9, .04]); for (const s of [-1, 1]) b.add('box', '#ffd98a', [s * (w / 2 + .02), 1.5, 0], [.04, .9, .9]); });
    const l = Math.abs(Math.sin(ry)) > .5; M.b(x, z, l ? d : w, l ? w : d, 3);
  };
  casa(-12, -10, 0, '#e86a5a'); casa(12, -11, 0, '#f2b45a'); casa(-17, 6, DIR, '#5a9ed8'); casa(16, 7, -DIR, '#a878d0'); casa(4.5, 15.5, Math.PI, '#5cb58a'); casa(-9.5, 15.8, Math.PI, '#f08fa8');
  g.add('cyl', '#ffffff', [10.5, .04, 1.5 + 2], [0.1, .05, .1]); M.brillo.add('cyl', '#a9dcf5', [-8, .05, 6.5], [6, .06, 4.6]); M.brillo.add('box', '#d8f2ff', [-8.6, .09, 6.3], [2.6, .02, .1], [0, .5, 0]);
  for (const [x, z, s] of [[-21, -17, 1.3], [-17, -17.5, 1.1], [-5, -15, 1.2], [5, -17, 1.25], [20, -18, 1.3], [21.5, -9, 1.1], [21, 0.5 - 4, 1.2], [21.5, 16, 1.3], [11.5, 18, 1.1], [-2.6, 18.6, 1], [-16, 18.5, 1.2], [-21.5, 13, 1.2], [-21.5, -4, 1.2], [6.5, -6.5, 1.1], [-6, -6, 1], [8.2, 8.5, 1.1], [-4.5, 9, 1], [13, 1.8 + .6, .9]]) M.pino(x, z, s);
  for (const [x, z] of [[2.4, 8], [-2.4, -8], [-11, -2.4], [11, -2.4]]) M.farol(x, z);
  const muro = (x, z, w, d) => { g.add('soft', '#ffffff', [x, .7, z], [w + .3, 1.5, d + .3]); M.b(x, z, w, d, 1.45); }; muro(-12, 1.9 + .8, 4, .8); muro(6.5, 4.5 + .2, 4, .8); muro(4, -11, .8, 5); muro(16, -4.5, 5, .8);
  M.banca(2.7, -5, -DIR); M.banca(-6, 2.4, Math.PI); for (const [x, z] of [[2.4, 2.6], [-2.7, 1.8], [2, -2.8]]) { g.add('box', azar(TELA), [x, .25, z], .5); g.add('box', '#ffffff', [x, .26, z], [.52, .5, .1]); M.b(x, z, .5, .5, .5); }
  M.spot('iglu', -18.8, -9, DIR); M.spot('iglu', 9.8, 12.8, 2.6 + 1.5); M.spot('nieve', 6.4, -13.5, 0); M.spot('nieve', -13, 11, 0); M.spot('nieve', 19, -14.5, -.5); M.spot('regalo', -6.6, -11, 0); M.spot('regalo', 9, -7, 0, '#3478e5'); M.spot('regalo', 0.6, 11.4, 0, '#8a55d8'); M.spot('regalo', -20.8, 1, DIR, '#4cc06a');
  M.spot('lena', -16.5, -13, 0); M.spot('lena', 16.5, -11, DIR); M.spot('lena', -5, 17.2 - 3.2, DIR); M.spot('barril', 12, 6.5 + 4, 0); M.spot('caja', -13, -5.8, 0); M.spot('caja', 18.5, 12, -DIR); M.spot('barril', 20.5, 3, -DIR);
  const N = 700, p = new Float32Array(N * 3); for (let i = 0; i < N; i++) { p[i * 3] = Math.random() * 60 - 30; p[i * 3 + 1] = Math.random() * 16; p[i * 3 + 2] = Math.random() * 56 - 28; }
  const geo = new THREE.BufferGeometry(); geo.setAttribute('position', new THREE.BufferAttribute(p, 3)); M.scene.add(new THREE.Points(geo, new THREE.PointsMaterial({ color: '#ffffff', size: .13 })));
  M.vivo = dt => { for (let i = 0; i < N; i++) { p[i * 3 + 1] -= dt * (1 + i % 3 * .3); p[i * 3] += Math.sin(i + p[i * 3 + 1]) * dt * .4; if (p[i * 3 + 1] < 0) p[i * 3 + 1] = 16; } geo.attributes.position.needsUpdate = true; };
  M.tipos = ['pinguino', 'conejo', 'oveja', 'paquete', 'trineo', 'perro']; M.cuantos = 24;
  return M.cerrar();
}

const MAPAS = [
  { id: 'parque', nombre: 'El parque', crear: mapaParque, foto: [15, 17, 25] },
  { id: 'casa', nombre: 'La casa', crear: mapaCasa, foto: [9, 23, 19] },
  { id: 'playa', nombre: 'Playa pirata', crear: mapaPlaya, foto: [6, 15, 25] },
  { id: 'nieve', nombre: 'Aldea de nieve', crear: mapaNieve, foto: [13, 15, 24] },
];
const cacheMapas = {};
const traerMapa = id => cacheMapas[id] ||= MAPAS.find(m => m.id === id).crear();
