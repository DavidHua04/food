// 照片里还带着 EXIF（可能有 GPS）或尺寸过大，就不让构建通过
import sharp from 'sharp';
import { listPhotos, LONG } from './photos.mjs';
let bad = 0;
for (const f of await listPhotos()) {
  const m = await sharp(f).metadata();
  const why = [(m.exif || m.xmp || m.iptc) && '带有 EXIF 等元数据', Math.max(m.width, m.height) > LONG && `长边超过 ${LONG}`].filter(Boolean);
  if (why.length) { bad++; console.error(`${f}：${why.join('，')}`); }
}
if (bad) { console.error('用 npm run photo -- <id> <原图> 处理后再放进来。已经提交过的原图会留在 git 历史里。'); process.exit(1); }
console.log('照片检查通过');
