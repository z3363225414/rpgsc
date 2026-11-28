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
import { finaleScene } from './scenes/finale.js';
import * as O from './overlay.js';
import { W, H, clamp, env, prog, E } from './util.js';
import { THEME } from './scenes/hub.js';

export const SCENES = { open: openScene, hub: hubScene };
const LEVELS = { mansion: { scene: mansionScene, mod: MAN }, ctm: { scene: ctmScene, mod: CTM }, xianshan: { scene: xianshanScene, mod: XS }, undead: { scene: undeadScene, mod: UD }, drehmal: { scene: drehmalScene, mod: DR } };          // id → { scene, mod }（关卡做好一个注册一个）
for (const [id, v] of Object.entries(LEVELS)) SCENES[id] = v.scene;

SCENES.finale = finaleScene;

// ---- 开场蒙太奇：五张图各一段 1.5 秒的高光（直接用那一关自己的画面），白闪切换；最后一段穿过光门落进大厅（openScene 自己的镜头）
const SC = id => TL.scenes.find(x => x.id === id);
const HIGH = [
  ['mansion', () => levelSim(MAN).marks.bossIn + 0.15],
  ['ctm', () => levelSim(CTM).marks.fill + 0.2],
  ['xianshan', () => levelSim(XS).pillarAt.west + 0.1],
  ['undead', () => levelSim(UD).marks.charge + 1.2],
  ['drehmal', () => SC('drehmal').start + 5.5],
];
const M0 = 0.7, SHOT = 1.5;
const shotAt = (t, s) => { const k = Math.floor((t - s.start - M0) / SHOT); return k >= 0 && k < HIGH.length ? k : -1; };
const baseOpen = SCENES.open;
SCENES.open = {
  ...baseOpen,
  frame(t, s) {
    const k = shotAt(t, s); if (k < 0) return baseOpen.frame(t, s);
    const [id, at] = HIGH[k], u = t - s.start - M0 - k * SHOT;
    return LEVELS[id].scene.frame(at() + u, SC(id));
  },
  overlay(g, t, s, st) {
    const k = shotAt(t, s);
    if (k < 0) { if (t > s.start + M0) baseOpen.overlay(g, t, s, st); else { g.fillStyle = `rgba(0,0,0,${1 - prog(t, s.start, M0)})`; g.fillRect(0, 0, W, H); } return; }
    const u = t - s.start - M0 - k * SHOT;
    if (u < 0.12) { g.fillStyle = `rgba(255,255,255,${0.7 * (1 - u / 0.12)})`; g.fillRect(0, 0, W, H); }
    const id = HIGH[k][0], a = env(u, 0.1, SHOT, 0.2, 0.25);
    O.kicker(g, THEME[id].name, W / 2, H - 160, a, { size: 40, spacing: 10, color: THEME[id].color, family: O.FONT.serif, weight: 900 });
    void clamp; void E;
  },
  cues(s) { const out = [{ t: s.start + 0.2, sfx: 'riser' }]; for (let k = 0; k <= HIGH.length; k++) out.push({ t: s.start + M0 + k * SHOT, sfx: k === HIGH.length ? 'braam' : 'whoosh' }); out.push({ t: s.start, sfx: 'score', name: 'soft' }); return out; },
};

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
