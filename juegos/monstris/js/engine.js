/*
 * Monstris — motor del juego (lógica pura, sin DOM).
 * Funciona en el navegador (window.MonstrisEngine) y en Node (require).
 */
(function (root, factory) {
  const api = factory();
  if (typeof module === 'object' && module.exports) module.exports = api;
  else root.MonstrisEngine = api;
})(typeof self !== 'undefined' ? self : this, function () {
  'use strict';

  const COLS = 10;
  const ROWS = 22; // 20 visibles + 2 ocultas arriba
  const HIDDEN = 2;
  const LOCK_DELAY = 0.5; // segundos
  const MAX_LOCK_RESETS = 15;
  const CLEAR_TIME = 0.3; // duración de la animación de línea

  // Cada pieza es un monstruo. `face` es el bloque donde va la cara.
  const PIECES = {
    I: { n: 4, cells: [[0, 1], [1, 1], [2, 1], [3, 1]], face: 1 },
    O: { n: 2, cells: [[0, 0], [1, 0], [0, 1], [1, 1]], face: 1 },
    T: { n: 3, cells: [[1, 0], [0, 1], [1, 1], [2, 1]], face: 2 },
    S: { n: 3, cells: [[1, 0], [2, 0], [0, 1], [1, 1]], face: 1 },
    Z: { n: 3, cells: [[0, 0], [1, 0], [1, 1], [2, 1]], face: 1 },
    J: { n: 3, cells: [[0, 0], [0, 1], [1, 1], [2, 1]], face: 0 },
    L: { n: 3, cells: [[2, 0], [0, 1], [1, 1], [2, 1]], face: 0 }
  };
  const TYPES = ['I', 'O', 'T', 'S', 'Z', 'J', 'L'];

  // Rotación horaria dentro de la caja n×n (coincide con SRS).
  function rotateCells(cells, n, times) {
    let c = cells.map((p) => p.slice());
    for (let r = 0; r < times; r++) c = c.map(([x, y]) => [n - 1 - y, x]);
    return c;
  }
  const SHAPES = {};
  for (const t of TYPES) {
    SHAPES[t] = [0, 1, 2, 3].map((r) => rotateCells(PIECES[t].cells, PIECES[t].n, r));
  }

  // Tablas de "wall kicks" SRS (con y hacia arriba, como en la guía oficial).
  const KICKS_JLSTZ = {
    '0>1': [[0, 0], [-1, 0], [-1, 1], [0, -2], [-1, -2]],
    '1>0': [[0, 0], [1, 0], [1, -1], [0, 2], [1, 2]],
    '1>2': [[0, 0], [1, 0], [1, -1], [0, 2], [1, 2]],
    '2>1': [[0, 0], [-1, 0], [-1, 1], [0, -2], [-1, -2]],
    '2>3': [[0, 0], [1, 0], [1, 1], [0, -2], [1, -2]],
    '3>2': [[0, 0], [-1, 0], [-1, -1], [0, 2], [-1, 2]],
    '3>0': [[0, 0], [-1, 0], [-1, -1], [0, 2], [-1, 2]],
    '0>3': [[0, 0], [1, 0], [1, 1], [0, -2], [1, -2]]
  };
  const KICKS_I = {
    '0>1': [[0, 0], [-2, 0], [1, 0], [-2, -1], [1, 2]],
    '1>0': [[0, 0], [2, 0], [-1, 0], [2, 1], [-1, -2]],
    '1>2': [[0, 0], [-1, 0], [2, 0], [-1, 2], [2, -1]],
    '2>1': [[0, 0], [1, 0], [-2, 0], [1, -2], [-2, 1]],
    '2>3': [[0, 0], [2, 0], [-1, 0], [2, 1], [-1, -2]],
    '3>2': [[0, 0], [-2, 0], [1, 0], [-2, -1], [1, 2]],
    '3>0': [[0, 0], [1, 0], [-2, 0], [1, -2], [-2, 1]],
    '0>3': [[0, 0], [-1, 0], [2, 0], [-1, 2], [2, -1]]
  };

  const LINE_POINTS = [0, 100, 300, 500, 800];

  class Game {
    constructor(opts) {
      opts = opts || {};
      this.rng = opts.rng || Math.random;
      this.listeners = [];
      this.reset();
    }

    on(fn) { this.listeners.push(fn); }

    emit(type, data) {
      const ev = Object.assign({ type: type }, data || {});
      for (const fn of this.listeners) fn(ev);
    }

    reset() {
      this.board = Array.from({ length: ROWS }, () => Array(COLS).fill(null));
      this.bag = [];
      this.queue = [];
      this.refill();
      this.hold = null;
      this.canHold = true;
      this.score = 0;
      this.lines = 0;
      this.level = 1;
      this.combo = -1;
      this.over = false;
      this.paused = false;
      this.clearing = null;
      this.counts = { I: 0, O: 0, T: 0, S: 0, Z: 0, J: 0, L: 0 };
      this.piecesPlaced = 0;
      this.spawn();
    }

    refill() {
      while (this.queue.length < 7) {
        if (!this.bag.length) {
          this.bag = TYPES.slice();
          for (let i = this.bag.length - 1; i > 0; i--) {
            const j = Math.floor(this.rng() * (i + 1));
            const tmp = this.bag[i]; this.bag[i] = this.bag[j]; this.bag[j] = tmp;
          }
        }
        this.queue.push(this.bag.pop());
      }
    }

    spawn(type) {
      if (!type) type = this.queue.shift();
      this.refill();
      this.active = { type: type, rot: 0, x: type === 'O' ? 4 : 3, y: 0 };
      this.gravityTimer = 0;
      this.lockTimer = 0;
      this.lockResets = 0;
      if (this.collides(this.active)) {
        this.over = true;
        this.emit('gameover', { score: this.score });
      }
    }

    cells(p) {
      const face = PIECES[p.type].face;
      return SHAPES[p.type][p.rot].map(([x, y], i) => ({ x: p.x + x, y: p.y + y, face: i === face }));
    }

    collides(p) {
      return this.cells(p).some((c) =>
        c.x < 0 || c.x >= COLS || c.y >= ROWS || (c.y >= 0 && this.board[c.y][c.x]));
    }

    onGround() {
      return this.collides(Object.assign({}, this.active, { y: this.active.y + 1 }));
    }

    busy() { return this.over || this.paused || !!this.clearing; }

    tryMove(dx, dy) {
      const p = Object.assign({}, this.active, { x: this.active.x + dx, y: this.active.y + dy });
      if (this.collides(p)) return false;
      this.active = p;
      return true;
    }

    afterShift() {
      if (this.onGround() && this.lockResets < MAX_LOCK_RESETS) {
        this.lockTimer = 0;
        this.lockResets++;
      }
    }

    move(dx) {
      if (this.busy()) return false;
      if (this.tryMove(dx, 0)) {
        this.afterShift();
        this.emit('move', { dx: dx });
        return true;
      }
      return false;
    }

    rotate(dir) {
      if (this.busy()) return false;
      const a = this.active;
      const to = (a.rot + dir + 4) % 4;
      const kicks = a.type === 'O' ? [[0, 0]] : (a.type === 'I' ? KICKS_I : KICKS_JLSTZ)[a.rot + '>' + to];
      for (const [kx, ky] of kicks) {
        const p = Object.assign({}, a, { rot: to, x: a.x + kx, y: a.y - ky });
        if (!this.collides(p)) {
          this.active = p;
          this.afterShift();
          this.emit('rotate', { dir: dir });
          return true;
        }
      }
      return false;
    }

    softDrop() {
      if (this.busy()) return false;
      if (this.tryMove(0, 1)) {
        this.score += 1;
        this.gravityTimer = 0;
        return true;
      }
      return false;
    }

    hardDrop() {
      if (this.busy()) return 0;
      let d = 0;
      while (this.tryMove(0, 1)) d++;
      this.score += 2 * d;
      this.emit('harddrop', { distance: d });
      this.lock();
      return d;
    }

    ghost() {
      const p = Object.assign({}, this.active);
      while (!this.collides(Object.assign({}, p, { y: p.y + 1 }))) p.y++;
      return p;
    }

    holdPiece() {
      if (this.busy() || !this.canHold) return false;
      const t = this.active.type;
      const prev = this.hold;
      this.hold = t;
      this.spawn(prev || undefined);
      this.canHold = false;
      this.emit('hold', { type: t });
      return true;
    }

    lock() {
      const type = this.active.type;
      const cells = this.cells(this.active);
      for (const c of cells) {
        if (c.y >= 0) this.board[c.y][c.x] = { type: type, face: c.face };
      }
      // Bloqueo totalmente fuera del área visible = fin de partida.
      if (cells.every((c) => c.y < HIDDEN)) {
        this.over = true;
        this.emit('gameover', { score: this.score });
        return;
      }
      this.piecesPlaced++;
      const full = [];
      for (let y = 0; y < ROWS; y++) {
        if (this.board[y].every(Boolean)) full.push(y);
      }
      if (full.length) {
        this.combo++;
        const base = LINE_POINTS[full.length] * this.level;
        const bonus = this.combo > 0 ? 50 * this.combo * this.level : 0;
        this.score += base + bonus;
        const caught = {};
        for (const y of full) {
          for (const cell of this.board[y]) {
            if (cell.face) {
              this.counts[cell.type]++;
              caught[cell.type] = (caught[cell.type] || 0) + 1;
            }
          }
        }
        this.clearing = { rows: full, t: 0 };
        this.emit('clear', { lines: full.length, rows: full, monster: type, combo: this.combo, points: base + bonus, caught: caught });
      } else {
        this.combo = -1;
        this.emit('lock', { type: type });
        this.canHold = true;
        this.spawn();
      }
    }

    finishClear() {
      const rows = this.clearing.rows;
      this.board = this.board.filter((_, y) => rows.indexOf(y) === -1);
      while (this.board.length < ROWS) this.board.unshift(Array(COLS).fill(null));
      const prevLevel = this.level;
      this.lines += rows.length;
      this.level = Math.floor(this.lines / 10) + 1;
      this.clearing = null;
      if (this.level > prevLevel) this.emit('levelup', { level: this.level });
      this.canHold = true;
      this.spawn();
    }

    // Segundos por fila (curva de la guía oficial).
    gravityInterval() {
      const l = Math.min(this.level, 20);
      return Math.pow(0.8 - (l - 1) * 0.007, l - 1);
    }

    togglePause(force) {
      if (this.over) return this.paused;
      this.paused = typeof force === 'boolean' ? force : !this.paused;
      this.emit(this.paused ? 'pause' : 'resume');
      return this.paused;
    }

    tick(dt) {
      if (this.over || this.paused) return;
      if (this.clearing) {
        this.clearing.t += dt;
        if (this.clearing.t >= CLEAR_TIME) this.finishClear();
        return;
      }
      if (this.onGround()) {
        this.gravityTimer = 0;
        this.lockTimer += dt;
        if (this.lockTimer >= LOCK_DELAY) this.lock();
        return;
      }
      this.gravityTimer += dt;
      const g = this.gravityInterval();
      while (this.gravityTimer >= g) {
        this.gravityTimer -= g;
        if (!this.tryMove(0, 1)) break;
      }
    }
  }

  return { Game, PIECES, SHAPES, TYPES, COLS, ROWS, HIDDEN, CLEAR_TIME, LOCK_DELAY };
});
