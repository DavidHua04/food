import * as ml from 'maplibre-gl';
import workerUrl from 'maplibre-gl/dist/maplibre-gl-worker.mjs?worker&url';
import { $, base, cities, homes, leads, esc, still, sorted, art, paper, hashParts, say, t } from './shared.js';
import { cup, dates, drawn, routes, stain, stamps } from './travel.js';
import { label } from './labels.js';
import { holes } from './visits.js';
import { mapStyle } from './mapstyle.js';

ml.setWorkerUrl(workerUrl);
let map, pins = [], markers = [], clues = [], city = null, active = null, settled = false, exitZoom = 0, enterZoom = 0, trip = 0;
const names = Object.keys(cities);
const inCity = n => sorted.filter(c => c.city === n);
const leadsIn = n => leads.filter(c => c.city === n);
const everything = [...sorted, ...leads];
const middle = n => { const [a, b] = cities[n].range; return [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2]; };
// 世界地图上的点：住过的地方，加上没住过但写过店的城市
const spots = [...homes, ...names.filter(n => !homes.some(h => h.city === n)).map(n => ({ id: n, label: cities[n].name, at: middle(n), city: n, card: 'down' }))];
// 世界地图以太平洋为中心，美洲的经度加 360
const pacific = ([x, y]) => [x < -25 ? x + 360 : x, y];
const phone = () => innerWidth <= 640;
const bounds = pts => pts.reduce((b, p) => b.extend(p), new ml.LngLatBounds());
const go = (...p) => { location.hash = p.join('/'); };

// 辖区外的灰色遮罩：整个世界挖掉一个圆角方形
function mask(n) {
  const [[w, s], [e, t]] = cities[n].range, [x, y] = middle(n), ring = [];
  const k = v => Math.sign(v) * Math.abs(v) ** .4;
  for (let i = 0; i <= 96; i++) {
    const a = (i / 96) * 2 * Math.PI;
    ring.push([x + (e - w) / 2 * k(Math.cos(a)), y + (t - s) / 2 * k(Math.sin(a))]);
  }
  const world = [[-180, -85], [180, -85], [180, 85], [-180, 85], [-180, -85]];
  return [{ type: 'Feature', properties: {}, geometry: { type: 'Polygon', coordinates: [world, ring.reverse()] } }];
}
const line = pts => pts.length > 1 ? [{ type: 'Feature', properties: {}, geometry: { type: 'LineString', coordinates: pts } }] : [];
const put = (id, features) => map.getSource(id).setData({ type: 'FeatureCollection', features });

// 再缩小一级就回到世界地图，所以活动范围取“整个辖区刚好放下”时的两倍
function limit() {
  map.setMaxBounds(null);
  map.setMinZoom(0);
  const cam = map.cameraForBounds(cities[city].range, { padding: phone() ? 10 : 40 });
  const c = ml.MercatorCoordinate.fromLngLat(ml.LngLat.convert(cam.center).wrap());
  const size = 512 * 2 ** (cam.zoom - 1), { clientWidth: w, clientHeight: h } = map.getContainer();
  const dx = w / size / 2 * 1.02, dy = h / size / 2 * 1.02;
  const at = (x, y) => new ml.MercatorCoordinate(x, y).toLngLat();
  exitZoom = cam.zoom - .7;
  map.setMinZoom(cam.zoom - 1);
  map.setMaxBounds([at(c.x - dx, c.y + dy), at(c.x + dx, c.y - dy)]);
}
function free() { map.setMaxBounds(null); map.setMinZoom(0); }

function pin(html, label, at, cls, onclick) {
  const el = document.createElement('button');
  el.type = 'button'; el.className = cls; el.innerHTML = html; el.onclick = onclick;
  markers.push(new ml.Marker({ element: el, anchor: 'top' }).setLngLat(at).addTo(map));
  el.setAttribute('aria-label', label);
  return el;
}
const wipe = () => { markers.forEach(m => m.remove()); markers = []; };
const clear = () => { wipe(); pins = []; clues.forEach(m => m.remove()); clues = []; };

// 线索：地图上用铅笔随手圈出来，旁边夹一张写着店名的纸条
const RING = ['M31 6C14 5 4 17 6 31s14 23 29 22 21-12 20-26S42 4 25 7', 'M29 5C13 7 3 19 7 33s17 21 31 19 19-15 17-28S41 6 24 9'];
function clue(c, i) {
  const el = document.createElement('button');
  el.type = 'button'; el.className = 'lead'; el.dataset.ids = c.id;
  el.innerHTML = `<svg viewBox="0 0 60 60" aria-hidden="true" style="--r:${[8, -14, 22, -4][i % 4]}deg"><path d="${RING[i % 2]}"/></svg><span class="slip"><b>${esc(c.name)}</b></span>`;
  el.setAttribute('aria-label', say(t.leadTitle, c.name));
  el.onclick = () => go(city, c.id);
  clues.push(new ml.Marker({ element: el }).setLngLat(c.at).addTo(map));
}

// 屏幕上挨得太近的餐厅叠成一沓。放到最大还分不开就各自显示。
let shown = '';
function groups() {
  const near = phone() ? 52 : 64, out = [];
  if (map.getZoom() >= 17.5) return pins.map(p => [p]);
  for (const p of pins) {
    const a = map.project(p.at);
    const g = out.find(x => x.some(o => { const b = map.project(o.at); return Math.hypot(a.x - b.x, a.y - b.y) < near; }));
    if (g) g.push(p); else out.push([p]);
  }
  // 后来的点可能把两组连在一起
  for (let i = 0; i < out.length; i++) for (let j = out.length - 1; j > i; j--) {
    if (out[i].some(p => out[j].some(o => { const a = map.project(p.at), b = map.project(o.at); return Math.hypot(a.x - b.x, a.y - b.y) < near; }))) { out[i].push(...out.splice(j, 1)[0]); j = out.length; }
  }
  return out;
}
function drawPins(force) {
  const gs = groups(), key = gs.map(g => g.map(p => p.id).join('+')).join('|');
  if (!force && key === shown) return;
  shown = key;
  wipe();
  for (const g of gs) {
    const tilt = [-5, 4, -2, 6][pins.indexOf(g[0]) % 4] + 'deg';
    const el = g.length === 1
      ? pin(`<span>${art(g[0])}${holes(g[0].visits)}</span>`, g[0].name, g[0].at, 'pin', () => go(city, g[0].id))
      : pin(`<span>${art(g[0])}${holes(g[0].visits)}</span><b class="count">${g.length}</b>`, say(t.stack, g.length) + g.map(p => p.name).join(t.list), g[0].at, 'pin stack', () => {
        const cam = map.cameraForBounds(bounds(g.map(p => p.at)), { padding: phone() ? 80 : 160, maxZoom: 18 });
        // 至少放大一级，否则点了没有反应
        map.easeTo({ center: cam.center, zoom: Math.max(cam.zoom, Math.min(18, map.getZoom() + 1)), duration: still ? 0 : 700 });
      });
    el.title = g.map(p => p.name).join(t.list);
    el.dataset.ids = g.map(p => p.id).join(' ');
    el.style.setProperty('--r', tilt);
  }
  mark();
}
const mark = () => [...markers, ...clues].forEach(m => { const el = m.getElement(); if (el.dataset.ids) el.setAttribute('aria-pressed', el.dataset.ids.split(' ').includes(active)); });

// 还在转的滚轮会把飞行打断在半路，所以落地时一律跳到终点再继续
function fly(cam, done, instant) {
  const me = ++trip;
  map.stop();
  const finish = () => { if (me !== trip) return; map.jumpTo(cam); done(); };
  if (still || instant) return finish();
  map.once('moveend', finish);
  map.flyTo({ ...cam, duration: 2200 });
}

// 左右留白按窗口宽度走，城市卡片才不会被边缘切掉
function worldCam() {
  const { clientWidth: w, clientHeight: h } = map.getContainer();
  const x = Math.min(200, Math.max(60, w * .17)), y = Math.min(200, h * .2);
  return map.cameraForBounds(bounds(spots.map(s => pacific(s.at))), { padding: { left: x, right: x, top: y, bottom: Math.max(y, h < 700 ? h * .3 : 0) }, maxZoom: 3 });
}

function showWorld(instant, resized) {
  city = null; settled = false;
  clear(); free(); put('mask', []); put('thread', []); put('route', []);
  const cam = worldCam();
  fly({ center: cam.center, zoom: cam.zoom }, () => {
    homes.forEach(h => trace(stain(h), h, 'stain'));
    spots.forEach(card);
    homes.filter(h => !h.to).forEach(h => trace(cup, h, 'cup'));
    travel(still || resized);
    // 世界地图不再往外缩，免得没停下的滚轮把它缩成一小块
    map.setMinZoom(map.getZoom() - .3);
    enterZoom = map.getZoom() + 2;
    settled = true;
  }, instant);
}
function trace(svg, h, cls) {
  const el = document.createElement('div');
  el.className = cls; el.innerHTML = svg;
  markers.push(new ml.Marker({ element: el }).setLngLat(pacific(h.at)).addTo(map));
}
function card(s) {
  const count = s.city && [inCity(s.city).length && say(t.cases, inCity(s.city).length), leadsIn(s.city).length && say(t.leads, leadsIn(s.city).length)].filter(Boolean).join(t.sep), up = s.card === 'up', el = document.createElement(s.city ? 'button' : 'div');
  const look = label(s.id);
  el.className = `citypin${s.city ? '' : ' quiet'}${s.to ? ' old' : ''}`;
  el.style.setProperty('--edge', look.color);
  el.innerHTML = `<span class="sticker">${look.svg}<span class="about"><b>${esc(s.label)}</b><span class="cases">${count || t.noCases}</span>${s.from || s.to ? stamps(s) : ''}</span></span>`;
  if (s.city) { el.type = 'button'; el.onclick = () => go(s.city); el.setAttribute('aria-label', [s.label, (s.from || s.to) && dates(s), count].filter(Boolean).join(t.sep)); }
  const gap = !homes.includes(s) ? 0 : phone() ? 24 : 40;
  const m = new ml.Marker({ element: el, anchor: up ? 'bottom' : 'top', offset: [0, up ? -gap : gap] }).setLngLat(pacific(s.at)).addTo(map);
  // 靠近屏幕边缘的卡片往里挪
  const x = map.project(pacific(s.at)).x, w = map.getContainer().clientWidth, half = el.offsetWidth / 2 + 10;
  m.setOffset([Math.max(half, Math.min(w - half, x)) - x, up ? -gap : gap]);
  markers.push(m);
}
function travel(now) {
  const list = routes(homes, pacific), me = trip, start = performance.now();
  const step = time => {
    if (me !== trip) return;
    const q = now ? 1 : Math.min(1, Math.max(0, time - start) / (900 * list.length));
    put('route', drawn(list, q));
    if (q < 1) requestAnimationFrame(step);
  };
  step(start);
}

function showCity(n, instant) {
  city = n; settled = false;
  clear(); free(); put('thread', []); put('route', []); put('mask', []);
  const here = inCity(n), all = [...here, ...leadsIn(n)], c = all.find(x => x.id === active);
  const cam = map.cameraForBounds(all.length ? bounds(all.map(x => x.at)) : cities[n].range, { padding: phone() ? 80 : 160, maxZoom: 14 });
  fly(c ? { center: c.at, zoom: 14.5 } : { center: cam.center, zoom: cam.zoom }, () => {
    map.jumpTo({ center: map.getCenter().wrap() });
    put('mask', mask(n)); put('thread', line(here.map(x => x.at)));
    pins = here;
    limit();
    leadsIn(n).forEach(clue);
    drawPins(true);
    settled = true;
    focusCase();
  }, instant);
}

// 打开卷宗时，让图钉留在没被卷宗遮住的那一侧
function focusCase() {
  mark();
  const c = everything.find(x => x.id === active);
  if (c) map.easeTo({ center: c.at, zoom: Math.max(map.getZoom(), 14.5), offset: phone() ? [0, -innerHeight * .22] : [-250, 0], duration: still ? 0 : 700 });
}

function showPanel(c) {
  $('#panel').hidden = !c;
  if (!c) return;
  $('#panel').innerHTML = `<span class="ftab" aria-hidden="true">${c.lead ? t.onlyLeads : t.panel}</span><button type="button" class="close" aria-label="${t.close}" title="${t.close}">×</button><div class="leaf">${paper(c, `<p><a href="${base}files/#${c.id}">${t.inFiles}</a></p>`)}</div>`;
  $('.close').onclick = () => go(c.city);
}

function route(first) {
  const [n, id] = hashParts(), next = cities[n] ? n : null;
  const c = next && everything.find(x => x.id === id && x.city === next);
  active = c ? c.id : null;
  $('#back').hidden = $('#where').hidden = !next;
  $('#where').textContent = next ? say(t.precinct, cities[next].name) : '';
  showPanel(c);
  if (!map) return;
  if (first || next !== city) return next ? showCity(next, first) : showWorld(first);
  if (city && settled) focusCase();
}
$('#back').onclick = () => go('');
addEventListener('hashchange', () => route());
addEventListener('keydown', e => { if (e.key === 'Escape' && city && !document.querySelector('dialog[open]') && !document.fullscreenElement) go(active ? city : ''); });
route();

try {
  const made = new ml.Map({ container: 'map', style: mapStyle, center: [175, 35], zoom: 1.5, attributionControl: false, locale: { 'NavigationControl.ZoomIn': t.zoomIn, 'NavigationControl.ZoomOut': t.zoomOut, 'FullscreenControl.Enter': t.full, 'FullscreenControl.Exit': t.exitFull }, dragRotate: false, pitchWithRotate: false, touchPitch: false });
  made.touchZoomRotate.disableRotation();
  made.keyboard.disableRotation();
  made.addControl(new ml.NavigationControl({ showCompass: false }), 'bottom-left');
  made.addControl(new ml.FullscreenControl({ container: document.body }), 'bottom-left');
  await new Promise(r => made.once('style.load', r));
  map = window.board = made;
  const empty = { type: 'FeatureCollection', features: [] };
  map.addSource('mask', { type: 'geojson', data: empty, tolerance: 0 });
  map.addSource('thread', { type: 'geojson', data: empty });
  map.addLayer({ id: 'mask', type: 'fill', source: 'mask', paint: { 'fill-color': '#5e6662', 'fill-opacity': .72, 'fill-antialias': false } });
  map.addSource('route', { type: 'geojson', data: empty });
  map.addLayer({ id: 'route', type: 'line', source: 'route', paint: { 'line-color': ['get', 'color'], 'line-width': 2.6, 'line-dasharray': [3.2, 1.8] } });
  map.addLayer({ id: 'thread', type: 'line', source: 'thread', paint: { 'line-color': '#b4232a', 'line-width': 2.5 } });
  map.on('zoomend', () => {
    if (!settled) return;
    if (city) { if (map.getZoom() < exitZoom) go(''); return; }
    // 世界地图上对着一座城市放大，就进入那座城市
    if (map.getZoom() < enterZoom) return;
    const { clientWidth: w, clientHeight: h } = map.getContainer(), mid = [w / 2, h / 2];
    const near = names.map(n => [n, map.project(middle(n))]).map(([n, p]) => [n, Math.hypot(p.x - mid[0], p.y - mid[1])]).filter(([, d]) => d < Math.min(w, h) / 2).sort((a, b) => a[1] - b[1])[0];
    if (near) go(near[0]);
  });
  // 只认宽度变化：手机地址栏收起只改高度，不该打断正在看的位置
  let width = map.getContainer().clientWidth;
  map.on('resize', () => {
    const now = map.getContainer().clientWidth, changed = now !== width;
    width = now;
    if (city) { if (settled) limit(); } else if (changed) showWorld(true, true);
  });
  // 离得远时线索只画小圈，放大到街区才写出店名
  const far = () => document.body.classList.toggle('far', map.getZoom() < 14);
  map.on('zoom', () => { far(); if (city && settled) drawPins(); });
  far();
  route(true);
} catch (e) { console.error(e); $('#maperr').hidden = false; }
