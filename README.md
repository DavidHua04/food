# 食案卷宗

吃过的餐厅和菜。网址：https://davidhua04.github.io/food/

## 加一家店

在 `src/cases/` 新建 `序号-英文id.md`，例如 `007-noodle.md`。序号决定先后，也决定红线的顺序。

```markdown
---
name: 店名
city: 温哥华
area: 地点
at: [-123.1008, 49.2634]
dishes:
  - { name: 菜名, price: "$15" }
---
随便写，换行和空行照原样显示。不写也行。
```

可以不填的：

- `date: "2026-02"`
- `coords: gcj02`：`at` 是从高德、腾讯抄的；百度写 `bd09`。不写就是 WGS-84（Google 国外、OSM）。`at` 是 [经度, 纬度]。
- `photos`：照片先用 `npm run photo -- <id> <原图>` 处理（缩小、去掉 EXIF 和 GPS），再照它打印的内容填。
- 印象图：见 `DRAWING.md`，写进 `src/client/drawings.js`。

新城市先加到 `src/cities.ts`。`sample: true` 是虚构样例的标记，有这种店时页面会显示提示。

## 命令

- `npm run dev`：边写边看，http://localhost:4321/food/
- `npm run build`：检查照片和数据，再构建
- `npm run preview`：看构建结果

推送到 `main` 后由 GitHub Actions 发布（仓库 Settings → Pages → Source 选 GitHub Actions）。
