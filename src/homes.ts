// 住过的地方，按先后写。世界地图上的咖啡渍、邮戳、路线和杯子都由这里算出来。
// from、to 写 "2023-06"，不记得月份就只写年；第一处可以不写 from；最后一处不写 to，就是现在住的地方。
// city 填 cities.ts 里的键，这张卡片就能点进去；还没写过店就不填。
// id 对应 src/client/labels.js 里的行李贴纸。
// card 是卡片放在地点的上面还是下面，离得近的两处错开写。
import { cities } from './cities';
type Home = { id: string; name: { zh: string; en: string }; at: [number, number]; from?: string; to?: string; city?: string; card: 'up' | 'down' };
export const homes: Home[] = [
  { id: 'shanghai', name: { zh: '上海', en: 'Shanghai' }, at: [121.47, 31.23], to: '2023-06', card: 'up' },
  { id: 'shenzhen', name: { zh: '深圳', en: 'Shenzhen' }, at: [114.06, 22.54], from: '2023-06', to: '2024-08', card: 'down' },
  { id: 'vancouver', name: { zh: '温哥华', en: 'Vancouver' }, at: [-123.12, 49.26], from: '2024-08', city: 'vancouver', card: 'down' },
];
homes.forEach((h, i) => {
  const say = (m: string) => { throw new Error(`src/homes.ts 的${h.name.zh}：${m}`); };
  for (const d of [h.from, h.to]) if (d !== undefined && !/^\d{4}(-(0[1-9]|1[0-2]))?$/.test(d)) say('年月写成 "2023-06" 或 "2023"');
  if (h.from && h.to && h.to < h.from) say('to 比 from 早');
  if (!h.from && i) say('只有第一处可以不写 from');
  if (!h.to && i < homes.length - 1) say('只有最后一处可以不写 to');
  if (h.city && !(h.city in cities)) say('cities.ts 里没有这个城市');
});
