// 印象图：键就是餐厅的 id。画法见 DRAWING.md。没有画的店用 cover。
const P = '#f1f2ec', M = '#d8b26a', R = '#b4232a';
export const drawings = {
  // 盖着的餐盘
  cover: `<path fill="${P}" d="M22 80a38 40 0 0 1 76 0Z"/><circle fill="${M}" cx="60" cy="34" r="6"/><path d="M12 80h96M22 90h76M38 66q3-12 13-16"/>`,
  // 雾港面馆：滴水的伞和一碗面
  dandan: `<path fill="${R}" d="M10 50Q14 14 52 12q36 2 40 38-10-9-20 0-10-9-20 0-10-9-21 0-10-9-21 0Z"/><path d="M52 12V6M52 46v42q0 8-8 8t-8-8M16 62v7M26 74v7M14 88v6"/><path fill="${P}" d="M62 76h50q-1 18-14 24H76Q63 94 62 76Z"/><path d="M62 82h49M84 76 106 54M94 76l19-16"/>`,
  // 第七码头拉面：切开的溏心蛋
  ramen: `<path fill="${P}" d="M60 10C84 10 98 42 98 66a38 36 0 0 1-76 0C22 42 36 10 60 10Z"/><circle fill="${M}" cx="60" cy="66" r="21"/><path d="M50 62q2-8 10-9"/><path fill="${M}" d="M74 82q7 4 6 13-1 5-5 5t-5-6q0-6-3-8"/>`,
  // 灰鸥早午餐：站在空盘子上的海鸥
  brunch: `<ellipse fill="${P}" cx="58" cy="94" rx="48" ry="11"/><ellipse cx="58" cy="93" rx="28" ry="5"/><path d="M54 74v17M64 74v17M50 92h8M60 92h8"/><path fill="${P}" d="M98 70Q74 82 50 74 34 66 36 42q-2-24 16-26 16 0 15 18 2 12 14 20Z"/><path fill="#8fa198" d="M104 72Q76 70 58 48q18-4 30 8Z"/><path fill="${M}" d="M37 26 18 33l20 4Z"/><circle fill="#26302c" cx="48" cy="27" r="1.5"/>`,
  // 盲眼猫咖啡：闭着眼的猫趴在杯沿
  coffee: `<path fill="${P}" d="M28 56 25 18l20 13q14-5 28 0l20-13-3 38Z"/><path d="M39 42q5 5 11 0M68 42q5 5 11 0M56 48l3 3 3-3M18 44l12 2M100 44l-12 2"/><path fill="${M}" d="M24 56h70v22q0 22-24 22H48q-24 0-24-22Z"/><path d="M94 64q16-1 16 11T92 86"/><path fill="${P}" d="M36 52h14v10q-7 8-14 0ZM68 52h14v10q-7 8-14 0Z"/>`,
  // 南岸茶楼：点心推车
  dimsum: `<path d="M12 28h12l8 14M32 42h76v44H32ZM32 66h76"/><circle fill="${P}" cx="44" cy="96" r="8"/><circle fill="${P}" cx="96" cy="96" r="8"/><path fill="${M}" d="M40 28h28v14H40ZM74 28h28v14H74ZM40 52h28v14H40ZM74 52h28v14H74Z"/><path d="M40 35h28M74 35h28M40 59h28M74 59h28"/><path fill="${P}" d="M40 28q14-12 28 0M74 28q14-12 28 0"/><path d="M88 14q-4-4 0-9M54 14q-4-4 0-9"/>`,
  // 夜班牛肉火锅：月亮和冒热气的锅
  hotpot: `<path fill="${M}" d="M98 8a19 19 0 1 0 12 30A17 17 0 0 1 98 8Z"/><path d="M34 46q-6-8 0-15t0-13M52 46q-6-8 0-15t0-13"/><path fill="${P}" d="M16 58h84l-6 26q-2 8-10 8H32q-8 0-10-8Z"/><ellipse fill="${R}" cx="58" cy="58" rx="42" ry="8"/><path d="M16 64H6v10h12M100 64h10v10H98M36 92l-5 11M80 92l5 11"/>`,
};
