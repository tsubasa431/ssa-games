/* Monstris — dibujo, controles, sonido y estado de la interfaz. */
(function () {
  'use strict';

  const { Game, SHAPES, PIECES, TYPES, COLS, ROWS, HIDDEN, CLEAR_TIME } = window.MonstrisEngine;
  const VISIBLE = ROWS - HIDDEN;

  // ---------- Monstruos ----------
  const MONSTERS = {
    I: { name: 'Gusano', the: 'El Gusano', verb: 'se zampó', bg: '#3fc9b4', dk: '#23897a', lt: '#86e6d6', eyes: 2, fangs: false },
    O: { name: 'Glotón', the: 'El Glotón', verb: 'devoró', bg: '#f5a13c', dk: '#b8681a', lt: '#ffc98a', eyes: 2, fangs: true },
    T: { name: 'Pulpo', the: 'El Pulpo', verb: 'atrapó', bg: '#a57cf5', dk: '#6c45c2', lt: '#cdb6ff', eyes: 1, fangs: false },
    S: { name: 'Baba', the: 'La Baba', verb: 'se tragó', bg: '#7fd65a', dk: '#4b9a30', lt: '#b6ef9d', eyes: 2, fangs: false },
    Z: { name: 'Diablillo', the: 'El Diablillo', verb: 'quemó', bg: '#f2615a', dk: '#b23530', lt: '#ff9f99', eyes: 2, fangs: true },
    J: { name: 'Espectro', the: 'El Espectro', verb: 'hizo desaparecer', bg: '#4e8cf5', dk: '#2b5bb8', lt: '#93baff', eyes: 1, fangs: false },
    L: { name: 'Momia', the: 'La Momia', verb: 'envolvió', bg: '#f2d04a', dk: '#b39420', lt: '#fbe795', eyes: 2, fangs: false }
  };
  const INK = '#140f20';

  // ---------- Almacenamiento seguro ----------
  const store = {
    get(k, d) { try { const v = localStorage.getItem('monstris:' + k); return v === null ? d : JSON.parse(v); } catch (e) { return d; } },
    set(k, v) { try { localStorage.setItem('monstris:' + k, JSON.stringify(v)); } catch (e) { /* sin almacenamiento */ } }
  };

  // ---------- Sonido (WebAudio, sin archivos) ----------
  const sound = {
    ctx: null,
    muted: store.get('muted', false),
    ensure() {
      if (this.ctx) return;
      const AC = window.AudioContext || window.webkitAudioContext;
      if (AC) this.ctx = new AC();
    },
    beep(freq, dur, type, vol, slide) {
      if (this.muted || !this.ctx) return;
      const t = this.ctx.currentTime;
      const o = this.ctx.createOscillator();
      const g = this.ctx.createGain();
      o.type = type || 'square';
      o.frequency.setValueAtTime(freq, t);
      if (slide) o.frequency.exponentialRampToValueAtTime(slide, t + dur);
      g.gain.setValueAtTime(vol || 0.05, t);
      g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
      o.connect(g).connect(this.ctx.destination);
      o.start(t);
      o.stop(t + dur);
    },
    play(name, n) {
      switch (name) {
        case 'move': this.beep(220, 0.04, 'square', 0.025); break;
        case 'rotate': this.beep(440, 0.06, 'triangle', 0.05, 520); break;
        case 'drop': this.beep(140, 0.12, 'sawtooth', 0.05, 60); break;
        case 'lock': this.beep(110, 0.06, 'square', 0.035); break;
        case 'hold': this.beep(330, 0.08, 'triangle', 0.05, 250); break;
        case 'clear': {
          const notes = [523, 659, 784, 1047];
          for (let i = 0; i < n; i++) setTimeout(() => this.beep(notes[i], 0.12, 'square', 0.05), i * 70);
          break;
        }
        case 'level': [392, 523, 659, 784].forEach((f, i) => setTimeout(() => this.beep(f, 0.12, 'triangle', 0.06), i * 90)); break;
        case 'over': [392, 330, 262, 196].forEach((f, i) => setTimeout(() => this.beep(f, 0.22, 'sawtooth', 0.05), i * 160)); break;
      }
    }
  };

  // ---------- Elementos ----------
  const $ = (id) => document.getElementById(id);
  const boardCanvas = $('board');
  const bctx = boardCanvas.getContext('2d');
  const holdCanvas = $('hold');
  const hctx = holdCanvas.getContext('2d');
  const nextCanvas = $('next');
  const nctx = nextCanvas.getContext('2d');
  const boardWrap = boardCanvas.parentElement;

  // ---------- Dibujo ----------
  function roundRect(ctx, x, y, w, h, r) {
    ctx.beginPath();
    ctx.moveTo(x + r, y);
    ctx.arcTo(x + w, y, x + w, y + h, r);
    ctx.arcTo(x + w, y + h, x, y + h, r);
    ctx.arcTo(x, y + h, x, y, r);
    ctx.arcTo(x, y, x + w, y, r);
    ctx.closePath();
  }

  function drawFace(ctx, x, y, s, m, look, blink) {
    const px = (look || 0) * s * 0.05 + s * 0.025;
    const py = s * 0.03;
    const eye = (cx, cy, r) => {
      if (blink) {
        ctx.strokeStyle = INK;
        ctx.lineWidth = Math.max(1, s * 0.07);
        ctx.beginPath();
        ctx.moveTo(cx - r, cy);
        ctx.lineTo(cx + r, cy);
        ctx.stroke();
        return;
      }
      ctx.fillStyle = '#fff';
      ctx.beginPath(); ctx.arc(cx, cy, r, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = INK;
      ctx.beginPath(); ctx.arc(cx + px, cy + py, r * 0.52, 0, Math.PI * 2); ctx.fill();
    };
    if (m.eyes === 2) {
      eye(x + s * 0.29, y + s * 0.37, s * 0.155);
      eye(x + s * 0.71, y + s * 0.37, s * 0.155);
    } else {
      eye(x + s * 0.5, y + s * 0.38, s * 0.23);
    }
    if (s < 14) return; // en miniatura, solo ojos
    ctx.fillStyle = INK;
    roundRect(ctx, x + s * 0.3, y + s * 0.68, s * 0.4, s * 0.14, s * 0.05);
    ctx.fill();
    if (m.fangs) {
      ctx.fillStyle = '#fff';
      for (const fx of [0.36, 0.57]) {
        ctx.beginPath();
        ctx.moveTo(x + s * fx, y + s * 0.68);
        ctx.lineTo(x + s * (fx + 0.07), y + s * 0.68);
        ctx.lineTo(x + s * (fx + 0.035), y + s * 0.77);
        ctx.closePath();
        ctx.fill();
      }
    }
  }

  function drawCell(ctx, x, y, s, type, face, opts) {
    opts = opts || {};
    const m = MONSTERS[type];
    const r = s * 0.2;
    ctx.save();
    ctx.globalAlpha = opts.alpha == null ? 1 : opts.alpha;
    roundRect(ctx, x, y, s, s, r);
    ctx.fillStyle = m.bg;
    ctx.fill();
    ctx.clip();
    ctx.fillStyle = m.dk;
    ctx.fillRect(x, y + s * 0.86, s, s * 0.14);
    ctx.fillStyle = m.lt;
    ctx.fillRect(x, y, s, s * 0.1);
    if (face) drawFace(ctx, x, y, s, m, opts.look, opts.blink);
    ctx.restore();
  }

  function drawGhostCell(ctx, x, y, s, type) {
    const m = MONSTERS[type];
    ctx.save();
    ctx.strokeStyle = m.bg;
    ctx.globalAlpha = 0.85;
    ctx.lineWidth = Math.max(1.5, s * 0.07);
    ctx.setLineDash([s * 0.2, s * 0.13]);
    const inset = ctx.lineWidth / 2 + 0.5;
    roundRect(ctx, x + inset, y + inset, s - inset * 2, s - inset * 2, s * 0.18);
    ctx.stroke();
    ctx.restore();
  }

  function isBlinking(seed, time) {
    return ((time / 1000 + seed * 0.618) % 4.2) < 0.13;
  }

  function fitCanvas(canvas, ctx, cssW, cssH) {
    const dpr = Math.min(window.devicePixelRatio || 1, 3);
    const w = Math.round(cssW * dpr);
    const h = Math.round(cssH * dpr);
    if (canvas.width !== w || canvas.height !== h) {
      canvas.width = w;
      canvas.height = h;
    }
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  function drawPiecePreview(ctx, type, cx, cy, s, opts) {
    const cells = SHAPES[type][0];
    const xs = cells.map((c) => c[0]);
    const ys = cells.map((c) => c[1]);
    const minX = Math.min(...xs), maxX = Math.max(...xs), minY = Math.min(...ys), maxY = Math.max(...ys);
    const gap = Math.max(1, s * 0.08);
    const w = (maxX - minX + 1) * (s + gap) - gap;
    const h = (maxY - minY + 1) * (s + gap) - gap;
    const ox = cx - w / 2;
    const oy = cy - h / 2;
    cells.forEach(([x, y], i) => {
      drawCell(ctx, ox + (x - minX) * (s + gap), oy + (y - minY) * (s + gap), s, type, i === PIECES[type].face, opts);
    });
  }

  // ---------- Estado de la interfaz ----------
  let game = new Game();
  let screen = 'start'; // start | playing | paused | over
  let record = store.get('record', 0);
  let look = 0;
  let lookTimer = 0;
  let shownBestiary = '';

  function wireGame(g) {
    g.on((e) => {
      switch (e.type) {
        case 'move':
          look = e.dx; lookTimer = 0.6; sound.play('move'); break;
        case 'rotate': sound.play('rotate'); break;
        case 'harddrop':
          sound.play('drop');
          boardWrap.classList.remove('shake'); void boardWrap.offsetWidth; boardWrap.classList.add('shake');
          break;
        case 'lock': sound.play('lock'); break;
        case 'hold': sound.play('hold'); break;
        case 'clear': onClear(e); break;
        case 'levelup':
          sound.play('level');
          setEvent('¡NIVEL ' + e.level + '!', 'Los monstruos ahora caen más rápido.');
          break;
        case 'gameover': onGameOver(); break;
      }
    });
  }
  wireGame(game);

  function setEvent(title, text) {
    const t = $('event-title');
    t.textContent = title;
    t.classList.remove('pop'); void t.offsetWidth; t.classList.add('pop');
    $('event-text').textContent = text;
  }

  function onClear(e) {
    sound.play('clear', e.lines);
    const m = MONSTERS[e.monster];
    const n = e.lines;
    const what = n === 1 ? 'una línea' : (n === 2 ? 'dos líneas' : (n === 3 ? 'tres líneas' : 'cuatro líneas'));
    let title = n === 4 ? '¡MONSTRIS!' : (e.combo > 0 ? '¡COMBO x' + (e.combo + 1) + '!' : '+' + e.points);
    if (n === 4 && e.combo > 0) title = '¡MONSTRIS x' + (e.combo + 1) + '!';
    setEvent(title, m.the + ' ' + m.verb + ' ' + what + ' de un bocado.');
  }

  function onGameOver() {
    sound.play('over');
    const isRecord = game.score > record;
    if (isRecord) { record = game.score; store.set('record', record); }
    screen = 'over';
    showOverlay(
      'FIN',
      'Puntos <strong>' + fmtScore(game.score) + '</strong><br>' + (isRecord ? '¡Nuevo récord!' : 'Récord: ' + fmtScore(record)),
      'Jugar de nuevo',
      'o pulsa Enter'
    );
  }

  function showOverlay(title, html, btn, hint) {
    $('ov-title').textContent = title;
    $('ov-text').innerHTML = html;
    $('ov-btn').textContent = btn;
    $('ov-hint').textContent = hint;
    $('overlay').hidden = false;
  }

  function hideOverlay() { $('overlay').hidden = true; }

  function fmtScore(n) {
    const s = String(n).padStart(6, '0');
    return s.slice(0, s.length - 3) + ' ' + s.slice(-3);
  }

  function start() {
    sound.ensure();
    if (screen === 'over' || screen === 'start') {
      if (screen === 'over') {
        game = new Game();
        wireGame(game);
        shownBestiary = '';
      }
      setEvent('¡A cazar!', 'Completa líneas para atrapar monstruos.');
    }
    game.togglePause(false);
    screen = 'playing';
    hideOverlay();
    updatePauseButton();
  }

  function pause() {
    if (screen !== 'playing') return;
    game.togglePause(true);
    screen = 'paused';
    showOverlay('PAUSA', 'Los monstruos esperan… pero no para siempre.', 'Continuar', 'o pulsa P');
    updatePauseButton();
  }

  function togglePause() {
    if (screen === 'playing') pause();
    else if (screen === 'paused') start();
  }

  function updatePauseButton() {
    const label = screen === 'paused' ? 'Reanudar' : 'Pausa';
    $('pause-label').textContent = label;
    $('btn-pause').setAttribute('aria-label', label);
  }

  function updateSoundButton() {
    $('ico-sound-on').toggleAttribute('hidden', sound.muted);
    $('ico-sound-off').toggleAttribute('hidden', !sound.muted);
    $('btn-sound').setAttribute('aria-label', sound.muted ? 'Activar sonido' : 'Silenciar');
  }

  function toggleSound() {
    sound.muted = !sound.muted;
    store.set('muted', sound.muted);
    sound.ensure();
    updateSoundButton();
  }

  // ---------- Panel lateral ----------
  function setText(id, v) {
    const el = $(id);
    if (el.textContent !== v) el.textContent = v;
  }

  const bestiaryList = $('bestiary');
  const bestiaryItems = {};
  TYPES.forEach((t) => {
    const li = document.createElement('li');
    const c = document.createElement('canvas');
    const name = document.createElement('span');
    const count = document.createElement('span');
    name.className = 'name';
    name.textContent = MONSTERS[t].name;
    count.className = 'count';
    li.append(c, name, count);
    bestiaryList.appendChild(li);
    const ctx = c.getContext('2d');
    fitCanvas(c, ctx, 22, 22);
    drawCell(ctx, 0, 0, 22, t, true);
    bestiaryItems[t] = { li, count };
  });

  function updatePanels() {
    setText('score', fmtScore(game.score));
    setText('level', String(game.level).padStart(2, '0'));
    setText('lines', String(game.lines));
    setText('record', fmtScore(Math.max(record, game.score)));
    const into = game.lines % 10;
    setText('next-level', 'Nivel ' + (game.level + 1));
    const left = 10 - into;
    setText('lines-left', 'faltan ' + left + (left === 1 ? ' línea' : ' líneas'));
    $('bar-fill').style.width = (into * 10) + '%';
    setText('hold-name', game.hold ? MONSTERS[game.hold].name + (game.canHold ? ' guardado' : ' (espera)') : 'Vacía');

    const key = JSON.stringify(game.counts);
    if (key !== shownBestiary) {
      const prev = shownBestiary ? JSON.parse(shownBestiary) : null;
      TYPES.forEach((t) => {
        const item = bestiaryItems[t];
        item.count.textContent = '×' + game.counts[t];
        if (prev && prev[t] !== game.counts[t]) {
          item.li.classList.add('bump');
          setTimeout(() => item.li.classList.remove('bump'), 700);
        }
      });
      shownBestiary = key;
    }
  }

  // ---------- Bucle de dibujo ----------
  function drawBoard(time) {
    const cssH = boardCanvas.clientHeight || 600;
    const cssW = cssH / 2;
    fitCanvas(boardCanvas, bctx, cssW, cssH);
    const s = cssW / COLS;
    const gap = Math.max(1, s * 0.06);
    const cs = s - gap;
    const ctx = bctx;
    ctx.clearRect(0, 0, cssW, cssH);

    // Celdas vacías
    ctx.fillStyle = '#1a1430';
    for (let y = 0; y < VISIBLE; y++) {
      for (let x = 0; x < COLS; x++) {
        roundRect(ctx, x * s + gap / 2, y * s + gap / 2, cs, cs, cs * 0.18);
        ctx.fill();
      }
    }

    const clearing = game.clearing;
    const flash = clearing ? clearing.t / CLEAR_TIME : 0;

    // Monstruos apilados
    for (let row = HIDDEN; row < ROWS; row++) {
      const vy = row - HIDDEN;
      const isClearing = clearing && clearing.rows.indexOf(row) !== -1;
      for (let x = 0; x < COLS; x++) {
        const cell = game.board[row][x];
        if (!cell) continue;
        if (isClearing) {
          const shrink = cs * flash * 0.5;
          drawCell(ctx, x * s + gap / 2 + shrink, vy * s + gap / 2 + shrink, cs - shrink * 2, cell.type, cell.face, { alpha: 1 - flash * 0.6 });
        } else {
          drawCell(ctx, x * s + gap / 2, vy * s + gap / 2, cs, cell.type, cell.face, { blink: isBlinking(x * 3 + row * 7, time) });
        }
      }
      if (isClearing) {
        ctx.save();
        ctx.globalAlpha = 0.55 * (1 - flash);
        ctx.fillStyle = '#ffffff';
        ctx.fillRect(0, vy * s, cssW, s);
        ctx.restore();
      }
    }

    if (screen === 'start' || clearing || game.over) return;

    // Sombra y pieza activa
    const a = game.active;
    const g = game.ghost();
    if (g.y !== a.y) {
      for (const c of game.cells(g)) {
        if (c.y >= HIDDEN) drawGhostCell(ctx, c.x * s + gap / 2, (c.y - HIDDEN) * s + gap / 2, cs, a.type);
      }
    }
    for (const c of game.cells(a)) {
      if (c.y >= HIDDEN) {
        drawCell(ctx, c.x * s + gap / 2, (c.y - HIDDEN) * s + gap / 2, cs, a.type, c.face, { look: look, blink: isBlinking(1, time) });
      }
    }
  }

  function drawSide() {
    // Reserva
    const hw = holdCanvas.clientWidth || 120;
    const hh = holdCanvas.clientHeight || 80;
    fitCanvas(holdCanvas, hctx, hw, hh);
    hctx.clearRect(0, 0, hw, hh);
    if (game.hold) {
      drawPiecePreview(hctx, game.hold, hw / 2, hh / 2, hw * 0.19, { alpha: game.canHold ? 1 : 0.35 });
    }
    // Siguientes
    const nw = nextCanvas.clientWidth || 120;
    const nh = nextCanvas.clientHeight || 300;
    fitCanvas(nextCanvas, nctx, nw, nh);
    nctx.clearRect(0, 0, nw, nh);
    const slots = [
      { cy: nh * 0.17, size: nw * 0.2 },
      { cy: nh * 0.5, size: nw * 0.15 },
      { cy: nh * 0.8, size: nw * 0.15 }
    ];
    slots.forEach((slot, i) => {
      nctx.fillStyle = '#17122a';
      roundRect(nctx, 0, slot.cy - nh * 0.14, nw, nh * 0.28, nw * 0.1);
      nctx.fill();
      const t = game.queue[i];
      if (t) drawPiecePreview(nctx, t, nw / 2, slot.cy, slot.size);
    });
  }

  let last = performance.now();
  function frame(now) {
    const dt = Math.min(0.1, (now - last) / 1000);
    last = now;
    if (screen === 'playing') {
      input.update(dt);
      game.tick(dt);
    }
    if (lookTimer > 0) {
      lookTimer -= dt;
      if (lookTimer <= 0) look = 0;
    }
    drawBoard(now);
    drawSide();
    updatePanels();
    requestAnimationFrame(frame);
  }

  // ---------- Controles con repetición (DAS / ARR) ----------
  const DAS = 0.16;
  const ARR = 0.05;
  const SOFT = 0.035;
  const input = {
    held: {}, // acción -> {t, fired}
    press(action) {
      if (screen !== 'playing') return;
      if (this.held[action]) return;
      this.held[action] = { t: 0, rep: 0 };
      this.fire(action);
    },
    release(action) { delete this.held[action]; },
    releaseAll() { this.held = {}; },
    fire(action) {
      switch (action) {
        case 'left': game.move(-1); break;
        case 'right': game.move(1); break;
        case 'down': game.softDrop(); break;
        case 'rotate': game.rotate(1); break;
        case 'rotateCCW': game.rotate(-1); break;
        case 'drop': game.hardDrop(); break;
        case 'hold': game.holdPiece(); break;
      }
    },
    update(dt) {
      for (const action in this.held) {
        const h = this.held[action];
        if (action === 'down') {
          h.t += dt;
          while (h.t >= SOFT) { h.t -= SOFT; game.softDrop(); }
        } else if (action === 'left' || action === 'right') {
          h.t += dt;
          if (h.t >= DAS) {
            h.rep += dt;
            while (h.rep >= ARR) { h.rep -= ARR; this.fire(action); }
          }
        }
      }
    }
  };

  const KEYMAP = {
    ArrowLeft: 'left', ArrowRight: 'right', ArrowDown: 'down',
    ArrowUp: 'rotate', KeyX: 'rotate', KeyZ: 'rotateCCW', ControlLeft: 'rotateCCW', ControlRight: 'rotateCCW',
    Space: 'drop', KeyC: 'hold', ShiftLeft: 'hold', ShiftRight: 'hold'
  };

  document.addEventListener('keydown', (e) => {
    if (e.code === 'Enter') {
      if (screen === 'start' || screen === 'over' || screen === 'paused') { e.preventDefault(); start(); }
      return;
    }
    if (e.code === 'KeyP' || e.code === 'Escape') { e.preventDefault(); togglePause(); return; }
    if (e.code === 'KeyM') { toggleSound(); return; }
    const action = KEYMAP[e.code];
    if (!action) return;
    e.preventDefault();
    if (e.repeat) return;
    input.press(action);
  });
  document.addEventListener('keyup', (e) => {
    const action = KEYMAP[e.code];
    if (action) input.release(action);
  });
  window.addEventListener('blur', () => { input.releaseAll(); pause(); });
  document.addEventListener('visibilitychange', () => { if (document.hidden) pause(); });

  // Botones táctiles
  document.querySelectorAll('.pad').forEach((btn) => {
    const action = btn.dataset.action;
    const down = (e) => {
      e.preventDefault();
      sound.ensure();
      btn.classList.add('held');
      if (btn.setPointerCapture && e.pointerId != null) btn.setPointerCapture(e.pointerId);
      input.press(action);
    };
    const up = () => { btn.classList.remove('held'); input.release(action); };
    btn.addEventListener('pointerdown', down);
    btn.addEventListener('pointerup', up);
    btn.addEventListener('pointercancel', up);
    btn.addEventListener('lostpointercapture', up);
    btn.addEventListener('contextmenu', (e) => e.preventDefault());
  });

  $('btn-hold').addEventListener('click', () => { if (screen === 'playing') game.holdPiece(); });
  $('btn-pause').addEventListener('click', () => {
    if (screen === 'start' || screen === 'over') start(); else togglePause();
  });
  $('btn-sound').addEventListener('click', toggleSound);
  $('ov-btn').addEventListener('click', start);

  // Evita que la página se desplace al jugar en móvil.
  boardWrap.addEventListener('touchmove', (e) => e.preventDefault(), { passive: false });

  updateSoundButton();
  updatePauseButton();
  requestAnimationFrame(frame);

  // Para depurar desde la consola.
  window.monstris = { get game() { return game; } };
})();
