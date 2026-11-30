import { $, base, cities, sorted, month, esc, sheet, hashParts } from './shared.js';

const wide = matchMedia('(min-width: 901px)');
const fill = (id, list) => $(id).insertAdjacentHTML('beforeend', list.map(x => `<option>${x}</option>`).join(''));
fill('#city', Object.keys(cities));
const pick = k => $('#' + k).value;

function render(moved) {
  const id = hashParts()[0], q = pick('q').trim().toLowerCase();
  const list = sorted.filter(c => (!pick('city') || c.city === pick('city'))
    && [c.name, c.city, c.area, c.text, ...c.dishes.map(d => d.name)].join(' ').toLowerCase().includes(q)).reverse();
  const open = list.find(c => c.id === id) || (wide.matches ? list[0] : null);
  const paper = c => sheet(c, `<p><a href="${base}#${c.city}/${c.id}">在线索板上查看</a></p>`);
  $('#drawer').innerHTML = list.map((c, i) => `<li class="folder ${c === open ? 'open' : ''}" style="--n:${i % 4}">
<button type="button" data-id="${c.id}" aria-expanded="${c === open}"><span class="tab">${esc(c.name)}</span>
<span class="front">${esc([c.city, c.area, c.date && month(c.date)].filter(Boolean).join('，'))}</span></button>
${c === open && !wide.matches ? `<div class="inside">${paper(c)}</div>` : ''}</li>`).join('') || '<li class="empty">没有符合的卷宗，换个条件看看。</li>';
  $('#reader').hidden = !open;
  $('#reader').innerHTML = open && wide.matches ? paper(open) : '';
  $('#reader').scrollTop = 0;
  if (moved && open?.id === id) {
    $('.folder.open button').focus({ preventScroll: true });
    $('.folder.open').scrollIntoView({ block: wide.matches ? 'nearest' : 'start' });
  }
}
$('#tools').oninput = () => render();
$('#tools').onsubmit = e => e.preventDefault();
$('#drawer').onclick = e => {
  const b = e.target.closest('button[data-id]');
  if (b) location.hash = !wide.matches && b.getAttribute('aria-expanded') === 'true' ? '' : b.dataset.id;
};
addEventListener('hashchange', () => render(true));
wide.addEventListener('change', () => render());
render(true);
