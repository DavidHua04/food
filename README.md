# 食案卷宗 / The Food Files

吃过的餐厅和菜。英文：https://davidhua04.github.io/food/ ，中文：https://davidhua04.github.io/food/zh/

两版各自独立，没有切换按钮。事实只存一份，文字存两份。

## 加一家店

在这个文件夹打开 Claude Code，用 `/add-meal`。手动写的话，新建 `src/cases/序号-英文id/`，序号决定先后，也决定红线的顺序：

- `info.yaml`：事实
- `zh.md`、`en.md`：笔记，纯文字，换行和空行照原样显示。要么都有，要么都没有。

想划线的句子前后加 `==`（`==像这样==`），页面上会画成红铅笔线。不能跨行，两版要在对应的段落划同样多处。

```yaml
name: { zh: 店名, en: Name }
city: vancouver            # 见 src/cities.ts
area: { zh: 地点, en: Place }
at: [-123.1008, 49.2634]   # [经度, 纬度]
dishes:
  - { zh: 菜名, en: Dish, price: "$15" }   # 中英不同时 price: { zh: 公司请客, en: Company-paid }
# 以下可以不填
date: "2026-02"            # 最近一次去的年月，页面上显示为“最后出没”；又去了就改成新的
visits: 6                  # 吃过几次，到店和外带合计；记不清写 { at_least: 12 }；没写就不显示
coords: gcj02              # at 来自高德、腾讯；百度写 bd09；不写就是 WGS-84
place: ChIJ...             # Google 地图，用 node scripts/map-link.mjs 取得
link: https://...          # 其他地图的网址，和 place 二选一
photos:
  label: { zh: 信封上的字, en: On the envelope }
  files:
    - src: ../../photos/id/1.webp
      note: { zh: 说明, en: Caption }
```

照片先用 `npm run photo -- <id> <原图>[@x,y[,z]]` 处理：裁成正方形，四周模糊，加淡牛皮黄和暗角，去掉 EXIF 和 GPS。`@x,y` 是主体中心在原图的位置（百分比），`z` 是保留短边的百分比，默认 85。印象图见 `DRAWING.md`。新城市先加到 `src/cities.ts`。搬家时改 `src/homes.ts`：给上一处写上 `to`，再加一行；新城市的行李贴纸画在 `src/client/labels.js`。以后可能做的功能记在 `IDEAS.md`。`sample: true` 是虚构样例的标记。

英文更新好以后运行 `npm run stamp -- <id>`。以后中文改了而英文没跟上，构建会报错。

## 加一条线索

想去还没去的店用 `/add-lead`，写在 `src/leads/`，格式见那里的 README。地图上是铅笔圈，档案柜里是索引卡。去过之后用 `/add-meal` 立案，线索文件随之删掉；忘了删，构建会报错。

## 命令

- `npm run dev`：边写边看，http://localhost:4321/food/ 和 http://localhost:4321/food/zh/
- `npm run build`：检查照片、数据和两版是否同步，再构建
- `npm run preview`：看构建结果

推送到 `main` 后由 GitHub Actions 发布。`local/` 里是原始回答和文风说明，不提交，换电脑要自己备份。
