export const { base, cities, cases } = JSON.parse(document.getElementById('data').textContent);
import { drawings } from './drawings.js';

export const $ = s => document.querySelector(s);
export const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
export const sorted = cases;
export const esc = s => String(s ?? '').replace(/[&<>"]/g, x => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[x]);
export const month = d => { const [y, m] = d.split('-'); return `${y} 年 ${+m} 月`; };
export const hashParts = () => location.hash.slice(1).split('/').map(s => { try { return decodeURIComponent(s); } catch { return s; } });

export const art = c => `<svg viewBox="0 0 120 112" fill="none" stroke="#26302c" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${drawings[c.id] || drawings.cover}</svg>`;
export const sheet = (c, link) => `<article class="sheet"><h2>关于${esc(c.name)}一案的调查报告</h2>
<div class="side"><div class="photo">${art(c)}</div></div>
<div class="body"><dl><dt>案发地点</dt><dd>${esc([c.city, c.area].filter(Boolean).join('，'))}</dd>
${c.date ? `<dt>案发时间</dt><dd>${month(c.date)}</dd>` : ''}</dl>
<h3>涉案菜品</h3><ul class="dishes">${c.dishes.map(d => `<li><b>${esc(d.name)}</b><span class="price">${esc(d.price)}</span></li>`).join('')}</ul></div>
<div class="notes">${c.text ? `<h3>调查笔记</h3><div class="say">${esc(c.text)}</div>` : ''}
${link || ''}</div></article>${c.photos?.files.length ? `<button type="button" class="envelope" data-photos="${esc(c.id)}"><b>${esc(c.photos.label || '现场照片')}</b><span>${c.photos.files.length} 张</span></button>` : ''}`;
