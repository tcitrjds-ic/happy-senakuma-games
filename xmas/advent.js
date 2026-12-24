// @ts-check
/** アドベントカレンダー。その日までの とびらを開けると、オーナメントと ひとことが出てくる */
import { DOOR_NOTES, DOOR_ORDER, countdown, openableDoors } from './calendar.js?v=72cc3936';
import { confetti, burstAt } from './fx.js?v=72cc3936';
import { ORNAMENTS, addFound, readList, writeList } from './ornaments.js?v=72cc3936';
import { bells, shake, tone } from './sound.js?v=72cc3936';
import { el, make, ornImg, replay, toast } from './ui.js?v=72cc3936';

const DOORS_KEY = 'senakuma:xmas:doors';

/** @param {() => void} onFound オーナメントが増えたとき */
export function advent(onFound) {
  const note = el('doorNote');
  /** 開けた とびらの日 @type {Set<number>} */
  const opened = new Set();
  /** 記録してある分を足す。開けた とびらが閉まることは ないので、別のタブで開けた分と いつも合わせてよい */
  const recall = () => {
    for (const n of readList(DOORS_KEY)) if (Number.isInteger(n) && Number(n) >= 1 && Number(n) <= 25) opened.add(Number(n));
  };
  recall();
  /** いま note に出ているのが あいさつか（とびらの おはなしを出したら false） */
  let greeting = true;

  /** @param {number} day @param {boolean} isNew */
  const show = (day, isNew) => {
    greeting = false;
    const o = ORNAMENTS[day - 1];
    note.replaceChildren(
      ornImg(o.id),
      make('div', {}, [
        make('h3', { textContent: `12月${day}日　${o.name}` }),
        make('p', { textContent: `${DOOR_NOTES[day - 1]}。`.replace(/([？！])。$/, '$1') }),
        ...(isNew ? [make('p', {}, [make('em', { textContent: 'オーナメントを もらったよ！ ツリーに かざってね' })])] : []),
      ]),
    );
  };

  const cells = new Map(DOOR_ORDER.map((day) => {
    const b = make('button', { type: 'button', className: 'door' }, (day === 25 ? ['2', '5'] : [String(day)]).map((n) => make('span', { className: 'leaf', textContent: n })));
    if (day === 25) b.classList.add('gold');
    b.addEventListener('click', () => {
      const can = openableDoors(new Date());
      if (day > can) {
        replay(b, 'no');
        tone(210, 0.12, 'triangle', 0.06);
        const wait = day - new Date().getDate();
        toast(new Date().getMonth() === 11 ? `${day}日の とびらは あと ${wait}にち まってね` : 'とびらは 12月に なったら ひらくよ');
        return;
      }
      const first = !opened.has(day);
      const got = addFound(ORNAMENTS[day - 1].id);
      if (first) {
        recall();
        opened.add(day);
        writeList(DOORS_KEY, [...opened].sort((p, q) => p - q));
        tone(180, 0.3, 'sawtooth', 0.02, 0, 250);
        bells([784, 988, 1175, 1568], { gap: 0.08 });
        burstAt(b, 26);
        if (day === 25) {
          confetti(220);
          setTimeout(() => shake(12), 400);
        }
      } else {
        bells([1175]);
      }
      if (got.gotStar) toast('25しゅるい ぜんぶ そろった！ ツリーの てっぺんに 星が ともったよ', 5200);
      paint();
      show(day, got.isNew);
      if (got.isNew || got.gotStar) onFound();
    });
    return /** @type {const} */ ([day, b]);
  }));
  el('doors').append(...cells.values());

  const paint = () => {
    const can = openableDoors(new Date());
    for (const [day, b] of cells) {
      const open = opened.has(day) && day <= can;
      b.classList.toggle('open', open);
      b.classList.toggle('ready', !open && day <= can);
      b.classList.toggle('shut', day > can);
      // 中の絵は、開けるまで読みこまない（のぞき見もできない）
      if (open && !b.querySelector('img')) b.prepend(ornImg(ORNAMENTS[day - 1].id));
      b.setAttribute('aria-label', `12月${day}日の とびら（${open ? 'あいている' : day <= can ? 'あけられる' : 'まだ あかない'}）`);
    }
  };

  /** きょうの日付と、あけられる まい数の案内 */
  const greet = () => {
    const now = new Date();
    const can = openableDoors(now);
    const c = countdown(now);
    const left = [...cells.keys()].filter((d) => d <= can && !opened.has(d)).length;
    const title = can === 0 ? '12月に なったら はじまるよ' : c.phase === 'day' ? 'メリークリスマス！' : `きょうは ${now.getMonth() + 1}月${now.getDate()}日`;
    const text = can === 0 ? '12月1日から、まいにち 1つずつ とびらが ひらくよ。' : left > 0 ? `ひかっている とびらは もう あけられるよ。のこり ${left}まい！` : 'あけた とびらを もういちど タップすると、おはなしが よめるよ。';
    if (note.textContent === title + text) return; // 同じことを もういちど読み上げさせない
    note.replaceChildren(ornImg('bell'), make('div', {}, [make('h3', { textContent: title }), make('p', { textContent: text })]));
  };
  /** とびらと案内を、いまの日付と記録に合わせる。読んでいる とびらの おはなしは消さない */
  const update = () => {
    recall();
    paint();
    if (greeting) greet();
  };
  update();

  // 開いたまま日付が変わったら、つぎの とびらを光らせて、案内も きょうのものにする
  let day = new Date().toDateString();
  setInterval(() => {
    const now = new Date().toDateString();
    if (now === day) return;
    day = now;
    update();
  }, 20000);

  return {
    /** 別のタブで とびらを開けたときや、しばらくして もどってきたとき */
    sync: update,
  };
}
