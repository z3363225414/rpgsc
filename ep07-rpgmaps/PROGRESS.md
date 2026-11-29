# EP07 RPG 名图巡礼 · 制作进度（断点续做用）

> 额度用完或中途停下时，下次打开会话（或定时任务唤醒时）先读这里，从第一个没打勾的步骤接着做。命令都在仓库根目录运行。
> 每完成一步：更新本文件 → 提交 → `git push origin main`。详细步骤见 `docs/superpowers/plans/2026-11-28-ep07-rpg-maps.md`。

## 代码从哪来

- `tools/`、`ep07-rpgmaps/{index.html,src,vendor,assets/fonts,assets/voice}` 复制自 EP06（`z3363225414/rpg`，提交 4a6278c）。
- `src/scenes.js`、`src/rpg.js` 现在还是 EP06 的，要换成本期的关卡模块（`src/levels/*.js`）和场景（`src/scenes/*.js`）。
- 字体已按本期的字重新裁剪（`tools/subset_font.py` 现在递归扫描 `src/**`）。源字体在新容器里要重新准备（GitHub 网页 / raw 被代理拦，下面两条能用）：
  `npm pack @expo-google-fonts/noto-sans-sc@0.4.4 @expo-google-fonts/noto-serif-sc@0.4.4`（解开后在 package/<字重>/ 下）；
  像素字体：`git ls-remote --tags https://github.com/TakWolf/fusion-pixel-font` 取最新 tag，下载 `releases/download/<tag>/fusion-pixel-font-12px-proportional-ttf-v<tag>.zip`；
  按 `NotoSansSC-{Medium,Bold,Black}.otf`、`NotoSerifSC-{SemiBold,Black}.otf` 的名字软链接到 `/home/user/fontsrc`，再
  `python3 tools/subset_font.py ep07-rpgmaps --pixel /home/user/fontsrc/fusion-pixel.ttf --noto /home/user/fontsrc --serif /home/user/fontsrc`。

## 进度

- [x] 1. 仓库骨架（复制 EP06 工具链，CLAUDE.md、本文件、FEEDBACK、README、定时任务）
  定时任务 trig_01PyYkqgSZPhFzJgk59JPAe9（每 4 小时，绑定本会话；全部完成后删除）
- [x] 2. 史实查证 → `facts.md`（26 条 + 名单 + 能说 / 不能说；百科类原文被反爬拦住，只用检索摘要的标"中"）
- [x] 3. 分镜旁白 → `script.json`（8 段 41 句，估计 4:33；`tools/lintscript.py` 0 错误）
- [x] 4. 配音环境（新环境 mc-video 放行 huggingface 等；Qwen3-TTS + SenseVoice 已下载；O01 冒烟通过）
- [x] 5. 配音（4 个云端会话）→ 真时间轴 4:08.1（248.13 秒）。回听：中文句字错率基本为 0；英文名另用 `tools/encheck.py`（英文模式）回听。
  重配过：M06（Herobrine 吞音 → 8 遍重挑，听成 hero brain）、D02（Drehmal → dremo）、C02（两轮，识别仍听成 super host + 系列，判断是弱读和“系”连读）、
  X02（“三大职业”连续 20 遍被听成“践踏职业”→ 字幕和朗读都改成“三种职业”）。
- [x] 11（部分）. 音效 170 个、混音 −14.7 LUFS / 峰值 −1.2 dBFS；字体按本期的字裁剪；两张封面；最快转身 195°/秒。
- [x] 6. 引擎升级：120 帧、泛光、关卡模块 + `tools/leveltest.mjs`（120 帧冒烟：1920×1080、120/1、240 帧，约 1.8 秒 / 帧）
- [x] 7. 地图大厅 + 开场蒙太奇（五关真实高光）+ 结尾名单（`src/scenes/hub.js`、`finale.js`）
- [x] 8. 关卡：mansion、ctm
- [x] 9. 关卡：xianshan
- [x] 10. 关卡：undead、drehmal（全部按估计时间轴自检通过；真时间轴到了要再跑 `node tools/leveltest.mjs ep07-rpgmaps` 和抽帧复查）
- [ ] 11. 合成：音效、配乐、字体、两张封面、全片复查
- [x] 12. 120 帧分段渲染（12 个云端会话 + 本机，25 段 / 29776 帧）→ 拼接 → 按每一关切 5 段（77–80 MB）→ 已提交 `out/`（5a506d5），分段已撤
  进行中（2026-11-28 15:56 开渲）：12 个云端会话各渲两段（段 0-1、2-3 … 22-23，每段 10 秒 = 1200 帧），本机渲段 24（240 秒以后）。每段渲完各自推送到 main（提交说明 "ep07-rpgmaps: rendered part N/25"）。
  核对：`git fetch origin && git log --oneline origin/main | grep -c "rendered part"` 要等于 25。缺哪段就在本机补：`COMMIT=1 FPS=120 SEG=10 PARTS=a-b tools/render_parts.sh ep07-rpgmaps`。
  齐了以后：`git pull`，本机 `FPS=120 SEG=10 tools/render_parts.sh ep07-rpgmaps`（跳过已有段 → 拼成 out/parts/full-video.mp4 → tools/split_chapters.sh 切 5 段 → out/ep07-rpgmaps-1080p120-第1…5段.mp4）。
  检查：每段 ≤ 90 MB、120/1、1920×1080；`tools/join_chapters.sh` 拼回后帧数 = 29776（= round(248.133 × 120)）、音画等长。
  提交成片：`git add ep07-rpgmaps/out/*.mp4`，再 `git rm -r --cached ep07-rpgmaps/out/parts` 撤掉分段，提交推送。
- [x] 13. 720p60 预览（前后两段各 16 MB）已发给用户；README 成品表已填；定时任务已删除。**用户看完预览："没什么问题"——EP07 定稿。**
  原计划：720p60 预览（拆前后两段，VBV 封顶 2 Mbps、Main profile、2 秒关键帧，每段 ~15 MB，不进仓库）发给用户；README 成品表填真实文件名 / 大小 / 时长；关掉定时任务 trig_01PyYkqgSZPhFzJgk59JPAe9。

## 审稿（2026-11-28，最后一轮通读）的处理

- 已修：拼回整条的方法（各段音频各自编码，直接 concat 接缝有约 20 毫秒空白 → `tools/join_chapters.sh` 画面无损拼 + 整条原始音轨，测试里加了音画等长、无空白的检查）。
- 已改：章节切成 5 段（码率 11–17 Mbps，原来 3 段最低 6.45 Mbps）。
- 待做（不影响画面）：`render.mjs probe` 角加速度改用带方向的 Δyaw/Δpitch、`__camProbe` 改读实际渲染的相机（过场、飞越、转场镜头也量进去）。
- 待用户定：C02 的 "Super Hostile" 识别只听出 "super host"（可能吞了 -ile）。审稿建议加 say_qwen 让英文名挨着标点（"Vechs 的 Super Hostile，这个系列：…"）。
  但改了 C02 会改变这句时长，62 秒以后全部重渲——先让用户看预览，确认需要再改（可以只换音轨的做法：新的一遍不长于原来那遍时，补静音保持时间轴不变，只重新混音）。
- 记录：响度用 ebur128 peak=true 测（真峰值 −1.2，ffmpeg 输出单位写的是 dBFS）。

## 环境（新会话要先装好）

```bash
pip install "sherpa-onnx>=1.12" numpy soundfile scipy fonttools brotli praat-parselmouth
pip install --index-url https://download.pytorch.org/whl/cpu torch torchaudio && pip install qwen-tts
python3 tools/hf_download.py Qwen/Qwen3-TTS-12Hz-1.7B-Base      # 需要环境放行 huggingface.co；断了重跑会续传
mkdir -p models && cd models    # 不进仓库（.gitignore）
R=https://github.com/k2-fsa/sherpa-onnx/releases/download
curl -LO $R/asr-models/sherpa-onnx-sense-voice-zh-en-ja-ko-yue-2024-07-17.tar.bz2 && tar xjf sherpa-onnx-sense-voice-*.tar.bz2 && rm sherpa-onnx-sense-voice-*.tar.bz2
```

渲染需要 playwright 和 Chromium（云端容器里已经预装）。

## 2026-11-29 修复（分支 `fix/ep07-chapter-audio-sync`，已合进 main `d8d6645`）

- [x] 分段拼接后字幕和旁白对不上：每段音轨改为从整条 `mix.m4a` 原样切开（`tools/chapter_audio.py`），直接拼接接缝 0 ms；每段一份 srt；整条字幕改名 `-完整.srt`
- [x] 第 1 段"人声 10 秒、字幕 13 秒"：开场 / 片尾字幕画在下黑边里被裁 → `subLift: () => 120`，重渲 9.43–11.8 秒和 228.08–241.0 秒的帧替换进第 1、5 段（帧数 29776 不变，接缝无跳变）
- [x] 合并更方便：out/ 里 `合并成整条.bat` / `.command`（实拼验证：29776 帧、每个接缝 0 ms）；Actions 手动工作流 `full-video.yml` 拼好发 Releases（会话本身不能建 Release）
- [ ] 等用户回听确认（无需再做什么）
