// 城市的行李贴纸：上半截是城市自己的轮廓，画幅 160 × 76，底边 0 到 160 要铺满，和下面的纸接上。
// 键是 homes.ts 的 id（没住过的城市用 cities.ts 的键）。color 是描边。没画的城市用 default。
const tree = (x, h) => `<path d="M${x} ${76 - h}l8 ${h * .45}h-4l7 ${h * .55}h-22l7-${h * .55}h-4z" fill="#35604c" stroke="none"/>`;
const bloom = (x, y) => `<path d="M${x} ${y}c-9-2-9-11-1-12 8 1 9 9 1 12c5-7 13-4 11 3-3 6-10 4-11-3c-2 8-10 9-13 3-1-7 8-9 13-3z" fill="#bd4580" stroke="#85295a" stroke-width="1.4"/><circle cx="${x}" cy="${y}" r="1.8" fill="#f4e6b5" stroke="none"/>`;
const labels = {
  // 石库门：三角弧的门头，刻一朵白玉兰
  shanghai: { color: '#5a4236', art: `<path d="M1.5 78V38H12V30H22C26 14 52 2 80 2s54 12 58 28h10v8h10.500v40z" fill="#cbb592"/><path d="M32 34c7-13 25-22 48-22s41 9 48 22z" fill="#a9523f"/><path d="M12 38h136M22 30h116" /><path d="M1.500 48H26M1.500 58H26M1.500 68H26M14 38v10M8 48v10M20 48v10M14 58v10M8 68v8M134 48h24.500M134 58h24.500M134 68h24.500M146 38v10M140 48v10M152 48v10M146 58v10M152 68v8" stroke-width="1.200"/><path d="M26 78V38h108v40z" fill="#6f7a70"/><path d="M36 78V46h88v32z" fill="#2f2724"/><path d="M80 46v32" stroke="#8c7a66"/><circle cx="72" cy="65" r="5" fill="none" stroke="#d8b26a"/><circle cx="88" cy="65" r="5" fill="none" stroke="#d8b26a"/><path d="M80 31c-8-5-8-12 0-17 8 5 8 12 0 17zM78 31c-9 1-14-3-15-10 8-1 13 3 15 10zM82 31c9 1 14-3 15-10-8-1-13 3-15 10z" fill="#f7f3e8" stroke-width="1.400"/>` },
  // 天际线：地王的双针、平安的尖塔、春笋；角上是市花簕杜鹃
  shenzhen: { color: '#24566a', art: `<path d="M1.500 78V52H18V38H30V24H33V8H35V24H41V8H43V24H48V44H58V56H64V26L70 14 73 2H75L78 14 84 26V50H94V58C94 34 100 20 106 16c6 4 12 18 12 38H128V34H144V48H158.500V78z" fill="#8fbcbf"/><path d="M35 30v26M41 30v26M70 26v34M78 26v34M102 34c-2 8-2 16-2 24M110 34c2 8 2 16 2 24M133 42v18M139 42v18M8 60v10" stroke-width="1.400"/><path d="M1.500 78c14-14 34-13 48-6s34 6 52-2 40-9 57 4v4z" fill="#5f8f5a"/>${bloom(17, 68)}${bloom(141, 70)}${bloom(122, 71)}` },
  // 北岸的双狮峰、雪松、狮门大桥
  vancouver: { color: '#2b4c5e', art: `<path d="M1.500 78V50L22 34 34 41 55 11 65 23 72 17 80 30 92 9 98 17 104 13 124 40 138 31 158.500 50V78z" fill="#7d9bae"/><path d="M55 11 46 24l7-2 4 6 5-5 6 4 4-10-7 6zM92 9 84 22l6-1 4 6 5-5 7 3 2-5-4-7-6 4z" fill="#f7f7f2" stroke-width="1.400"/><path d="M1.500 62c30-5 60-4 92-3s46-2 65 1v18H1.500z" fill="#a9c9cc"/><path d="M28 67h104M62 48v24M98 48v24M28 64c14 0 28-6 34-15 8 16 28 16 36 0 6 9 20 15 34 15" stroke="#3d6b57" stroke-width="2"/>${tree(13, 30)}${tree(29, 22)}${tree(147, 32)}${tree(131, 21)}` },
  default: { color: '#6b4a2a', art: '<path d="M1.500 78V30H54V14c0-6 4-10 10-10h32c6 0 10 4 10 10v16h52.500v48z" fill="#c79a63"/><path d="M64 30V16h32v14z" fill="#e6dabb"/><path d="M34 30v48M126 30v48" stroke-width="5"/>' },
};
export function label(key) {
  const { color, art } = labels[key] ?? labels.default;
  return { color, svg: `<svg viewBox="0 0 160 76" preserveAspectRatio="none" fill="none" stroke="${color}" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true">${art}</svg>` };
}
