// 高德、腾讯用 GCJ-02，百度用 BD-09，地图底图用 WGS-84。
type Point = [number, number];
export type System = 'wgs84' | 'gcj02' | 'bd09';
const A = 6378245, EE = 0.00669342162296594323, PI = Math.PI;

function toGcj([lng, lat]: Point): Point {
  const x = lng - 105, y = lat - 35, s = Math.sin, r = Math.sqrt(Math.abs(x));
  const wave = (20 * s(6 * x * PI) + 20 * s(2 * x * PI)) * 2 / 3;
  let dLat = -100 + 2 * x + 3 * y + 0.2 * y * y + 0.1 * x * y + 0.2 * r + wave
    + (20 * s(y * PI) + 40 * s(y / 3 * PI)) * 2 / 3 + (160 * s(y / 12 * PI) + 320 * s(y * PI / 30)) * 2 / 3;
  let dLng = 300 + x + 2 * y + 0.1 * x * x + 0.1 * x * y + 0.1 * r + wave
    + (20 * s(x * PI) + 40 * s(x / 3 * PI)) * 2 / 3 + (150 * s(x / 12 * PI) + 300 * s(x / 30 * PI)) * 2 / 3;
  const rad = lat / 180 * PI, m = 1 - EE * s(rad) ** 2, q = Math.sqrt(m);
  dLat = dLat * 180 / (A * (1 - EE) / (m * q) * PI);
  dLng = dLng * 180 / (A / q * Math.cos(rad) * PI);
  return [lng + dLng, lat + dLat];
}
// GCJ-02 没有精确的反算公式，迭代到误差可以忽略
export function toWgs(p: Point, system: System): Point {
  if (system === 'wgs84') return p;
  let target = p;
  if (system === 'bd09') {
    const x = p[0] - 0.0065, y = p[1] - 0.006, k = PI * 3000 / 180;
    const z = Math.hypot(x, y) - 0.00002 * Math.sin(y * k), t = Math.atan2(y, x) - 0.000003 * Math.cos(x * k);
    target = [z * Math.cos(t), z * Math.sin(t)];
  }
  let w = target;
  for (let i = 0; i < 8; i++) { const g = toGcj(w); w = [w[0] + target[0] - g[0], w[1] + target[1] - g[1]]; }
  return [+w[0].toFixed(6), +w[1].toFixed(6)];
}
