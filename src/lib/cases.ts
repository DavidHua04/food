import { getCollection } from 'astro:content';
import { getImage } from 'astro:assets';
import { toWgs } from './coords';

export async function loadCases() {
  const entries = (await getCollection('cases')).sort((a, b) => a.id.localeCompare(b.id, 'en'));
  const list = await Promise.all(entries.map(async ({ id: file, data: d, body }) => {
    const m = file.match(/^\d{3}-([a-z0-9-]+)$/);
    if (!m) throw new Error(`src/cases/${file}.md 的文件名要写成 001-english-id.md`);
    const files = await Promise.all((d.photos?.files ?? []).map(async ({ src, note }) => {
      const long = Math.max(src.width, src.height), w = (max: number) => Math.round(src.width * Math.min(1, max / long));
      const [full, thumb] = await Promise.all([1600, 640].map(n => getImage({ src, width: w(n), format: 'webp' })));
      return { src: full.src, thumb: thumb.src, note };
    }));
    return {
      id: m[1], name: d.name, city: d.city, area: d.area, at: toWgs(d.at, d.coords), date: d.date, dishes: d.dishes,
      text: body?.trim() || undefined, photos: files.length ? { label: d.photos?.label, files } : undefined, sample: d.sample,
    };
  }));
  const ids = list.map(c => c.id), twice = ids.find((x, i) => ids.indexOf(x) !== i);
  if (twice) throw new Error(`有两家店的 id 都是 ${twice}`);
  return list;
}
