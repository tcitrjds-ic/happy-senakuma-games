// @ts-check
/** 「きみの ツリー」。ゲームや とびらで見つけたオーナメントを、好きなところに飾る */
import { midiToHz } from './carols.js?v=72cc3936';
import { burst, burstAt, confetti, pick } from './fx.js?v=72cc3936';
import { GAME_NAMES, ORNAMENTS, STAR_ID, loadFound, ornament, readList, watchKey, writeList } from './ornaments.js?v=72cc3936';
import { bells, tone } from './sound.js?v=72cc3936';
import { MAX_HUNG, TREE_KEY, autoHang, isUntouched, lightSpots, loadTree, saveTree, snap } from './treebook.js?v=72cc3936';
import { el, make, ornImg, press, replay, toast } from './ui.js?v=72cc3936';

/** はじめから使える、無地の飾り */
const BASICS = new Map([
  ['plain_red', 'あかい たま'], ['plain_gold', 'きんの たま'], ['plain_green', 'みどりの たま'], ['plain_blue', 'あおい たま'],
  ['plain_pink', 'ももいろの たま'], ['plain_purple', 'むらさきの たま'], ['bow_0', 'リボン'], ['bell_0', 'すず'],
  ['light_0', 'きらきら ひかり'], ['berry_0', 'ひいらぎの はっぱ'], ['hat_0', 'サンタぼうし'], ['potato_0', 'ポテト'],
]);

/** 電飾の色 */
const LIGHTS = [
  { name: 'カラフル', colors: ['#ff5a50', '#ffd24a', '#5fe08a', '#6fb4ff', '#ff8cc4', '#ffa04a'] },
  { name: 'きんいろ', colors: ['#ffd257', '#ffe9a8'] },
  { name: 'ゆきいろ', colors: ['#ffffff', '#a9d8ff'] },
  { name: 'あか と みどり', colors: ['#ff4b4b', '#4be08a'] },
  { name: 'けす', colors: [] },
];
const LIGHT_KEY = 'senakuma:xmas:light';

/** @typedef {import('./treebook.js').Hung} Hung */

export function tree() {
  const stage = el('stage');
  const hungBox = el('hung');
  const album = el('album');
  const tip = el('treeTip');
  const star = el('topStar');
  let found = loadFound();
  const kept = watchKey(TREE_KEY);
  const load = () => loadTree((id) => BASICS.has(id) || ornament(id) !== undefined);
  /** 飾ってあるもの（あとのものほど手前） */
  let hung = load();
  /** @type {Hung[][]} 「もどす」のための、1つ前までのようす */
  const past = [];
  /** 'hand' = うごかす、'erase' = はずす、それ以外は飾る飾りの id @type {string} */
  let tool = 'plain_red';

  const nameOf = (/** @type {string} */ id) => BASICS.get(id) ?? ornament(id)?.name ?? '';

  // ------------------------------------------------ 飾ってあるものを描く

  /** @param {Hung} h @param {HTMLElement} img */
  const place = (h, img) => {
    img.style.left = `${h.x * 100}%`;
    img.style.top = `${h.y * 100}%`;
  };
  const draw = () => {
    hungBox.replaceChildren(...hung.map((h) => {
      const img = ornImg(h.id, '', 'orn');
      place(h, img);
      return img;
    }));
    /** @type {HTMLButtonElement} */ (el('undo')).disabled = past.length === 0;
    /** @type {HTMLButtonElement} */ (el('clear')).disabled = hung.length === 0;
  };
  /** いまの飾りつけを記録して、描き直す */
  const keep = () => {
    saveTree(hung);
    kept.wrote();
    draw();
  };
  /** 飾りつけを変える @param {Hung[]} next */
  const change = (next) => {
    past.push(hung);
    if (past.length > 60) past.shift();
    hung = next;
    keep();
  };
  /** 新しく飾ったものを ゆらす @param {number} count */
  const wiggle = (count) => [...hungBox.children].slice(-count).forEach((e) => replay(e, 'new'));

  /** 高いところに飾るほど、高い音が鳴る @param {number} y */
  const ring = (y) => bells([midiToHz([72, 74, 76, 79, 81, 84, 86, 88][Math.max(0, Math.min(7, Math.floor((1 - y) * 8.6)))])], { vol: 0.06 });

  /** @param {string} id @param {{ x: number, y: number }} at */
  const hang = (id, at) => {
    if (hung.length >= MAX_HUNG) {
      toast(`${MAX_HUNG}こも かざったよ！ もう いっぱいみたい`);
      return;
    }
    change([...hung, { id, ...at }]);
    wiggle(1);
    ring(at.y);
    burstAt(/** @type {Element} */ (hungBox.lastElementChild), 9, { power: 0.6 });
  };

  /** 画面の座標を、ツリーの絵の中の割合に直す @param {number} x @param {number} y */
  const toTree = (x, y) => {
    const r = stage.getBoundingClientRect();
    return { x: (x - r.left) / r.width, y: (y - r.top) / r.height };
  };

  // ------------------------------------------------ 飾る・はずす

  let justDragged = false;
  stage.addEventListener('click', (e) => {
    if (justDragged) {
      justDragged = false;
      return;
    }
    if (e.target instanceof Element && e.target.closest('.topStar')) return;
    const i = [...hungBox.children].indexOf(/** @type {Element} */ (e.target));
    if (tool === 'erase') {
      if (i < 0) return;
      burstAt(hungBox.children[i], 8, { power: 0.5 });
      tone(520, 0.16, 'triangle', 0.06, 0, 240);
      change(hung.filter((_, k) => k !== i));
      return;
    }
    if (tool === 'hand') {
      if (i >= 0) replay(hungBox.children[i], 'new');
      else tip.textContent = 'かざりを おさえたまま うごかしてね。ツリーの そとに だすと はずれるよ';
      return;
    }
    const p = toTree(e.clientX, e.clientY);
    const at = snap(p.x, p.y);
    if (at) hang(tool, at);
    else tip.textContent = 'ツリーの 枝のところを タップしてね';
  });

  // つまんで動かす。マウスなら いつでも、指のときは「うごかす」を選んでいるときだけ（ページを送る指の動きと まざらないように）
  stage.addEventListener('pointerdown', (e) => {
    justDragged = false;
    const img = e.target;
    if (!(img instanceof HTMLElement) || !img.classList.contains('orn') || tool === 'erase' || e.button !== 0) return;
    if (e.pointerType === 'touch' && tool !== 'hand') return;
    const i = [...hungBox.children].indexOf(img);
    const from = { x: e.clientX, y: e.clientY };
    let moved = false;
    /** @param {PointerEvent} m */
    const move = (m) => {
      if (!moved && Math.hypot(m.clientX - from.x, m.clientY - from.y) < 5) return;
      if (!moved) img.classList.add('held');
      moved = true;
      place({ id: '', ...toTree(m.clientX, m.clientY) }, img);
    };
    /** @param {PointerEvent} u */
    const up = (u) => {
      img.removeEventListener('pointermove', move);
      img.removeEventListener('pointerup', up);
      img.removeEventListener('pointercancel', up);
      if (!moved) return;
      justDragged = true;
      // 運んでいるあいだに、別のタブの飾りつけに描き直されていたら、やめておく（i 番目が ちがう飾りを指す）
      if (u.type === 'pointercancel' || !img.isConnected) {
        draw();
        return;
      }
      const p = toTree(u.clientX, u.clientY);
      const at = snap(p.x, p.y);
      const rest = hung.filter((_, k) => k !== i);
      if (at) {
        change([...rest, { id: hung[i].id, ...at }]);
        wiggle(1);
        ring(at.y);
      } else {
        burst(u.clientX, u.clientY, 8, { power: 0.5 });
        tone(520, 0.16, 'triangle', 0.06, 0, 240);
        change(rest);
      }
    };
    img.setPointerCapture(e.pointerId);
    img.addEventListener('pointermove', move);
    img.addEventListener('pointerup', up);
    img.addEventListener('pointercancel', up);
  });
  // マウスのときは、どの道具でも飾りに触れるようにする
  stage.addEventListener('pointerenter', (e) => stage.classList.toggle('mouse', e.pointerType !== 'touch'));

  // ------------------------------------------------ 飾りの棚

  /** @param {string} id */
  const choose = (id) => {
    tool = id;
    for (const b of document.querySelectorAll('#album [data-id], #basics [data-id]')) press(b, /** @type {HTMLElement} */ (b).dataset.id === id);
    for (const b of document.querySelectorAll('[data-tool]')) press(b, /** @type {HTMLElement} */ (b).dataset.tool === id);
    stage.classList.toggle('grab', id === 'hand');
    stage.classList.toggle('erase', id === 'erase');
    tip.textContent = id === 'hand' ? 'かざりを つまんで うごかそう。ツリーの そとに だすと はずれるよ'
      : id === 'erase' ? 'はずしたい かざりを タップしてね'
        : `「${nameOf(id)}」を ツリーの すきなところに タップ！`;
  };

  /** 棚のボタン。マウスなら、つまんでツリーまで運べる @param {string} id */
  const shelf = (id) => {
    const b = make('button', { type: 'button', label: nameOf(id), title: nameOf(id) }, [ornImg(id)]);
    b.dataset.id = id;
    let carried = false;
    b.addEventListener('click', () => {
      if (carried) {
        carried = false;
        return;
      }
      if (tool === id) {
        // 選んだものを もう一度押すと、あいている所に飾る（マウスや指が使えなくても飾れる）
        hang(id, autoHang([id], hung, 1)[0] ?? { x: 0.5, y: 0.5 });
        return;
      }
      choose(id);
      tone(700, 0.07, 'triangle', 0.06);
    });
    b.addEventListener('pointerdown', (e) => {
      carried = false;
      if (e.pointerType === 'touch' || e.button !== 0) return;
      /** @type {HTMLImageElement | undefined} */
      let ghost;
      const from = { x: e.clientX, y: e.clientY };
      /** @param {PointerEvent} m */
      const move = (m) => {
        if (!ghost && Math.hypot(m.clientX - from.x, m.clientY - from.y) < 6) return;
        if (!ghost) {
          choose(id);
          document.body.append((ghost = ornImg(id, '', 'ghost')));
        }
        ghost.style.left = `${m.clientX}px`;
        ghost.style.top = `${m.clientY}px`;
      };
      /** @param {PointerEvent} u */
      const up = (u) => {
        removeEventListener('pointermove', move);
        removeEventListener('pointerup', up);
        removeEventListener('pointercancel', up);
        if (!ghost) return;
        ghost.remove();
        // つまんで運んだあとの click は、棚の上で離したときだけ来る。そのときだけ無視する
        carried = u.target instanceof Node && b.contains(u.target);
        const p = toTree(u.clientX, u.clientY);
        const at = u.type === 'pointerup' ? snap(p.x, p.y) : null;
        if (at) hang(id, at);
      };
      addEventListener('pointermove', move);
      addEventListener('pointerup', up);
      addEventListener('pointercancel', up);
    });
    return b;
  };

  /** まだ見つけていないもの。押すと、どこにあるか教える @param {import('./ornaments.js').Ornament} o */
  const hidden = (o) => {
    const b = make('button', { type: 'button', className: 'locked', label: 'まだ みつけていない オーナメント' }, [ornImg(o.id)]);
    b.addEventListener('click', () => {
      tone(300, 0.1, 'triangle', 0.05);
      replay(b, 'no');
      tip.textContent = o.game ? `これは「${GAME_NAMES[o.game]}」で みつかるよ。カレンダーの ${o.door}日の とびらにも いるみたい` : 'ほかの 24こを ぜんぶ あつめると、てっぺんに 星が ともるよ';
    });
    return b;
  };

  const shelves = () => {
    album.replaceChildren(...ORNAMENTS.filter((o) => o.id !== STAR_ID).map((o) => (found.has(o.id) ? shelf(o.id) : hidden(o))));
    el('albumCount').textContent = `${found.size} / ${ORNAMENTS.length}`;
    const lit = found.has(STAR_ID);
    star.classList.toggle('lit', lit);
    star.setAttribute('aria-label', lit ? 'てっぺんの 星' : 'てっぺんの 星（まだ ともっていない）');
    press(star, lit);
    choose(tool);
  };

  // ------------------------------------------------ 道具

  for (const b of document.querySelectorAll('[data-tool]')) {
    b.addEventListener('click', () => {
      choose(String(/** @type {HTMLElement} */ (b).dataset.tool));
      tone(620, 0.06, 'triangle', 0.06);
    });
  }
  el('undo').addEventListener('click', () => {
    const before = past.pop();
    if (!before) return;
    hung = before;
    keep();
    tone(390, 0.1, 'triangle', 0.06);
    tip.textContent = 'ひとつ まえに もどしたよ';
  });
  el('clear').addEventListener('click', () => {
    if (hung.length === 0) return;
    change([]);
    tone(520, 0.3, 'triangle', 0.06, 0, 160);
    tip.textContent = 'ぜんぶ はずしたよ。まちがえたら「もどす」で もとどおり';
  });
  el('auto').addEventListener('click', () => {
    const mine = ORNAMENTS.filter((o) => o.id !== STAR_ID && found.has(o.id)).map((o) => o.id);
    // 見つけたオーナメントを多めに、無地の玉を あいだに まぜる
    const add = autoHang([...mine, ...mine, ...BASICS.keys()], hung, 14);
    if (add.length === 0) {
      toast('もう いっぱい かざってあるよ！');
      return;
    }
    change([...hung, ...add]);
    wiggle(add.length);
    bells([784, 988, 1175, 1568, 1976], { gap: 0.07 });
    tip.textContent = `おまかせで ${add.length}こ かざったよ！`;
    // 光る順番を待つあいだに 続けて押すと、飾りは描き直されて別の要素になる。光らせるときに さがし直す
    const from = hung.length - add.length;
    add.forEach((_, i) => setTimeout(() => {
      const img = hungBox.children[from + i];
      if (img) burstAt(img, 5, { power: 0.5 });
    }, i * 45));
  });

  const keptLight = watchKey(LIGHT_KEY);
  const loadLight = () => {
    const n = Number(readList(LIGHT_KEY)[0]);
    return n in LIGHTS ? n : 0;
  };
  let mode = loadLight();
  const spots = lightSpots();
  const paintLights = () => {
    const { colors } = LIGHTS[mode];
    el('bulbs').classList.toggle('off', colors.length === 0);
    // 3つの組に分けて、かわるがわる光らせる
    el('bulbs').replaceChildren(...(colors.length === 0 ? [] : [0, 1, 2]).map((k) => make('span', {}, spots.filter((s) => s.n % 3 === k).map((s) => {
      const b = make('i');
      b.style.cssText = `left:${s.x * 100}%;top:${s.y * 100}%;--c:${colors[s.n % colors.length]}`;
      return b;
    }))));
  };
  el('light').addEventListener('click', () => {
    mode = (mode + 1) % LIGHTS.length;
    writeList(LIGHT_KEY, [mode]);
    keptLight.wrote();
    paintLights();
    tip.textContent = `ひかりの いろ: ${LIGHTS[mode].name}`;
    tone(900, 0.08, 'triangle', 0.05);
  });

  star.addEventListener('click', () => {
    if (found.has(STAR_ID)) {
      burstAt(star, 40, { kinds: ['star'], colors: ['#ffd257', '#fff6cf', '#ffffff'] });
      bells([1046.5, 1318.5, 1568, 2093, 2637], { gap: 0.1 });
      confetti(60);
      tip.textContent = pick(['きらきら！ ねがいごとを ひとつ どうぞ', 'せかいで ひとつの きみの ツリーだね', 'てっぺんの 星が ぴかぴかだ！']);
    } else {
      tone(300, 0.1, 'triangle', 0.05);
      tip.textContent = `オーナメントを ぜんぶ あつめると、星が ともるよ（あと ${ORNAMENTS.length - 1 - [...found].filter((id) => id !== STAR_ID).length}こ）`;
    }
  });

  // はじめて来たときは、さみしくないように 少しだけ飾っておく（記録はしない。飾りはじめると保存される）
  if (isUntouched()) hung = autoHang([...BASICS.keys()], [], 12, seeded(7));
  el('basics').append(...[...BASICS.keys()].map(shelf));
  paintLights();
  shelves();
  draw();

  return {
    /** 見つけたオーナメントが増えたとき（とびらを開けた・ゲームから戻ってきた） */
    refresh() {
      found = loadFound();
      shelves();
    },
    /** 別のタブや、このページから開いた先で 飾りつけが変わっていたら、新しいほうに合わせる */
    sync() {
      if (kept.news() !== null) {
        hung = load();
        past.length = 0; // 「もどす」で古い飾りつけに戻ると、よそで飾ったものが消えてしまう
        draw();
      }
      if (keptLight.news() !== null) {
        mode = loadLight();
        paintLights();
      }
    },
  };
}

/** 毎回おなじ順に出る乱数 @param {number} seed */
function seeded(seed) {
  let s = seed;
  return () => ((s = (s * 16807) % 2147483647) - 1) / 2147483646;
}
