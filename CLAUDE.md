# rpgsc 仓库：我的世界小游戏起源 EP07《RPG 名图巡礼》

这个仓库只放第七期（有名的我的世界 RPG / 冒险地图里都有什么）。新会话打开后**先读这几个文件**，再动手：

1. `ep07-rpgmaps/PROGRESS.md`：做到哪一步了、下一步做什么、断了怎么接（**以它为准**）
2. `FEEDBACK.md`：用户每次提的要求、避雷清单（前六期踩过的坑，第一节表格必读；EP07 的要求在最后）
3. `docs/superpowers/specs/2026-11-28-ep07-rpg-maps-design.md`（设计）和 `docs/superpowers/plans/2026-11-28-ep07-rpg-maps.md`（执行计划）
4. `README.md`：成品在哪（`ep07-rpgmaps/out/`）

## 用户的硬性要求（EP07，2026-11-28）

- **全新内容**：讲 RPG 以及有名的 RPG 地图里的内容（名图巡礼：Herobrine's Mansion、Vechs 的 Super Hostile、盘灵古域、亡灵战争、Drehmal: Apotheosis），不重复 EP06 的起源史。
- **按 EP06（`z3363225414/rpg`）同样的标准**：边打边解说的第一人称实况；流畅度第一（`src/motion.js` 逐 tick 模拟）；史实查证（`facts.md` 出处 + 置信度，查不实的不讲）；不给服务器 / 地图打广告。
- **比 EP06 更好**：内容更紧凑、特效更华丽、画面更清晰流畅——**1080p 120 帧**。
- **人声绝不重蹈覆辙**：只用调好的那套——Qwen3-TTS Base 克隆 `ep07-rpgmaps/assets/voice/narrator_ref.wav`，每句 4 遍挑最好、回听、`say_qwen` 换字 / `bend` 改音高；**绝不变速**；不换引擎。配音前先跑 `tools/lintscript.py`。
- **成品放一个地方**：分段成片 + 两张封面（16:9、4:3）+ 字幕全部在 `ep07-rpgmaps/out/`；每段 ≤ 90 MB。
- **GitHub**：所有内容推送到这个仓库（`z3363225414/rpgsc`，`main` 分支），**每完成一步就提交推送**；额度快用完之前一定推送。
- **做完以后先把成片存进仓库，再把预览发给用户**。
- **开多并发、多会话加速**：配音、渲染分给多个云端会话（各自推送到 main），本机汇总。
- **额度恢复后自动接着做**：会话里设了定时任务（读 `PROGRESS.md` 接着做；全部完成后关掉它）。

## 工作习惯

- 每做完一小步：更新 `ep07-rpgmaps/PROGRESS.md` → `git add` → `git commit` → `git push origin main`。
- 用户提了新要求或反馈：先记进 `FEEDBACK.md`（新开一节），再改。
- 大文件：1080p120 每段控制在 90 MB 以内（两遍编码，码率 ≈ 85 MB × 8 ÷ 段长）；渲染分段（`out/parts/`）只在 `COMMIT=1` 时临时提交，成片提交后撤掉。
- 模型文件放 `models/`（不进仓库），环境准备见 `PROGRESS.md` 末尾。
- EP06 的仓库（`z3363225414/rpg`）只读参考，不往里推。
