// @ts-check
/** 暖炉のまわり: オルゴール・スノードーム・くつした・暖炉の火 */
import { CAROLS, findCarol } from './carols.js?v=72cc3936';
import { REDUCED, burst, burstAt, pick } from './fx.js?v=72cc3936';
import { CarolPlayer } from './music.js?v=72cc3936';
import { audio, bells, isMuted, setMuted, shake, tone } from './sound.js?v=72cc3936';
import { art, el, make, ornImg, press, replay } from './ui.js?v=72cc3936';

/** @type {readonly { id: import('./music.js').CarolStyle, name: string, volume: number }[]} */
const STYLES = [
  { id: 'box', name: 'オルゴール', volume: 1.25 },
  { id: 'cozy', name: 'だんろの そば', volume: 1.15 },
  { id: 'pop', name: 'げんきに', volume: 1 },
];

/** スノードームを ふると出る、ちいさな うらない */
const FORTUNES = [
  'ケーキの いちばん 大きい いちごが もらえそう',
  'ポテトが いつもより 1本 おおい かも',
  '雪だるまと ともだちに なれる よかん',
  '夜の空から 鈴の音が きこえてくる かも',
  '「ありがとう」を いうと いいことが ある 日',
  'くつしたは 大きめが ラッキー',
  'ラッキーカラーは 赤と みどり',
  'ココアが いつもの 3ばい おいしい 日',
  'ねるまえに 星を みると いい夢が みられそう',
  'わらった かずだけ プレゼントが ふえる…かも',
  'トナカイに にんじんを おすそわけすると 大吉',
  'せかいで いちばん すてきな ツリーが できあがりそう',
];

/** くつしたの中みに 入っているもの */
const TREATS = [
  ['cane', 'キャンディケイン'], ['potato_0', 'あげたての ポテト'], ['cookie', 'ジンジャークッキー'], ['present', 'ちいさな プレゼント'],
  ['mitten', 'あったかい てぶくろ'], ['cake', 'いちごの ケーキ'], ['bear', 'サンタぼうの くまさん'], ['bell_0', 'きんの すず'],
];

/** @param {() => void} onSoundChange 音の入り切りが変わったとき */
export function hearth(onSoundChange) {
  const scene = el('scene');
  const tip = el('hearthTip');
  const bgm = el('bgm');

  // ------------------------------------------------ オルゴール
  let style = 0;
  let song = 0;
  /** @type {CarolPlayer | undefined} */
  let player;

  const songButtons = CAROLS.map((c, i) => {
    const b = make('button', { type: 'button', textContent: c.title });
    b.addEventListener('click', () => playFrom(i));
    return b;
  });
  el('songs').append(...songButtons);
  const styleButtons = STYLES.map((s, i) => {
    const b = make('button', { type: 'button', textContent: s.name });
    b.addEventListener('click', () => {
      style = i;
      if (player?.playing) playFrom(song);
      else paint();
    });
    return b;
  });
  el('styles').append(...styleButtons);

  const paint = () => {
    const on = player?.playing ?? false;
    const title = CAROLS[song].title;
    scene.classList.toggle('playing', on);
    bgm.classList.toggle('on', on);
    bgm.setAttribute('aria-label', on ? 'きょくを とめる' : 'きょくを ならす');
    el('playpause').textContent = on ? '⏸' : '▶';
    el('playpause').setAttribute('aria-label', on ? 'きょくを とめる' : 'きょくを ならす');
    el('songTitle').textContent = on ? `♪ ${title}` : title;
    songButtons.forEach((b, i) => press(b, i === song));
    styleButtons.forEach((b, i) => press(b, i === style));
    // 電飾の点滅を 曲の速さ（2拍で1回）に合わせる
    const beat = 60 / findCarol(CAROLS[song].id).bpm;
    document.documentElement.style.setProperty('--blink', on ? `${(beat * 2).toFixed(3)}s` : '1.6s');
  };
  /** i 番目の曲から、順に くりかえし流す @param {number} i */
  const playFrom = (i) => {
    song = (i + CAROLS.length) % CAROLS.length;
    player?.stop();
    if (isMuted()) {
      // 自分で「ならす」を押したのだから、音を消す設定は もどす
      setMuted(false);
      onSoundChange();
    }
    player = new CarolPlayer({
      context: audio,
      muted: isMuted,
      style: STYLES[style].id,
      volume: STYLES[style].volume,
      onSong: ({ id }) => {
        song = CAROLS.findIndex((c) => c.id === id);
        paint();
      },
    });
    player.start([...CAROLS.slice(song), ...CAROLS.slice(0, song)].map((c) => c.id));
    paint();
  };
  const toggle = () => {
    if (player?.playing) {
      player.stop();
      paint();
    } else playFrom(song);
  };
  for (const id of ['bgm', 'playpause', 'musicbox']) el(id).addEventListener('click', toggle);
  el('next').addEventListener('click', () => playFrom(song + 1));
  el('prev').addEventListener('click', () => playFrom(song - 1));
  paint();

  // 鳴っているあいだ、箱から音符が のぼる
  setInterval(() => {
    if (REDUCED || document.hidden || !player?.playing || el('hearth').classList.contains('away')) return;
    const n = make('i', { className: 'melody', textContent: pick(['♪', '♫', '♩', '♬']) });
    n.style.setProperty('--dx', `${Math.round(Math.random() * 160 - 80)}px`);
    n.style.setProperty('--dr', `${Math.round(Math.random() * 60 - 30)}deg`);
    n.addEventListener('animationend', () => n.remove());
    scene.append(n);
  }, 620);

  // ------------------------------------------------ くつした（1つずつ「せ・な・く・ま」の文字入り）
  const treats = [...TREATS];
  el('stockings').append(...['せ', 'な', 'く', 'ま'].map((ch, i) => {
    const b = make('button', { type: 'button', label: `くつした「${ch}」` }, [make('b', { textContent: ch })]);
    b.style.cssText = `left:${[7.6, 18.2, 72.2, 82.8][i]}%;background-image:url(${art(`stocking${i + 1}`)});animation-delay:${-i * 1.1}s`;
    b.addEventListener('click', () => {
      replay(b, 'ring');
      const [id, name] = /** @type {[string, string]} */ (treats.shift());
      treats.push([id, name]);
      const t = ornImg(id, '', 'treat');
      t.addEventListener('animationend', () => t.remove());
      if (REDUCED) setTimeout(() => t.remove(), 1500);
      b.append(t);
      bells([880, 1175, 1568], { gap: 0.07 });
      burstAt(b, 10, { power: 0.7 });
      tip.textContent = `くつしたから「${name}」が でてきた！`;
    });
    return b;
  }));

  // ------------------------------------------------ 暖炉の火
  el('fire').addEventListener('click', () => {
    const fire = el('fire');
    const r = fire.getBoundingClientRect();
    fire.classList.add('roar');
    setTimeout(() => fire.classList.remove('roar'), 1500);
    burst(r.left + r.width / 2, r.top + r.height * 0.5, 26, { kinds: ['dot', 'star'], colors: ['#ffd257', '#ff9a3a', '#ff6a2a', '#fff6cf'], power: 1.1 });
    for (let i = 0; i < 12; i++) tone(700 + Math.random() * 1800, 0.03, 'square', 0.012 + Math.random() * 0.02, Math.random() * 1.1, 200);
    tone(70, 1.1, 'triangle', 0.06, 0, 55);
    tip.textContent = pick(['パチパチ… あったかいね', 'マシュマロを やいたら おいしそう！', 'サンタさんが 入ってくる まえに 火を けさなくちゃ']);
  });

  // ------------------------------------------------ スノードーム
  const globe = el('globe');
  const swirl = snowInGlobe(/** @type {HTMLCanvasElement} */ (globe.querySelector('canvas')));
  let last = '';
  globe.addEventListener('click', () => {
    replay(globe, 'shake');
    swirl();
    shake(5);
    last = pick(FORTUNES.filter((f) => f !== last));
    tip.textContent = `ゆきの うらない「${last}」`;
  });
}

/**
 * スノードームの中の雪。ふると舞い上がり、ゆっくり積もる。ぜんぶ積もったら計算を休む
 * @param {HTMLCanvasElement} canvas @returns {() => void} ふる
 */
function snowInGlobe(canvas) {
  const g = /** @type {CanvasRenderingContext2D} */ (canvas.getContext('2d'));
  const R = canvas.width / 2;
  const flakes = Array.from({ length: 150 }, () => ({ x: 0, y: 0, vx: 0, vy: 0, r: 1.6 + Math.random() * 3, rest: true }));
  /** 積もる高さ（地面の丸みに合わせる） @param {number} x */
  const ground = (x) => R * (1.63 + 0.05 * Math.sin(x / 50));
  for (const f of flakes) {
    f.x = R + (Math.random() * 2 - 1) * R * 0.66;
    f.y = ground(f.x) + Math.random() * R * 0.14;
  }
  const draw = () => {
    g.clearRect(0, 0, canvas.width, canvas.height);
    g.fillStyle = '#fff';
    for (const f of flakes) {
      g.beginPath();
      g.arc(f.x, f.y, f.r, 0, Math.PI * 2);
      g.fill();
    }
  };
  draw();
  let running = false;
  let was = 0;
  let spin = 0;
  const step = (/** @type {number} */ now) => {
    const dt = Math.min(0.04, (now - was) / 1000);
    was = now;
    spin *= 1 - 0.9 * dt;
    let moving = 0;
    for (const f of flakes) {
      if (f.rest) continue;
      moving += 1;
      const dx = f.x - R;
      const dy = f.y - R;
      // うずを巻く流れに 引かれながら、ゆっくり落ちる
      f.vx += ((-dy * spin - f.vx) * 1.6 + Math.sin(now / 400 + f.r * 9) * 14) * dt;
      f.vy += ((dx * spin - f.vy) * 1.6 + 46) * dt;
      f.x += f.vx * dt;
      f.y += f.vy * dt;
      const d = Math.hypot(f.x - R, f.y - R);
      if (d > R * 0.93) {
        // ガラスに当たったら、内がわへ もどす
        f.x = R + ((f.x - R) / d) * R * 0.93;
        f.y = R + ((f.y - R) / d) * R * 0.93;
        f.vx *= 0.6;
        f.vy *= 0.6;
      }
      if (spin < 0.5 && f.y > ground(f.x)) f.rest = true;
    }
    draw();
    running = moving > 0;
    if (running) requestAnimationFrame(step);
  };
  return () => {
    for (const f of flakes) {
      f.rest = false;
      if (REDUCED) {
        // 動かさない設定のときは、散らばった雪の絵に変わるだけ
        const a = Math.random() * Math.PI * 2;
        const d = Math.sqrt(Math.random()) * R * 0.88;
        [f.x, f.y] = [R + Math.cos(a) * d, R + Math.sin(a) * d];
      } else {
        f.vx += (Math.random() - 0.5) * 420;
        f.vy -= 130 + Math.random() * 420;
      }
    }
    if (REDUCED) {
      draw();
      return;
    }
    spin = Math.min(6, spin + 3.4);
    if (running) return;
    running = true;
    was = performance.now();
    requestAnimationFrame(step);
  };
}
