// @ts-check
/**
 * ポータルの「きみの ツリー」の計算と記録（画面には触らない。tests/xmas.test.ts で検証）。
 *
 * 位置は、ツリーの絵の左上を (0, 0)、右下を (1, 1) とした割合で持つ。
 * 画面の大きさが変わっても、絵の同じところに飾られる。
 */
import { readList, writeList } from './ornaments.js?v=72cc3936';

/** ツリーの絵の大きさ（tools/xmas/portal.mjs が この大きさで描く） */
export const TREE_W = 900;
export const TREE_H = 1060;
const CX = TREE_W / 2;

/** 枝の段: [上の高さ, 下の高さ, 下の広がり（片側）]。絵と、飾れる範囲の両方に使う */
export const TIERS = /** @type {const} */ ([
  [104, 300, 132], [206, 442, 204], [330, 592, 272], [466, 752, 338], [612, 916, 402],
]);

/** 星をのせる場所 */
export const STAR_SPOT = { x: 0.5, y: 82 / TREE_H };

/** 段のふち（右側）の曲線。t=0 が上、1 が下のはし @param {readonly [number, number, number]} tier @param {number} t */
function edge([top, bottom, half], t) {
  const k = 2 * t * (1 - t);
  return { x: k * half * 0.36 + t * t * half, y: top + (bottom - top) * (k * 0.62 + t * t * 0.94) };
}

/** 絵の高さ y（px）での、枝の広がり（片側 px）。ツリーの外なら 0 @param {number} y */
export function halfAt(y) {
  let best = 0;
  for (const tier of TIERS) {
    const [top, bottom] = tier;
    if (y < top || y > bottom) continue;
    // ふちの曲線は上から下へ まっすぐ下りていくだけなので、二分探索で高さ y の所を探す
    let a = 0;
    let b = 1;
    for (let i = 0; i < 18; i++) {
      const m = (a + b) / 2;
      if (edge(tier, m).y < y) a = m;
      else b = m;
    }
    best = Math.max(best, edge(tier, b).x);
  }
  return best;
}

/** 枝が ある範囲（px） */
const TOP = TIERS[0][0] + 34;
const BOTTOM = TIERS[TIERS.length - 1][1] - 6;

/**
 * 飾る場所を、ツリーの枝の上に収める。
 * @param {number} x @param {number} y 割合
 * @param {number} [reach] ツリーから これより離れていたら、飾らない（null を返す）。割合
 * @returns {{ x: number, y: number } | null}
 */
export function snap(x, y, reach = 0.09) {
  const py = Math.min(BOTTOM, Math.max(TOP, y * TREE_H));
  const half = halfAt(py) * 0.95;
  const px = Math.min(CX + half, Math.max(CX - half, x * TREE_W));
  if (Math.hypot(px - x * TREE_W, py - y * TREE_H) > reach * TREE_W) return null;
  return { x: round(px / TREE_W), y: round(py / TREE_H) };
}

/** @param {number} n */
const round = (n) => Math.round(n * 1000) / 1000;

/** 段ごとの 電飾の線。u は -1（左のはし）〜 1（右のはし）。両はしは 枝のふちで止める @param {number} i @param {number} u */
export function wire(i, u) {
  const [top, bottom, half] = TIERS[i];
  // 左から右へ すこし下がりながら、まんなかが たるむ
  const left = bottom - (bottom - top) * 0.31;
  const right = bottom - (bottom - top) * 0.23;
  const side = halfAt(u < 0 ? left : right) * 0.97;
  return { x: CX + u * side, y: left + ((right - left) * (u + 1)) / 2 + (1 - u * u) * Math.min(46, half * 0.17) };
}

/** 電飾の玉の場所（割合） @returns {{ x: number, y: number, n: number }[]} */
export function lightSpots() {
  /** @type {{ x: number, y: number, n: number }[]} */
  const out = [];
  TIERS.forEach((_, i) => {
    const count = 5 + i * 2;
    for (let k = 0; k < count; k++) {
      const p = wire(i, ((k + 0.5) / count) * 2 - 1);
      out.push({ x: round(p.x / TREE_W), y: round((p.y + 9) / TREE_H), n: out.length });
    }
  });
  return out;
}

// ---------------------------------------------------------------- 飾ったものの記録

/** @typedef {{ id: string, x: number, y: number }} Hung 飾ったオーナメント1つ */

export const TREE_KEY = 'senakuma:xmas:tree';
/** 飾れる数の上限（これ以上は、古いものから外れるのではなく、もう飾れない） */
export const MAX_HUNG = 120;

/**
 * 保存してある飾りつけを読む。壊れているものと、もう知らない id は捨てる
 * @param {(id: string) => boolean} known @param {import('./ornaments.js').Store} [store] @returns {Hung[]}
 */
export function loadTree(known, store) {
  /** @type {Hung[]} */
  const out = [];
  for (const v of readList(TREE_KEY, store)) {
    if (!Array.isArray(v)) continue;
    const [id, x, y] = v;
    if (typeof id !== 'string' || !known(id) || typeof x !== 'number' || typeof y !== 'number') continue;
    const at = snap(x, y, Infinity);
    if (at && Number.isFinite(at.x) && Number.isFinite(at.y)) out.push({ id, ...at });
  }
  return out.slice(0, MAX_HUNG);
}

/** ツリーを まだ一度も さわっていないか（ぜんぶ はずした状態とは区別する） @param {import('./ornaments.js').Store} [store] */
export function isUntouched(store) {
  try {
    return (store ?? localStorage).getItem(TREE_KEY) === null;
  } catch {
    return true;
  }
}

/** @param {readonly Hung[]} hung @param {import('./ornaments.js').Store} [store] */
export function saveTree(hung, store) {
  writeList(TREE_KEY, hung.map((h) => [h.id, h.x, h.y]), store);
}

/**
 * 「おまかせ」で飾る。いま飾ってあるものと なるべく重ならない場所を選ぶ
 * @param {readonly string[]} ids 使えるオーナメント（空なら何もしない）
 * @param {readonly Hung[]} hung いま飾ってあるもの
 * @param {number} count 足す数
 * @param {() => number} [random]
 * @returns {Hung[]} 足すもの
 */
export function autoHang(ids, hung, count, random = Math.random) {
  /** @type {Hung[]} */
  const added = [];
  if (ids.length === 0) return added;
  // 同じものが続かないように、まぜた順に配る
  /** @type {string[]} */
  let bag = [];
  const room = Math.min(count, MAX_HUNG - hung.length);
  while (added.length < room) {
    if (bag.length === 0) bag = [...ids].sort(() => random() - 0.5);
    let best = { x: 0.5, y: 0.5 };
    let far = -1;
    // 12か所ためして、ほかの飾りから いちばん離れた場所にする
    for (let k = 0; k < 12; k++) {
      // 下の段ほど広いので、面積に合わせて下のほうを出やすくする
      const y = TOP + (BOTTOM - 40 - TOP) * Math.sqrt(random());
      const at = snap((CX + (random() * 2 - 1) * halfAt(y) * 0.86) / TREE_W, y / TREE_H, Infinity);
      if (!at) continue;
      const near = Math.min(...[...hung, ...added].map((h) => Math.hypot(h.x - at.x, ((h.y - at.y) * TREE_H) / TREE_W)), 9);
      if (near > far) [best, far] = [at, near];
    }
    added.push({ id: /** @type {string} */ (bag.pop()), ...best });
  }
  return added;
}
