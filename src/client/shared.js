export const { lang, t, base, cities, homes, cases, leads } = JSON.parse(document.getElementById('data').textContent);
import { toHtml } from '../lib/marks.mjs';
import { drawings } from './drawings.js';
import { tally } from './visits.js';

export const $ = s => document.querySelector(s);
export const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
export const sorted = cases;
export const esc = s => String(s ?? '').replace(/[&<>"]/g, x => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[x]);
const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
export const month = d => { const [y, m] = d.split('-'); return lang === 'zh' ? `${y} 年 ${+m} 月` : `${MONTHS[m - 1]} ${y}`; };
// 依次填进 {}；数量用 [单数, 复数]
export const say = (s, ...a) => (Array.isArray(s) ? s[a[0] === 1 ? 0 : 1] : s).replace(/\{\}/g, () => a.shift());
export const place = c => [cities[c.city].name, c.area].filter(Boolean).join(t.sep);
export const hashParts = () => location.hash.slice(1).split('/').map(s => { try { return decodeURIComponent(s); } catch { return s; } });

const where = c => `<dt>${t.where}</dt><dd>${c.map ? `<a href="${esc(c.map)}" target="_blank" rel="noopener" title="${t.openMap}">${esc(place(c))}</a>` : esc(place(c))}</dd>`;
// 线索是一张横线索引卡：只有店名、地点和线报
export const card = (c, link) => `<article class="sheet lead-card"><h2>${say(t.leadTitle, esc(c.name))}</h2>
<div class="ruled"><dl>${where(c)}</dl>${c.why ? `<h3>${t.why}</h3><p class="say">${esc(c.why)}</p>` : ''}${link || ''}</div></article>`;
export const paper = (c, link) => c.lead ? card(c, link) : sheet(c, link);
export const art = c => `<svg viewBox="0 0 120 112" fill="none" stroke="#26302c" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${drawings[c.id] || drawings.cover}</svg>`;
export const sheet = (c, link) => `<article class="sheet"><h2>${say(t.title, esc(c.name))}</h2>
<div class="side"><div class="photo">${art(c)}</div></div>
<div class="body"><dl>${where(c)}
${c.date ? `<dt>${t.when}</dt><dd>${month(c.date)}</dd>` : ''}
${c.visits ? `<dt>${t.times}</dt><dd>${tally(c.visits, lang, t, say)}</dd>` : ''}</dl>
<h3>${t.dishes}</h3><ul class="dishes">${c.dishes.map(d => `<li><b>${esc(d.name)}</b><span class="price">${esc(d.price)}</span></li>`).join('')}</ul></div>
<div class="notes">${c.text ? `<h3>${t.notes}</h3><div class="say">${toHtml(esc(c.text))}</div>` : ''}
${link || ''}</div></article>${c.photos?.files.length ? `<button type="button" class="envelope" data-photos="${esc(c.id)}"><b>${esc(c.photos.label || t.photos)}</b><span>${say(t.count, c.photos.files.length)}</span></button>` : ''}`;
