// Piezas 3D compartidas, catálogo de ropa y construcción de personajes.
const U = (() => {
  const T = THREE, flat = g => g.index ? g.toNonIndexed() : g;
  // Caja de esquinas suaves: una esfera "inflada" hacia un cubo.
  const soft = new T.SphereGeometry(1, 20, 14), p = soft.attributes.position;
  for (let i = 0; i < p.count; i++) {
    const f = v => Math.sign(v) * Math.pow(Math.abs(v), 0.32) * 0.5;
    p.setXYZ(i, f(p.getX(i)), f(p.getY(i)), f(p.getZ(i)));
  }
  soft.computeVertexNormals();
  return {
    box: flat(new T.BoxGeometry(1, 1, 1)),
    soft: flat(soft),
    sph: flat(new T.SphereGeometry(.5, 18, 14)),
    leaf: flat(new T.SphereGeometry(.5, 10, 8)),
    rock: flat(new T.IcosahedronGeometry(.5, 0)),
    cyl: flat(new T.CylinderGeometry(.5, .5, 1, 18)),
    cone: flat(new T.ConeGeometry(.5, 1, 16)),
    skirt: flat(new T.CylinderGeometry(.3, .5, 1, 20, 1, true)),
    pyr: flat(new T.ConeGeometry(.7071, 1, 4).rotateY(Math.PI / 4)),
    dome: flat(new T.SphereGeometry(.5, 20, 10, 0, Math.PI * 2, 0, Math.PI / 2)),
    ring: flat(new T.TorusGeometry(.5, .08, 8, 24)),
    fat: flat(new T.TorusGeometry(.5, .16, 10, 24)),
    smile: flat(new T.TorusGeometry(.5, .09, 6, 14, Math.PI).rotateZ(Math.PI)),
    arch: flat(new T.TorusGeometry(.5, .08, 6, 16, Math.PI)),
    prism: flat(new T.CylinderGeometry(.5774, .5774, 1, 3).rotateX(Math.PI / 2).translate(0, .2887, 0)),
    star: flat(new T.ExtrudeGeometry((() => {
      const s = new T.Shape();
      for (let i = 0; i < 10; i++) {
        const r = i % 2 ? .22 : .5, a = i * Math.PI / 5;
        s[i ? 'lineTo' : 'moveTo'](Math.sin(a) * r, Math.cos(a) * r);
      }
      return s;
    })(), { depth: .16, bevelEnabled: false }).translate(0, 0, -.08)),
  };
})();

const MAT = new THREE.MeshLambertMaterial({ vertexColors: true, side: THREE.DoubleSide });
const MAT_GLOW = new THREE.MeshBasicMaterial({ vertexColors: true });

// Junta muchas figuras simples en una sola malla con color por vértice.
class Geo {
  constructor() { this.p = []; this.n = []; this.c = []; this.base = new THREE.Matrix4(); this.manchas = []; }
  at(x, z, ry, fn, y = 0) {
    const old = this.base.clone();
    this.base.multiply(new THREE.Matrix4().makeRotationY(ry).setPosition(x, y, z));
    fn(this); this.base = old; return this;
  }
  add(kind, color, pos, scale, rot = [0, 0, 0]) {
    const s = typeof scale === 'number' ? [scale, scale, scale] : scale;
    const m = new THREE.Matrix4().compose(new THREE.Vector3(...pos),
      new THREE.Quaternion().setFromEuler(new THREE.Euler(...rot)), new THREE.Vector3(...s)).premultiply(this.base);
    const nm = new THREE.Matrix3().getNormalMatrix(m), col = new THREE.Color(color), v = new THREE.Vector3();
    const g = U[kind], P = g.attributes.position, N = g.attributes.normal, b = [1e9, 1e9, 1e9, -1e9, -1e9, -1e9];
    for (let i = 0; i < P.count; i++) {
      v.fromBufferAttribute(P, i).applyMatrix4(m); this.p.push(v.x, v.y, v.z);
      b[0] = Math.min(b[0], v.x); b[1] = Math.min(b[1], v.y); b[2] = Math.min(b[2], v.z); b[3] = Math.max(b[3], v.x); b[4] = Math.max(b[4], v.y); b[5] = Math.max(b[5], v.z);
      v.fromBufferAttribute(N, i).applyMatrix3(nm).normalize(); this.n.push(v.x, v.y, v.z);
      this.c.push(col.r, col.g, col.b);
    }
    this.manchas.push({ b, color }); // caja de cada color: sirve para medir el camuflaje
    return this;
  }
  mesh(mat = MAT, cast = true) {
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.Float32BufferAttribute(this.p, 3));
    g.setAttribute('normal', new THREE.Float32BufferAttribute(this.n, 3));
    g.setAttribute('color', new THREE.Float32BufferAttribute(this.c, 3));
    const m = new THREE.Mesh(g, mat); m.castShadow = cast; m.receiveShadow = mat !== MAT_GLOW;
    this.p = this.n = this.c = null; return m;
  }
}

const PIEL = ['#ffe6d5', '#fbdcc4', '#efbf98', '#c99068', '#8d5524', '#5c3a21'];
const PELO_C = ['#5a3a22', '#2a1a10', '#1b1b2f', '#f7e07a', '#ffa62b', '#e63946', '#ff9ccf', '#b39ddb', '#7d6cf0', '#3f6fe0', '#7be0c3', '#e4e9f2'];
const OJOS = ['#8e6cf0', '#4fc3f7', '#38a838', '#e0457b', '#d48a1a', '#6b3a1e', '#3a86ff', '#e63946'];
const TELA = ['#ff5a5f', '#ff9f1c', '#ffd23f', '#38b000', '#2ec4b6', '#3a86ff', '#8e7dff', '#ff9ccf', '#ff5fa2', '#ffffff', '#c0c7d1', '#8d5a3b', '#1b1b2f'];

const PELOS = [['largo', 'Largo'], ['ondas', 'Ondas'], ['coletas', 'Coletas'], ['cola', 'Cola alta'], ['bob', 'Melena'], ['trenza', 'Trenza'], ['trenzas', 'Dos trenzas'],
  ['mono', 'Moño'], ['monos', 'Dos moñitos'], ['rizos', 'Rizos'], ['afro', 'Afro'], ['corto', 'Corto'], ['picos', 'De puntas'], ['salvaje', 'Salvaje']];
const MIRADAS = [['tierno', 'Tiernos'], ['chico', 'Grandes'], ['cool', 'Valientes']];

// [id, nombre, precio]. Precio 0 = ya lo tienes.
const ROPA = {
  top: [['camiseta', 'Camiseta', 0], ['rayas', 'De rayas', 0], ['futbol', 'De fútbol', 40], ['sudadera', 'Sudadera', 50],
    ['chaqueta', 'Chaqueta', 70], ['heroe', 'De héroe', 90], ['vestido', 'Vestido', 60], ['gala', 'De gala', 120], ['princesa', 'De princesa', 140], ['hada', 'De hada', 150], ['astro', 'Astronauta', 180]],
  bot: [['pantalon', 'Pantalón', 0], ['short', 'Short', 0], ['falda', 'Falda', 0], ['bolsillos', 'Con bolsillos', 40],
    ['tutu', 'Tutú', 70], ['pirata', 'De pirata', 80], ['astro', 'Astronauta', 120]],
  shoe: [['tenis', 'Tenis', 0], ['sandalias', 'Sandalias', 0], ['botas', 'Botas', 35], ['conejo', 'De conejito', 60], ['patines', 'Patines', 100]],
  hat: [['no', 'Nada', 0], ['lazo', 'Lazo', 25], ['gorra', 'Gorra', 30], ['lana', 'Gorro de lana', 45], ['navidad', 'De Navidad', 50],
    ['flores', 'Corona de flores', 55], ['conejo', 'Orejas de conejo', 65], ['gato', 'Orejas de gato', 70], ['vaquero', 'Vaquero', 85], ['pirata', 'Pirata', 110], ['mago', 'De mago', 130], ['corona', 'Corona', 160], ['astro', 'Casco espacial', 200]],
  acc: [['no', 'Nada', 0], ['gafas', 'Gafas', 30], ['bufanda', 'Bufanda', 35], ['mochila', 'Mochila', 50], ['audifonos', 'Audífonos', 80], ['capa', 'Capa', 100], ['alas', 'Alas de hada', 170]],
};
const precio = clave => { const [k, id] = clave.split(':'); return (ROPA[k]?.find(i => i[0] === id) || [0, 0, 0])[2]; };

const azar = a => a[Math.floor(Math.random() * a.length)];
function personajeBase(g) {
  return g === 'f'
    ? { g, name: 'Luna', skin: PIEL[0], hair: 'coletas', hairC: PELO_C[0], eye: OJOS[0], eyeS: 'tierno', top: 'camiseta', topC: TELA[8], bot: 'falda', botC: TELA[6], shoe: 'tenis', shoeC: TELA[2], hat: 'no', hatC: TELA[7], acc: 'no', accC: TELA[6] }
    : { g, name: 'Leo', skin: PIEL[3], hair: 'picos', hairC: PELO_C[2], eye: OJOS[4], eyeS: 'chico', top: 'camiseta', topC: TELA[4], bot: 'short', botC: TELA[12], shoe: 'tenis', shoeC: TELA[0], hat: 'no', hatC: TELA[0], acc: 'no', accC: TELA[1] };
}
function personajeAzar(name, g) {
  const item = k => azar(ROPA[k])[0];
  return { g, name, skin: azar(PIEL), hair: azar(g === 'f' ? ['bob', 'largo', 'ondas', 'cola', 'coletas', 'trenza', 'trenzas', 'mono', 'monos', 'rizos', 'afro'] : ['corto', 'picos', 'rizos', 'salvaje', 'afro']),
    hairC: azar(PELO_C), eye: azar(OJOS), eyeS: g === 'f' ? 'tierno' : azar(['chico', 'cool']), top: azar(['camiseta', 'rayas', 'futbol', 'sudadera', 'chaqueta']), topC: azar(TELA),
    bot: azar(g === 'f' ? ['falda', 'pantalon', 'short', 'tutu'] : ['pantalon', 'short', 'bolsillos']), botC: azar(TELA),
    shoe: azar(['tenis', 'botas', 'sandalias']), shoeC: azar(TELA), hat: Math.random() < .5 ? 'no' : item('hat'), hatC: azar(TELA),
    acc: Math.random() < .6 ? 'no' : item('acc'), accC: azar(TELA) };
}
const oscuro = (c, k = .75) => '#' + new THREE.Color(c).multiplyScalar(k).getHexString();

// --- Estilo de Estrella de la moda: cabeza grande, ojos anime, flequillo en picos y contorno oscuro
const TINTA = '#1b1b2f';
const tonos = new THREE.DataTexture(new Uint8Array([140, 190, 218, 218]), 4, 1, THREE.RedFormat); tonos.minFilter = tonos.magFilter = THREE.NearestFilter; tonos.needsUpdate = true;
const MAT_TOON = new THREE.MeshToonMaterial({ vertexColors: true, side: THREE.DoubleSide, gradientMap: tonos });
const MAT_LINEA = new THREE.MeshBasicMaterial({ color: TINTA, side: THREE.BackSide });
MAT_LINEA.onBeforeCompile = s => { s.vertexShader = 'attribute float borde;\n' + s.vertexShader.replace('#include <begin_vertex>', 'vec3 transformed = position + normal * borde;'); };
const claro = (c, k) => '#' + new THREE.Color(c).lerp(new THREE.Color('#ffffff'), k).getHexString();

// Malla de personaje: colores planos con sombra de dibujo y una línea alrededor
function dibujo(g) {
  const m = g.mesh(MAT_TOON), n = m.geometry.attributes.position.count;
  m.geometry.setAttribute('borde', new THREE.Float32BufferAttribute(g.bordes.length ? g.bordes : new Float32Array(n).fill(.013), 1));
  const l = new THREE.Mesh(m.geometry, MAT_LINEA); l.userData.linea = true; m.add(l); return m;
}
class Figura extends Geo { // Geo que además recuerda el grosor de la línea de cada pieza
  constructor() { super(); this.bordes = []; this.w = .013; }
  add(...a) { const n = this.p.length; super.add(...a); for (let i = n; i < this.p.length; i += 3) this.bordes.push(this.w); return this; }
  liso(fn) { const w = this.w; this.w = 0; fn(); this.w = w; return this; } // adornos pegados, sin línea
  tri(P, N, C) { for (let i = 0; i < 3; i++) { this.p.push(...P[i]); this.n.push(...N[i]); this.c.push(C[i].r, C[i].g, C[i].b); this.bordes.push(this.w); } }
}

const CARAS = {};
function texturaCara(d) { // Los mismos trazos de ojos, boca y mejillas del juego Estrella de la moda
  const est = d.eyeS || (d.g === 'f' ? 'tierno' : 'chico'), k = est + d.eye + d.hairC; if (CARAS[k]) return CARAS[k];
  const c = document.createElement('canvas'); c.width = c.height = 512; const x = c.getContext('2d'), ex = d.eye;
  x.scale(512 / 38, 512 / 38); x.translate(19, 49); x.lineCap = 'round';
  const E = (a, b, rx, ry, col, al = 1) => { x.globalAlpha = al; x.fillStyle = col; x.beginPath(); x.ellipse(a, b, rx, ry, 0, 0, 7); x.fill(); x.globalAlpha = 1; };
  const S = (p, col, w) => { x.strokeStyle = col; x.lineWidth = w; x.stroke(new Path2D(p)); }, F = (p, col) => { x.fillStyle = col; x.fill(new Path2D(p)); };
  for (const f of [-1, 1]) {
    const q = 7.2 * f;
    if (est === 'cool') {
      F(`M${q - 5.2} -30.5 Q${q} -33 ${q + 5.2} -30.5 L${q + 5} -24 Q${q} -21.5 ${q - 5} -24Z`, '#fff'); E(q + .6 * f, -27, 3.4, 3.9, ex); E(q + .6 * f, -27, 1.6, 2.3, oscuro(ex, .2)); E(q - .6 * f, -28.6, 1.1, 1.1, '#fff');
      S(`M${q - 5.8} -30.2 Q${q} -33.6 ${q + 5.8} -30.2`, TINTA, 2.2); S(`M${q - 4.5 * f} -35 L${q + 5.5 * f} -36.6`, oscuro(d.hairC, .4), 1.8);
    } else if (est === 'chico') {
      E(q, -27.5, 5, 6, '#fff'); E(q + .3 * f, -27, 4.2, 5.4, ex); F(`M${q - 4.2} -29 Q${q} -33.5 ${q + 4.2} -29 L${q + 4.2} -30.5 Q${q} -34.5 ${q - 4.2} -30.5Z`, oscuro(ex, .35)); E(q + .3 * f, -24, 2.8, 1.9, claro(ex, .4)); E(q + .3 * f, -27.3, 1.9, 2.6, oscuro(ex, .2)); E(q - 1.5 * f, -29.6, 1.7, 2, '#fff'); E(q + 1.6 * f, -24.6, .8, .8, '#fff');
      S(`M${q - 5.2} -31.5 Q${q} -35.8 ${q + 5.2} -31.5`, TINTA, 2); S(`M${q - 4} -36.6 Q${q} -38 ${q + 4} -36.6`, oscuro(d.hairC, .4), 1.4);
    } else {
      E(q, -27.5, 5.3, 6.6, '#fff'); E(q, -27, 4.6, 6, ex); F(`M${q - 4.6} -29 Q${q} -34 ${q + 4.6} -29 L${q + 4.6} -31 Q${q} -35 ${q - 4.6} -31Z`, oscuro(ex, .35)); E(q, -23.6, 3.4, 2.4, claro(ex, .45)); E(q, -27.4, 2, 2.8, oscuro(ex, .2)); E(q - 1.7 * f, -30, 1.9, 2.2, '#fff'); E(q + 1.8 * f, -24.3, 1, 1, '#fff');
      S(`M${q - 5.4} -31.8 Q${q} -37 ${q + 5.4} -31.8 M${q + 5.4 * f} -31.8 l${1.8 * f} -1.4`, TINTA, 1.8);
    }
    E(12 * f, -20.5, 3.3, 1.8, '#ff7b9c', .55);
  }
  S('M-2.4 -19.6 Q-1.2 -18.2 0 -19.4 Q1.2 -18.2 2.4 -19.6', '#8a3b4b', 1.1);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; return CARAS[k] = t;
}
const PARCHE = (() => { // Frente de la cabeza, donde se pega la cara
  const g = new THREE.SphereGeometry(1, 40, 28, 0, Math.PI, .35, 2.4), p = g.attributes.position, u = g.attributes.uv;
  for (let i = 0; i < p.count; i++) u.setXY(i, (p.getX(i) * 17.5 + 19) / 38, 1 - (19 - p.getY(i) * 16) / 38);
  return g;
})();

// Orilla del flequillo: [x, y] del dibujo original
const ORILLA = [[-17.5, -29], [-15, -41], [-12, -37.4], [-8.5, -43.4], [-4.5, -37.6], [-.5, -44], [3.5, -37.6], [7.5, -43.4], [11.5, -37], [14.5, -41], [17.5, -29]];
function melena(g, h, cy) { // Casco de pelo con picos al frente y brillo
  const N = 110, F = 12, R = [.418, .4, .4], brillo = new THREE.Color(claro(h, .5)), base = new THREE.Color(h), filas = [];
  const orilla = a => {
    if (Math.cos(a) <= 0) return -.24 + .03 * Math.cos(a * 14);
    const x = Math.sin(a) * 17.5; let i = 0; while (i < ORILLA.length - 2 && x > ORILLA[i + 1][0]) i++;
    const [x0, y0] = ORILLA[i], [x1, y1] = ORILLA[i + 1]; return -(y0 + (y1 - y0) * (x - x0) / (x1 - x0) + 30) * .0225;
  };
  for (let j = 0; j <= F + 1; j++) filas.push([...Array(N + 1)].map((_, i) => {
    const a = i / N * Math.PI * 2, ye = Math.max(-.95, Math.min(.98, orilla(a) / R[1])), fin = Math.acos(ye), t = Math.min(1, j / F) * fin, dentro = j > F, q = dentro ? .93 : 1, s = Math.sin(t), u = [Math.sin(a) * s, Math.cos(t), Math.cos(a) * s];
    const n = dentro ? [-u[0] * .4, -1, -u[2] * .4] : j === F ? [u[0], u[1] - .8, u[2]] : [u[0] / R[0], u[1] / R[1], u[2] / R[2]], l = Math.hypot(...n);
    return { p: [u[0] * R[0] * q, cy + u[1] * R[1] * q, u[2] * R[2] * q - .012], n: n.map(v => v / l), c: base };
  }));
  for (let j = 0; j <= F; j++) for (let i = 0; i < N; i++) { const A = filas[j][i], B = filas[j + 1][i], C = filas[j + 1][i + 1], D = filas[j][i + 1]; for (const T of [[A, B, C], [A, C, D]]) g.tri(T.map(v => v.p), T.map(v => v.n), T.map(v => v.c)); }
  g.liso(() => { // brillo curvo sobre el flequillo
    const K = 24, q = (i, f) => { const a = (i / K - .5) * 1.5, m = Math.sin(i / K * Math.PI) ** .5, t = .66 + f * .045 * m, s = Math.sin(t), u = [Math.sin(a) * s, Math.cos(t), Math.cos(a) * s]; return { p: [u[0] * R[0] * 1.008, cy + u[1] * R[1] * 1.008, u[2] * R[2] * 1.008 - .012], n: u, c: brillo }; };
    for (let i = 0; i < K; i++) for (const T of [[q(i, -1), q(i, 1), q(i + 1, 1)], [q(i, -1), q(i + 1, 1), q(i + 1, -1)]]) g.tri(T.map(v => v.p), T.map(v => v.n), T.map(v => v.c));
  });
}

function cabeza(d) {
  const g = new Figura(), Y = .34, h = d.hairC, hat = d.hat, tapa = !['no', 'lazo', 'gato', 'corona', 'flores', 'conejo'].includes(hat);
  g.add('sph', d.skin, [0, Y, 0], [.76, .72, .72]);
  melena(g, h, Y);
  if (!tapa) { g.add('cone', h, [.03, Y + .46, .04], [.09, .17, .07], [0, 0, -.55]); }
  const mechon = (x, y, z, sx, sy, sz, r = [0, 0, 0]) => g.add('sph', h, [x, Y + y, z], [sx, sy, sz], r);
  const trenza = s => { for (const [x, y, r] of [[.35, -.33, .2], [.38, -.49, .185], [.38, -.64, .17], [.37, -.78, .15]]) g.add('sph', h, [s * x, Y + y, -.04], r); g.add('sph', d.topC, [s * .37, Y - .87, -.04], .1); g.add('cone', h, [s * .37, Y - .95, -.04], [.12, .13, .12]); };
  const H = {
    corto() { },
    picos() { if (!tapa) for (const [x, y, z, rx, rz] of [[-.36, .16, .02, 0, 1.25], [-.27, .34, .04, 0, .7], [-.08, .45, .05, .1, .15], [.13, .43, .05, .1, -.35], [.3, .31, .04, 0, -.85], [.37, .12, .02, 0, -1.3], [-.14, .32, -.24, -.8, .4], [.14, .32, -.24, -.8, -.4], [0, .12, -.4, -1.4, 0]]) g.add('cone', h, [x, Y + y, z], [.24, .27, .2], [rx, 0, rz]); },
    bob() { g.add('soft', h, [0, Y - .16, -.13], [.84, .56, .5]); },
    largo() { g.add('soft', h, [0, Y - .36, -.2], [.82, .98, .34]); },
    ondas() { g.add('soft', h, [0, Y - .3, -.2], [.8, .8, .32]); for (const s of [-1, 1]) { mechon(s * .36, -.2, -.16, .3, .36, .3); mechon(s * .38, -.44, -.17, .32, .36, .3); mechon(s * .33, -.68, -.18, .34, .32, .3); } mechon(0, -.72, -.2, .5, .26, .3); },
    cola() { g.add('fat', d.topC, [0, Y + .3, -.3], [.17, .17, .17], [.8, 0, 0]); mechon(0, .36, -.42, .3, .3, .3); mechon(.03, .1, -.55, .32, .56, .28, [.15, 0, 0]); mechon(.05, -.22, -.56, .22, .46, .2, [-.1, 0, 0]); },
    coletas() { for (const s of [-1, 1]) { g.add('fat', d.topC, [s * .37, Y + .2, -.08], [.17, .17, .2], [0, Math.PI / 2, s * .7]); mechon(s * .5, .13, -.08, .28, .3, .26); mechon(s * .58, -.12, -.08, .26, .5, .24, [0, 0, s * .16]); mechon(s * .61, -.42, -.08, .18, .4, .17); } },
    trenza() { trenza(1); }, trenzas() { trenza(1); trenza(-1); },
    mono() { if (!tapa) { mechon(0, .5, -.04, .32, .3, .32); g.add('fat', d.topC, [0, Y + .385, -.03], [.2, .2, .2], [Math.PI / 2, 0, 0]); } },
    monos() { if (!tapa) for (const s of [-1, 1]) { mechon(s * .3, .4, -.03, .29, .29, .29); g.add('fat', d.topC, [s * .235, Y + .3, -.03], [.17, .17, .16], [Math.PI / 2, s * -.65, 0]); } },
    rizos() { for (let i = 0; i < 26; i++) { const a = i * 2.4, y = 1 - i / 15, r = Math.sqrt(Math.max(0, 1 - y * y)), x = Math.cos(a) * r, z = Math.sin(a) * r; if ((z > .3 && y < .7) || (tapa && y > .1)) continue; g.add('sph', h, [x * .42, Y + .02 + y * .38, z * .4 - .03], .27); } },
    afro() { mechon(0, tapa ? -.02 : .13, -.14, 1.12, tapa ? .74 : 1.02, .94); },
    salvaje() { H.picos(); for (const [x, y, r] of [[-.36, -.2, .5], [-.26, -.36, .25], [.26, -.36, -.25], [.36, -.2, -.5], [0, -.38, 0]]) g.add('cone', h, [x, Y + y, -.16], [.24, .36, .2], [Math.PI, 0, r]); },
  };
  (H[d.hair] || H.corto)();
  const c = d.hatC, c2 = oscuro(c, .72), S = {
    lazo() { for (const s of [-1, 1]) g.add('cone', c, [.24 + s * .12, Y + .36, .14], [.23, .22, .11], [0, 0, s * Math.PI / 2 - .3]); g.add('sph', c2, [.24, Y + .36, .15], .11); },
    flores() { for (let i = 0; i < 7; i++) { const a = (i - 3) * .42; g.add('leaf', ['#ff5fa2', '#ffd23f', '#ffffff', '#b39ddb', '#ff9f1c'][i % 5], [Math.sin(a) * .36, Y + .24 + Math.cos(a) * .08, Math.cos(a) * .32], .16); } },
    conejo() { for (const s of [-1, 1]) { g.add('sph', '#ffffff', [s * .16, Y + .6, -.02], [.19, .56, .12], [0, 0, s * -.14]); g.liso(() => g.add('sph', '#ffb3c6', [s * .16, Y + .6, .03], [.1, .4, .06], [0, 0, s * -.14])); } },
    gorra() { g.add('dome', c, [0, Y + .1, -.02], [.9, .78, .88]); g.add('cyl', c2, [0, Y + .13, .36], [.62, .035, .5], [.12, 0, 0]); g.add('sph', c2, [0, Y + .49, -.02], .08); },
    lana() { g.add('dome', c, [0, Y + .1, -.02], [.92, .88, .9]); g.add('fat', '#ffffff', [0, Y + .13, -.02], [.82, .8, .6], [Math.PI / 2, 0, 0]); g.add('sph', '#ffffff', [0, Y + .58, -.02], .22); },
    navidad() { g.add('cone', '#e63946', [.03, Y + .42, -.04], [.82, .68, .82], [-.1, 0, -.15]); g.add('sph', '#e63946', [.2, Y + .66, -.09], [.34, .16, .16], [0, 0, -.7]); g.add('fat', '#ffffff', [0, Y + .15, -.02], [.8, .78, .7], [Math.PI / 2, 0, 0]); g.add('sph', '#ffffff', [.33, Y + .53, -.09], .18); },
    gato() { for (const s of [-1, 1]) { g.add('cone', h, [s * .25, Y + .42, 0], [.27, .3, .14], [0, 0, s * -.35]); g.liso(() => g.add('cone', '#ffb3c6', [s * .25, Y + .41, .05], [.15, .19, .07], [0, 0, s * -.35])); } },
    vaquero() { g.add('cyl', '#9a6234', [0, Y + .2, -.02], [1.2, .04, 1.05]); for (const s of [-1, 1]) g.add('sph', '#9a6234', [s * .55, Y + .25, -.02], [.14, .12, .8]); g.add('soft', '#a86d3c', [0, Y + .38, -.02], [.7, .42, .7]); g.add('cyl', c, [0, Y + .25, -.02], [.74, .07, .74]); },
    pirata() { g.add('dome', '#2c2636', [0, Y + .1, -.04], [.92, .86, .88]); g.add('soft', '#2c2636', [0, Y + .32, .29], [1, .34, .1], [-.25, 0, 0]); g.add('soft', '#ffd23f', [0, Y + .48, .26], [.9, .045, .12], [-.25, 0, 0]); g.liso(() => { g.add('sph', '#ffffff', [0, Y + .34, .35], [.15, .14, .06]); for (const s of [-1, 1]) g.add('soft', '#ffffff', [0, Y + .26, .355], [.24, .035, .04], [0, 0, s * .45]); }); },
    mago() { g.add('cyl', c2, [0, Y + .2, -.02], [1.15, .04, 1.1]); g.add('cone', c, [0, Y + .6, -.05], [.8, .85, .8], [-.12, 0, 0]); for (const [x, y, z] of [[.1, .44, .3], [-.13, .57, .21], [.04, .74, .12]]) g.liso(() => g.add('star', '#ffd23f', [x, Y + y, z], [.14, .14, .1], [-.4, x, .2])); },
    corona() { g.add('cyl', '#ffd23f', [0, Y + .4, -.02], [.5, .13, .5]); for (let i = 0; i < 6; i++) { const a = i * Math.PI / 3; g.add('cone', '#ffd23f', [Math.sin(a) * .2, Y + .52, Math.cos(a) * .2 - .02], [.16, .2, .1], [0, a, 0]); g.liso(() => g.add('sph', c, [Math.sin(a) * .25, Y + .4, Math.cos(a) * .25 - .02], .07)); } },
    astro() { g.add('fat', '#f2f4f8', [0, Y - .32, 0], [.72, .72, .6], [Math.PI / 2, 0, 0]); g.add('ring', '#f2f4f8', [0, Y + .02, .12], [1.08, 1.05, 1.5]); g.add('dome', '#f2f4f8', [0, Y + .02, .1], [1.1, 1.16, 1.08], [-Math.PI / 2, 0, 0]); for (const s of [-1, 1]) g.add('cyl', c, [s * .55, Y, .02], [.22, .1, .22], [0, 0, Math.PI / 2]); },
  };
  S[hat]?.();
  if (d.acc === 'gafas') g.liso(() => { for (const s of [-1, 1]) { g.add('ring', d.accC, [s * .155, Y - .05, .4], [.29, .3, .24], [0, s * .3, 0]); g.add('soft', d.accC, [s * .335, Y - .02, .22], [.03, .03, .34], [0, s * -.36, 0]); } g.add('soft', d.accC, [0, Y - .04, .425], [.06, .03, .03]); });
  if (d.acc === 'audifonos') { g.add('arch', TINTA, [0, Y, -.02], [.94, .98, .8]); for (const s of [-1, 1]) g.add('soft', d.accC, [s * .45, Y - .04, -.02], [.15, .28, .24]); }
  const m = dibujo(g), cara = new THREE.Mesh(PARCHE, new THREE.MeshToonMaterial({ map: texturaCara(d), transparent: true, depthWrite: false, gradientMap: tonos, polygonOffset: true, polygonOffsetFactor: -2 }));
  cara.scale.set(.383, .363, .363); cara.position.y = Y; cara.userData.cara = true; m.add(cara); return m;
}

const VESTIDOS = ['vestido', 'princesa', 'hada'];
function torso(d) {
  const g = new Figura(), c = d.topC, c2 = oscuro(c), b = d.botC, blanco = c === '#ffffff' ? '#ff5a5f' : '#ffffff', ves = VESTIDOS.includes(d.top), bot = ves ? 'no' : d.bot;
  const perlas = (y, rx, rz, n = 22, col = '#ffffff', r = .062) => { const w = g.w; g.w = .006; for (let i = 0; i < n; i++) { const a = i / n * Math.PI * 2; g.add('leaf', col, [Math.sin(a) * rx, y, Math.cos(a) * rz], r); } g.w = w; };
  const mono = (x, y, z, col, s = 1) => { for (const q of [-1, 1]) g.add('cone', col, [x + q * .055 * s, y, z], [.1 * s, .11 * s, .06 * s], [0, 0, q * Math.PI / 2]); g.add('sph', oscuro(col), [x, y, z + .015], .05 * s); };
  g.add('cyl', d.skin, [0, .87, 0], [.17, .12, .17]);
  g.add('soft', d.top === 'astro' ? '#f2f4f8' : c, [0, .65, 0], [.47, .46, .32]);
  g.liso(() => {
    if (d.top === 'rayas') for (const y of [.56, .72]) g.add('soft', c === TINTA ? '#ffffff' : TINTA, [0, y, 0], [.479, .07, .328]);
    if (d.top === 'futbol') { g.add('soft', blanco, [0, .66, .16], [.1, .22, .02], [0, 0, -.1]); g.add('soft', blanco, [0, .83, 0], [.34, .06, .31]); g.add('soft', blanco, [-.02, .755, .16], [.1, .04, .02], [0, 0, .5]); }
  });
  if (d.top === 'camiseta') g.liso(() => g.add('star', blanco, [0, .67, .16], [.2, .2, .1]));
  if (d.top === 'sudadera') { g.add('fat', c2, [0, .84, -.05], [.36, .34, .5], [Math.PI / 2 + .2, 0, 0]); g.add('soft', c2, [0, .56, .155], [.27, .14, .04]); for (const s of [-1, 1]) g.liso(() => g.add('cyl', '#ffffff', [s * .05, .74, .172], [.018, .13, .018])); }
  if (d.top === 'chaqueta') { g.liso(() => g.add('soft', '#ffffff', [0, .66, .152], [.13, .41, .03])); for (const s of [-1, 1]) g.add('soft', c2, [s * .09, .79, .155], [.07, .15, .04], [0, 0, s * .4]); g.add('soft', c2, [0, .45, 0], [.49, .07, .34]); }
  if (d.top === 'heroe') { g.add('cyl', '#ffd23f', [0, .69, .16], [.24, .02, .24], [Math.PI / 2, 0, 0]); g.liso(() => g.add('star', c2, [0, .69, .175], [.18, .18, .1])); g.add('soft', '#ffd23f', [0, .46, 0], [.49, .07, .34]); }
  if (d.top === 'gala') { g.liso(() => g.add('soft', '#ffffff', [0, .67, .152], [.17, .38, .03])); mono(0, .8, .18, c2); g.liso(() => { for (const y of [.6, .7]) g.add('sph', '#ffd23f', [0, y, .175], .035); }); g.add('soft', '#ffd23f', [0, .47, 0], [.485, .04, .335]); }
  if (d.top === 'astro') { g.add('soft', c, [0, .67, .155], [.24, .16, .05]); g.liso(() => { g.add('sph', '#ffd23f', [-.06, .69, .185], .04); g.add('sph', '#38b000', [.05, .69, .185], .04); }); g.add('soft', '#d5dae4', [0, .66, -.23], [.36, .42, .18]); g.add('soft', c, [0, .47, 0], [.485, .05, .335]); }
  if (ves) {
    const a = d.accC;
    if (d.top === 'vestido') { g.add('skirt', c, [0, .36, 0], [.84, .32, .74]); perlas(.2, .42, .37); }
    if (d.top === 'princesa') { g.add('dome', c, [0, .15, 0], [1.02, .78, .92]); perlas(.16, .505, .455, 26); perlas(.33, .44, .4, 9, claro(c, .5), .085); }
    if (d.top === 'hada') { for (let i = 0; i < 12; i++) { const q = i * .5236, l = i % 2; g.add('cone', l ? claro(c, .45) : c, [Math.sin(q) * .26, .33, Math.cos(q) * .23], [.26, .42, .12], [Math.PI - .55, q, 0, 'YXZ']); } perlas(.47, .24, .17, 12, '#ff9ccf'); }
    g.add('soft', a, [0, .48, 0], [.485, .07, .335]); mono(d.top === 'princesa' ? 0 : .13, .48, .19, a, 1.3);
    g.liso(() => { for (const [x, y] of [[-.12, .7], [.1, .62], [.03, .76]]) g.add('sph', '#fffbe0', [x, y, .16], [.03, .03, .02]); });
  } else {
    g.add('soft', bot === 'astro' ? '#f2f4f8' : bot === 'pirata' ? '#3a3550' : b, [0, .43, 0], [.44, .16, .31]);
    if (bot === 'falda') { g.add('skirt', b, [0, .36, 0], [.78, .25, .68]); perlas(.235, .39, .34); g.liso(() => { for (let i = 0; i < 12; i++) { const a = i / 12 * 6.283; g.add('soft', oscuro(b, .8), [Math.sin(a) * .315, .36, Math.cos(a) * .275], [.014, .23, .03], [-.32, a, 0]); } }); }
    if (bot === 'tutu') { for (let i = 0; i < 3; i++) g.add('skirt', i % 2 ? claro(b, .55) : b, [0, .43 - i * .045, 0], [.86 + i * .1, .12, .8 + i * .1]); }
    if (bot === 'pirata') g.add('soft', b, [0, .47, 0], [.485, .09, .34]);
  }
  if (d.acc === 'bufanda') { g.add('fat', d.accC, [0, .85, .01], [.34, .32, .55], [Math.PI / 2, 0, 0]); g.add('soft', d.accC, [.11, .71, .19], [.11, .28, .05], [-.05, 0, .1]); }
  if (d.acc === 'mochila') { g.add('soft', d.accC, [0, .65, -.26], [.38, .44, .22]); g.add('soft', oscuro(d.accC), [0, .57, -.38], [.27, .2, .07]); for (const s of [-1, 1]) g.add('soft', oscuro(d.accC), [s * .14, .7, .152], [.055, .34, .035]); }
  if (d.acc === 'capa') { g.add('soft', d.accC, [0, .5, -.25], [.6, .74, .05], [.16, 0, 0]); g.add('fat', '#ffd23f', [0, .86, 0], [.3, .28, .35], [Math.PI / 2, 0, 0]); }
  if (d.acc === 'alas') for (const s of [-1, 1]) { g.add('sph', claro(d.accC, .45), [s * .4, .9, -.26], [.66, .42, .04], [0, s * .35, s * .55]); g.liso(() => g.add('sph', '#ffffff', [s * .4, .9, -.265], [.42, .24, .06], [0, s * .35, s * .55])); g.add('sph', d.accC, [s * .31, .54, -.25], [.44, .28, .04], [0, s * .35, s * -.45]); }
  const m = dibujo(g); m.position.y = -.08; return m;
}
function brazo(d, s) {
  const g = new Figura(), larga = ['sudadera', 'chaqueta', 'heroe', 'gala', 'astro'].includes(d.top), c = d.top === 'astro' ? '#f2f4f8' : d.topC, globo = ['princesa', 'vestido'].includes(d.top);
  g.add('sph', d.skin, [0, -.19, 0], [.115, .38, .115]);
  g.add('sph', d.skin, [0, -.36, .01], .135);
  if (globo) g.add('sph', c, [s * .015, -.04, 0], [.23, .2, .22]); else g.add('sph', c, [0, larga ? -.15 : -.05, 0], [.17, larga ? .38 : .23, .17]);
  if (d.top === 'astro' || d.top === 'gala') g.add('cyl', d.topC, [0, -.28, 0], [.155, .05, .155]);
  return dibujo(g);
}
function pierna(d) {
  const g = new Figura(), b = d.botC, z = d.shoeC, bot = VESTIDOS.includes(d.top) ? 'no' : d.bot, largo = ['pantalon', 'bolsillos', 'pirata', 'astro'].includes(bot), c = bot === 'astro' ? '#f2f4f8' : bot === 'pirata' ? '#3a3550' : b;
  g.add('cyl', d.skin, [0, -.18, 0], [.125, .34, .125]);
  if (largo) g.add('cyl', c, [0, bot === 'pirata' ? -.12 : -.16, 0], [.19, bot === 'pirata' ? .24 : .31, .19]);
  if (bot === 'short') g.add('cyl', b, [0, -.07, 0], [.2, .17, .2]);
  if (bot === 'bolsillos') g.add('soft', oscuro(b), [0, -.14, .02], [.215, .1, .13]);
  if (bot === 'astro') g.add('cyl', b, [0, -.24, 0], [.2, .04, .2]);
  const y = -.35;
  if (d.shoe === 'tenis') { g.add('soft', z, [0, y, .04], [.19, .14, .29]); g.liso(() => g.add('soft', '#ffffff', [0, y - .045, .04], [.2, .045, .3])); }
  if (d.shoe === 'sandalias') { g.add('soft', d.skin, [0, y, .04], [.15, .1, .25]); g.add('soft', z, [0, y - .045, .04], [.19, .04, .29]); g.add('soft', z, [0, y + .02, .07], [.17, .07, .05]); }
  if (d.shoe === 'botas') { g.add('soft', z, [0, y, .04], [.2, .15, .29]); g.add('cyl', z, [0, y + .12, 0], [.21, .2, .21]); g.add('cyl', '#fffaf0', [0, y + .21, 0], [.24, .06, .24]); }
  if (d.shoe === 'conejo') { g.add('soft', z, [0, y, .05], [.21, .16, .31]); for (const s of [-1, 1]) { g.add('sph', z, [s * .045, y + .13, .07], [.05, .16, .04], [-.3, 0, s * -.2]); g.liso(() => g.add('sph', TINTA, [s * .045, y + .03, .197], .028)); } g.liso(() => g.add('sph', '#ff5fa2', [0, y, .207], .032)); }
  if (d.shoe === 'patines') { g.add('soft', z, [0, y + .03, .03], [.18, .17, .27]); g.add('cyl', '#ffffff', [0, y + .13, 0], [.19, .06, .19]); for (const p of [-.07, .03, .13]) g.add('cyl', '#ffd23f', [0, y - .05, p], [.08, .06, .08], [0, 0, Math.PI / 2]); }
  const m = dibujo(g); m.scale.y = .81; return m;
}

function crearMuneco(d) {
  const root = new THREE.Group(), cuerpo = new THREE.Group(), P = {};
  root.add(cuerpo); cuerpo.add(torso(d));
  const put = (k, m, x, y) => { m.position.set(x, y, 0); cuerpo.add(m); P[k] = m; };
  put('cab', cabeza(d), 0, .8);
  put('bi', brazo(d, -1), -.265, .73); put('bd', brazo(d, 1), .265, .73);
  put('pi', pierna(d), -.115, .34); put('pd', pierna(d), .115, .34);
  root.userData = { P, cuerpo }; return root;
}
function soltarMuneco(o) { o.traverse(m => { if (m.userData.cara) m.material.dispose(); else m.geometry?.dispose(); }); o.removeFromParent(); }

// Posiciones para camuflarse: [id, nombre, alto aproximado]
const POSES = [['pie', 'De pie', 1.6], ['bolita', 'Bolita', .8], ['sentado', 'Sentado', 1.15], ['acostado', 'Acostado', .5], ['estrella', 'Estrella', 1.5], ['arriba', 'Brazos arriba', 1.7], ['cabeza', 'De cabeza', 1.6]];
const altoDe = e => (e.agachado || e.pose === 'agachado' ? 1.1 : POSES.find(p => p[0] === e.pose)?.[2] || 1.6) * (e.talla || 1);
// pose: null (normal), 'contar', 'fiesta', 'saluda', 'agachado', 'miedo'
function animarMuneco(o, t, vel, pose) {
  const { P, cuerpo } = o.userData, k = Math.min(1, vel / 4), w = Math.sin(t * 11) * .95 * k, idle = Math.sin(t * 2.2);
  cuerpo.position.y = Math.abs(Math.sin(t * 11)) * .14 * k + (1 - k) * (.018 + Math.sin(t * 3.5) * .018); // rebote como en Estrella de la moda
  cuerpo.rotation.x = .12 * k; cuerpo.scale.setScalar(1);
  cuerpo.position.z = 0; cuerpo.rotation.z = 0; P.pi.rotation.set(w, 0, 0); P.pd.rotation.set(-w, 0, 0);
  P.bi.rotation.set(-w, 0, -.24 - idle * .02); P.bd.rotation.set(w, 0, .24 + idle * .02);
  P.cab.rotation.set(idle * .025, 0, 0);
  if (pose === 'contar') { P.bi.rotation.set(-2.35, 0, .45); P.bd.rotation.set(-2.35, 0, -.45); P.cab.rotation.x = .2; }
  if (pose === 'saluda') { P.bd.rotation.set(0, 0, 2.5 + Math.sin(t * 7) * .3); P.cab.rotation.z = Math.sin(t * 1.7) * .06; }
  if (pose === 'fiesta') { cuerpo.position.y = Math.abs(Math.sin(t * 6)) * .28; P.bi.rotation.set(0, 0, -2.6); P.bd.rotation.set(0, 0, 2.6); }
  if (vel < .3 && POSES.some(p => p[0] === pose)) {
    const br = (x, z) => { P.bi.rotation.set(x, 0, -z); P.bd.rotation.set(x, 0, z); }, pr = (x, z = 0) => { P.pi.rotation.set(x, 0, -z); P.pd.rotation.set(x, 0, z); };
    cuerpo.position.y = 0; P.cab.rotation.set(0, 0, 0); br(0, .2);
    if (pose === 'bolita') { cuerpo.position.y = -.2; cuerpo.rotation.x = .45; pr(-2, .12); br(-1.5, -.1); P.cab.rotation.x = .35; }
    if (pose === 'sentado') { cuerpo.position.y = -.24; pr(-1.5, .18); br(-.5, .25); }
    if (pose === 'acostado') { cuerpo.rotation.x = -Math.PI / 2; cuerpo.position.set(0, .3, .8); br(0, .35); }
    if (pose === 'estrella') { br(0, 1.65); pr(0, .5); cuerpo.position.y = -.03; }
    if (pose === 'arriba') br(0, 2.75);
    if (pose === 'cabeza') { cuerpo.rotation.z = Math.PI; cuerpo.position.y = 1.62; br(0, 2.6); pr(0, .25); }
  }
  if (pose === 'agachado') { cuerpo.scale.y = .72; P.bi.rotation.x = P.bd.rotation.x = -1; }
}

// Pinta un objeto entero mezclando sus colores con uno solo; color null lo devuelve a la normalidad.
function pintar(o, color) {
  const k = color && new THREE.Color(color);
  o.traverse(m => {
    if (m.userData.linea) { m.visible = !k; return; } if (m.userData.cara) { m.material.opacity = k ? .28 : 1; return; }
    const a = m.geometry?.attributes.color; if (!a) return; m.userData.pin = null;
    const orig = m.userData.orig ||= a.array.slice(), v = k && [k.r, k.g, k.b];
    for (let i = 0; i < orig.length; i++) a.array[i] = k ? orig[i] * .1 + v[i % 3] * .9 : orig[i];
    a.needsUpdate = true;
  });
}

// Pincel: colorea los triángulos cercanos a un punto. "lista" guarda los colores usados.
function pincelar(o, punto, color, radio, lista, toque) { // con "toque" llena toda la zona del mismo color original
  radio /= o.scale.x; const T = toque && (toque.object.userData.orig || toque.object.geometry.attributes.color.array), t0 = toque && toque.faceIndex * 9;
  const igual = j => Math.abs(T[j] - T[t0]) + Math.abs(T[j + 1] - T[t0 + 1]) + Math.abs(T[j + 2] - T[t0 + 2]) < .004;
  let i = lista.indexOf(color); if (i < 0) i = lista.push(color) - 1;
  const k = new THREE.Color(color), l = new THREE.Vector3();
  o.traverse(m => {
    const a = m.geometry?.attributes.color; if (!a || m.userData.linea || (toque && m !== toque.object)) return;
    const orig = m.userData.orig ||= a.array.slice(), n = a.count / 3, pin = m.userData.pin ||= new Uint16Array(n), P = m.geometry.attributes.position.array; let cambio = false;
    m.worldToLocal(l.copy(punto));
    for (let t = 0; t < n; t++) {
      const j = t * 9, d = Math.hypot((P[j] + P[j + 3] + P[j + 6]) / 3 - l.x, (P[j + 1] + P[j + 4] + P[j + 7]) / 3 - l.y, (P[j + 2] + P[j + 5] + P[j + 8]) / 3 - l.z);
      if (toque ? !igual(j) : d > radio && !(Math.hypot(P[j] - l.x, P[j + 1] - l.y, P[j + 2] - l.z) < radio * .5)) continue;
      pin[t] = i + 1; cambio = true;
      for (let v = 0; v < 9; v++) a.array[j + v] = orig[j + v] * .1 + [k.r, k.g, k.b][v % 3] * .9;
    }
    if (cambio) a.needsUpdate = true;
  });
}
// Cuánto cuerpo lleva cada color: { total, usos: [color -> superficie] }
function contarPintura(o, lista) {
  const usos = new Array(lista.length).fill(0); let total = 0;
  o.traverse(m => {
    const p = m.geometry?.attributes.position?.array; if (!p || !m.geometry.attributes.color || m.userData.linea) return;
    const A = m.userData.area ||= Float32Array.from({ length: p.length / 9 }, (_, t) => { const j = t * 9, a = p[j + 3] - p[j], b = p[j + 4] - p[j + 1], c = p[j + 5] - p[j + 2], d = p[j + 6] - p[j], e = p[j + 7] - p[j + 1], f = p[j + 8] - p[j + 2]; return Math.hypot(b * f - c * e, c * d - a * f, a * e - b * d); });
    const pin = m.userData.pin; for (let t = 0; t < A.length; t++) { total += A[t]; if (pin?.[t]) usos[pin[t] - 1] += A[t]; }
  });
  return { total, usos };
}
