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
- [ ] 5. 配音（多会话）→ 真时间轴
  进行中：4 个云端会话各配 10 句（批次 1 H01–C02、2 C03–X05、3 X06–U07、4 D01–F04），各自推送 data/tts；O01 本机已配。齐了以后本机跑 `python3 tools/tts.py ep07-rpgmaps` 写时间轴，再 `--audit`。
- [x] 6. 引擎升级：120 帧、泛光、关卡模块 + `tools/leveltest.mjs`（120 帧冒烟：1920×1080、120/1、240 帧，约 1.8 秒 / 帧）
- [x] 7. 地图大厅 + 开场蒙太奇（五关真实高光）+ 结尾名单（`src/scenes/hub.js`、`finale.js`）
- [x] 8. 关卡：mansion、ctm
- [x] 9. 关卡：xianshan
- [x] 10. 关卡：undead、drehmal（全部按估计时间轴自检通过；真时间轴到了要再跑 `node tools/leveltest.mjs ep07-rpgmaps` 和抽帧复查）
- [ ] 11. 合成：音效、配乐、字体、两张封面、全片复查
- [ ] 12. 120 帧分段渲染（多会话）→ 按章节切 3 段 → 提交 `out/`
- [ ] 13. 720p60 预览发用户、`publish.md`、README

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
