// 印象图：键就是餐厅的 id。画法见 DRAWING.md。没有画的店用 cover。
const P = '#f1f2ec', M = '#d8b26a', R = '#b4232a';
export const drawings = {
  // 盖着的餐盘
  cover: `<path fill="${P}" d="M22 80a38 40 0 0 1 76 0Z"/><circle fill="${M}" cx="60" cy="34" r="6"/><path d="M12 80h96M22 90h76M38 66q3-12 13-16"/>`,
};
