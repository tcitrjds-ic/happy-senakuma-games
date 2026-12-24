// @ts-check
/**
 * クリスマス版の オーナメント図鑑と、集めた記録。
 *
 * ポータルは <script type="module"> で、3つのゲームは import で、このファイルをそのまま使う。
 * ポータルと3ゲームは同じサイト（同じオリジン）にあるので、localStorage の記録がそのまま共有され、
 * ゲームで見つけたオーナメントがポータルのツリーに飾れるようになる。外部へは何も送らない。
 */

/** @typedef {'runner' | 'mancala' | 'gallery'} GameId */
/**
 * @typedef {object} Ornament
 * @property {string} id 画像の名前にも使う（portal/assets/xmas/orn_<id>.webp）
 * @property {string} name 表示名
 * @property {GameId | null} game 見つかるゲーム。null は「ぜんぶ そろえる」か 25日の とびら
 * @property {number} door アドベントカレンダーで手に入る日
 */

/**
 * 24個 + てっぺんの星。並び順はアドベントカレンダーの日付順。
 * @type {readonly Ornament[]}
 */
export const ORNAMENTS = [
  { id: 'candle', name: 'アドベントキャンドル', game: 'mancala', door: 1 },
  { id: 'ball_gold', name: 'きんの ガラスだま', game: 'mancala', door: 2 },
  { id: 'ball_red', name: 'あかい ガラスだま', game: 'runner', door: 3 },
  { id: 'cane', name: 'キャンディケイン', game: 'runner', door: 4 },
  { id: 'holly', name: 'ひいらぎ', game: 'mancala', door: 5 },
  { id: 'stocking', name: 'くつした', game: 'gallery', door: 6 },
  { id: 'wreath', name: 'リース', game: 'gallery', door: 7 },
  { id: 'cookie', name: 'ジンジャークッキー', game: 'mancala', door: 8 },
  { id: 'ball_blue', name: 'ゆきもようの ガラスだま', game: 'mancala', door: 9 },
  { id: 'snowman', name: 'ゆきだるま', game: 'runner', door: 10 },
  { id: 'house', name: 'おかしの いえ', game: 'gallery', door: 11 },
  { id: 'poinsettia', name: 'ポインセチア', game: 'mancala', door: 12 },
  { id: 'angel', name: 'てんし', game: 'gallery', door: 13 },
  { id: 'nutcracker', name: 'くるみわり にんぎょう', game: 'gallery', door: 14 },
  { id: 'cake', name: 'いちごの ケーキ', game: 'mancala', door: 15 },
  { id: 'bell', name: 'きんの ベル', game: 'runner', door: 16 },
  { id: 'mitten', name: 'てぶくろ', game: 'runner', door: 17 },
  { id: 'reindeer', name: 'トナカイ', game: 'gallery', door: 18 },
  { id: 'present', name: 'プレゼント', game: 'runner', door: 19 },
  { id: 'santa', name: 'サンタさん', game: 'gallery', door: 20 },
  { id: 'globe', name: 'スノードーム', game: 'gallery', door: 21 },
  { id: 'snowflake', name: 'ゆきの けっしょう', game: 'runner', door: 22 },
  { id: 'potato', name: 'サンタぼうの ポテト', game: 'runner', door: 23 },
  { id: 'bear', name: 'サンタぼうの くまさん', game: 'mancala', door: 24 },
  { id: 'star', name: 'ツリーの ほし', game: null, door: 25 },
];

/** てっぺんの星の id。ほかの24個がそろったときにも手に入る */
export const STAR_ID = 'star';

/** ゲームの表示名（図鑑の「ここで みつかる」に使う） */
export const GAME_NAMES = {
  runner: 'せなくまラン',
  mancala: 'せなくまとマンカラ',
  gallery: 'せなくま美術館',
};

/** @type {ReadonlyMap<string, Ornament>} */
const BY_ID = new Map(ORNAMENTS.map((o) => [o.id, o]));

/** @param {string} id */
export function ornament(id) {
  return BY_ID.get(id);
}

/** そのゲームで見つかるオーナメントの id @param {GameId} game */
export function ornamentsOf(game) {
  return ORNAMENTS.filter((o) => o.game === game).map((o) => o.id);
}

const FOUND_KEY = 'senakuma:xmas:found';

/** @typedef {Pick<Storage, 'getItem' | 'setItem'>} Store */

/** localStorage。使えない環境（プライベートモード等）では undefined @returns {Store | undefined} */
function defaultStore() {
  try {
    return globalThis.localStorage;
  } catch {
    return undefined;
  }
}

/**
 * 保存してある文字列の一覧を読む。壊れていたら空にする
 * @param {string} key @param {Store | undefined} store @returns {unknown[]}
 */
export function readList(key, store = defaultStore()) {
  try {
    const v = JSON.parse(store?.getItem(key) ?? '[]');
    return Array.isArray(v) ? v : [];
  } catch {
    return [];
  }
}

/** @param {string} key @param {readonly unknown[]} list @param {Store | undefined} store */
export function writeList(key, list, store = defaultStore()) {
  try {
    store?.setItem(key, JSON.stringify(list));
  } catch {
    // 保存できない環境でも遊びは続けられる
  }
}

/**
 * 保存してある値を、ほかのタブや ほかのゲームが書き換えたかを見はる。
 * ブラウザの「もどる」で戻ったページは、開いたときの古い記録を持ったまま動きだす。気づかずに書くと、
 * 新しい記録を古いもので消してしまうので、戻ってきたときに これで たしかめて読み直す。
 * @param {string} key @param {Store | undefined} [store]
 */
export function watchKey(key, store = defaultStore()) {
  const read = () => {
    try {
      return store?.getItem(key) ?? null;
    } catch {
      return null;
    }
  };
  let seen = read();
  return {
    /** よそで書き換えられていたら その値。変わっていないときと、記録が消えただけのときは null（いま画面にあるものを残す） */
    news() {
      const now = read();
      if (now === seen) return null;
      seen = now;
      return now;
    },
    /** 自分で書いたあとに呼ぶ。保存に失敗していたら前の値のままなので、つぎの news() で古い値を拾うこともない */
    wrote() {
      seen = read();
    },
  };
}

/** 見つけたオーナメントの id。知らない id は捨てる @param {Store} [store] @returns {Set<string>} */
export function loadFound(store) {
  return new Set(readList(FOUND_KEY, store).filter((x) => typeof x === 'string' && BY_ID.has(x)).map(String));
}

/**
 * オーナメントを見つけたことを記録する。
 * @param {string} id
 * @param {Store} [store]
 * @returns {{ isNew: boolean, gotStar: boolean, count: number }} はじめて見つけたか / 24個そろって星も手に入ったか / 見つけた数
 */
export function addFound(id, store) {
  const found = loadFound(store);
  const known = BY_ID.has(id);
  const isNew = known && !found.has(id);
  if (isNew) found.add(id);
  // 星いがいの24個がそろったら、てっぺんの星も灯る
  const gotStar = !found.has(STAR_ID) && ORNAMENTS.every((o) => o.id === STAR_ID || found.has(o.id));
  if (gotStar) found.add(STAR_ID);
  if (isNew || gotStar) writeList(FOUND_KEY, [...found], store);
  return { isNew, gotStar, count: found.size };
}

/**
 * つぎに出すオーナメントを選ぶ。まだ見つけていないものを優先し、全部あればどれでも。
 * @param {GameId} game
 * @param {ReadonlySet<string>} found
 * @param {() => number} [random]
 */
export function pickOrnament(game, found, random = Math.random) {
  const all = ornamentsOf(game);
  const rest = all.filter((id) => !found.has(id));
  const pool = rest.length > 0 ? rest : all;
  return pool[Math.min(pool.length - 1, Math.floor(random() * pool.length))];
}
