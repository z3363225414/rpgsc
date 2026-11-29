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
| `ep07-rpgmaps-1080p120-第N段.srt` | 每段自己的字幕（从这一段的 0 秒算起，播放器按同名自动加载） |
| `ep07-rpgmaps-1080p120-完整.srt` | 整条的字幕（只配拼好的整条用） |
| `合并成整条.bat`、`合并成整条.command` | 双击把 5 段合成一整条（Windows / Mac，需要 ffmpeg） |

全片 4:08（248.13 秒），1920×1080，**120 帧**，共 29776 帧；每段单独两遍编码、都在 90 MB 以内。

### 想要一整条？三种办法（从简单到麻烦）

1. **让 GitHub 替你拼**（不用装任何东西）：仓库页面 → **Actions** → 左边"整条成片（拼好放到 Releases）"→ **Run workflow**（期目录填 `ep07-rpgmaps`）。几分钟后 **Releases** 里出现 `ep07-rpgmaps-full`，直接下载拼好的 `ep07-rpgmaps-1080p120-完整.mp4`（约 394 MB）和整条字幕。
2. **双击合并**：把 5 段 mp4 和 `合并成整条.bat`（Windows）或 `合并成整条.command`（Mac）下载到同一个文件夹，双击它（要装 ffmpeg）。几秒钟就好，不重新编码，音画和原片一模一样。
3. **剪辑软件**：5 段按顺序首尾相接放到时间线上即可（每段的声音已经从整条音轨原样切开，接缝 0 毫秒）。**字幕不要再另外导入**——字幕已经烧在画面里；导入 `.srt` 会多出一层。

仓库里也可以用：`tools/join_chapters.sh ep07-rpgmaps/out ep07-rpgmaps-1080p120 ep07-rpgmaps/out/ep07-rpgmaps-1080p120-完整.mp4`。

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

## 2026-11-29 修复：第 1 段字幕晚出现（实际是被裁掉）

开场和片尾这两场画面上下有黑边，字幕原来画在下黑边里（y≈1016）；在手机或裁掉黑边的播放器里，开场 10 秒的那句字幕看不到，要到 13 秒黑边收起后的下一句才出现。
现在这两场的字幕抬到黑边上方（y≈896），重渲了这几秒的画面替换进第 1 段和第 5 段；其他画面没变。
