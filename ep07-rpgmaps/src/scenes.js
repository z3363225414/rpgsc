// EP07 RPG 名图巡礼 · 场景注册：开场 → 地图大厅 → 五道门（五个原创致敬关卡）→ 结尾（五门全亮、片尾名单）。
// 每一关：src/levels/<id>.js（地图 + 任务，node 里 tools/leveltest.mjs 自检）+ src/scenes/<id>.js（画面、HUD、特效、音效点）。
import { TL } from './util.js';
import { sample } from './motion.js';
import { openScene, hubScene, doorShot } from './scenes/hub.js';
import { levelSim } from './scenes/kit.js';
import * as H2 from './levels/hub.js';
import * as MAN from './levels/mansion.js';
import { scene as mansionScene } from './scenes/mansion.js';
import * as CTM from './levels/ctm.js';
import { scene as ctmScene } from './scenes/ctm.js';
import * as XS from './levels/xianshan.js';
import { scene as xianshanScene } from './scenes/xianshan.js';
import * as UD from './levels/undead.js';
import { scene as undeadScene } from './scenes/undead.js';
import * as DR from './levels/drehmal.js';
import { scene as drehmalScene } from './scenes/drehmal.js';

export const SCENES = { open: openScene, hub: hubScene };
const LEVELS = { mansion: { scene: mansionScene, mod: MAN }, ctm: { scene: ctmScene, mod: CTM }, xianshan: { scene: xianshanScene, mod: XS }, undead: { scene: undeadScene, mod: UD }, drehmal: { scene: drehmalScene, mod: DR } };          // id → { scene, mod }（关卡做好一个注册一个）
for (const [id, v] of Object.entries(LEVELS)) SCENES[id] = v.scene;

// 还没做的关：整段先用大厅的转场镜头占位
const DOOR = { mansion: 0, ctm: 1, xianshan: 2, undead: 3, drehmal: 4 };
for (const s of TL.scenes) if (!SCENES[s.id]) {
  if (s.id in DOOR) SCENES[s.id] = { trans: 'cut', bars: () => 0, tone: false, glow: 0.14, satGuard: false, bloom: () => ({ strength: 0.7, radius: 0.45, threshold: 0.78 }), frame: t => doorShot(DOOR[s.id], t, s.start, s.end), overlay() {}, cues: () => [] };
  else SCENES[s.id] = { ...hubScene };
}
SCENES.__cover = { ...hubScene, frame: () => doorShot(2, 0, 0, 1) };
SCENES.__cover43 = SCENES.__cover;

// 检查用：镜头在哪（render.mjs probe）
window.__camProbe = t => {
  const s = TL.scenes.find(x => t >= x.start && t < x.end) || TL.scenes[TL.scenes.length - 1];
  const mod = (LEVELS[s.id] && LEVELS[s.id].mod) || H2;
  const q = sample(levelSim(mod).me, t); return [q.x, q.y + q.eye, q.z, q.yaw, q.pitch];
};
