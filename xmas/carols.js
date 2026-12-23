// @ts-check
/**
 * クリスマスの曲のデータ（旋律と和音）。
 *
 * どれも作曲者の死後70年以上たった曲か、作者不詳の古い民謡で、著作権の保護期間は終わっている。
 * 市販の音源や楽譜の編曲は使わず、旋律を1音ずつ打ち込み、伴奏は music.js がその場で合成する。
 * 歌詞は、日本語訳の権利が残っているものがあるので載せない（曲名だけを表示する）。
 * 近年の曲（著作権のあるクリスマスソング）は入れないこと。
 *
 * 書き方:
 * - 旋律は `音名:拍数` を空白で並べ、小節を `|` で区切る。拍数をはぶくと1拍。`r` は休み
 * - 和音は小節ごとに `|` で区切る。1小節に2つ以上あれば等分。`G:1 D7:3` のように拍数も書ける
 * - 書き出しの半端な小節は、頭を休みで埋めて1小節にする
 * tests/xmas.test.ts が、すべての小節の拍数を検算している。
 */

/**
 * @typedef {object} Carol
 * @property {string} id
 * @property {string} title 日本でよく使われている曲名
 * @property {string} origin 作者と年（出どころの記録）
 * @property {number} beats 1小節の拍数
 * @property {number} bpm 1分あたりの拍数
 * @property {number} shift 音の高さをずらす量（半音）。データはすべてハ長調で書く
 * @property {string} melody
 * @property {string} chords
 */

/** @type {readonly Carol[]} */
export const CAROLS = [
  {
    id: 'jingle',
    title: 'ジングルベル',
    origin: 'James Pierpont 作曲（1857年）',
    beats: 4,
    bpm: 184,
    shift: 5,
    melody: `
      g4 e5 d5 c5 | g4:3 g4:.5 g4:.5 | g4 e5 d5 c5 | a4:4 | a4 f5 e5 d5 | b4:4 | g5 g5 f5 d5 | e5:4 |
      g4 e5 d5 c5 | g4:4 | g4 e5 d5 c5 | a4:3 a4 | a4 f5 e5 d5 | g5 g5 g5 g5 | a5 g5 f5 d5 | c5:2 g5:2 |
      e5 e5 e5:2 | e5 e5 e5:2 | e5 g5 c5:1.5 d5:.5 | e5:4 | f5 f5 f5:1.5 f5:.5 | f5 e5 e5 e5:.5 e5:.5 | e5 d5 d5 e5 | d5:2 g5:2 |
      e5 e5 e5:2 | e5 e5 e5:2 | e5 g5 c5:1.5 d5:.5 | e5:4 | f5 f5 f5:1.5 f5:.5 | f5 e5 e5 e5:.5 e5:.5 | g5 g5 f5 d5 | c5:4`,
    chords: `
      C | C | C | F | Dm | G | G7 | C | C | C | C | F | Dm | G | G7 | C G |
      C | C | C | C | F | C | D7 | G7 | C | C | C | C7 | F | C | G7 | C`,
  },
  {
    id: 'deck',
    title: 'ひいらぎかざろう',
    origin: 'ウェールズ民謡（16世紀ごろ・作者不詳）',
    beats: 4,
    bpm: 160,
    shift: 2,
    melody: `
      g5:1.5 f5:.5 e5 d5 | c5 d5 e5 c5 | d5:.5 e5:.5 f5:.5 d5:.5 e5:1.5 d5:.5 | c5 b4 c5:2 |
      g5:1.5 f5:.5 e5 d5 | c5 d5 e5 c5 | d5:.5 e5:.5 f5:.5 d5:.5 e5:1.5 d5:.5 | c5 b4 c5:2 |
      d5:1.5 e5:.5 f5 d5 | e5:1.5 f5:.5 g5 d5 | e5:.5 f#5:.5 g5 a5:.5 b5:.5 c6 | b5 a5 g5:2 |
      g5:1.5 f5:.5 e5 d5 | c5 d5 e5 c5 | a5:.5 a5:.5 a5:.5 a5:.5 g5:1.5 f5:.5 | e5 d5 c5:2`,
    chords: `
      C | C | G C | C:1 G:1 C:2 | C | C | G C | C:1 G:1 C:2 |
      G | C:3 G:1 | Em Am | G:1 D7:1 G:2 | C | C | F C | C:1 G7:1 C:2`,
  },
  {
    id: 'joy',
    title: 'もろびとこぞりて',
    origin: 'Lowell Mason 編（1839年・ヘンデルの旋律にもとづく）',
    beats: 2,
    bpm: 96,
    shift: 0,
    melody: `
      c6 b5:.75 a5:.25 | g5:1.5 f5:.5 | e5 d5 | c5:1.5 g5:.5 | a5:1.5 a5:.5 | b5:1.5 b5:.5 | c6:1.5 c6:.5 |
      c6:.5 b5:.5 a5:.5 g5:.5 | g5:.75 f5:.25 e5:.5 c6:.5 | c6:.5 b5:.5 a5:.5 g5:.5 | g5:.75 f5:.25 e5:.5 e5:.5 |
      e5:.5 e5:.5 e5:.5 e5:.25 f5:.25 | g5:1.5 f5:.25 e5:.25 | d5:.5 d5:.5 d5:.5 d5:.25 e5:.25 | f5:1.5 e5:.25 d5:.25 |
      c5:.5 c6 a5:.5 | g5:.75 f5:.25 e5:.5 f5:.5 | e5 d5 | c5:2 | r:2`,
    chords: `
      C G | C | C G7 | C | F | G | C | C | C | C | C | C | C | G7 | G7 | C:1.5 F:.5 | C | C G7 | C | C`,
  },
  {
    id: 'silent',
    title: 'きよしこの夜',
    origin: 'Franz Xaver Gruber 作曲（1818年）',
    beats: 3,
    bpm: 92,
    shift: 5,
    melody: `
      g4:1.5 a4:.5 g4 | e4:3 | g4:1.5 a4:.5 g4 | e4:3 | d5:2 d5 | b4:3 | c5:2 c5 | g4:3 |
      a4:2 a4 | c5:1.5 b4:.5 a4 | g4:1.5 a4:.5 g4 | e4:3 | a4:2 a4 | c5:1.5 b4:.5 a4 | g4:1.5 a4:.5 g4 | e4:3 |
      d5:2 d5 | f5:1.5 d5:.5 b4 | c5:3 | e5:3 | c5 g4 e4 | g4:1.5 f4:.5 d4 | c4:3 | r:3`,
    chords: `
      C | C | C | C | G7 | G7 | C | C | F | F | C | C | F | F | C | C | G7 | G7 | C | C | C | G7 | C | C`,
  },
  {
    id: 'tannenbaum',
    title: 'もみの木',
    origin: 'ドイツ民謡（16〜18世紀ごろ・作者不詳）',
    beats: 3,
    bpm: 104,
    shift: 5,
    melody: `
      r:2.5 g4:.5 |
      c5:.75 c5:.25 c5:1.5 d5:.5 | e5:.75 e5:.25 e5:1.5 e5:.5 | d5:.5 e5:.5 f5 b4 | d5 c5 r:.5 g4:.5 |
      c5:.75 c5:.25 c5:1.5 d5:.5 | e5:.75 e5:.25 e5:1.5 e5:.5 | d5:.5 e5:.5 f5 b4 | d5 c5 r:.5 g5:.5 |
      g5:.5 e5:.5 a5:1.5 g5:.5 | g5:.5 f5:.5 f5:1.5 f5:.5 | f5:.5 d5:.5 g5:1.5 f5:.5 | f5:.5 e5:.5 e5 r:.5 g4:.5 |
      c5:.75 c5:.25 c5:1.5 d5:.5 | e5:.75 e5:.25 e5:1.5 e5:.5 | d5:.5 e5:.5 f5 b4 | d5 c5:2`,
    chords: `
      C | C | C | Dm:1 G7:2 | C | C | C | Dm:1 G7:2 | C | C | G7 | G7 | C | C | C | Dm:1 G7:2 | C`,
  },
  {
    id: 'hark',
    title: '天には栄え',
    origin: 'Felix Mendelssohn 作曲（1840年）',
    beats: 4,
    bpm: 126,
    shift: 0,
    melody: `
      g4 c5 c5:1.5 b4:.5 | c5 e5 e5 d5 | g5 g5 g5:1.5 f5:.5 | e5 d5 e5:2 |
      g4 c5 c5:1.5 b4:.5 | c5 e5 e5 d5 | g5 d5 d5:1.5 b4:.5 | b4 a4 g4:2 |
      g5 g5 g5 c5 | f5 e5 e5 d5 | g5 g5 g5 c5 | f5 e5 e5 d5 |
      a5 a5 a5 g5 | f5 e5 f5:2 | d5 e5:.5 f5:.5 g5:1.5 c5:.5 | c5 d5 e5:2 |
      a5:1.5 a5:.5 a5 g5 | f5 e5 f5:2 | d5 e5:.5 f5:.5 g5:1.5 c5:.5 | c5 d5 c5:2`,
    chords: `
      C | C:3 G:1 | C | C:1 G:1 C:2 | C | Am:3 D7:1 | G | G:1 D7:1 G:2 |
      C | G7:1 C:2 G:1 | C | G7:1 C:2 G:1 | F | Dm:1 A7:1 Dm:2 | G7 C | C:1 G7:1 C:2 |
      F | Dm:1 A7:1 Dm:2 | G7 C | C:1 G7:1 C:2`,
  },
  {
    id: 'angels',
    title: '荒野の果てに',
    origin: 'フランス民謡（18世紀ごろ・作者不詳）',
    beats: 4,
    bpm: 126,
    shift: 0,
    melody: `
      e5 e5 e5 g5 | g5:1.5 f5:.5 e5:2 | e5 d5 e5 g5 | e5:1.5 d5:.5 c5:2 |
      e5 e5 e5 g5 | g5:1.5 f5:.5 e5:2 | e5 d5 e5 g5 | e5:1.5 d5:.5 c5:2 |
      g5:2 a5:.5 g5:.5 f5:.5 e5:.5 | f5:2 g5:.5 f5:.5 e5:.5 d5:.5 | e5:2 f5:.5 e5:.5 d5:.5 c5:.5 | d5:1.5 g4:.5 g4:2 | c5 d5 e5 f5 | e5:2 d5:2 |
      g5:2 a5:.5 g5:.5 f5:.5 e5:.5 | f5:2 g5:.5 f5:.5 e5:.5 d5:.5 | e5:2 f5:.5 e5:.5 d5:.5 c5:.5 | d5:1.5 g4:.5 g4:2 | c5 d5 e5 f5 | e5:3 d5 | c5:4`,
    chords: `
      C | G7 C | C | G7 C | C | G7 C | C | G7 C |
      C Am | Dm G7 | C F | G | C:1 G:1 C:1 F:1 | C G |
      C Am | Dm G7 | C F | G | C:1 G:1 C:1 F:1 | C G7 | C`,
  },
  {
    id: 'noel',
    title: '牧人ひつじを',
    origin: 'イングランド民謡（18世紀ごろ・作者不詳）',
    beats: 3,
    bpm: 108,
    shift: 5,
    melody: `
      r:2 e4:.5 d4:.5 |
      c4:1.5 d4:.5 e4:.5 f4:.5 | g4:2 a4:.5 b4:.5 | c5 b4 a4 | g4:2 a4:.5 b4:.5 | c5 b4 a4 | g4 a4 b4 | c5 g4 f4 | e4:2 e4:.5 d4:.5 |
      c4:1.5 d4:.5 e4:.5 f4:.5 | g4:2 a4:.5 b4:.5 | c5 b4 a4 | g4:2 a4:.5 b4:.5 | c5 b4 a4 | g4 a4 b4 | c5 g4 f4 | e4:2 e4:.5 d4:.5 |
      c4:1.5 d4:.5 e4:.5 f4:.5 | g4:2 c5:.5 b4:.5 | a4:2 a4 | g4:3 | c5 b4 a4 | g4 a4 b4 | c5 g4 f4 | e4:3`,
    chords: `
      C | C | C:2 G:1 | Am:1 Em:1 F:1 | C:2 G:1 | Am:1 Em:1 F:1 | C:1 F:1 G:1 | C:2 G7:1 | C |
      C | C:2 G:1 | Am:1 Em:1 F:1 | C:2 G:1 | Am:1 Em:1 F:1 | C:1 F:1 G:1 | C:2 G7:1 | C |
      C | C | F | C | Am:1 Em:1 F:1 | C:1 F:1 G:1 | C:2 G7:1 | C`,
  },
  {
    id: 'faithful',
    title: '神の御子は',
    origin: 'John Francis Wade（1751年に出版・Adeste Fideles）',
    beats: 4,
    bpm: 116,
    shift: 0,
    melody: `
      r:3 c5 |
      c5:2 g4 c5 | d5:2 g4:2 | e5 d5 e5 f5 | e5:2 d5 c5 | c5:2 b4 a4 | b4 c5 d5 e5 | b4:2 a4:1.5 g4:.5 | g4:4 |
      g5:2 f5 e5 | f5:2 e5:2 | d5 e5 c5 d5 | b4:1.5 a4:.5 g4 c5 | c5 b4 c5 d5 | c5:2 g4 e5 | e5 d5 e5 f5 | e5:2 d5 e5 |
      f5 e5 d5 c5 | b4:2 c5 f5 | e5:2 d5:1.5 c5:.5 | c5:4`,
    chords: `
      C | C | G | C:1 G:1 C:1 F:1 | C:2 G:1 Am:1 | Am:1 Em:2 D7:1 | G:2 D7:1 Em:1 | G D7 | G |
      C:2 G:1 C:1 | G7 C | G:1 C:1 Am:1 Dm:1 | G:3 C:1 | C:1 G:1 C:1 G:1 | C | C:1 G:1 C:1 F:1 | C:2 G:1 C:1 |
      F:1 C:1 G:1 Am:1 | G:2 C:1 F:1 | C G7 | C`,
  },
];

/** @typedef {{ at: number, dur: number, midi: number }} Note 音: 始まりの拍・長さ(拍)・MIDIノート番号 */
/** @typedef {{ at: number, dur: number, bass: number, tones: number[] }} Chord 和音: 根音とコードの構成音 */
/** @typedef {{ id: string, title: string, beats: number, bpm: number, length: number, notes: Note[], chords: Chord[] }} Score */

/** @type {Record<string, number>} */
const STEP = { c: 0, d: 2, e: 4, f: 5, g: 7, a: 9, b: 11 };

/** 'f#5' → 78 @param {string} name */
export function noteToMidi(name) {
  const m = /^([a-g])(#|b)?(\d)$/.exec(name);
  if (!m) throw new Error(`音名を読めません: ${name}`);
  return (Number(m[3]) + 1) * 12 + STEP[m[1]] + (m[2] === '#' ? 1 : m[2] === 'b' ? -1 : 0);
}

/** @param {string} src */
const bars = (src) => src.split('|').map((b) => b.trim().split(/\s+/).filter(Boolean));

/**
 * 1小節ずつの並びを、曲の頭からの拍に直した一覧にする。拍数が合わない小節があれば例外を投げる。
 * @template T
 * @param {string} src
 * @param {number} beats
 * @param {string} label エラー表示用
 * @param {(token: string) => T | null} read 音名やコード名の読み取り。null は休み
 * @param {boolean} split 拍数をはぶいたとき、1拍ではなく小節を等分するか
 * @returns {{ items: { at: number, dur: number, value: T }[], length: number }}
 */
function parseBars(src, beats, label, read, split) {
  /** @type {{ at: number, dur: number, value: T }[]} */
  const items = [];
  let start = 0;
  bars(src).forEach((tokens, i) => {
    let at = 0;
    for (const token of tokens) {
      const [name, d] = token.split(':');
      const dur = d === undefined ? (split ? beats / tokens.length : 1) : Number(d);
      if (!(dur > 0)) throw new Error(`${label} ${i + 1}小節め: 拍数を読めません: ${token}`);
      const value = read(name);
      if (value !== null) items.push({ at: start + at, dur, value });
      at += dur;
    }
    if (Math.abs(at - beats) > 1e-6) throw new Error(`${label} ${i + 1}小節め: ${beats}拍のはずが ${at}拍です`);
    start += beats;
  });
  return { items, length: start };
}

/** @type {Record<string, number[]>} コードの種類 → 根音からの半音数 */
const QUALITY = { '': [0, 4, 7], m: [0, 3, 7], 7: [0, 4, 10] };

/** 'Dm' → 根音(0〜11)と構成音 @param {string} name */
export function readChord(name) {
  const m = /^([A-G])(#|b)?(m|7)?$/.exec(name);
  if (!m) throw new Error(`コード名を読めません: ${name}`);
  const root = (STEP[m[1].toLowerCase()] + (m[2] === '#' ? 1 : m[2] === 'b' ? 11 : 0)) % 12;
  return { root, intervals: QUALITY[m[3] ?? ''] };
}

/** 曲のデータを、演奏に使う音の一覧に直す @param {Carol} carol @returns {Score} */
export function readCarol(carol) {
  const melody = parseBars(carol.melody, carol.beats, `${carol.id} 旋律`, (t) => (t === 'r' ? null : noteToMidi(t)), false);
  const chords = parseBars(carol.chords, carol.beats, `${carol.id} 和音`, readChord, true);
  if (melody.length !== chords.length) {
    throw new Error(`${carol.id}: 旋律は${melody.length}拍、和音は${chords.length}拍で、長さが違います`);
  }
  return {
    id: carol.id,
    title: carol.title,
    beats: carol.beats,
    bpm: carol.bpm,
    length: melody.length,
    notes: melody.items.map((n) => ({ at: n.at, dur: n.dur, midi: n.value + carol.shift })),
    chords: chords.items.map((c) => {
      const root = (c.value.root + carol.shift) % 12;
      // 低音は E2〜D#3、和音は その1オクターブ半上あたりに置く
      const bass = 40 + ((root - 40) % 12 + 12) % 12;
      return { at: c.at, dur: c.dur, bass, tones: c.value.intervals.map((i) => 55 + ((((root + i) % 12) - 55) % 12 + 12) % 12) };
    }),
  };
}

/** @param {string} id */
export function findCarol(id) {
  const c = CAROLS.find((x) => x.id === id);
  if (!c) throw new Error(`曲がありません: ${id}`);
  return c;
}

/** MIDIノート番号 → 周波数(Hz) @param {number} midi */
export const midiToHz = (midi) => 440 * 2 ** ((midi - 69) / 12);
