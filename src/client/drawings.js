// 印象图：键就是餐厅的 id。画法见 DRAWING.md。没有画的店用 cover。
const P = '#f1f2ec', M = '#d8b26a', R = '#b4232a';
export const drawings = {
  // 盖着的餐盘
  cover: `<path fill="${P}" d="M22 80a38 40 0 0 1 76 0Z"/><circle fill="${M}" cx="60" cy="34" r="6"/><path d="M12 80h96M22 90h76M38 66q3-12 13-16"/>`,
  // España：昏暗的吊灯下，小桌子被一锅海鲜饭占满
  espana: `<path d="M60 6v8"/><path fill="${M}" d="M36 36q2-22 24-22t24 22Z"/><path d="M54 36q0 6 6 6t6-6M28 72H16v-8h10M92 72h12v-8H94"/><path fill="${P}" d="M24 66h72l-7 18H31Z"/><ellipse fill="${M}" cx="60" cy="66" rx="37" ry="11"/><path fill="${R}" d="M36 66q3-9 14-8 2 8-14 8Z"/><path fill="${P}" d="M64 64q2-12 15-10l8 8q-10 8-23 2Z"/><path d="M14 84h92M60 84v21M42 105h36"/>`,
  // Memphis Blues：一大盒薯条，旁边那小盒酱吃完还剩一半
  'memphis-blues': `<path fill="${M}" d="M16 52 10 22l10-2 7 32ZM28 52 25 12h11l2 40ZM41 52l3-36 11 1-3 35ZM54 52l8-30 10 3-7 27Z"/><path fill="${P}" d="M8 50h66l-8 50H16Z"/><path fill="${P}" d="M72 64h40l-6 38H78Z"/><path fill="${R}" d="M75 82h34l-3 20H78Z"/><path d="M68 64h46"/>`,
  // 金海阁：老阿姨推来的小推车，上面摞着蒸笼
  'golden-ocean': `<path d="M16 64v30M14 92h84M96 92V34h14"/><path fill="${P}" d="M12 64h84v16H12Z"/><path fill="${M}" d="M28 44h56v20H28ZM28 24h56v20H28Z"/><path fill="${P}" d="M26 24q4-12 30-12t30 12Z"/><path d="M28 34h56M28 54h56"/><circle fill="${R}" cx="56" cy="11" r="4"/><circle fill="${P}" cx="26" cy="97" r="8"/><circle fill="${P}" cx="84" cy="97" r="8"/>`,
  // 寻秦记：一碗面，筷子挑起一根裤带宽的 biangbiang 面
  'finding-xian': `<path fill="${P}" d="M40 70V30q0-14 14-14t14 14v40H54V34q0-2-2-2t-2 2v36Z"/><path d="M112 10 34 28M114 20 34 36"/><path fill="${M}" d="M12 68h96q-2 30-32 36H44Q14 98 12 68Z"/><path stroke="none" fill="${R}" d="M20 82h80l-3 7H23Z"/><path d="M8 68h104"/>`,
  // 新派淄博烧烤：桌上那锅肉，顶上一块正在化的黄油
  'xin-pai-zibo': `<path d="M30 30q-6-7 0-12t0-11M90 30q-6-7 0-12t0-11"/><path fill="${R}" d="M18 66q4-22 22-20 18-12 38 0 20-2 24 20Z"/><path fill="${M}" d="M42 46V30l8-7h28v16l-8 7ZM42 30h28v16M70 30l8-7"/><path fill="${P}" d="M14 66h92q-2 24-18 30H32Q16 90 14 66Z"/><path d="M6 66h108M36 96v8M84 96v8"/>`,
  // 鲍粤轩：打错的单子，粥那一行被标出来
  'yue-restaurant': `<path fill="${P}" d="M30 8h60v90l-6 6-6-6-6 6-6-6-6 6-6-6-6 6-6-6-6 6-6-6Z"/><path fill="${M}" d="M40 16h40v12H40Z"/><path stroke="none" fill="${R}" d="M34 64h52v12H34Z"/><path d="M38 42h44M38 53h30M38 70h44M38 86h24"/>`,
  // Robba da Matti：树旁边往下走的台阶，半地下的门
  'robba-da-matti': `<path d="M24 50V36"/><circle fill="${P}" cx="24" cy="24" r="15"/><path fill="${P}" d="M50 50v12h12v12h12v12h12v12H50Z"/><path d="M6 50h44M86 50h28M6 98h108"/><path fill="${M}" d="M90 62h18v36H90Z"/><circle stroke="none" fill="${R}" cx="103" cy="81" r="2.5"/>`,
  // JW Marriott Parq：插着腌树莓的气泡水
  'jw-marriott-parq': `<path fill="${P}" d="M36 22h48q2 42-24 48-26-6-24-48Z"/><path d="M60 70v28M42 104q18-8 36 0M38 40h44"/><circle cx="52" cy="56" r="2.5"/><circle cx="66" cy="50" r="2.5"/><circle cx="58" cy="46" r="2"/><path d="M72 18 58 44"/><circle fill="${R}" cx="76" cy="12" r="8"/>`,
  // 松林居：盖浇饭，一半是饭一半是浇头，旁边一双筷子
  'kalvins-restaurant': `<path d="M104 10 66 42M112 18 74 48"/><path fill="${P}" d="M20 60q40-34 80 0Z"/><path fill="${M}" d="M60 60q4-24 30-16 8 6 10 16Z"/><path fill="${P}" d="M12 60h96q-2 30-32 38H44Q14 90 12 60Z"/><path stroke="none" fill="${R}" d="M20 72h80l-3 7H23Z"/><path d="M6 60h108M46 98v6h28v-6"/>`,
};
