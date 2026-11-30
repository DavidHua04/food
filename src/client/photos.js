// 证物袋：点开信封才建立照片桌面，也才开始加载图片
import { cases, esc, say, t } from './shared.js';

let dialog, c, at = null;
const files = () => c.photos.files;
const alt = i => files()[i].note || say(t.alt, c.name, i + 1);
const img = (i, small) => `<img src="${esc(small ? files()[i].thumb : files()[i].src)}" alt="${esc(alt(i))}">`;

function draw() {
  const many = files().length > 1;
  dialog.innerHTML = `<div class="table-top"><h2>${esc(c.name)}</h2>${at !== null && many ? `<button type="button" class="chip" data-act="spread">${t.spread}</button>` : ''}<button type="button" class="chip" data-act="close">${t.putBack}</button></div>` + (at === null
    ? `<div class="spread">${files().map((f, i) => `<button type="button" class="print" data-i="${i}" style="--r:${[-3, 2, -1, 4][i % 4]}deg">${img(i, true)}</button>`).join('')}</div>`
    : `<figure class="single">${img(at)}<figcaption>${files()[at].note ? `<p>${esc(files()[at].note)}</p>` : ''}${many ? `<button type="button" class="chip" data-act="prev">${t.prev}</button><span aria-live="polite">${at + 1} / ${files().length}</span><button type="button" class="chip" data-act="next">${t.next}</button>` : ''}</figcaption></figure>`);
  dialog.querySelectorAll('img').forEach(x => { x.onerror = () => x.replaceWith(Object.assign(document.createElement('p'), { className: 'lost', textContent: t.lost })); });
}
function act(a) {
  const n = files().length;
  if (a === 'close') return dialog.close();
  const from = at;
  at = a === 'spread' ? null : (at + (a === 'next' ? 1 : n - 1)) % n;
  draw();
  dialog.querySelector(a === 'spread' ? `[data-i="${from}"]` : `[data-act=${a}]`)?.focus();
}
function open(id) {
  c = cases.find(x => x.id === id);
  if (!dialog) {
    dialog = document.createElement('dialog');
    dialog.className = 'table';
    dialog.setAttribute('aria-label', t.photos);
    document.body.append(dialog);
    dialog.onclick = e => {
      const b = e.target.closest('button');
      if (b?.dataset.act) act(b.dataset.act);
      else if (b) { at = +b.dataset.i; draw(); dialog.querySelector('[data-act=next]')?.focus(); }
    };
    dialog.onkeydown = e => {
      if (e.key === 'Escape') { e.preventDefault(); e.stopPropagation(); act(at !== null && files().length > 1 ? 'spread' : 'close'); }
      else if (at !== null && files().length > 1 && e.key === 'ArrowRight') act('next');
      else if (at !== null && files().length > 1 && e.key === 'ArrowLeft') act('prev');
    };
    // 手机左右滑动翻看
    let x0 = null, y0 = 0;
    dialog.addEventListener('touchstart', e => { x0 = e.touches.length === 1 ? e.touches[0].clientX : null; y0 = e.touches[0].clientY; }, { passive: true });
    dialog.addEventListener('touchend', e => {
      if (x0 === null || at === null || files().length < 2) return;
      const dx = e.changedTouches[0].clientX - x0, dy = e.changedTouches[0].clientY - y0;
      if (Math.abs(dx) > 50 && Math.abs(dx) > 2 * Math.abs(dy)) act(dx < 0 ? 'next' : 'prev');
    });
    dialog.onclose = () => { if (!dialog.open) dialog.innerHTML = ''; };
  }
  at = files().length > 1 ? null : 0;
  draw();
  dialog.showModal();
}
document.addEventListener('click', e => {
  const b = e.target.closest('[data-photos]');
  if (b) open(b.dataset.photos);
});
addEventListener('hashchange', () => dialog?.open && dialog.close());
