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
// ---- 封面（16:9、4:3）：五道门全亮的地图大厅，低机位仰拍，中间的光团；左边 / 上面压标题
import { hubWorld, hubDoors } from './scenes/hub.js';
import { makePlayer } from './entities.js';
import { itemMesh } from './voxel.js';
function coverStage(pos, tgt, fov, hero) {
  const S = hubWorld(), st = S.st; hubDoors(S, 30, 5, 0); S.glow.update(30);
  if (!S.coverHero) { S.coverHero = makePlayer({ skin: { shirt: '#3a7bd5', seed: 2 } }); S.coverHero.hold(itemMesh('sword', 'sword_sun', 0.7)); st.add(S.coverHero); }
  const P = S.coverHero; P.group.position.set(...hero); P.group.rotation.y = Math.PI + 0.25; P.pose({ look: [0, 0.25] }); P.armR.rotation.set(-2.9, 0, 0.1); P.armL.rotation.set(0, 0, -0.25);
  st.camera.rotation.order = 'YXZ'; st.camera.position.set(...pos); st.camera.lookAt(...tgt); st.camera.fov = fov; st.camera.updateProjectionMatrix(); st.camera.updateMatrixWorld();
  st.focus.set(0, 0, 0); st.placeSun(); if (S.hand) S.hand.group.visible = false; return st;
}
const coverBase = { bars: () => 0, satGuard: false, glow: 0.18, tone: false, look: () => 'saturate(1.1) brightness(1.03)', bloom: () => ({ strength: 0.7, radius: 0.5, threshold: 0.78 }) };
SCENES.__cover = {
  ...coverBase,
  frame: () => coverStage([-2.4, 1.7, 9.6], [2.5, 5.8, -10], 62, [1.2, 1, 6.2]),
  overlay(g) {
    const gr = g.createLinearGradient(0, 0, W * 0.62, 0); gr.addColorStop(0, 'rgba(6,8,18,0.86)'); gr.addColorStop(0.7, 'rgba(6,8,18,0.4)'); gr.addColorStop(1, 'rgba(6,8,18,0)');
    g.fillStyle = gr; g.fillRect(0, 0, W, H);
    O.kicker(g, '我的世界小游戏起源 · 第七期', 118, 300, 1, { align: 'left', size: 40, spacing: 8, color: O.COL.brass, family: O.FONT.serif, weight: 600 });
    O.txt(g, 'RPG', 104, 540, { size: 230, family: O.FONT.serif, weight: 900, color: O.COL.bone, spacing: 12, shadowBlur: 40, shadowColor: 'rgba(0,0,0,0.6)' });
    O.txt(g, '名图巡礼', 110, 700, { size: 120, family: O.FONT.serif, weight: 900, color: '#ffe8a0', spacing: 10, shadowBlur: 30, shadowColor: 'rgba(255,180,60,0.5)' });
    O.txt(g, '五张传奇地图里，都有什么？', 116, 810, { size: 56, family: O.FONT.serif, weight: 600, color: O.COL.bone, spacing: 4, shadowBlur: 20, shadowColor: 'rgba(0,0,0,0.7)' });
  },
};
SCENES.__cover43 = {
  ...coverBase,
  frame: () => coverStage([0.5, 1.7, 10.8], [0.5, 6.8, -10], 64, [0.9, 1, 7.4]),
  overlay(g) {
    const gr = g.createLinearGradient(0, 0, 0, H * 0.62); gr.addColorStop(0, 'rgba(6,8,18,0.86)'); gr.addColorStop(0.7, 'rgba(6,8,18,0.35)'); gr.addColorStop(1, 'rgba(6,8,18,0)');
    g.fillStyle = gr; g.fillRect(0, 0, W, H * 0.62);
    O.kicker(g, '我的世界小游戏起源 · 第七期', W / 2, 120, 1, { size: 40, spacing: 8, color: O.COL.brass, family: O.FONT.serif, weight: 600 });
    O.txt(g, 'RPG 名图巡礼', W / 2, 300, { size: 150, family: O.FONT.serif, weight: 900, color: O.COL.bone, spacing: 10, align: 'center', shadowBlur: 40, shadowColor: 'rgba(0,0,0,0.65)' });
    O.txt(g, '五张传奇地图里，都有什么？', W / 2, 400, { size: 58, family: O.FONT.serif, weight: 600, color: '#ffe8a0', spacing: 4, align: 'center', shadowBlur: 24, shadowColor: 'rgba(0,0,0,0.7)' });
  },
};

// 检查用：镜头在哪（render.mjs probe）——读这一帧实际渲染用的相机（第一人称、过场、飞越、转场镜头、镜头抖动都算）
import * as THREE from 'three';
const _d = new THREE.Vector3(), _p = new THREE.Vector3();
window.__camProbe = t => {
  const s = TL.scenes.find(x => t >= x.start && t < x.end) || TL.scenes[TL.scenes.length - 1];
  const st = SCENES[s.id].frame(t, s); st.camera.updateMatrixWorld();
  st.camera.getWorldPosition(_p); st.camera.getWorldDirection(_d);
  return [_p.x, _p.y, _p.z, Math.atan2(_d.x, -_d.z), Math.asin(Math.max(-1, Math.min(1, _d.y)))];
};
