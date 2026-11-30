// range 是自己划的“辖区”：[西南角, 东北角]。辖区外变灰，也不能拖得太远。
type Point = [number, number];
export const cities: Record<string, { name: { zh: string; en: string }; range: [Point, Point] }> = {
  vancouver: { name: { zh: '温哥华', en: 'Vancouver' }, range: [[-123.30, 49.10], [-122.75, 49.38]] },
  shenzhen: { name: { zh: '深圳', en: 'Shenzhen' }, range: [[113.75, 22.42], [114.45, 22.82]] },
};
