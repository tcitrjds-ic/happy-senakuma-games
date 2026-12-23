// @ts-check
/** 手前に出る きらきら・紙ふぶきと、奥に降る雪。どちらも「動きを減らす」設定の端末では動かさない */

export const REDUCED = matchMedia('(prefers-reduced-motion: reduce)').matches;
const TAU = Math.PI * 2;

/** 画面いっぱいの canvas を作り、窓の大きさに合わせる @param {string} cls @param {number} maxRatio */
function layer(cls, maxRatio) {
  const canvas = document.createElement('canvas');
  canvas.className = cls;
  canvas.setAttribute('aria-hidden', 'true');
  document.body.append(canvas);
  const g = /** @type {CanvasRenderingContext2D} */ (canvas.getContext('2d'));
  const size = { w: 0, h: 0 };
  const fit = () => {
    const ratio = Math.min(devicePixelRatio || 1, maxRatio);
    size.w = innerWidth;
    size.h = innerHeight;
    canvas.width = Math.round(size.w * ratio);
    canvas.height = Math.round(size.h * ratio);
    g.setTransform(ratio, 0, 0, ratio, 0, 0);
  };
  fit();
  addEventListener('resize', fit);
  return { canvas, g, size };
}

// ---------------------------------------------------------------- きらきら

/** @typedef {'star' | 'dot' | 'paper' | 'flake'} Bit */
/** @typedef {{ x: number, y: number, vx: number, vy: number, g: number, t: number, life: number, r: number, a: number, va: number, color: string, kind: Bit }} Spark */

const COLORS = ['#ffd257', '#ff6b66', '#5fe08a', '#7cc0ff', '#ff9ad0', '#ffffff'];
/** @type {Spark[]} */
let sparks = [];
/** @type {ReturnType<typeof layer> | undefined} */
let front;
let running = false;
let last = 0;

/** @param {CanvasRenderingContext2D} g @param {Spark} s */
function paint(g, s) {
  g.save();
  g.translate(s.x, s.y);
  g.rotate(s.a);
  g.globalAlpha = Math.min(1, (1 - s.t / s.life) * 1.8);
  g.fillStyle = g.strokeStyle = s.color;
  if (s.kind === 'dot') {
    g.beginPath();
    g.arc(0, 0, s.r * 0.6, 0, TAU);
    g.fill();
  } else if (s.kind === 'paper') {
    // 紙が ひらひら 裏返って見えるように、幅を伸び縮みさせる
    g.scale(Math.cos(s.t * 7 + s.r), 1);
    g.fillRect(-s.r * 0.7, -s.r * 0.45, s.r * 1.4, s.r * 0.9);
  } else if (s.kind === 'star') {
    const k = s.r * 0.16;
    g.beginPath();
    g.moveTo(0, -s.r);
    g.quadraticCurveTo(k, -k, s.r, 0);
    g.quadraticCurveTo(k, k, 0, s.r);
    g.quadraticCurveTo(-k, k, -s.r, 0);
    g.quadraticCurveTo(-k, -k, 0, -s.r);
    g.fill();
  } else {
    g.lineWidth = Math.max(1.2, s.r * 0.18);
    g.lineCap = 'round';
    g.beginPath();
    for (let i = 0; i < 6; i++) {
      const x = Math.cos((i * TAU) / 6) * s.r;
      const y = Math.sin((i * TAU) / 6) * s.r;
      g.moveTo(0, 0);
      g.lineTo(x, y);
    }
    g.stroke();
  }
  g.restore();
}

/** @param {number} now */
function step(now) {
  const f = /** @type {ReturnType<typeof layer>} */ (front);
  const dt = Math.min(0.05, (now - last) / 1000);
  last = now;
  f.g.clearRect(0, 0, f.size.w, f.size.h);
  sparks = sparks.filter((s) => (s.t += dt) < s.life && s.y < f.size.h + 30);
  for (const s of sparks) {
    s.vy += s.g * dt;
    s.vx *= 1 - 1.1 * dt;
    s.x += s.vx * dt;
    s.y += s.vy * dt;
    s.a += s.va * dt;
    paint(f.g, s);
  }
  running = sparks.length > 0;
  if (running) requestAnimationFrame(step);
}

/** @param {Spark[]} add */
function launch(add) {
  if (REDUCED || document.hidden) return;
  front ??= layer('fx', 2);
  sparks = [...sparks, ...add].slice(-420);
  if (running) return;
  running = true;
  last = performance.now();
  requestAnimationFrame(step);
}

const some = (/** @type {number} */ a, /** @type {number} */ b) => a + Math.random() * (b - a);
/** @template T @param {readonly T[]} list @returns {T} */
export const pick = (list) => list[Math.floor(Math.random() * list.length)];

/**
 * 1か所から きらきらを はじけさせる（座標は画面の左上から）
 * @param {number} x @param {number} y @param {number} [n] @param {{ kinds?: readonly Bit[], power?: number, colors?: readonly string[] }} [opt]
 */
export function burst(x, y, n = 18, { kinds = ['star', 'dot', 'flake'], power = 1, colors = COLORS } = {}) {
  launch(Array.from({ length: n }, () => {
    const a = some(0, TAU);
    const v = some(50, 230) * power;
    return { x, y, vx: Math.cos(a) * v, vy: Math.sin(a) * v - 70 * power, g: 260, t: 0, life: some(0.6, 1.3), r: some(4, 11), a, va: some(-5, 5), color: pick(colors), kind: pick(kinds) };
  }));
}

/** ものの まんなかから はじけさせる @param {Element} el @param {number} [n] @param {Parameters<typeof burst>[3]} [opt] */
export function burstAt(el, n, opt) {
  const r = el.getBoundingClientRect();
  burst(r.left + r.width / 2, r.top + r.height / 2, n, opt);
}

/** 画面の上から 紙ふぶきを降らせる */
export function confetti(n = 150) {
  const w = innerWidth;
  launch(Array.from({ length: n }, () => ({
    x: some(0, w), y: some(-innerHeight * 0.7, -10), vx: some(-30, 30), vy: some(90, 190), g: 24, t: 0, life: some(4, 6.5),
    r: some(5, 10), a: some(0, TAU), va: some(-4, 4), color: pick(COLORS), kind: pick(/** @type {Bit[]} */ (['paper', 'paper', 'star', 'flake'])),
  })));
}

// ---------------------------------------------------------------- 雪

/** ふわっとした雪の粒を1つ描いておき、それを貼りつける @param {number} blur 0〜1。大きいほど ぼける */
function dot(blur) {
  const c = document.createElement('canvas');
  c.width = c.height = 32;
  const g = /** @type {CanvasRenderingContext2D} */ (c.getContext('2d'));
  const r = g.createRadialGradient(16, 16, 0, 16, 16, 16);
  r.addColorStop(0, '#fff');
  r.addColorStop(1 - blur * 0.8, 'rgba(255,255,255,.85)');
  r.addColorStop(1, 'rgba(255,255,255,0)');
  g.fillStyle = r;
  g.fillRect(0, 0, 32, 32);
  return c;
}

/** 奥の雪と、手前を ときどき横切る大きめの雪を降らせる */
export function snow() {
  const area = innerWidth * innerHeight;
  const back = layer('snow', 1);
  const near = REDUCED ? null : layer('snow near', 1);
  const small = dot(0.35);
  const big = dot(0.9);
  const make = (/** @type {boolean} */ isNear) => ({
    x: Math.random(), y: Math.random(), r: isNear ? some(5, 10) : some(1.2, 4), sway: some(6, 26), at: some(0, TAU), turn: some(0.3, 1),
  });
  const flakes = Array.from({ length: Math.round(Math.min(130, Math.max(46, area / 9500))) }, () => make(false));
  const nears = near ? Array.from({ length: Math.round(Math.min(14, Math.max(6, area / 90000))) }, () => make(true)) : [];

  /** @param {ReturnType<typeof layer>} to @param {ReturnType<typeof make>[]} list @param {HTMLCanvasElement} img @param {number} alpha @param {number} t @param {number} dt @param {number} speed */
  const draw = (to, list, img, alpha, t, dt, speed) => {
    const { g, size } = to;
    g.clearRect(0, 0, size.w, size.h);
    g.globalAlpha = alpha;
    for (const f of list) {
      f.y += ((14 + f.r * speed) * dt) / size.h;
      f.x += (6 * dt) / size.w; // ゆるい風
      if (f.y > 1.02) [f.y, f.x] = [-0.03, Math.random()];
      if (f.x > 1.02) f.x = -0.02;
      const x = f.x * size.w + Math.sin(f.at + t * f.turn) * f.sway;
      g.drawImage(img, x - f.r, f.y * size.h - f.r, f.r * 2, f.r * 2);
    }
  };
  if (REDUCED) {
    // 動かさず、散らした雪だけ描く
    const still = () => draw(back, flakes, small, 0.8, 0, 0, 0);
    still();
    addEventListener('resize', still);
    return;
  }
  let was = 0;
  const loop = (/** @type {number} */ now) => {
    const dt = Math.min(0.05, (now - was) / 1000);
    was = now;
    draw(back, flakes, small, 0.9, now / 1000, dt, 13);
    if (near) draw(near, nears, big, 0.55, now / 1000, dt, 9);
    requestAnimationFrame(loop);
  };
  requestAnimationFrame(loop);
}
