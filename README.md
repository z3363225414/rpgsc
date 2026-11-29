# 我的世界小游戏起源 EP07：RPG 名图巡礼

《我的世界小游戏起源》第七期：有名的我的世界 RPG / 冒险地图里都有什么——Herobrine's Mansion、Vechs 的 Super Hostile、盘灵古域、亡灵战争、Drehmal: Apotheosis。
和 EP06 一样**边玩边讲**：从"地图大厅"走进五道门，每道门是一张原创的致敬关卡；画面是 Three.js 现搭的方块世界，旁白、配乐、音效都由代码生成。1080p **120 帧**。

## 成品（全部在 `ep07-rpgmaps/out/`）

| 文件 | 说明 |
|---|---|
| `ep07-rpgmaps-1080p120-第1段.mp4` | 0:00–1:01 开场、地图大厅、第一道门 Herobrine's Mansion（79 MB） |
| `ep07-rpgmaps-1080p120-第2段.mp4` | 1:01–1:42 第二道门 Super Hostile（80 MB） |
| `ep07-rpgmaps-1080p120-第3段.mp4` | 1:42–2:28 第三道门 盘灵古域（79 MB） |
| `ep07-rpgmaps-1080p120-第4段.mp4` | 2:28–3:09 第四道门 亡灵战争（80 MB） |
| `ep07-rpgmaps-1080p120-第5段.mp4` | 3:09–4:08 第五道门 Drehmal、五道门全亮、片尾名单（77 MB） |
| `cover.png`、`cover-4x3.png` | 封面（16:9、4:3） |
| `ep07-rpgmaps-1080p120-完整.srt` | 全片字幕 |

全片 4:08（248.13 秒），1920×1080，**120 帧**，共 29776 帧；每段单独两遍编码、都在 90 MB 以内。
拼回一整条（画面无损拼接 + 整条原始音轨，接缝没有空白）：

```bash
tools/join_chapters.sh ep07-rpgmaps/out ep07-rpgmaps-1080p120 ep07-rpgmaps/out/ep07-rpgmaps-1080p120-完整.mp4
```

发布用的标题、简介、出处、章节、标签：[`ep07-rpgmaps/publish.md`](ep07-rpgmaps/publish.md)；史实核查：[`ep07-rpgmaps/facts.md`](ep07-rpgmaps/facts.md)。

## 其他文件

- 制作进度、断点续做：[`ep07-rpgmaps/PROGRESS.md`](ep07-rpgmaps/PROGRESS.md)
- 用户的要求和避雷清单：[`FEEDBACK.md`](FEEDBACK.md)
- 设计与计划：[`docs/superpowers/`](docs/superpowers/)
- 前几期：起床战争 `xiaotian`，空岛战争 `sucai`，饥饿游戏 `jeyx`，空岛生存 `kdsc`，跑酷 `paoku`，RPG 的起源 `rpg`（都在 `z3363225414` 下）


## 2026-11-29 修复：分段拼接后字幕和旁白对不上

以前每段的声音是各自重新编码的，几段直接首尾拼接时，每个接缝多出几十毫秒，到第 5 段声音比画面（字幕烧在画面里）晚 0.16 秒。
现在每段的音轨都是从整条混音里原样切开的：不管用剪辑软件还是 ffmpeg 直接拼，接缝处都是 0 毫秒。
每段旁边有同名的 `.srt`（时间从这一段的 0 秒算起，播放器自动配对）；`ep07-rpgmaps-1080p120-完整.srt` 只配拼好的整条用。
检查命令：`python3 tools/chapter_audio.py ep07-rpgmaps --check`。
