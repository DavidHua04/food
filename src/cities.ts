// range 是自己划的“辖区”：[西南角, 东北角]。辖区外变灰，也不能拖得太远。
type Point = [number, number];
export const cities: Record<string, { range: [Point, Point] }> = {
  温哥华: { range: [[-123.30, 49.10], [-122.75, 49.38]] },
  深圳: { range: [[113.75, 22.42], [114.45, 22.82]] },
};
