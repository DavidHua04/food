// 红铅笔划线：==划线的字==，不跨行。
const MARK = /==(?!=)(.+?)==/g;
export const unmark = s => s.replace(MARK, '$1');
export const toHtml = s => s.replace(MARK, '<mark>$1</mark>');
const perParagraph = s => s.split('\n').filter(l => l.trim()).map(l => (l.match(MARK) ?? []).length);
// 两版要在对应的段落划同样多处
export function markProblems(zh = '', en = '') {
  const broken = Object.entries({ 'zh.md': zh, 'en.md': en }).filter(([, s]) => unmark(s).includes('==')).map(([f]) => `${f} 有一处 == 没有成对（划线不能跨行，也不能是空的）`);
  if (broken.length) return broken;
  const a = perParagraph(zh), b = perParagraph(en);
  for (let i = 0; i < Math.max(a.length, b.length); i++) {
    const x = a[i] ?? 0, y = b[i] ?? 0;
    if (x !== y) return [`第 ${i + 1} 段的划线两版不一致：zh.md ${x} 处，en.md ${y} 处`];
  }
  return [];
}
