// @ts-check
/**
 * ポータルの音。曲も効果音も WebAudio でその場で作る（音声ファイルは使わない）。
 * 「音を消す」の設定は3つのゲームと同じ場所に保存するので、どこかで消せば全部で消える。
 */
import { playBell, playSleigh } from './music.js?v=72cc3936';
import { watchKey } from './ornaments.js?v=72cc3936';

const MUTE_KEY = 'senakuma:muted';

/** @type {AudioContext | null} */
let ctx = null;
const kept = watchKey(MUTE_KEY);
let muted = false;
try {
  muted = localStorage.getItem(MUTE_KEY) === '1';
} catch {
  // 保存できない環境でも動かす
}

/** 音を出す準備。最初の1回は、タップやキー操作の中で呼ぶこと（ブラウザの決まり） */
export function audio() {
  if (document.hidden) return null;
  try {
    ctx ??= new AudioContext();
    if (ctx.state !== 'running') void ctx.resume();
    return ctx;
  } catch {
    return null;
  }
}

// 電話などで音が止められたあと、つぎの操作で もどす。まだ音を使っていなければ何もしない
for (const ev of ['touchend', 'click', 'keydown']) {
  document.addEventListener(ev, () => ctx && audio(), { capture: true, passive: true });
}
// タブが裏に回ったら止める（ゲームを開いたときも、ここで止まる）
document.addEventListener('visibilitychange', () => {
  if (!ctx) return;
  if (document.hidden) void ctx.suspend();
  else void ctx.resume();
});

export const isMuted = () => muted;

/** @param {boolean} v */
export function setMuted(v) {
  muted = v;
  try {
    localStorage.setItem(MUTE_KEY, v ? '1' : '0');
  } catch {
    // 保存できなくても、このページの中では効く
  }
  kept.wrote();
}

/** ほかのゲームや 別のタブで「音を消す」が変わっていたら、それに合わせる */
export function syncMuted() {
  const v = kept.news();
  if (v !== null) muted = v === '1';
}

/** ベルを順に鳴らす @param {readonly number[]} hz @param {{ gap?: number, vol?: number, dur?: number }} [opt] */
export function bells(hz, { gap = 0.09, vol = 0.055, dur = 1.1 } = {}) {
  const c = muted ? null : audio();
  if (c) hz.forEach((f, i) => playBell(c, c.destination, f, c.currentTime + i * gap, dur, vol));
}

/** 鈴を シャンシャンと n 回 */
export function shake(n = 6) {
  const c = muted ? null : audio();
  if (c) for (let i = 0; i < n; i++) playSleigh(c, c.destination, c.currentTime + i * 0.13, i % 2 ? 0.035 : 0.06);
}

/**
 * 短い音を1つ
 * @param {number} from @param {number} dur @param {OscillatorType} type @param {number} vol @param {number} [at] @param {number} [to] 終わりの高さ
 */
export function tone(from, dur, type, vol, at = 0, to) {
  const c = muted ? null : audio();
  if (!c) return;
  const t = c.currentTime + at;
  const osc = c.createOscillator();
  const gain = c.createGain();
  osc.type = type;
  osc.frequency.setValueAtTime(from, t);
  if (to) osc.frequency.exponentialRampToValueAtTime(to, t + dur);
  gain.gain.setValueAtTime(0, t);
  gain.gain.linearRampToValueAtTime(vol, t + 0.01);
  gain.gain.exponentialRampToValueAtTime(0.0001, t + dur);
  osc.connect(gain).connect(c.destination);
  osc.start(t);
  osc.stop(t + dur + 0.05);
}
