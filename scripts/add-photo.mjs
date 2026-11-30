// 用法：npm run photo -- <餐厅 id> <原图...>   转正、缩小、去掉全部元数据，原图不动
import sharp from 'sharp';
import { mkdir, readdir } from 'node:fs/promises';
import { LONG } from './photos.mjs';
const [id, ...inputs] = process.argv.slice(2);
if (!/^[a-z0-9-]+$/.test(id ?? '') || !inputs.length) { console.error('用法：npm run photo -- <餐厅 id> <原图...>'); process.exit(1); }
const dir = `src/photos/${id}`;
await mkdir(dir, { recursive: true });
let n = Math.max(0, ...(await readdir(dir)).map(f => parseInt(f) || 0));
console.log('把下面几行放进这家店的 photos.files：');
for (const f of inputs) {
  const out = `${dir}/${++n}.webp`;
  try { await sharp(f).rotate().resize(LONG, LONG, { fit: 'inside', withoutEnlargement: true }).webp({ quality: 82 }).toFile(out); }
  catch (e) { console.error(`${f} 处理失败：${e.message}（HEIC 请先导出成 JPG）`); process.exit(1); }
  console.log(`    - src: ../../photos/${id}/${n}.webp`);
}
