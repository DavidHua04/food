import { unmark } from '../lib/marks.mjs';
import { wear } from './visits.js';
import { $, base, cities, sorted, month, esc, sheet, hashParts, place, t } from './shared.js';

const wide = matchMedia('(min-width: 901px)');
$('#city').insertAdjacentHTML('beforeend', Object.entries(cities).map(([k, c]) => `<option value="${k}">${esc(c.name)}</option>`).join(''));
const pick = k => $('#' + k).value;

function render(moved) {
  const id = hashParts()[0], q = pick('q').trim().toLowerCase();
  const list = sorted.filter(c => (!pick('city') || c.city === pick('city'))
    && [c.name, place(c), unmark(c.text ?? ''), ...c.dishes.map(d => d.name)].join(' ').toLowerCase().includes(q)).reverse();
  const open = list.find(c => c.id === id) || (wide.matches ? list[0] : null);
  const paper = c => sheet(c, `<p><a href="${base}#${c.city}/${c.id}">${t.onBoard}</a></p>`);
  $('#drawer').innerHTML = list.map((c, i) => `<li class="folder ${c === open ? 'open' : ''}" style="--n:${i % 4}"${wear(c.visits) ? ` data-wear="${wear(c.visits)}"` : ''}>
<button type="button" data-id="${c.id}" aria-expanded="${c === open}"><span class="tab">${esc(c.name)}</span>
<span class="front">${esc([place(c), c.date && month(c.date)].filter(Boolean).join(t.sep))}</span></button>
${c === open && !wide.matches ? `<div class="inside">${paper(c)}</div>` : ''}</li>`).join('') || `<li class="empty">${t.none}</li>`;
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
