// 两版界面各写各的，不是逐句对译。{} 是要填的内容。
export const text = {
  zh: {
    site: '食案卷宗', files: '档案柜', board: '线索板', desc: '吃过的餐厅和菜。', sep: '，', list: '、',
    back: '离开此地', backHint: '返回世界地图', seal: '食', precinct: '{}辖区', noCases: '尚未立案', panel: '卷宗', close: '合上卷宗', inFiles: '调阅存档', onBoard: '回到案发现场',
    mapError: '地图暂时失踪。检查网络后刷新，或先去翻档案柜。', mapData: '数据', noScript: '这个页面需要 JavaScript 才能显示地图和卷宗。',
    sample: '样例：店名、菜、价格和评价都是虚构的。', find: '翻查卷宗', findHint: '店名、菜名，或只言片语', city: '辖区', all: '全部辖区', none: '查无此案，换条线索试试。',
    title: '关于{}一案的调查报告', where: '案发地点', when: '案发时间', times: '涉案次数', nTimes: '{} 次', atLeast: '至少 {} 次', dishes: '涉案菜品', notes: '调查笔记', openMap: '在地图中打开（新标签页）',
    cases: ['{} 宗案件', '{} 宗案件'], leads: ['{} 条线索', '{} 条线索'], leadTitle: '待查线索：{}', why: '线报', kind: '卷宗类别', everything: '全部', onlyCases: '已立案', onlyLeads: '待查线索', stack: '{} 家店：', photos: '现场照片', count: ['{} 张', '{} 张'], alt: '{}的照片，第 {} 张',
    spread: '摊在桌上', putBack: '封回证物袋', prev: '上一张', next: '下一张', lost: '这张照片没有加载出来。', zoomIn: '放大', zoomOut: '缩小', full: '全屏', exitFull: '退出全屏',
    arrive: '入', leave: '离', now: '至今', here: '侦探在此',
    study: '书房', studyHint: '回到书房', desk: '这本卷宗原本摊在一张书桌上',
  },
  en: {
    site: 'The Food Files', files: 'Case Files', board: 'Evidence board', desc: 'Restaurants visited and dishes eaten.', sep: ', ', list: ', ',
    back: 'Leave town', backHint: 'Back to the world map', seal: 'F', precinct: '{} precinct', noCases: 'No cases yet', panel: 'Case file', close: 'Close case file', inFiles: 'Pull the file', onBoard: 'Return to the scene',
    mapError: 'The map has gone missing. Check your connection and reload, or try the case files.', mapData: 'data', noScript: 'This page needs JavaScript to show the map and case files.',
    sample: 'Sample entries: the restaurants, dishes, prices and notes are made up.', find: 'Search the files', findHint: 'A name, a dish, a stray clue', city: 'Precinct', all: 'All precincts', none: "The trail's gone cold. Try another clue.",
    title: 'Case File: {}', where: 'Scene', when: 'Date', times: 'Counts', nTimes: ['{} time', '{} times'], atLeast: ['at least {} time', 'at least {} times'], dishes: 'Evidence', notes: 'Field notes', openMap: 'Open in maps (new tab)',
    cases: ['{} case', '{} cases'], leads: ['{} lead', '{} leads'], leadTitle: 'Lead: {}', why: 'The tip', kind: 'Type', everything: 'Everything', onlyCases: 'Cases', onlyLeads: 'Leads', stack: '{} restaurants: ', photos: 'Scene photos', count: ['{} photo', '{} photos'], alt: '{}, photo {}',
    spread: 'Lay it all out', putBack: 'Seal the envelope', prev: 'Previous', next: 'Next', lost: 'This photo did not load.', zoomIn: 'Zoom in', zoomOut: 'Zoom out', full: 'Full screen', exitFull: 'Exit full screen',
    arrive: 'IN', leave: 'OUT', now: 'present', here: 'Detective is here',
    study: 'Study', studyHint: 'Back to the study', desk: 'These files once lay open on a desk',
  },
};
// 英文在 /food/，中文在 /food/zh/
// 书房（另一个仓库）。本地开发时没有 /study/，直接去线上
export const study = (lang: 'zh' | 'en') => (import.meta.env.DEV ? 'https://davidhua04.github.io' : '') + '/study/' + (lang === 'zh' ? 'zh/' : '') + 'desk/';
export const root = (lang: 'zh' | 'en') => import.meta.env.BASE_URL.replace(/\/?$/, '/') + (lang === 'zh' ? 'zh/' : '');
