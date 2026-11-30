// 两版界面各写各的，不是逐句对译。{} 是要填的内容。
export const text = {
  zh: {
    site: '食案卷宗', files: '档案柜', board: '线索板', desc: '吃过的餐厅和菜。', sep: '，', list: '、',
    back: '返回世界地图', panel: '卷宗', close: '合上卷宗', inFiles: '在档案柜中查看', onBoard: '在线索板上查看',
    mapError: '地图没有加载出来。检查网络后刷新，或先去档案柜查看。', mapData: '数据', noScript: '这个页面需要 JavaScript 才能显示地图和卷宗。',
    sample: '样例：店名、菜、价格和评价都是虚构的。', find: '查找', findHint: '店名、菜名、地点，或笔记里的任何字', city: '城市', all: '全部', none: '没有符合的卷宗，换个条件看看。',
    title: '关于{}一案的调查报告', where: '案发地点', when: '案发时间', dishes: '涉案菜品', notes: '调查笔记', openMap: '在地图中打开（新标签页）',
    cases: ['{} 宗案件', '{} 宗案件'], stack: '{} 家店：', photos: '现场照片', count: ['{} 张', '{} 张'], alt: '{}的照片，第 {} 张',
    spread: '摊开全部', putBack: '收回信封', prev: '上一张', next: '下一张', lost: '这张照片没有加载出来。', zoomIn: '放大', zoomOut: '缩小', full: '全屏', exitFull: '退出全屏',
  },
  en: {
    site: 'The Food Files', files: 'Case Files', board: 'Evidence board', desc: 'Restaurants visited and dishes eaten.', sep: ', ', list: ', ',
    back: 'World map', panel: 'Case file', close: 'Close case file', inFiles: 'Open in the case files', onBoard: 'See it on the evidence board',
    mapError: 'The map did not load. Check your connection and reload, or browse the case files instead.', mapData: 'data', noScript: 'This page needs JavaScript to show the map and case files.',
    sample: 'Sample entries: the restaurants, dishes, prices and notes are made up.', find: 'Search', findHint: 'Restaurant, dish, place, or any word in the notes', city: 'City', all: 'All', none: 'No matching case files. Try something else.',
    title: 'Case File: {}', where: 'Scene', when: 'Date', dishes: 'Evidence', notes: 'Field notes', openMap: 'Open in maps (new tab)',
    cases: ['{} case', '{} cases'], stack: '{} restaurants: ', photos: 'Scene photos', count: ['{} photo', '{} photos'], alt: '{}, photo {}',
    spread: 'Spread them out', putBack: 'Back in the envelope', prev: 'Previous', next: 'Next', lost: 'This photo did not load.', zoomIn: 'Zoom in', zoomOut: 'Zoom out', full: 'Full screen', exitFull: 'Exit full screen',
  },
};
// 英文在 /food/，中文在 /food/zh/
export const root = (lang: 'zh' | 'en') => import.meta.env.BASE_URL.replace(/\/?$/, '/') + (lang === 'zh' ? 'zh/' : '');
