import { getCollection } from 'astro:content';
import { getImage } from 'astro:assets';
import { toWgs } from './coords';
import { markProblems } from './marks.mjs';
import { fingerprint } from './source.mjs';

export type Lang = 'zh' | 'en';
type Spot = { name: Record<Lang, string>; place?: string; link?: string };
const mapUrl = (d: Spot, lang: Lang) => d.place ? 'https://www.google.com/maps/search/?' + new URLSearchParams({ api: '1', query: d.name[lang], query_place_id: d.place, ...(lang === 'en' && { hl: 'en' }) }) : d.link;
const texts = import.meta.glob('../cases/*/*.md', { query: '?raw', import: 'default', eager: true }) as Record<string, string>;
const read = (dir: string, lang: Lang) => texts[`../cases/${dir}/${lang}.md`]?.replace(/\r\n/g, '\n').trim() || undefined;

export async function loadCases(lang: Lang) {
  const entries = (await getCollection('cases')).sort((a, b) => a.id.localeCompare(b.id, 'en'));
  const list = await Promise.all(entries.map(async ({ id: dir, data: d }) => {
    const m = dir.match(/^\d{3}-([a-z0-9-]+)$/);
    if (!m) throw new Error(`src/cases/${dir} 的文件夹名要写成 001-english-id`);
    const problems = [];
    if (!read(dir, 'zh') !== !read(dir, 'en')) problems.push('zh.md 和 en.md 只有一个有内容');
    if (d.en_source !== fingerprint(d, read(dir, 'zh'))) problems.push(`中文改过，英文还没跟上。更新英文后运行 npm run stamp -- ${m[1]}`);
    problems.push(...markProblems(read(dir, 'zh'), read(dir, 'en')));
    // 写稿时只提醒，正式构建才拦下
    for (const p of problems) if (import.meta.env.DEV) console.warn(`[${dir}] ${p}`); else throw new Error(`[${dir}] ${p}`);
    const files = await Promise.all((d.photos?.files ?? []).map(async ({ src, note }) => {
      const long = Math.max(src.width, src.height), w = (max: number) => Math.round(src.width * Math.min(1, max / long));
      const [full, thumb] = await Promise.all([1600, 640].map(n => getImage({ src, width: w(n), format: 'webp' })));
      return { src: full.src, thumb: thumb.src, note: note?.[lang] };
    }));
    return {
      id: m[1], name: d.name[lang], city: d.city, area: d.area[lang], at: toWgs(d.at, d.coords), map: mapUrl(d, lang), date: d.date, visits: d.visits,
      dishes: d.dishes.map(x => ({ name: x[lang], price: typeof x.price === 'string' ? x.price : x.price[lang] })), text: read(dir, lang),
      photos: files.length ? { label: d.photos?.label?.[lang], files } : undefined, sample: d.sample,
    };
  }));
  const ids = list.map(c => c.id), twice = ids.find((x, i) => ids.indexOf(x) !== i);
  if (twice) throw new Error(`有两家店的 id 都是 ${twice}`);
  return list;
}

export async function loadLeads(lang: Lang) {
  const [entries, cases] = await Promise.all([getCollection('leads'), getCollection('cases')]);
  return entries.sort((a, b) => a.id.localeCompare(b.id, 'en')).map(({ id, data: d }) => {
    if (!/^[a-z0-9-]+$/.test(id)) throw new Error(`src/leads/${id}.yaml 的文件名要写成 english-id.yaml`);
    const done = cases.find(c => c.id.slice(4) === id || (d.place && c.data.place === d.place));
    if (done) throw new Error(`src/leads/${id}.yaml 已经立案（${done.id}），把线索删掉`);
    return { id, lead: true, name: d.name[lang], city: d.city, area: d.area[lang], at: toWgs(d.at, d.coords), map: mapUrl(d, lang), why: d.why?.[lang] };
  });
}
