// 去过几次。visits 是 { n, more }，more 表示“至少 n 次”；没写就什么都不画。
const MAX = 5; // 最多画几个“正”，再多就直接写总数
// 正字按笔顺。每个字稍微歪一点，像手写的。
const ZHENG = ['M3 4.6Q13 3.2 24 4', 'M13.4 4.4Q12.8 14 13.4 25', 'M13.6 13.6Q18 12.6 22 13.2', 'M6.4 12.4Q5.8 19 6.4 25', 'M1.6 25.6Q13 24.4 26 25.2'];
const BARS = ['M4 4Q4.6 14 3.6 25', 'M10 3.4Q9.4 14 10.2 25.6', 'M16 4.2Q16.6 15 15.6 25', 'M22 3.4Q21.4 14 22.2 25.2', 'M-.6 20.6Q12 14 27.4 8'];
const TILT = [-2, 1.5, -1, 2.5, -1.5];

export function tally({ n, more }, lang, t, say) {
  const strokes = lang === 'zh' ? ZHENG : BARS, shown = Math.min(n, MAX * 5);
  const groups = Array.from({ length: Math.ceil(shown / 5) }, (_, i) => strokes.slice(0, shown - i * 5));
  const svg = groups.map((g, i) => `<svg viewBox="-2 0 31 29" style="--t:${TILT[i]}deg" aria-hidden="true">${g.map(d => `<path d="${d}"/>`).join('')}</svg>`).join('');
  const full = say(more ? t.atLeast : t.nTimes, n);
  // 画不下或不确切时，笔画后面写出来；否则文字只给读屏软件
  return `<span class="tally">${svg}<span class="${more || n > shown ? 'tally-note' : 'unseen'}">${full}</span></span>`;
}

// 旧针孔：除了现在这颗图钉，以前每次留一个，最多 4 个
const HOLES = [[31, 2.6], [69, 3.4], [20, 8.5], [61, 11]];
export const holes = v => (v ? HOLES.slice(0, Math.min(HOLES.length, v.n - 1)) : []).map(([x, y]) => `<i class="hole" style="left:${x}%;top:${y}px"></i>`).join('');

// 档案夹磨损：3 次起 1 级，6 次起 2 级，10 次起 3 级
export const wear = v => (!v || v.n < 3 ? 0 : v.n < 6 ? 1 : v.n < 10 ? 2 : 3);
