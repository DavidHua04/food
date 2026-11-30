import { createHash } from 'node:crypto';
const clean = s => String(s ?? '').replace(/\r\n/g, '\n').trim();
// 中文内容的指纹。英文版记下它对应的指纹，中文改了而英文没跟上就能发现。
export function fingerprint(info, text) {
  const zh = [info.name.zh, info.area.zh, info.dishes.map(d => d.zh), info.photos?.label?.zh ?? '', (info.photos?.files ?? []).map(f => f.note?.zh ?? ''), clean(text)];
  return createHash('sha256').update(JSON.stringify(zh)).digest('hex').slice(0, 12);
}
