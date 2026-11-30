// 世界地图上的痕迹：咖啡渍（住了多久）、邮戳（年月）、路线（怎么搬的）、杯子（现在在哪里）
import { lang, t } from './shared.js';

const SHORT = ['JAN', 'FEB', 'MAR', 'APR', 'MAY', 'JUN', 'JUL', 'AUG', 'SEP', 'OCT', 'NOV', 'DEC'];
// 十二个月的墨色：冬灰蓝，春由梅到绿，夏由青到蓝，入秋转金、转红
const INKS = ['#55627a', '#7a5a86', '#a8456b', '#587a2c', '#34753f', '#12766f', '#1c6a99', '#8c5c08', '#a05412', '#ab3f18', '#84452b', '#42627a'];
export const ink = d => INKS[d.split('-')[1] - 1] ?? '#4b544f';
const when = d => { const [y, m] = d.split('-'); return !m ? y : lang === 'zh' ? `${y}.${m}` : `${SHORT[m - 1]} ${y}`; };

export const dates = h => `${h.from ? when(h.from) : ''} – ${h.to ? when(h.to) : t.now}`.trim();
const stamp = (d, word, cls) => `<i class="stamp ${cls}" style="color:${ink(d)}"><small>${word}</small>${when(d)}</i>`;
export const stamps = h => `<span class="stamps">${h.from ? stamp(h.from, t.arrive, 'in') : ''}${h.to ? stamp(h.to, t.leave, 'out') : `<em>${t.here}</em>`}</span>`;

// 同一个地方每次画出来都一样
function random(seed) {
  let a = [...seed].reduce((n, c) => Math.imul(n ^ c.charCodeAt(0), 16777619), 2166136261);
  return () => { a = a + 0x6d2b79f5 | 0; let x = Math.imul(a ^ a >>> 15, 1 | a); x = x + Math.imul(x ^ x >>> 7, 61 | x) ^ x; return ((x ^ x >>> 14) >>> 0) / 4294967296; };
}
const months = d => { const [y, m] = d.split('-'); return y * 12 + (m ? m - 1 : 0); };
function years(h) {
  // 不写从哪年开始，就画固定的一沓，不代表年数
  if (!h.from) return 8;
  const now = new Date(), n = ((h.to ? months(h.to) : now.getFullYear() * 12 + now.getMonth()) - months(h.from)) / 12;
  // 不知道月份就只算整年
  return Math.max(0, h.from.includes('-') && (!h.to || h.to.includes('-')) ? n : Math.floor(n));
}
// 住满一年一整圈，余下的月份是没画完的一段
export function stain(h) {
  const r = random(h.name.zh), n = years(h), full = Math.floor(n), out = [];
  const ring = (part, i) => {
    const turn = r() * 6.28, far = i ? 4 + r() * Math.min(13, 3 + full) : 0, way = r() * 6.28;
    const cx = 70 + Math.cos(way) * far, cy = 70 + Math.sin(way) * far, R = 33 + r() * 4, a = r() * 6.28, b = r() * 6.28;
    const steps = Math.max(3, Math.round(48 * part)), line = [];
    for (let k = 0; k <= steps; k++) {
      const q = turn + part * 6.2832 * k / steps, d = R + Math.sin(q * 2 + a) * .9 + Math.sin(q * 5 + b) * .45;
      line.push(`${(cx + Math.cos(q) * d).toFixed(1)} ${(cy + Math.sin(q) * d).toFixed(1)}`);
    }
    const d = `M${line.join('L')}${part === 1 ? 'Z' : ''}`, o = .13 + .3 / Math.sqrt(full + 1);
    // 外缘干得最深，里面一层淡
    out.push(`<path d="${d}" stroke-width="${(4 + r() * 2.5).toFixed(1)}" opacity="${(o * .6).toFixed(2)}"/><path d="${d}" stroke-width="${(1 + r()).toFixed(1)}" opacity="${o.toFixed(2)}" stroke-dasharray="${(40 + r() * 90).toFixed(0)} ${(r() * 7).toFixed(0)}"/>`);
  };
  for (let i = 0; i < full; i++) ring(1, i);
  if (n - full > .04) ring(n - full, full);
  for (let i = 0; i < 4; i++) {
    const q = r() * 6.28, d = 48 + r() * 14;
    out.push(`<circle cx="${(70 + Math.cos(q) * d).toFixed(1)}" cy="${(70 + Math.sin(q) * d).toFixed(1)}" r="${(.8 + r() * 1.9).toFixed(1)}" fill="#6b4020" stroke="none" opacity=".4"/>`);
  }
  return `<svg viewBox="0 0 140 140" fill="none" stroke="#6b4020" stroke-linecap="round" aria-hidden="true">${out.join('')}</svg>`;
}

export const cup = `<svg viewBox="0 0 64 72" fill="none" stroke="#26302c" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><g class="steam" stroke="#fff" stroke-width="3"><path d="M22 24c-5-6 5-9 0-16"/><path d="M33 22c-5-6 5-10 0-17"/><path d="M43 24c-5-6 5-9 0-16"/></g><ellipse cx="32" cy="61" rx="28" ry="7" fill="#f1f2ec"/><path d="M51 40c12-3 12 13-3 12" /><path d="M12 35c0 16 5 25 20 25s20-9 20-25z" fill="#f1f2ec"/><ellipse cx="32" cy="35" rx="20" ry="6" fill="#f1f2ec"/><ellipse cx="32" cy="36" rx="15.5" ry="3.6" fill="#6b4020" stroke="none"/></svg>`;

// 每次搬家一条弧线，颜色和离开、到达那枚戳的墨色一样
export function routes(homes, place) {
  return homes.slice(1).map((h, i) => {
    const a = place(homes[i].at), b = place(h.at), [dx, dy] = [b[0] - a[0], b[1] - a[1]], bend = Math.abs(dx) > 40 ? .16 : .32;
    const c = [a[0] + dx / 2 - dy * bend, a[1] + dy / 2 + dx * bend], pts = [];
    for (let k = 0; k <= 60; k++) { const q = k / 60, p = 1 - q; pts.push([0, 1].map(j => p * p * a[j] + 2 * p * q * c[j] + q * q * b[j])); }
    return { color: ink(h.from), pts };
  });
}
// 画到 progress（0 到 1）为止
export function drawn(list, progress) {
  return list.map(({ color, pts }, i) => {
    const q = Math.min(1, Math.max(0, progress * list.length - i)) * (pts.length - 1), k = Math.floor(q), path = pts.slice(0, k + 1);
    if (k < pts.length - 1) path.push([0, 1].map(j => pts[k][j] + (pts[k + 1][j] - pts[k][j]) * (q - k)));
    return { type: 'Feature', properties: { color }, geometry: { type: 'LineString', coordinates: path } };
  }).filter((f, i) => progress * list.length > i);
}
