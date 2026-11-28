# EP07 发布物料（B 站）

## 标题（备选）

1. 【我的世界小游戏起源 07】RPG 名图巡礼：五张传奇地图里，都有什么？
2. 从 Herobrine's Mansion 到 Drehmal：五张我的世界 RPG 名图，一道门一道门打进去
3. 六场 Boss 战的大宅、16 色羊毛的纪念碑、一整座手工搭的岛——我的世界 RPG 名图巡礼

## 简介

从地图大厅的五道门走进去，每道门是一张原创的致敬关卡，边打边讲这五张有名的我的世界 RPG / 冒险地图里都有什么：
Herobrine's Mansion（Hypixel，2012 年 11 月：不装模组，靠刚出的命令方块做出六场 Boss 战）；
Vechs 的 Super Hostile 系列（CTM“完成纪念碑”：16 种颜色的羊毛藏在刷怪笼和岩浆中间）；
《盘灵古域》（五大种族、四大副本，中间是人族皇城，东南西北四片地方的名字对上青龙、朱雀、白虎、玄武）；
《亡灵战争》系列（UEL 团队：第一部用了 1205 个命令方块放剧情，2022 年出了重制版《弥赛亚》）；
Drehmal（12 公里 × 12 公里的一整座岛、25 种以上自定义生物群系，2023 年的 Apotheosis 十几个人做了三年多）。

画面全部是代码现搭的方块世界（Three.js），关卡都是原创的致敬，不仿制原图的建筑、角色和贴图；第一人称按原版的移动、攻击、击退规则逐 tick 模拟；旁白、配乐、音效也由代码生成。
1080p 120 帧。只讲地图里有什么，不为任何服务器 / 地图做推广，不放下载链接。

## 出处（核查过的说法，详见仓库里的 facts.md）

- Herobrine's Mansion（Hypixel，2012 年 11 月；不装模组、六场 Boss 战、命令方块）：PCGamesN 2012 年报道原文；地图站介绍；TV Tropes（玩家吐槽）；2016 年 Hypixel & Xiantis 重制：minecraftmaps
- Super Hostile（Vechs；CTM = Complete the Monument；16 色羊毛；第一张 Sea of Flame 为 Beta 1.2 做的）：Super Hostile 维基、Vechs 在我的世界论坛的合集帖（作者自述）
- 盘灵古域（五大种族、三种职业、四大副本；种族设定；大陆布局）：百度百科、萌娘百科、快懂百科（按百科的介绍）
- 亡灵战争（UEL / zwh007；1205 个命令方块；剧情；2022 年《弥赛亚》）：MCBBS 原帖标题、18183、百度百科
- Drehmal（12km × 12km、25+ 生物群系、固定位置的敌人、传说级武器、书里的历史、作者之一比作《旷野之息》）：PCGamesN 2020 年报道原文；Apotheosis（2023、十几人三年多）：Modrinth、Drehmal 维基

## 章节

0:00 开场：五张地图，五道门
0:12 地图大厅
0:24 第一道门 · Herobrine's Mansion
1:01 第二道门 · Super Hostile（CTM）
1:42 第三道门 · 盘灵古域
2:28 第四道门 · 亡灵战争
3:09 第五道门 · Drehmal
3:46 五道门全亮 · 片尾名单

## 标签

我的世界、Minecraft、RPG、冒险地图、Herobrine's Mansion、Hypixel、Super Hostile、CTM、Vechs、盘灵古域、亡灵战争、Drehmal、命令方块、科普、120帧

## 分段说明

成片按章节切成 3 段（每段 ≤ 90 MB，GitHub 单文件上限）。要上传一整条，用下面的命令无损拼回（不重新编码）：

```bash
cd ep07-rpgmaps/out && printf "file '%s'\n" ep07-rpgmaps-1080p120-第1段.mp4 ep07-rpgmaps-1080p120-第2段.mp4 ep07-rpgmaps-1080p120-第3段.mp4 > list.txt && ffmpeg -f concat -safe 0 -i list.txt -c copy ep07-rpgmaps-1080p120-完整.mp4
```
