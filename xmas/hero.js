// @ts-check
/** ページの上のほう: 鳴らせるオーナメント・カウントダウン・空をわたるソリ */
import { countdown, remaining } from './calendar.js?v=72cc3936';
import { midiToHz } from './carols.js?v=72cc3936';
import { REDUCED, burst, burstAt, confetti, pick } from './fx.js?v=72cc3936';
import { bells, shake } from './sound.js?v=72cc3936';
import { art, el, make, ornImg, replay, toast } from './ui.js?v=72cc3936';

// ---------------------------------------------------------------- 鳴らせるオーナメント（ドレミファソラシド）

/** 左から ド・レ・ミ・ファ・ソ・ラ・シ・ド */
const SCALE = [
  ['bell', 72], ['ball_red', 74], ['snowman', 76], ['ball_gold', 77], ['potato', 79], ['ball_blue', 81], ['santa', 83], ['star', 84],
];
const DOREMI = ['ド', 'レ', 'ミ', 'ファ', 'ソ', 'ラ', 'シ', 'たかい ド'];
/** ひける曲。数字は左から何番目の飾りか（どれも著作権の切れた曲。carols.js を参照） */
const TUNES = [
  { title: 'ジングルベル', notes: [2, 2, 2, 2, 2, 2, 2, 4, 0, 1, 2, 3, 3, 3, 3, 3, 2, 2, 2, 4, 4, 3, 1, 0] },
  { title: 'もろびとこぞりて', notes: [7, 6, 5, 4, 3, 2, 1, 0, 4, 5, 5, 6, 6, 7] },
];

export function chimes() {
  const tip = el('chimeTip');
  let tune = 0;
  let at = 0;
  const buttons = SCALE.map(([id], i) => {
    const b = make('button', { type: 'button', label: `${DOREMI[i]}の おと` }, [ornImg(String(id))]);
    b.style.setProperty('--i', String(i));
    // 高さを たがいちがいにして、にぎやかに見せる
    b.style.setProperty('--drop', `${[34, 58, 30, 66, 40, 62, 28, 50][i] * (innerWidth <= 700 ? 0.55 : 1)}px`);
    b.addEventListener('click', () => play(i));
    return b;
  });
  el('chimes').append(...buttons);

  const guide = () => {
    buttons.forEach((b, i) => b.classList.toggle('next', i === TUNES[tune].notes[at]));
    tip.textContent = at === 0 ? `ひかる かざりを つつくと「${TUNES[tune].title}」が ひけるよ` : `「${TUNES[tune].title}」 ${at} / ${TUNES[tune].notes.length}`;
  };
  const play = (/** @type {number} */ i) => {
    bells([midiToHz(Number(SCALE[i][1]))], { vol: 0.075, dur: 1.4 });
    replay(buttons[i], 'ring');
    const pic = buttons[i].querySelector('img');
    if (pic) burstAt(pic, 7, { power: 0.7 });
    // ちがう飾りを鳴らしても、やり直しにはしない（自由に鳴らして遊べる）
    if (i !== TUNES[tune].notes[at]) return;
    at += 1;
    if (at === TUNES[tune].notes.length) {
      toast(`「${TUNES[tune].title}」が ひけたね！ メリークリスマス！`, 4200);
      confetti();
      setTimeout(() => shake(10), 500);
      tune = (tune + 1) % TUNES.length;
      at = 0;
    }
    guide();
  };
  guide();
}

// ---------------------------------------------------------------- カウントダウン

export function clock() {
  const box = el('count');
  const parts = ['にち', 'じかん', 'ふん', 'びょう'].map((label) => ({ b: make('b'), label }));
  const lead = make('span', { className: 'lead' });
  const big = make('span', { className: 'big' });
  const tags = make('span', { className: 'tags' }, parts.map(({ b, label }) => make('span', {}, [b, label])));
  box.append(lead, big, tags);
  let phase = '';
  const tick = () => {
    const now = new Date();
    const c = countdown(now);
    if (c.phase !== phase) {
      phase = c.phase;
      lead.textContent = { before: 'つぎの クリスマスまで あと', eve: 'きょうは クリスマス・イブ！ サンタさんが くるまで あと', day: 'きょうは 12月25日' }[c.phase];
      big.textContent = c.phase === 'day' ? 'メリークリスマス！' : '';
      big.hidden = c.phase !== 'day';
      tags.hidden = c.phase === 'day';
      /** @type {HTMLElement} */ (tags.children[0]).hidden = c.phase !== 'before';
      if (c.phase === 'day') confetti(220);
    }
    const r = remaining(now, c.target);
    [r.days, r.hours, r.minutes, r.seconds].forEach((n, i) => {
      const s = i === 0 ? String(n) : String(n).padStart(2, '0');
      if (parts[i].b.textContent !== s) parts[i].b.textContent = s;
    });
    // 秒の変わり目に合わせて、つぎを予約する
    setTimeout(tick, 1005 - (Date.now() % 1000));
  };
  tick();
}

// ---------------------------------------------------------------- 空をわたる サンタさんのソリ

const TREATS = ['cane', 'cookie', 'potato', 'present', 'cake', 'bear', 'mitten', 'stocking'];

export function sleigh() {
  if (REDUCED) return;
  const s = make('button', { type: 'button', className: 'sleigh', label: 'サンタさんの ソリ', hidden: true });
  document.body.append(s);
  let x = 0;
  let base = 0;
  let from = 0;
  let last = 0;
  let speed = 0;

  const fly = (/** @type {number} */ now) => {
    const dt = Math.min(0.05, (now - last) / 1000);
    last = now;
    x += speed * dt;
    const t = (now - from) / 1000;
    const y = base + Math.sin(t * 1.5) * 16 - t * 3;
    s.style.transform = `translate(${x.toFixed(1)}px, ${y.toFixed(1)}px) rotate(${(Math.cos(t * 1.5) * 3 - 2).toFixed(2)}deg)`;
    s.classList.toggle('hoof', Math.floor(t * 7) % 2 === 1);
    // うしろに 星くずを のこす
    if (Math.random() < dt * 22) burst(x + 14, y + s.offsetHeight * 0.75, 1, { kinds: ['star'], power: 0.25, colors: ['#ffe9a8', '#ffffff', '#ffc6de'] });
    if (x < innerWidth + 20) {
      requestAnimationFrame(fly);
      return;
    }
    s.hidden = true;
    setTimeout(start, 21000 + Math.random() * 9000);
  };
  const start = () => {
    // 裏のタブや、カードを読んでいる途中（ページの上のほう以外）では飛ばさない
    if (document.hidden || scrollY > innerHeight * 0.9) {
      setTimeout(start, 4000);
      return;
    }
    s.hidden = false;
    x = -s.offsetWidth - 20;
    base = innerHeight * (0.12 + Math.random() * 0.24);
    speed = 92 + innerWidth * 0.045;
    last = from = performance.now();
    requestAnimationFrame(fly);
  };
  s.addEventListener('click', () => {
    shake(9);
    toast('ホッホッホー！ サンタさんから プレゼントだよ');
    const r = s.getBoundingClientRect();
    for (let i = 0; i < 4; i++) setTimeout(() => drop(r.left + r.width * (0.1 + i * 0.12), r.top + r.height * 0.7), i * 260);
  });
  setTimeout(start, 3500);
}

/** パラシュートつきのプレゼントを1つ落とす。タップすると あく @param {number} x @param {number} y */
function drop(x, y) {
  const g = make('button', { type: 'button', className: 'gift', label: 'プレゼント' });
  document.body.append(g);
  const from = performance.now();
  const swing = 20 + Math.random() * 20;
  let last = from;
  const fall = (/** @type {number} */ now) => {
    if (!g.isConnected) return;
    const t = (now - from) / 1000;
    y += 74 * Math.min(0.05, (now - last) / 1000);
    last = now;
    g.style.transform = `translate(${(x + Math.sin(t * 1.8) * swing).toFixed(1)}px, ${y.toFixed(1)}px) rotate(${(Math.cos(t * 1.8) * 9).toFixed(1)}deg)`;
    if (y > innerHeight) g.remove();
    else requestAnimationFrame(fall);
  };
  requestAnimationFrame(fall);
  g.addEventListener('click', () => {
    burstAt(g, 34);
    bells([1046.5, 1318.5, 1568, 2093]);
    const r = g.getBoundingClientRect();
    const t = make('img', { src: art(`orn_${pick(TREATS)}`), alt: '', className: 'treat' });
    t.style.cssText = `position:fixed;left:${r.left}px;top:${r.top}px;bottom:auto;width:64px;z-index:52`;
    t.addEventListener('animationend', () => t.remove());
    document.body.append(t);
    g.remove();
  });
}
