// 用法：npm run photo -- <餐厅 id> <原图>[@x,y[,z]] ...
// 转正，裁成正方形，四周渐渐模糊，加一层淡淡的牛皮黄和暗角，去掉全部元数据。原图不动。
//   @x,y    主体中心在原图的位置，左上角是 0,0，右下角是 100,100。默认 50,50
//   ,z      正方形边长占原图短边的百分比，越小裁得越紧。默认 85
// 例：npm run photo -- some-place a.jpg b.jpg@50,35 c.jpg@40,60,70
// 重新处理一家店的照片：先删掉 src/photos/<id>/ 里的旧文件再运行。
import sharp from 'sharp';
import { mkdir, readdir } from 'node:fs/promises';
import { LONG } from './photos.mjs';

const SIZE = Math.min(1200, LONG);
const INK = '#26302c', KRAFT = '#d8b26a';

const [id, ...inputs] = process.argv.slice(2);
if (!/^[a-z0-9-]+$/.test(id ?? '') || !inputs.length) { console.error('用法：npm run photo -- <餐厅 id> <原图>[@x,y[,z]] ...'); process.exit(1); }

function parse(arg) {
  const m = arg.match(/^(.*)@(\d+(?:\.\d+)?),(\d+(?:\.\d+)?)(?:,(\d+(?:\.\d+)?))?$/);
  if (!m) return { file: arg, x: 50, y: 50, z: 85 };
  const [x, y, z = 85] = [m[2], m[3], m[4]].filter(v => v !== undefined).map(Number);
  if (x > 100 || y > 100 || z < 20 || z > 100) throw new Error(`${arg}：x、y 在 0 到 100 之间，z 在 20 到 100 之间`);
  return { file: m[1], x, y, z };
}

// 径向渐变：中心 from，边缘 to
const radial = (stops, r = '50%') => Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="${SIZE}" height="${SIZE}">
<defs><radialGradient id="g" cx="50%" cy="50%" r="${r}">${stops}</radialGradient></defs>
<rect width="100%" height="100%" fill="url(#g)"/></svg>`);

async function process1({ file, x, y, z }) {
  const upright = await sharp(file).rotate().toBuffer();
  const { width: w, height: h } = await sharp(upright).metadata();
  const side = Math.round(Math.min(w, h) * z / 100);
  const clamp = (v, max) => Math.max(0, Math.min(max, Math.round(v)));
  const crop = { left: clamp(w * x / 100 - side / 2, w - side), top: clamp(h * y / 100 - side / 2, h - side), width: side, height: side };
  const base = await sharp(upright).extract(crop).resize(SIZE, SIZE).modulate({ saturation: 0.85 }).toBuffer();

  // 中间清晰，往外渐渐模糊
  const blurred = await sharp(base).blur(SIZE / 64).toBuffer();
  const mask = await sharp(radial('<stop offset="45%" stop-color="#fff"/><stop offset="95%" stop-color="#000"/>')).resize(SIZE, SIZE).extractChannel(0).toBuffer();
  const sharpCentre = await sharp(base).joinChannel(mask).png().toBuffer();

  // 一层淡牛皮黄，再压暗四角
  const kraft = Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="${SIZE}" height="${SIZE}"><rect width="100%" height="100%" fill="${KRAFT}" fill-opacity="0.35"/></svg>`);
  const vignette = radial(`<stop offset="60%" stop-color="${INK}" stop-opacity="0"/><stop offset="100%" stop-color="${INK}" stop-opacity="0.4"/>`, '72%');

  return sharp(blurred)
    .composite([{ input: sharpCentre }, { input: kraft, blend: 'soft-light' }, { input: vignette }])
    .webp({ quality: 82 });
}

const dir = `src/photos/${id}`;
await mkdir(dir, { recursive: true });
let n = Math.max(0, ...(await readdir(dir)).map(f => parseInt(f) || 0));
console.log('把下面几行放进这家店的 photos.files：');
for (const arg of inputs) {
  const out = `${dir}/${++n}.webp`;
  try { await (await process1(parse(arg))).toFile(out); }
  catch (e) { console.error(`${arg} 处理失败：${e.message}（HEIC 请先导出成 JPG）`); process.exit(1); }
  console.log(`    - src: ../../photos/${id}/${n}.webp`);
}
