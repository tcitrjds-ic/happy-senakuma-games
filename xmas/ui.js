// @ts-check
/** ポータルの部品どうしで使う小さな道具 */

/** @template {HTMLElement} [T=HTMLElement] @param {string} id @returns {T} */
export function el(id) {
  const e = document.getElementById(id);
  if (!e) throw new Error(`#${id} がありません`);
  return /** @type {T} */ (e);
}

/**
 * 要素を1つ作る。label は読み上げ用の名前（aria-label）
 * @template {keyof HTMLElementTagNameMap} K
 * @param {K} tag @param {Partial<HTMLElementTagNameMap[K]> & { label?: string }} [props] @param {readonly (Node | string)[]} [children]
 * @returns {HTMLElementTagNameMap[K]}
 */
export function make(tag, { label, ...props } = {}, children = []) {
  const e = document.createElement(tag);
  Object.assign(e, props);
  if (label) e.setAttribute('aria-label', label);
  e.append(...children);
  return e;
}

/** 押しているあいだ「オン」になるボタンの状態 @param {Element} e @param {boolean} on */
export const press = (e, on) => e.setAttribute('aria-pressed', String(on));

/** @param {string} name */
export const art = (name) => `assets/xmas/${name}.webp`;

/** オーナメントの絵。飾りとして見せるだけなら alt は空のまま @param {string} id @param {string} [alt] @param {string} [className] */
export const ornImg = (id, alt = '', className = '') => make('img', { src: art(`orn_${id}`), width: 192, height: 192, alt, className, draggable: false, decoding: 'async' });

/** @type {ReturnType<typeof setTimeout> | undefined} */
let timer;
/** 画面の上に、少しのあいだ お知らせを出す @param {string} text @param {number} [ms] */
export function toast(text, ms = 3200) {
  const t = el('toast');
  t.textContent = text;
  t.classList.add('show');
  clearTimeout(timer);
  timer = setTimeout(() => t.classList.remove('show'), ms);
}

/** 1回だけの動き（CSS の animation）を、続けて押しても はじめから やり直す @param {Element} e @param {string} cls */
export function replay(e, cls) {
  e.classList.remove(cls);
  void (/** @type {HTMLElement} */ (e).offsetWidth);
  e.classList.add(cls);
  e.addEventListener('animationend', () => e.classList.remove(cls), { once: true });
}
