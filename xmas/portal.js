// @ts-check
/**
 * ポータル（クリスマス版）の動く部分。index.html から読み込まれる。
 * ゲームへのリンクは HTML に書いてあるので、ここが動かなくても遊びに行ける。
 * 記録（見つけたオーナメント・開けた とびら・ツリーの飾りつけ）は、見ている人の端末の中だけに保存する。
 */
import { advent } from './advent.js?v=72cc3936';
import { REDUCED, burstAt, snow } from './fx.js?v=72cc3936';
import { hearth } from './hearth.js?v=72cc3936';
import { chimes, clock, sleigh } from './hero.js?v=72cc3936';
import { loadFound, ornamentsOf } from './ornaments.js?v=72cc3936';
import { bells, isMuted, setMuted, shake, syncMuted } from './sound.js?v=72cc3936';
import { tree } from './tree.js?v=72cc3936';
import { el, make, ornImg, press, toast } from './ui.js?v=72cc3936';

document.documentElement.classList.add('on');

/** ゲームのカードに、そのゲームで見つけたオーナメントを並べる */
function progress() {
  const found = loadFound();
  for (const box of document.querySelectorAll('[data-found]')) {
    const ids = ornamentsOf(/** @type {import('./ornaments.js').GameId} */ (/** @type {HTMLElement} */ (box).dataset.found));
    const n = ids.filter((id) => found.has(id)).length;
    box.replaceChildren(...ids.map((id) => ornImg(id, '', found.has(id) ? 'got' : '')), make('b', { textContent: `${n} / ${ids.length}`, label: `オーナメント ${ids.length}こ中 ${n}こ みつけた` }));
  }
}

function soundButton() {
  const b = el('sound');
  const paint = () => {
    b.textContent = isMuted() ? '🔇' : '🔊';
    b.setAttribute('aria-label', isMuted() ? 'おとを だす' : 'おとを けす');
    press(b, isMuted());
  };
  b.addEventListener('click', () => {
    setMuted(!isMuted());
    paint();
    bells([1175, 1568]);
  });
  paint();
  return paint;
}

const parts = {
  snow,
  progress,
  chimes,
  clock,
  sleigh,
  main() {
    const mine = tree();
    let count = loadFound().size;
    const refresh = () => {
      count = loadFound().size;
      progress();
      mine.refresh();
    };
    const doors = advent(refresh);
    const paintSound = soundButton();
    hearth(paintSound);
    // ゲームから「もどる」で帰ってきたときや、別のタブで遊んだときに、画面を いまの記録に合わせる。
    // 読み直さずに飾りつけを続けると、よそで飾ったものを 古い記録で消してしまう
    const back = () => {
      syncMuted();
      paintSound();
      mine.sync();
      doors.sync();
      const now = loadFound().size;
      if (now === count) return;
      if (now > count) toast(`オーナメントが ${now - count}こ ふえたよ！ ツリーに かざってね`, 5000);
      refresh();
    };
    addEventListener('pageshow', (e) => e.persisted && back());
    addEventListener('storage', back);
    document.addEventListener('visibilitychange', () => !document.hidden && back());
  },
  legs() {
    const legs = el('legs');
    legs.addEventListener('click', () => {
      legs.classList.add('hard');
      setTimeout(() => legs.classList.remove('hard'), 1400);
      shake(8);
      burstAt(legs, 14, { kinds: ['flake', 'dot'], colors: ['#ffffff', '#dfe9ff'] });
      toast('ホッホッ…ホ？ えんとつに はまっちゃった！');
    });
  },
  /** 画面の外の飾りは止める */
  rest() {
    if (REDUCED || !('IntersectionObserver' in window)) return;
    const watch = new IntersectionObserver((list) => {
      for (const e of list) e.target.classList.toggle('away', !e.isIntersecting);
    }, { rootMargin: '80px' });
    for (const e of document.querySelectorAll('.hero, .panel, .calendar')) watch.observe(e);
  },
};

// どれか1つが動かなくても、ほかの飾りは動かす
for (const [name, start] of Object.entries(parts)) {
  try {
    start();
  } catch (e) {
    console.error(`ポータルの「${name}」を始められませんでした`, e);
  }
}
