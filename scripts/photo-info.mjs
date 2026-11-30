// 用法：node scripts/photo-info.mjs <原图...>   读出拍摄时间和位置，只显示在本地，不写进任何文件
import exifr from 'exifr';
import sharp from 'sharp';
for (const f of process.argv.slice(2)) {
  try {
    const m = await sharp(f).metadata().catch(() => null);
    const e = await exifr.parse(f, { gps: true, pick: ['DateTimeOriginal', 'GPSLatitude', 'GPSLongitude', 'GPSLatitudeRef', 'GPSLongitudeRef'], reviveValues: false }).catch(() => null);
    const g = await exifr.gps(f).catch(() => null);
    console.log(`${f}\n  尺寸：${m ? `${m.width}×${m.height} ${m.format}` : '读不了（HEIC 请先导出成 JPG）'}\n  时间：${e?.DateTimeOriginal ?? '无'}\n  位置（WGS-84）：${g ? `[${g.longitude.toFixed(6)}, ${g.latitude.toFixed(6)}]` : '无'}`);
  } catch (x) { console.error(`${f}：${x.message}`); process.exitCode = 1; }
}
