// @ts-check
/**
 * クリスマスの曲を WebAudio でその場で演奏する。音声ファイルは使わない。
 * AudioContext は呼び出し側（各ゲームの audio.ts・ポータル）が持っているものを借りる。
 */
import { CAROLS, findCarol, midiToHz, readCarol } from './carols.js?v=72cc3936';

/** 曲のあいだに あける拍数 */
const GAP_BEATS = 3;
/** 先に予約しておく長さ(秒)と、予約を足す間隔(ms) */
const LOOKAHEAD = 0.4;
/** start() から最初の音が鳴るまで(秒)。踊りなどの動きを曲に合わせるときに使う */
export const LEAD = 0.12;
const TICK_MS = 120;

/**
 * 演奏のしかた。
 * - pop: 走るゲーム向け。はずむ低音とキック、鈴を鳴らしつづける
 * - box: オルゴール。すんだ高い音で、伴奏は分散和音
 * - cozy: 暖炉のそば。オルゴールに、やわらかい和音と 小さな鈴
 * @typedef {'pop' | 'box' | 'cozy'} CarolStyle
 */

/**
 * @typedef {object} CarolPlayerOptions
 * @property {() => AudioContext | null} context 鳴らせないとき（裏のタブなど）は null
 * @property {() => boolean} muted
 * @property {CarolStyle} style
 * @property {number} [volume] 全体の音量（既定 1）
 * @property {number} [tempo] 速さの倍率（既定 1）
 * @property {(carol: { id: string, title: string }) => void} [onSong] 曲が変わるたびに呼ばれる
 * @property {() => void} [onEnd] loop=false の演奏が さいごまで行って止まったときに呼ばれる（stop() では呼ばれない）
 */

/** @type {WeakMap<BaseAudioContext, AudioBuffer>} */
const sleighCache = new WeakMap();

/**
 * 鈴（シャン）の音。高い倍音を細かくちりばめて、金属の鈴がいくつも揺れる音にする
 * @param {BaseAudioContext} ctx
 */
export function sleighBuffer(ctx) {
  const cached = sleighCache.get(ctx);
  if (cached) return cached;
  const rate = ctx.sampleRate;
  const n = Math.floor(rate * 0.22);
  const buf = ctx.createBuffer(1, n, rate);
  const out = buf.getChannelData(0);
  // 毎回同じ音になるよう、乱数は種を決めて作る
  let seed = 12345;
  const rnd = () => ((seed = (seed * 1103515245 + 12345) & 0x7fffffff) / 0x7fffffff);
  for (let g = 0; g < 9; g++) {
    // 粒: 鈴がひとつ鳴る。ほんの少しずつずれて始まる
    const from = Math.floor(rnd() * rate * 0.035);
    const freq = 4300 + rnd() * 5200;
    const decay = 22 + rnd() * 26;
    const amp = 0.35 + rnd() * 0.65;
    for (let i = from; i < n; i++) {
      const t = (i - from) / rate;
      out[i] += amp * Math.exp(-t * decay) * (Math.sin(2 * Math.PI * freq * t) + 0.5 * Math.sin(2 * Math.PI * freq * 1.51 * t));
    }
  }
  let peak = 0;
  for (let i = 0; i < n; i++) peak = Math.max(peak, Math.abs(out[i]));
  for (let i = 0; i < n; i++) out[i] = (out[i] / peak) * Math.min(1, (n - i) / (rate * 0.02));
  sleighCache.set(ctx, buf);
  return buf;
}

/**
 * 鈴を1回鳴らす
 * @param {BaseAudioContext} ctx @param {AudioNode} dest @param {number} at @param {number} vol
 */
export function playSleigh(ctx, dest, at, vol) {
  const src = ctx.createBufferSource();
  src.buffer = sleighBuffer(ctx);
  const gain = ctx.createGain();
  gain.gain.value = vol;
  src.connect(gain).connect(dest);
  src.start(at);
}

/**
 * ベル・オルゴールの音を1つ鳴らす（基音に、すこしずれた高い倍音を重ねる）
 * @param {BaseAudioContext} ctx
 * @param {AudioNode} dest
 * @param {number} hz
 * @param {number} at 鳴らす時刻(秒)
 * @param {number} dur ひびきの長さ(秒)
 * @param {number} vol
 */
export function playBell(ctx, dest, hz, at, dur, vol) {
  for (const [ratio, level, len] of [[1, 1, 1], [2, 0.32, 0.6], [4.07, 0.16, 0.32]]) {
    if (hz * ratio > 14000) continue;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.frequency.value = hz * ratio;
    gain.gain.setValueAtTime(0, at);
    gain.gain.linearRampToValueAtTime(vol * level, at + 0.004);
    gain.gain.exponentialRampToValueAtTime(0.0001, at + dur * len);
    osc.connect(gain).connect(dest);
    osc.start(at);
    osc.stop(at + dur * len + 0.02);
  }
}

/**
 * やわらかい音を1つ鳴らす（低音・和音・笛のような旋律）
 * @param {BaseAudioContext} ctx @param {AudioNode} dest @param {OscillatorType} type
 * @param {number} hz @param {number} at @param {number} dur @param {number} vol @param {number} [hzEnd]
 */
function playTone(ctx, dest, type, hz, at, dur, vol, hzEnd) {
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.type = type;
  osc.frequency.setValueAtTime(hz, at);
  if (hzEnd) osc.frequency.exponentialRampToValueAtTime(hzEnd, at + dur);
  gain.gain.setValueAtTime(0, at);
  gain.gain.linearRampToValueAtTime(vol, at + 0.012);
  gain.gain.setValueAtTime(vol, at + Math.max(0.012, dur * 0.35));
  gain.gain.exponentialRampToValueAtTime(0.0001, at + dur);
  osc.connect(gain).connect(dest);
  osc.start(at);
  osc.stop(at + dur + 0.02);
}

/** @typedef {{ at: number, play: (ctx: BaseAudioContext, dest: AudioNode, t: number, beat: number) => void }} Cue 拍と、その拍で鳴らすもの */

/**
 * 1曲ぶんの「いつ・何を鳴らすか」を、拍の順にならべる
 * @param {import('./carols.js').Score} score
 * @param {CarolStyle} style
 * @returns {Cue[]}
 */
export function arrange(score, style) {
  /** @type {Cue[]} */
  const cues = [];
  /** @param {number} at @param {Cue['play']} play */
  const add = (at, play) => cues.push({ at, play });
  const waltz = score.beats === 3;

  for (const n of score.notes) {
    const hz = midiToHz(n.midi);
    if (style === 'pop') {
      add(n.at, (c, d, t, b) => {
        playTone(c, d, 'triangle', hz, t, Math.max(0.16, n.dur * b * 0.95), 0.034);
        playBell(c, d, hz * 2, t, 0.5, 0.012);
      });
    } else {
      const box = style === 'box';
      add(n.at, (c, d, t, b) => {
        playBell(c, d, hz * (box ? 2 : 1), t, Math.max(box ? 1.1 : 1.3, n.dur * b * 1.3), box ? 0.05 : 0.058);
        if (!box) playBell(c, d, hz * 2, t, 0.8, 0.014);
      });
    }
  }

  for (const ch of score.chords) {
    const bass = midiToHz(ch.bass);
    const tones = ch.tones.map(midiToHz);
    if (style === 'pop') {
      add(ch.at, (c, d, t, b) => {
        for (const f of tones) playTone(c, d, 'triangle', f, t, Math.max(0.3, ch.dur * b), 0.009);
      });
      // 低音は「根音・5度」を拍ごとに はずませる
      for (let k = 0; k < ch.dur; k += waltz ? 3 : 1) {
        const f = k % 2 === 1 ? bass * 1.5 : bass;
        add(ch.at + k, (c, d, t, b) => playTone(c, d, 'sine', f, t, b * (waltz ? 1.6 : 0.8), 0.05));
      }
    } else {
      add(ch.at, (c, d, t, b) => {
        playTone(c, d, 'sine', bass * (style === 'box' ? 2 : 1), t, Math.max(0.5, ch.dur * b * 1.1), 0.036);
        if (style === 'cozy') for (const f of tones) playTone(c, d, 'sine', f, t, Math.max(0.6, ch.dur * b * 1.15), 0.011);
      });
      // 分散和音（低い音から順に ぽろん、ぽろん）
      const seq = [0, 1, 2, 1];
      for (let k = 0; k * 0.5 < ch.dur; k++) {
        const f = tones[seq[k % seq.length]] * (style === 'box' ? 2 : 1);
        add(ch.at + k * 0.5, (c, d, t) => playBell(c, d, f, t, 0.7, style === 'box' ? 0.012 : 0.01));
      }
    }
  }

  if (style !== 'box') {
    const pop = style === 'pop';
    const every = pop ? 0.5 : 1;
    for (let at = 0; at < score.length; at += every) {
      const inBar = at % score.beats;
      const strong = inBar === 0 || (score.beats === 4 && inBar === 2);
      const vol = pop ? (Number.isInteger(at) ? (strong ? 0.034 : 0.026) : 0.012) : strong ? 0.012 : 0.007;
      add(at, (c, d, t) => playSleigh(c, d, t, vol));
      if (pop && strong) add(at, (c, d, t) => playTone(c, d, 'sine', 150, t, 0.12, 0.055, 45)); // キック
    }
  }
  return cues.sort((a, b) => a.at - b.at);
}

export class CarolPlayer {
  /** @param {CarolPlayerOptions} opts */
  constructor(opts) {
    this.opts = opts;
    /** @type {ReturnType<typeof setInterval> | undefined} */
    this.timer = undefined;
    /** @type {string[]} */
    this.list = [];
    this.index = 0;
    /** @type {{ score: import('./carols.js').Score, cues: Cue[], next: number, start: number, beat: number } | undefined} */
    this.song = undefined;
    /** @type {{ ctx: AudioContext, gain: GainNode } | undefined} */
    this.out = undefined;
    this.loop = true;
  }

  get playing() {
    return this.timer !== undefined;
  }

  /** いま演奏している曲 */
  get current() {
    return this.song ? { id: this.song.score.id, title: this.song.score.title } : undefined;
  }

  /**
   * 演奏を始める。すでに演奏中なら何もしない。
   * @param {readonly string[]} [ids] 曲の順番（既定は全曲）
   * @param {{ loop?: boolean, from?: number }} [opt] loop=false なら最後の曲で止まる。from は1曲目を はじめる拍（サビから鳴らすときなど）
   */
  start(ids = CAROLS.map((c) => c.id), opt = {}) {
    const ctx = this.opts.context();
    if (!ctx || this.playing || ids.length === 0) return;
    this.list = [...ids];
    this.index = 0;
    this.loop = opt.loop ?? true;
    const gain = ctx.createGain();
    gain.gain.value = this.opts.volume ?? 1;
    gain.connect(ctx.destination);
    this.out = { ctx, gain };
    this.cue(ctx.currentTime + LEAD);
    const from = opt.from ?? 0;
    if (from > 0 && this.song) {
      const { cues, beat } = this.song;
      this.song.next = cues.findIndex((c) => c.at >= from);
      this.song.start -= from * beat;
    }
    this.timer = setInterval(() => this.tick(), TICK_MS);
    this.tick();
  }

  /** 演奏をやめる（鳴っている音は すっと消す） */
  stop() {
    if (this.timer !== undefined) clearInterval(this.timer);
    this.timer = undefined;
    this.song = undefined;
    if (this.out) {
      const { ctx, gain } = this.out;
      gain.gain.setTargetAtTime(0, ctx.currentTime, 0.08);
      setTimeout(() => gain.disconnect(), 700);
      this.out = undefined;
    }
  }

  /** 次の曲を用意する @param {number} start 曲の頭の時刻(秒) */
  cue(start) {
    const score = readCarol(findCarol(this.list[this.index]));
    const beat = 60 / (score.bpm * (this.opts.tempo ?? 1));
    this.song = { score, cues: arrange(score, this.opts.style), next: 0, start, beat };
    this.opts.onSong?.({ id: score.id, title: score.title });
  }

  tick() {
    const ctx = this.opts.context();
    if (!ctx || !this.song || !this.out) return;
    const muted = this.opts.muted();
    const until = ctx.currentTime + LOOKAHEAD;
    for (let guard = 0; guard < 4000; guard++) {
      const s = this.song;
      if (s.next >= s.cues.length) {
        const end = s.start + (s.score.length + GAP_BEATS) * s.beat;
        if (end > until) return;
        this.index += 1;
        if (this.index >= this.list.length) {
          if (!this.loop) {
            this.stop();
            this.opts.onEnd?.();
            return;
          }
          this.index = 0;
        }
        this.cue(end);
        continue;
      }
      const cue = s.cues[s.next];
      let t = s.start + cue.at * s.beat;
      if (t > until) return;
      if (t < ctx.currentTime - 0.05) {
        // 処理が遅れて予定の時刻を過ぎた: まとめて鳴らさず、曲ぜんたいを後ろへずらす
        s.start += ctx.currentTime + 0.03 - t;
        t = s.start + cue.at * s.beat;
      }
      if (!muted) cue.play(ctx, this.out.gain, Math.max(t, ctx.currentTime), s.beat);
      s.next += 1;
    }
  }
}
