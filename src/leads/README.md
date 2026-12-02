# 线索

想去还没去的店，一家一个 `english-id.yaml`。用 `/add-lead` 加。去过之后用 `/add-meal` 立案，同时删掉这里的文件；忘了删，构建会提醒。

```yaml
name: { zh: 店名, en: Name }
city: vancouver
area: { zh: 地点, en: Place }
at: [-123.1008, 49.2634]
place: ChIJ...            # 或 link，二选一
why: { zh: 朋友推荐, en: A friend recommended it }   # 可以不填，只写自己说过的
```
