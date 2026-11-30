// 印象图：键就是餐厅的 id。画法见 DRAWING.md。没有画的店用 cover。
const P = '#f1f2ec', M = '#d8b26a', R = '#b4232a';
export const drawings = {
  // 盖着的餐盘
  cover: `<path fill="${P}" d="M22 80a38 40 0 0 1 76 0Z"/><circle fill="${M}" cx="60" cy="34" r="6"/><path d="M12 80h96M22 90h76M38 66q3-12 13-16"/>`,
  // España：昏暗的吊灯下，小桌子被一锅海鲜饭占满
  espana: `<path d="M60 6v8"/><path fill="${M}" d="M36 36q2-22 24-22t24 22Z"/><path d="M54 36q0 6 6 6t6-6M28 72H16v-8h10M92 72h12v-8H94"/><path fill="${P}" d="M24 66h72l-7 18H31Z"/><ellipse fill="${M}" cx="60" cy="66" rx="37" ry="11"/><path fill="${R}" d="M36 66q3-9 14-8 2 8-14 8Z"/><path fill="${P}" d="M64 64q2-12 15-10l8 8q-10 8-23 2Z"/><path d="M14 84h92M60 84v21M42 105h36"/>`,
  // Memphis Blues：一大盒薯条，旁边那小盒酱吃完还剩一半
  'memphis-blues': `<path fill="${M}" d="M16 52 10 22l10-2 7 32ZM28 52 25 12h11l2 40ZM41 52l3-36 11 1-3 35ZM54 52l8-30 10 3-7 27Z"/><path fill="${P}" d="M8 50h66l-8 50H16Z"/><path fill="${P}" d="M72 64h40l-6 38H78Z"/><path fill="${R}" d="M75 82h34l-3 20H78Z"/><path d="M68 64h46"/>`,
};
