import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
import { HEROES } from './data.js';
import { makeGlowSprite, TAU, clamp, lerp, smooth } from './fx.js';

// ---------------------------------------------------------------------------
// Geometry helpers
// ---------------------------------------------------------------------------
function rbox(w, h, d, r = 0.05) {
  const rad = Math.min(r, w * 0.45, h * 0.45, d * 0.45);
  return new RoundedBoxGeometry(w, h, d, 3, Math.max(0.005, rad));
}
function sphere(r, sx = 1, sy = 1, sz = 1, w = 12, h = 10) {
  return new THREE.SphereGeometry(r, w, h).scale(sx, sy, sz);
}
function cyl(rt, rb, h, seg = 10) { return new THREE.CylinderGeometry(rt, rb, h, seg); }
function cone(r, h, seg = 8) { return new THREE.ConeGeometry(r, h, seg); }
function capsule(r, len, rs = 8) { return new THREE.CapsuleGeometry(r, len, 4, rs); }
function starGeo(outer = 0.15, inner = 0.062) {
  const s = new THREE.Shape();
  for (let i = 0; i < 10; i++) {
    const a = -Math.PI / 2 + i * Math.PI / 5, r = i % 2 ? inner : outer;
    const x = Math.cos(a) * r, y = Math.sin(a) * r;
    if (i === 0) s.moveTo(x, y); else s.lineTo(x, y);
  }
  s.closePath();
  return new THREE.ShapeGeometry(s);
}
function makeCape(w, h, mat, opts = {}) {
  const { fold = 0.055, taper = 0.78, segX = 6, segY = 10 } = opts;
  const geo = new THREE.PlaneGeometry(w, h, segX, segY);
  geo.translate(0, -h / 2, 0);
  const pos = geo.attributes.position;
  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i), y = pos.getY(i);
    const k = clamp(-y / h, 0, 1);
    const nx = x * (1 - (1 - taper) * k);
    pos.setX(i, nx);
    pos.setZ(i, Math.cos((nx / w) * Math.PI * 0.95) * (fold + k * 0.035) - fold - Math.sin(k * Math.PI) * 0.035);
  }
  geo.computeVertexNormals();
  const m = new THREE.Mesh(geo, mat);
  m.castShadow = true;
  return m;
}

const glowSpriteCache = new Map();
function smallGlow(color, scale = 0.6, opacity = 0.7) {
  // Each gets its own material (so it can be toggled), but reuses glow texture
  return makeGlowSprite(color, scale, opacity);
}

// Cached hero models so switching is instant
const MODEL_CACHE = new Map();

export function getHeroModel(heroId) {
  if (!MODEL_CACHE.has(heroId)) MODEL_CACHE.set(heroId, buildHeroModel(heroId));
  return MODEL_CACHE.get(heroId);
}

function std(color, metalness = 0.25, roughness = 0.55, emissive = null, ei = 0) {
  return new THREE.MeshStandardMaterial({
    color, metalness, roughness,
    emissive: emissive || 0x000000, emissiveIntensity: emissive ? ei : 0,
  });
}

function glowMat(color, ei = 2.0) {
  return new THREE.MeshStandardMaterial({ color, emissive: color, emissiveIntensity: ei, roughness: 0.3, metalness: 0.2 });
}

// ---------------------------------------------------------------------------
// Base humanoid
// ---------------------------------------------------------------------------
function buildBase(M, cfg = {}) {
  const bulk = cfg.bulk || 1;
  const armR = cfg.armR || 0.086 * bulk;
  const legR = cfg.legR || 0.098 * bulk;
  const shoulderX = 0.335 * bulk + armR * 0.8;
  const hipX = 0.155 * bulk;

  const root = new THREE.Group();
  const body = new THREE.Group();
  root.add(body);

  const add = (parent, geo, mat, x = 0, y = 0, z = 0, rx = 0, ry = 0, rz = 0) => {
    const m = new THREE.Mesh(geo, mat);
    m.position.set(x, y, z); m.rotation.set(rx, ry, rz); m.castShadow = true;
    parent.add(m); return m;
  };

  // Pelvis
  const pelvis = add(body, rbox(0.42 * bulk, 0.25, 0.3, 0.09), M.pelvis, 0, 1.0, 0);
  add(body, rbox(0.45 * bulk, 0.075, 0.33, 0.03), M.belt || M.secondary || M.pelvis, 0, 1.11, 0);

  // Torso
  const torsoPivot = new THREE.Group(); torsoPivot.position.y = 1.06; body.add(torsoPivot);
  const torso = add(torsoPivot, rbox(0.56 * bulk, 0.6, 0.34, 0.12), M.torso, 0, 0.3, 0);
  // Neck + head
  const headPivot = new THREE.Group(); headPivot.position.y = 0.6; torsoPivot.add(headPivot);
  add(headPivot, cyl(0.075 * bulk, 0.085 * bulk, 0.14, 8), M.neck || M.head, 0, 0.04, 0);

  // Arms
  const makeArm = (side) => {
    const arm = new THREE.Group();
    arm.position.set(side * shoulderX, 0.5, 0);
    torsoPivot.add(arm);
    add(arm, capsule(armR, 0.2, 8), M.upperArm, 0, -0.19, 0);
    const elbow = new THREE.Group(); elbow.position.y = -0.38; arm.add(elbow);
    add(elbow, capsule(armR * 0.86, 0.2, 8), M.forearm, 0, -0.18, 0);
    const hand = add(elbow, sphere(armR * 1.1, 1, 1.1, 1), M.hand, 0, -0.405, 0.01);
    return { arm, elbow, hand };
  };
  const L = makeArm(-1), R = makeArm(1);

  // Legs
  const makeLeg = (side) => {
    const leg = new THREE.Group();
    leg.position.set(side * hipX, 0.96, 0);
    body.add(leg);
    add(leg, capsule(legR, 0.26, 8), M.thigh, 0, -0.23, 0);
    const knee = new THREE.Group(); knee.position.y = -0.46; leg.add(knee);
    add(knee, capsule(legR * 0.84, 0.27, 8), M.shin, 0, -0.22, 0);
    const boot = add(knee, rbox(legR * 2.15, 0.16, legR * 2.2 + 0.13, 0.06), M.boot, 0, -0.435, 0.06);
    return { leg, knee, boot };
  };
  const LL = makeLeg(-1), RL = makeLeg(1);

  return {
    root, body, torso, torsoPivot, headPivot,
    armL: L.arm, armR: R.arm, elbowL: L.elbow, elbowR: R.elbow, handL: L.hand, handR: R.hand,
    legL: LL.leg, legR: RL.leg, kneeL: LL.knee, kneeR: RL.knee, bootL: LL.boot, bootR: RL.boot,
    armR_rad: armR, legR_rad: legR, bulk, hipX, shoulderX, add,
  };
}

function addFlightGlows(base, color, hands = true, boots = true, scale = 1) {
  const list = [];
  if (hands) {
    for (const pivot of [base.elbowL, base.elbowR]) {
      const g = smallGlow(color, 0.9 * scale, 0.9);
      g.position.set(0, -0.42, 0.02); g.visible = false; pivot.add(g); list.push(g);
      const g2 = smallGlow(color, 0.5 * scale, 0.8);
      g2.position.set(0, -0.12, 0.08); g2.visible = false; pivot.add(g2); list.push(g2);
    }
  }
  if (boots) {
    for (const boot of [base.bootL, base.bootR]) {
      const g = smallGlow(color, 1.15 * scale, 0.95);
      g.position.set(0, -0.06, -0.14); g.visible = false; boot.add(g); list.push(g);
    }
  }
  return list;
}

function addAmbientGlow(pivots, color, scale = 0.55, opacity = 0.65) {
  const list = [];
  for (const p of pivots) {
    const g = smallGlow(color, scale, opacity);
    g.position.set(0, -0.4, 0.03); p.add(g); list.push(g);
  }
  return list;
}

function addHumanHead(base, M, opts = {}) {
  const { add, headPivot } = base;
  const head = add(headPivot, sphere(0.205, 0.94, 1.08, 0.96, 16, 12), M.head, 0, 0.2, 0);
  // hair cap
  const hair = add(headPivot, new THREE.SphereGeometry(0.217, 16, 10, 0, TAU, 0, Math.PI * 0.56), M.hair, 0, 0.215, -0.015, -0.14, 0, 0);
  hair.scale.set(0.97, 1.08, 1.0);
  // simple facial hints
  if (M.beard) add(headPivot, rbox(0.13, 0.07, 0.05, 0.02), M.beard, 0, 0.09, 0.155);
  if (opts.eyes !== false) {
    const eyeWhite = new THREE.MeshBasicMaterial({ color: 0xf4f1ea });
    const iris = new THREE.MeshBasicMaterial({ color: opts.eyeColor || 0x2a211c });
    for (const s of [-1, 1]) {
      add(headPivot, sphere(0.033, 1.15, 0.72, 0.5, 8, 6), eyeWhite, s * 0.076, 0.228, 0.176);
      add(headPivot, sphere(0.017, 1, 1, 0.6, 8, 6), iris, s * 0.076, 0.228, 0.194);
      add(headPivot, rbox(0.085, 0.018, 0.03, 0.008), M.hair, s * 0.078, 0.29, 0.183, 0, 0, s * -0.12);
    }
    add(headPivot, rbox(0.03, 0.06, 0.045, 0.012), M.head, 0, 0.17, 0.192, 0.18, 0, 0);
    const lipMat = new THREE.MeshStandardMaterial({ color: opts.lip || 0x8a4a44, roughness: 0.7 });
    add(headPivot, rbox(0.085, 0.022, 0.03, 0.01), lipMat, 0, 0.1, 0.185);
  }
  return { head, hair };
}

// ---------------------------------------------------------------------------
// Hero builders
// ---------------------------------------------------------------------------
function decorateIronMan(base) {
  const { add, torsoPivot, headPivot, elbowL, elbowR, armL, armR, bootL, bootR } = base;
  const red = base.M.c1, gold = base.M.c2, dark = base.M.c3, glow = base.M.g1;
  // Chest plate + arc reactor
  add(torsoPivot, rbox(0.44, 0.23, 0.055, 0.06), gold, 0, 0.42, 0.16);
  add(torsoPivot, cyl(0.095, 0.095, 0.05, 18), glow, 0, 0.42, 0.2, Math.PI / 2, 0, 0);
  add(torsoPivot, new THREE.TorusGeometry(0.12, 0.024, 8, 22), gold, 0, 0.42, 0.215);
  add(torsoPivot, rbox(0.3, 0.05, 0.04, 0.02), dark, 0, 0.26, 0.16);
  add(torsoPivot, rbox(0.06, 0.18, 0.03, 0.02), dark, 0, 0.16, 0.16);
  // Ab plates
  for (const s of [-1, 1]) add(torsoPivot, rbox(0.17, 0.08, 0.03, 0.02), gold, s * 0.12, 0.14, 0.155);
  // Back flap / thruster pack
  add(torsoPivot, rbox(0.34, 0.32, 0.1, 0.05), red, 0, 0.37, -0.2);
  for (const s of [-1, 1]) add(torsoPivot, cyl(0.055, 0.07, 0.18, 10), dark, s * 0.11, 0.22, -0.24);
  // Shoulder armour
  for (const [s, arm] of [[-1, armL], [1, armR]]) {
    add(arm, sphere(0.135, 1.2, 0.82, 1.08, 12, 8), gold, s * 0.035, 0.05, 0);
  }
  // Forearm gauntlets
  for (const [s, el] of [[-1, elbowL], [1, elbowR]]) {
    add(el, rbox(0.18, 0.2, 0.2, 0.05), gold, 0, -0.2, 0.015);
    add(el, sphere(0.03, 1, 1, 1, 8, 6), glow, 0, -0.385, 0.085);
  }
  // Boots accents
  for (const b of [bootL, bootR]) {
    add(b, rbox(0.19, 0.06, 0.1, 0.02), glow, 0, 0.02, -0.06);
  }
  // Helmet faceplate
  add(headPivot, sphere(0.21, 1.0, 1.02, 0.98, 16, 12), red, 0, 0.2, -0.01);
  add(headPivot, rbox(0.26, 0.23, 0.07, 0.05), gold, 0, 0.165, 0.17);
  // eyes
  const eyeMat = glowMat('#9ff7ff', 3.0);
  add(headPivot, rbox(0.07, 0.024, 0.03, 0.01), eyeMat, -0.065, 0.235, 0.205, 0, 0, -0.12);
  add(headPivot, rbox(0.07, 0.024, 0.03, 0.01), eyeMat, 0.065, 0.235, 0.205, 0, 0, 0.12);
  add(headPivot, rbox(0.1, 0.036, 0.03, 0.012), dark, 0, 0.09, 0.2);
  // Faceplate jaw lines
  add(headPivot, rbox(0.04, 0.14, 0.03, 0.012), gold, -0.095, 0.12, 0.185);
  add(headPivot, rbox(0.04, 0.14, 0.03, 0.012), gold, 0.095, 0.12, 0.185);
  // ear discs
  for (const s of [-1, 1]) add(headPivot, cyl(0.055, 0.055, 0.04, 12), gold, s * 0.205, 0.2, 0, 0, 0, Math.PI / 2);
  // chest glow
  const chestGlow = makeGlowSprite('#68e8ff', 0.9, 0.85); chestGlow.position.set(0, 0.42, 0.27); torsoPivot.add(chestGlow);
  addAmbientGlow([elbowL, elbowR], '#6fe9ff', 0.3, 0.35);
}

function decorateCap(base) {
  const { add, torsoPivot, headPivot, elbowL, armL, armR, body } = base;
  const blue = base.M.c1, red = base.M.c2, white = base.M.c3, silver = base.M.c4, brown = base.M.brown, dark = base.M.dark;
  // Chest star
  add(torsoPivot, starGeo(0.13, 0.052), white, 0, 0.43, 0.178);
  add(torsoPivot, starGeo(0.1, 0.04), white, -0.36, 0.52, 0.02, 0, -Math.PI / 2, 0);
  add(torsoPivot, starGeo(0.1, 0.04), white, 0.36, 0.52, 0.02, 0, Math.PI / 2, 0);
  // Red / white abdomen stripes
  const stripeCols = [red, white, red, white];
  stripeCols.forEach((m, i) => add(torsoPivot, rbox(0.33, 0.05, 0.025, 0.012), m, 0, 0.22 - i * 0.052, 0.163));
  // Shoulder white star / red trim
  for (const s of [-1, 1]) add(torsoPivot, rbox(0.16, 0.06, 0.31, 0.03), red, s * 0.23, 0.57, 0);
  // Belt pouches + buckle
  add(body, rbox(0.12, 0.095, 0.05, 0.02), silver, 0, 1.11, 0.165);
  for (const s of [-1, 1]) add(body, rbox(0.09, 0.1, 0.07, 0.02), brown, s * 0.2, 1.1, 0.11, 0, s * 0.5, 0);
  // Cowl / helmet cap
  const cap = add(headPivot, new THREE.SphereGeometry(0.22, 16, 10, 0, TAU, 0, Math.PI * 0.56), blue, 0, 0.225, -0.015, -0.16, 0, 0);
  cap.scale.set(0.97, 1.06, 1.02);
  add(headPivot, rbox(0.06, 0.17, 0.04, 0.02), blue, -0.19, 0.14, 0.02);
  add(headPivot, rbox(0.06, 0.17, 0.04, 0.02), blue, 0.19, 0.14, 0.02);
  // Tiny wing emblems on cowl
  for (const s of [-1, 1]) { add(headPivot, rbox(0.07, 0.035, 0.025, 0.01), white, s * 0.11, 0.33, 0.155, 0, 0, s * -0.2); }
  // Chin strap
  add(headPivot, rbox(0.05, 0.2, 0.03, 0.015), blue, -0.155, 0.1, 0.09, 0, 0.35, 0.16);
  add(headPivot, rbox(0.05, 0.2, 0.03, 0.015), blue, 0.155, 0.1, 0.09, 0, -0.35, -0.16);
  // Vibranium shield on left forearm
  const shield = new THREE.Group();
  const sRed = std('#c7262e', 0.55, 0.35);
  const sWhite = std('#eef0f4', 0.45, 0.4);
  const sBlue = std('#1f4fae', 0.55, 0.35);
  const sSilver = std('#bcc6d6', 0.9, 0.25);
  const c1 = new THREE.Mesh(cyl(0.47, 0.47, 0.07, 36), sSilver); shield.add(c1);
  const outer = new THREE.Mesh(cyl(0.47, 0.47, 0.075, 36), sRed); outer.position.y = 0.03; shield.add(outer);
  const whiteRing = new THREE.Mesh(cyl(0.36, 0.36, 0.08, 36), sWhite); whiteRing.position.y = 0.038; shield.add(whiteRing);
  const redRing = new THREE.Mesh(cyl(0.28, 0.28, 0.085, 36), sRed); redRing.position.y = 0.045; shield.add(redRing);
  const blueCenter = new THREE.Mesh(cyl(0.195, 0.195, 0.09, 36), sBlue); blueCenter.position.y = 0.05; shield.add(blueCenter);
  const star = new THREE.Mesh(starGeo(0.145, 0.058), sWhite); star.rotation.x = -Math.PI / 2; star.position.y = 0.097; shield.add(star);
  shield.traverse((o) => { if (o.isMesh) o.castShadow = true; });
  const shieldMount = new THREE.Group();
  shieldMount.position.set(-0.14, -0.18, 0.04);
  shieldMount.rotation.z = Math.PI / 2;
  shieldMount.rotation.y = 0.08;
  shieldMount.add(shield);
  shieldMount.scale.setScalar(1.04);
  elbowL.add(shieldMount);
  base.extras.shield = shield;
}

function decorateThor(base) {
  const { add, torsoPivot, headPivot, elbowR, armL, armR, kneeL, kneeR, bootL, bootR, legL, legR, body } = base;
  const blue = base.M.c1, steel = base.M.c2, red = base.M.c3, gold = base.M.gold, leather = base.M.leather, skin = base.M.hand, hair = base.M.hair;
  // Chest discs
  for (const y of [0.44, 0.32]) for (const s of [-1, 1]) {
    add(torsoPivot, cyl(0.075, 0.075, 0.04, 14), steel, s * 0.125, y, 0.175, Math.PI / 2, 0, 0);
    add(torsoPivot, new THREE.TorusGeometry(0.078, 0.014, 6, 16), base.M.dark, s * 0.125, y, 0.195);
  }
  add(torsoPivot, rbox(0.38, 0.06, 0.04, 0.02), gold, 0, 0.22, 0.17);
  // Shoulder guards
  for (const [s, arm] of [[-1, armL], [1, armR]]) add(arm, sphere(0.14, 1.15, 0.72, 1.05, 12, 8), steel, s * 0.035, 0.055, 0);
  // Forearm bracers
  for (const el of [base.elbowL, base.elbowR]) {
    add(el, rbox(0.185, 0.22, 0.195, 0.04), steel, 0, -0.2, 0);
    add(el, rbox(0.2, 0.035, 0.21, 0.012), gold, 0, -0.1, 0);
    add(el, rbox(0.2, 0.035, 0.21, 0.012), gold, 0, -0.3, 0);
  }
  // Belt & tassets
  add(body, rbox(0.48, 0.11, 0.35, 0.04), gold, 0, 1.1, 0);
  add(body, rbox(0.15, 0.13, 0.04, 0.02), leather, 0, 1.1, 0.175);
  for (const s of [-1, 1]) add(body, rbox(0.19, 0.28, 0.06, 0.025), steel, s * 0.2, 0.92, 0.14, -0.1, s * 0.35, 0);
  // Boot cuffs
  for (const kn of [kneeL, kneeR]) add(kn, rbox(0.2, 0.08, 0.22, 0.03), leather, 0, -0.34, 0.02);
  // Hair & winged helmet
  const hairBack = add(headPivot, rbox(0.3, 0.24, 0.16, 0.07), hair, 0, 0.12, -0.12);
  add(headPivot, new THREE.SphereGeometry(0.222, 16, 10, 0, TAU, 0, Math.PI * 0.48), steel, 0, 0.235, -0.01, -0.1, 0, 0);
  add(headPivot, rbox(0.36, 0.055, 0.38, 0.03), steel, 0, 0.29, -0.01);
  for (const s of [-1, 1]) {
    const wing = add(headPivot, cone(0.075, 0.29, 5), steel, s * 0.22, 0.39, -0.02, 0.1, 0, s * -0.55);
    wing.scale.z = 0.55;
    const wing2 = add(headPivot, cone(0.05, 0.18, 5), steel, s * 0.26, 0.33, 0.02, 0.1, 0, s * -0.95);
    wing2.scale.z = 0.55;
  }
  // Cape
  const capeMat = std('#b02028', 0.08, 0.82, '#2a0608', 0.12); capeMat.side = THREE.DoubleSide;
  const capePivot = new THREE.Group(); capePivot.position.set(0, 0.55, -0.16); torsoPivot.add(capePivot);
  const cape = makeCape(0.78, 1.28, capeMat, { fold: 0.055, taper: 0.72 });
  capePivot.add(cape);
  // Shoulder clasps
  for (const s of [-1, 1]) add(torsoPivot, cyl(0.075, 0.075, 0.055, 12), gold, s * 0.25, 0.56, 0.1, Math.PI / 2, 0, 0);
  base.extras.cape = { pivot: capePivot, mesh: cape, base: 0.1 };
  // Mjolnir, held in right hand
  const hammer = new THREE.Group();
  const mHandle = add(hammer, cyl(0.032, 0.038, 0.52, 8), leather, 0, -0.02, 0);
  add(hammer, cyl(0.042, 0.042, 0.05, 8), gold, 0, -0.27, 0);
  add(hammer, cyl(0.042, 0.042, 0.05, 8), gold, 0, 0.21, 0);
  add(hammer, rbox(0.27, 0.19, 0.46, 0.035), steel, 0, 0.33, 0);
  add(hammer, rbox(0.285, 0.05, 0.39, 0.02), steel, 0, 0.42, 0);
  add(hammer, rbox(0.285, 0.05, 0.39, 0.02), steel, 0, 0.24, 0);
  add(hammer, rbox(0.045, 0.12, 0.3, 0.02), gold, 0, 0.33, 0.15);
  const rune = glowMat('#8ee7ff', 2.2);
  add(hammer, rbox(0.06, 0.065, 0.025, 0.01), rune, 0, 0.33, 0.235);
  add(hammer, rbox(0.06, 0.065, 0.025, 0.01), rune, 0, 0.33, -0.235);
  const hGlow = smallGlow('#8ee7ff', 0.8, 0.45); hGlow.position.set(0, 0.33, 0.22); hammer.add(hGlow);
  hammer.position.set(0, -0.42, 0.02);
  hammer.rotation.x = -0.2;
  elbowR.add(hammer);
  base.extras.hammer = hammer;
  base.extras.hammerGlow = hGlow;
}

function decorateHulk(base) {
  const { add, torsoPivot, headPivot, armL, armR, elbowL, elbowR, kneeL, kneeR, body, legR_rad } = base;
  const green = base.M.c1, purple = base.M.c2, dark = base.M.c3, hair = base.M.hair, torn = base.M.torn;
  // Enormous trapezius + pecs
  add(torsoPivot, rbox(0.7, 0.23, 0.4, 0.12), green, 0, 0.55, -0.01);
  for (const s of [-1, 1]) {
    add(torsoPivot, sphere(0.2, 1.15, 0.62, 0.5, 12, 8), green, s * 0.17, 0.43, 0.17);
    add(armL, sphere(0.165, 1.0, 0.92, 1.0, 12, 9), green, -0.055, 0.03, 0);
    add(armR, sphere(0.165, 1.0, 0.92, 1.0, 12, 9), green, 0.055, 0.03, 0);
  }
  // Clavicle / ab definition
  for (const s of [-1, 1]) add(torsoPivot, rbox(0.06, 0.22, 0.04, 0.03), dark, s * 0.085, 0.17, 0.162);
  add(torsoPivot, rbox(0.27, 0.045, 0.04, 0.02), dark, 0, 0.06, 0.16);
  // Torn purple pants waist
  add(torsoPivot, rbox(0.62, 0.16, 0.38, 0.07), purple, 0, 0.03, 0);
  // Torn ragged hems on shins
  for (const kn of [kneeL, kneeR]) {
    add(kn, cyl(legR_rad * 1.15, legR_rad * 1.25, 0.16, 9), purple, 0, -0.18, 0);
    for (let i = 0; i < 3; i++) add(kn, cone(0.045, 0.15, 4), purple, (i - 1) * 0.09, -0.31, 0.04 * (i % 2 ? 1 : -1), Math.PI, 0, 0);
  }
  // Huge fists
  for (const el of [elbowL, elbowR]) {
    add(el, sphere(0.135, 1.05, 0.95, 1.1, 12, 9), green, 0, -0.42, 0.02);
    add(el, rbox(0.21, 0.06, 0.12, 0.03), dark, 0, -0.43, 0.1);
  }
  // Head: heavy brow, messy hair, roar
  add(headPivot, rbox(0.3, 0.11, 0.1, 0.04), dark, 0, 0.27, 0.155, 0.18, 0, 0);
  const eyeW = glowMat('#e9ffd6', 1.8);
  for (const s of [-1, 1]) {
    add(headPivot, sphere(0.027, 1, 0.7, 0.5, 8, 6), eyeW, s * 0.075, 0.235, 0.19);
    add(headPivot, rbox(0.12, 0.035, 0.06, 0.015), dark, s * 0.085, 0.29, 0.18, 0, 0, s * -0.25);
  }
  add(headPivot, rbox(0.16, 0.055, 0.06, 0.02), dark, 0, 0.095, 0.19);
  // Hair tufts
  add(headPivot, sphere(0.2, 1.0, 0.6, 1.0, 12, 8), hair, 0, 0.35, -0.01);
  for (const [x, y, z, r] of [[-0.1, 0.41, 0.07, 0.07], [0.07, 0.43, 0.06, 0.06], [0, 0.43, -0.07, 0.08], [-0.13, 0.37, -0.07, 0.06]]) add(headPivot, sphere(r, 1.1, 0.8, 1.1, 8, 6), hair, x, y, z);
  // Back muscles
  add(torsoPivot, rbox(0.46, 0.4, 0.12, 0.1), green, 0, 0.35, -0.2);
}

function decorateWidow(base) {
  const { add, torsoPivot, headPivot, elbowL, elbowR, armL, armR, body, bootL, bootR, kneeL, kneeR } = base;
  const black = base.M.c1, red = base.M.c2, gray = base.M.c4, skin = base.M.hand;
  // Red hourglass on chest: two triangles
  const tri = (pts) => { const s = new THREE.Shape(); pts.forEach(([x, y], i) => i ? s.lineTo(x, y) : s.moveTo(x, y)); s.closePath(); return new THREE.ShapeGeometry(s); };
  add(torsoPivot, tri([[-0.07, 0.07], [0.07, 0.07], [0, 0]]), red, 0, 0.45, 0.177);
  add(torsoPivot, tri([[-0.07, -0.07], [0.07, -0.07], [0, 0]]), red, 0, 0.45, 0.178);
  // Belt with widow emblem
  add(body, rbox(0.4, 0.075, 0.325, 0.025), gray, 0, 1.1, 0);
  add(body, cyl(0.045, 0.045, 0.03, 8), red, 0, 1.1, 0.17, Math.PI / 2, 0, 0);
  for (const s of [-1, 1]) add(body, rbox(0.08, 0.11, 0.06, 0.02), base.M.dark, s * 0.19, 1.03, 0.11, 0, s * 0.55, 0);
  // Widow's Bite gauntlets (red bands + emitters)
  for (const el of [elbowL, elbowR]) {
    add(el, cyl(0.096, 0.096, 0.06, 10), red, 0, -0.29, 0);
    add(el, cyl(0.088, 0.088, 0.035, 10), gray, 0, -0.22, 0);
    const g = smallGlow('#ff3b5c', 0.42, 0.8); g.position.set(0, -0.3, 0.07); el.add(g); base.ambientGlows.push(g);
  }
  // Thigh holsters
  for (const leg of [base.legL, base.legR]) {
    add(leg, rbox(0.06, 0.2, 0.14, 0.025), base.M.dark, 0.105 * Math.sign(leg.position.x), -0.24, 0.03);
    add(leg, cyl(0.03, 0.03, 0.08, 6), gray, 0.13 * Math.sign(leg.position.x), -0.09, 0.04);
  }
  // Boot buckles
  for (const b of [bootL, bootR]) add(b, rbox(0.1, 0.05, 0.06, 0.02), gray, 0, 0.04, 0.05);
  for (const kn of [kneeL, kneeR]) add(kn, rbox(0.15, 0.07, 0.08, 0.025), red, 0, -0.36, 0.075);
  // Hair: side-swept bob + ponytail
  add(headPivot, rbox(0.26, 0.11, 0.17, 0.05), base.M.hair, 0, 0.29, 0.03, -0.1, 0, 0.06);
  add(headPivot, rbox(0.16, 0.22, 0.14, 0.06), base.M.hair, 0, 0.11, -0.13, 0.15, 0, 0);
  add(headPivot, capsule(0.055, 0.26, 8), base.M.hair, 0.02, -0.06, -0.17, 0.28, 0, 0.1);
  // subtle glowing eyes? no; maybe lips
  add(headPivot, rbox(0.07, 0.022, 0.03, 0.011), red, 0, 0.11, 0.19);
}

function decorateHawkeye(base) {
  const { add, torsoPivot, headPivot, elbowL, elbowR, armL, armR, body, legL, legR } = base;
  const purple = base.M.c1, dark = base.M.c2, gray = base.M.c3, leather = base.M.leather, skin = base.M.hand;
  // Vest panels & chest strap
  add(torsoPivot, rbox(0.5, 0.34, 0.06, 0.05), dark, 0, 0.38, 0.155);
  add(torsoPivot, rbox(0.07, 0.64, 0.04, 0.02), leather, 0.0, 0.36, 0.185, 0, 0, 0.72);
  add(torsoPivot, rbox(0.16, 0.11, 0.04, 0.02), purple, 0, 0.46, 0.195);
  add(torsoPivot, cyl(0.04, 0.04, 0.035, 10), gray, 0.12, 0.25, 0.195, Math.PI / 2, 0, 0);
  // Quiver & arrows on back
  const quiver = add(torsoPivot, cyl(0.1, 0.085, 0.72, 10), leather, 0.1, 0.34, -0.25, 0, 0, -0.28);
  add(torsoPivot, cyl(0.108, 0.108, 0.05, 10), purple, 0.19, 0.65, -0.25, 0, 0, -0.28);
  for (let i = 0; i < 4; i++) {
    const ax = 0.02 + i * 0.055, ay = 0.72 + (i % 2) * 0.03;
    add(torsoPivot, cyl(0.011, 0.011, 0.34, 5), gray, ax + 0.06, ay + 0.07, -0.25, 0, 0, -0.28);
    const f = add(torsoPivot, cone(0.038, 0.11, 4), i % 2 ? purple : base.M.c4, ax + 0.085, ay + 0.25, -0.25, 0, 0, -0.28);
    f.scale.z = 0.35;
  }
  // Bracers
  for (const el of [elbowL, elbowR]) add(el, rbox(0.175, 0.19, 0.18, 0.04), leather, 0, -0.2, 0.005);
  // Belt pouches
  for (const s of [-1, 1]) add(body, rbox(0.11, 0.13, 0.09, 0.03), leather, s * 0.19, 1.03, 0.12);
  // Hip quiver strap
  add(body, rbox(0.05, 0.3, 0.34, 0.02), leather, 0.18, 1.0, 0, 0, 0, -0.35);
  // Hair & hearing aid
  add(headPivot, rbox(0.15, 0.08, 0.12, 0.04), base.M.hair, 0.02, 0.32, 0.05, -0.12, 0, 0.15);
  add(headPivot, rbox(0.025, 0.06, 0.05, 0.01), gray, -0.19, 0.17, 0.02);
  add(headPivot, rbox(0.16, 0.03, 0.02, 0.012), base.M.hair, 0, 0.285, 0.185, 0, 0, 0.04);
  // Bow held in left hand
  const bow = new THREE.Group();
  const darkWood = std('#1d1b20', 0.5, 0.45);
  const bowArc = new THREE.TorusGeometry(0.5, 0.028, 6, 24, Math.PI * 1.1);
  bowArc.rotateZ(-Math.PI * 0.55);
  const arcMesh = new THREE.Mesh(bowArc, darkWood); arcMesh.rotation.y = -Math.PI / 2; bow.add(arcMesh);
  add(bow, cyl(0.022, 0.022, 0.32, 7), purple, 0, 0, 0.5, Math.PI / 2, 0, 0); // grip (at bulging front z=+R)
  add(bow, cyl(0.008, 0.008, 0.86, 5), gray, 0, 0, -0.075);
  for (const s of [-1, 1]) {
    add(bow, cyl(0.02, 0.02, 0.16, 6), purple, 0, s * 0.38, 0.3, Math.PI / 2, 0, 0);
    add(bow, cone(0.036, 0.14, 4), gray, 0, s * 0.44, 0.62, 0.4, 0, 0);
  }
  bow.position.set(0, -0.4, 0.12); bow.rotation.x = 0.1;
  elbowL.add(bow);
  base.extras.bow = bow;
}

function decorateWitch(base) {
  const { add, torsoPivot, headPivot, elbowL, elbowR, armL, armR, body, bootL, bootR } = base;
  const crimson = base.M.c1, dark = base.M.c2, gold = base.M.gold, skin = base.M.hand;
  // Corset & coat
  add(torsoPivot, rbox(0.4, 0.36, 0.07, 0.06), dark, 0, 0.29, 0.155);
  add(torsoPivot, rbox(0.41, 0.04, 0.075, 0.015), gold, 0, 0.45, 0.16);
  add(torsoPivot, rbox(0.33, 0.035, 0.075, 0.015), gold, 0, 0.13, 0.16);
  for (const s of [-1, 1]) add(torsoPivot, rbox(0.035, 0.3, 0.075, 0.012), gold, s * 0.1, 0.29, 0.165, 0, 0, s * 0.16);
  const clasp = add(torsoPivot, new THREE.OctahedronGeometry(0.06, 0), glowMat('#ffcf6a', 1.6), 0, 0.52, 0.18);
  clasp.scale.z = 0.45;
  // Coat tails & side panels
  const coatMat = std('#a11834', 0.08, 0.82, '#3a0a14', 0.15); coatMat.side = THREE.DoubleSide;
  base.extras.coats = [];
  const addCoat = (x, y, z, w, h, ry, baseX) => {
    const p = new THREE.Group(); p.position.set(x, y, z); p.rotation.y = ry; p.rotation.x = baseX; torsoPivot.add(p);
    const m = makeCape(w, h, coatMat, { fold: 0.035, taper: 0.9 }); p.add(m);
    base.extras.coats.push({ pivot: p, baseX });
  };
  addCoat(-0.14, 0.06, -0.15, 0.25, 1.12, 0, 0.13);
  addCoat(0.14, 0.06, -0.15, 0.25, 1.12, 0, 0.13);
  addCoat(-0.26, 0.08, 0.03, 0.16, 0.98, Math.PI / 2, 0.05);
  addCoat(0.26, 0.08, 0.03, 0.16, 0.98, -Math.PI / 2, 0.05);
  // Gold cuffs
  for (const el of [elbowL, elbowR]) {
    add(el, rbox(0.175, 0.055, 0.18, 0.02), gold, 0, -0.32, 0);
    add(el, rbox(0.165, 0.045, 0.17, 0.02), gold, 0, -0.04, 0);
  }
  // Long hair
  add(headPivot, rbox(0.34, 0.52, 0.16, 0.07), base.M.hair, 0, 0.04, -0.13);
  for (const s of [-1, 1]) add(headPivot, rbox(0.075, 0.38, 0.1, 0.03), base.M.hair, s * 0.195, 0.08, 0.03);
  add(headPivot, rbox(0.24, 0.1, 0.16, 0.04), base.M.hair, 0, 0.3, 0.02, -0.1, 0, 0);
  add(headPivot, rbox(0.07, 0.24, 0.05, 0.02), base.M.hair, 0.17, 0.22, 0.12, 0, 0, -0.1);
  // Tiara / crown
  add(headPivot, rbox(0.28, 0.045, 0.06, 0.02), gold, 0, 0.335, 0.1, 0.16, 0, 0);
  for (const s of [-1, 1]) {
    const horn = add(headPivot, cone(0.055, 0.2, 5), gold, s * 0.125, 0.41, 0.07, -0.1, 0, s * -0.38);
    horn.scale.z = 0.6;
    add(headPivot, sphere(0.03, 1, 1, 0.6, 8, 6), glowMat('#ff4068', 2.2), s * 0.135, 0.36, 0.13);
  }
  const gem = add(headPivot, new THREE.OctahedronGeometry(0.05, 0), glowMat('#ff4068', 2.4), 0, 0.345, 0.14);
  gem.scale.z = 0.5;
  // Hair crown accent
  add(headPivot, rbox(0.16, 0.07, 0.14, 0.03), base.M.hair, 0, 0.36, -0.04, -0.2, 0, 0);
  add(torsoPivot, sphere(0.05, 1, 1, 0.5, 8, 6), skin, 0, 0.57, 0.16);
}

function decorateStrange(base) {
  const { add, torsoPivot, headPivot, elbowL, elbowR, body } = base;
  const blue = base.M.c1, deep = base.M.c2, red = base.M.redCloak, gold = base.M.c4, hair = base.M.hair;
  // Gold belt & buckle
  add(body, rbox(0.48, 0.085, 0.365, 0.035), gold, 0, 1.1, 0);
  add(body, new THREE.OctahedronGeometry(0.075, 0), gold, 0, 1.1, 0.185).scale.z = 0.45;
  // Tunic skirt strips
  const clothMat = std('#1d3f8f', 0.1, 0.8, '#08132e', 0.12); clothMat.side = THREE.DoubleSide;
  base.extras.coats = [];
  const addStrip = (x, y, z, w, h, ry, baseX) => {
    const p = new THREE.Group(); p.position.set(x, y, z); p.rotation.y = ry; p.rotation.x = baseX; torsoPivot.add(p);
    p.add(makeCape(w, h, clothMat, { fold: 0.025, taper: 0.92 }));
    base.extras.coats.push({ pivot: p, baseX });
  };
  addStrip(-0.11, 0.04, 0.16, 0.2, 0.74, 0, -0.03);
  addStrip(0.11, 0.04, 0.16, 0.2, 0.74, 0, -0.03);
  addStrip(-0.255, 0.04, 0.0, 0.24, 0.7, Math.PI / 2, 0.03);
  addStrip(0.255, 0.04, 0.0, 0.24, 0.7, -Math.PI / 2, 0.03);
  // Gold trim on front strips
  for (const s of [-1, 1]) add(torsoPivot, rbox(0.03, 0.6, 0.025, 0.01), gold, s * 0.2, -0.25, 0.165);
  // Sash / tunic layered collar
  add(torsoPivot, rbox(0.36, 0.14, 0.05, 0.04), deep, 0, 0.5, 0.16);
  // Eye of Agamotto
  const eye = add(torsoPivot, new THREE.TorusGeometry(0.075, 0.024, 8, 22), gold, 0, 0.43, 0.19);
  add(torsoPivot, sphere(0.05, 1, 1, 0.45, 12, 8), glowMat('#9dffd9', 2.0), 0, 0.43, 0.19);
  const eg = smallGlow('#8dffd0', 0.55, 0.7); eg.position.set(0, 0.43, 0.25); torsoPivot.add(eg); base.ambientGlows.push(eg);
  // Bracers
  for (const el of [elbowL, elbowR]) {
    add(el, rbox(0.175, 0.2, 0.185, 0.04), deep, 0, -0.2, 0);
    add(el, rbox(0.185, 0.035, 0.195, 0.012), gold, 0, -0.1, 0);
    add(el, rbox(0.185, 0.035, 0.195, 0.012), gold, 0, -0.3, 0);
  }
  // Cloak of Levitation + high collar
  const capePivot = new THREE.Group(); capePivot.position.set(0, 0.56, -0.16); torsoPivot.add(capePivot);
  const cape = makeCape(0.92, 1.38, red, { fold: 0.065, taper: 0.86 });
  capePivot.add(cape);
  for (const s of [-1, 1]) {
    add(torsoPivot, rbox(0.15, 0.34, 0.07, 0.035), red, s * 0.25, 0.67, -0.07, -0.25, 0, s * -0.5);
    add(torsoPivot, rbox(0.065, 0.2, 0.08, 0.025), gold, s * 0.33, 0.66, -0.07, -0.25, 0, s * -0.5);
  }
  add(torsoPivot, rbox(0.42, 0.22, 0.08, 0.035), red, 0, 0.72, -0.17, 0.2, 0, 0);
  // Cloak clasps
  for (const s of [-1, 1]) add(torsoPivot, cyl(0.07, 0.07, 0.045, 12), gold, s * 0.27, 0.55, 0.12, Math.PI / 2, 0, 0);
  base.extras.cape = { pivot: capePivot, mesh: cape, base: 0.1 };
  // Goatee, moustache & grey temples
  add(headPivot, rbox(0.085, 0.095, 0.05, 0.025), hair, 0, 0.055, 0.17);
  add(headPivot, rbox(0.13, 0.028, 0.04, 0.012), hair, 0, 0.115, 0.19);
  for (const s of [-1, 1]) add(headPivot, rbox(0.05, 0.19, 0.13, 0.025), std('#a7abb5', 0.1, 0.7), s * 0.185, 0.25, 0.015);
  add(headPivot, rbox(0.14, 0.085, 0.12, 0.035), hair, 0.02, 0.33, 0.04, -0.12, 0, 0.12);
}

function decoratePanther(base) {
  const { add, torsoPivot, headPivot, elbowL, elbowR, armL, armR, body, legL, legR, kneeL, kneeR } = base;
  const suit = base.M.c1, purple = base.M.c2, silver = base.M.c3;
  const pGlow = glowMat('#a45cff', 2.6);
  // Ears
  for (const s of [-1, 1]) {
    const ear = add(headPivot, cone(0.085, 0.22, 4), suit, s * 0.125, 0.43, 0.0, 0, Math.PI / 4, s * -0.12);
    ear.scale.z = 0.5;
  }
  // Eyes
  const eyeMat = glowMat('#b06bff', 3.0);
  add(headPivot, rbox(0.095, 0.03, 0.035, 0.012), eyeMat, -0.078, 0.225, 0.17, 0, 0, -0.28);
  add(headPivot, rbox(0.095, 0.03, 0.035, 0.012), eyeMat, 0.078, 0.225, 0.17, 0, 0, 0.28);
  // Nose / jaw seams
  add(headPivot, rbox(0.075, 0.03, 0.035, 0.012), silver, 0, 0.11, 0.172);
  add(headPivot, rbox(0.03, 0.13, 0.03, 0.012), suit, 0, 0.16, 0.18);
  // Necklace of vibranium fangs
  const fangX = [-0.17, -0.09, 0, 0.09, 0.17];
  const fangY = [0.5, 0.53, 0.55, 0.53, 0.5];
  fangX.forEach((x, i) => {
    const fang = add(torsoPivot, cone(0.03, 0.09, 4), i % 2 ? pGlow : silver, x, fangY[i] - 0.05, 0.18, Math.PI, 0, 0);
    fang.scale.z = 0.7;
  });
  add(torsoPivot, rbox(0.35, 0.035, 0.05, 0.015), silver, 0, 0.52, 0.17, 0, 0, 0);
  // Suit kinetic lines
  for (const s of [-1, 1]) {
    add(torsoPivot, rbox(0.018, 0.3, 0.03, 0.008), pGlow, s * 0.13, 0.3, 0.168);
    add(torsoPivot, rbox(0.23, 0.022, 0.035, 0.01), pGlow, s * 0.16, 0.2, 0.16, 0, 0, s * 0.22);
    add(elbowL, rbox(0.13, 0.02, 0.03, 0.008), pGlow, 0, -0.16, 0.1, 0, 0, s * -0.3);
    add(elbowR, rbox(0.13, 0.02, 0.03, 0.008), pGlow, 0, -0.16, 0.1, 0, 0, s * -0.3);
  }
  add(torsoPivot, rbox(0.26, 0.03, 0.04, 0.012), silver, 0, 0.56, 0.16);
  // Shoulder & boot armour
  for (const s of [-1, 1]) {
    add(s === -1 ? armL : armR, sphere(0.13, 1.15, 0.72, 1.08, 12, 8), suit, s * 0.03, 0.05, 0);
    add(s === -1 ? armL : armR, rbox(0.03, 0.2, 0.05, 0.01), purple, s * 0.12, -0.16, 0);
  }
  for (const kn of [kneeL, kneeR]) add(kn, rbox(0.14, 0.05, 0.05, 0.015), purple, 0, -0.23, 0.085);
  for (const leg of [legL, legR]) add(leg, rbox(0.025, 0.26, 0.04, 0.01), purple, Math.sign(leg.position.x) * 0.085, -0.24, 0.055, 0, 0, Math.sign(leg.position.x) * 0.1);
  // Claws
  const clawMat = std('#d5d9e6', 0.92, 0.2, '#5e2fb0', 0.35);
  for (const el of [elbowL, elbowR]) {
    for (let i = 0; i < 3; i++) {
      add(el, cone(0.019, 0.19, 4), clawMat, (i - 1) * 0.052, -0.52, 0.065, 2.75, 0, 0);
    }
    add(el, rbox(0.185, 0.065, 0.19, 0.025), silver, 0, -0.33, 0);
  }
}

function decorateSpiderman(base) {
  const { add, torsoPivot, headPivot, elbowL, elbowR, armL, armR, body, kneeL, kneeR } = base;
  const red = base.M.c1, blue = base.M.c2, black = base.M.c3, white = base.M.c4;
  // Blue side panels on torso
  for (const s of [-1, 1]) add(torsoPivot, rbox(0.11, 0.46, 0.35, 0.05), blue, s * 0.225, 0.29, 0);
  // Black spider emblem
  add(torsoPivot, sphere(0.05, 0.8, 1.55, 0.4, 10, 8), black, 0, 0.43, 0.177);
  add(torsoPivot, sphere(0.038, 0.9, 0.9, 0.5, 8, 6), black, 0, 0.5, 0.176);
  const legDefs = [[0.1, 0.44, 0.55], [0.12, 0.42, 0.2], [0.12, 0.38, -0.15], [0.1, 0.35, -0.55]];
  for (const s of [-1, 1]) for (const [len, yOff, rot] of legDefs) {
    add(torsoPivot, rbox(len, 0.017, 0.014, 0.006), black, s * (0.03 + len * 0.42), 0.44 + yOff * 0.18, 0.176, 0, 0, s * rot);
  }
  // Web shooters
  for (const el of [elbowL, elbowR]) {
    add(el, rbox(0.165, 0.055, 0.175, 0.02), std('#c9cfdd', 0.85, 0.25), 0, -0.31, 0.01);
    add(el, rbox(0.13, 0.025, 0.03, 0.01), black, 0, -0.31, 0.1);
  }
  // Shoulder web patches
  for (const s of [-1, 1]) add(torsoPivot, rbox(0.15, 0.05, 0.24, 0.02), blue, s * 0.21, 0.585, 0);
  // Eyes: black surround + glowing white lenses
  for (const s of [-1, 1]) {
    add(headPivot, rbox(0.125, 0.085, 0.035, 0.03), black, s * 0.085, 0.238, 0.15, 0, 0, s * 0.44);
    add(headPivot, rbox(0.095, 0.058, 0.04, 0.022), white, s * 0.085, 0.238, 0.163, 0, 0, s * 0.44);
  }
  // Mask web lines
  const webMat = std('#4a0d12', 0.1, 0.7);
  for (const s of [-1, 1]) {
    add(headPivot, rbox(0.012, 0.23, 0.02, 0.004), webMat, s * 0.03, 0.28, 0.155, 0, 0, s * 0.18);
    add(headPivot, rbox(0.24, 0.012, 0.02, 0.004), webMat, 0, 0.31, 0.145);
    add(headPivot, rbox(0.022, 0.16, 0.02, 0.004), webMat, s * 0.085, 0.12, 0.15, 0, 0, s * 0.38);
  }
  // Belt line
  add(body, rbox(0.43, 0.035, 0.315, 0.02), black, 0, 1.12, 0);
  add(body, sphere(0.025, 1, 1.3, 0.4, 8, 6), red, 0, 1.12, 0.168);
  for (const kn of [kneeL, kneeR]) add(kn, rbox(0.16, 0.03, 0.05, 0.015), black, 0, -0.23, 0.08);
}

function decorateMarvel(base) {
  const { add, torsoPivot, headPivot, elbowL, elbowR, armL, armR, body, bootL, bootR, kneeL, kneeR } = base;
  const blue = base.M.c1, red = base.M.c2, gold = base.M.c3, skin = base.M.hand;
  // Red chest panel + gold star + gold trim
  add(torsoPivot, rbox(0.37, 0.27, 0.055, 0.06), red, 0, 0.435, 0.158);
  add(torsoPivot, starGeo(0.13, 0.052), gold, 0, 0.435, 0.193);
  add(torsoPivot, rbox(0.4, 0.04, 0.06, 0.02), gold, 0, 0.585, 0.155);
  // Shoulder epaulettes
  for (const [s, arm] of [[-1, armL], [1, armR]]) {
    add(arm, rbox(0.15, 0.055, 0.28, 0.025), gold, s * 0.04, 0.1, 0);
    add(arm, rbox(0.13, 0.045, 0.26, 0.02), red, s * 0.04, 0.05, 0);
  }
  // Belt & star buckle
  add(body, rbox(0.46, 0.09, 0.35, 0.03), red, 0, 1.105, 0);
  add(body, starGeo(0.075, 0.03), gold, 0, 1.105, 0.182);
  // Gold gauntlet cuffs
  for (const el of [elbowL, elbowR]) {
    add(el, rbox(0.195, 0.06, 0.2, 0.025), gold, 0, -0.08, 0);
    add(el, rbox(0.19, 0.055, 0.195, 0.025), gold, 0, -0.3, 0);
  }
  for (const kn of [kneeL, kneeR]) add(kn, rbox(0.2, 0.06, 0.23, 0.025), gold, 0, -0.08, 0.01);
  // Sash from left hip
  const sashMat = std('#b5202d', 0.08, 0.82, '#39070b', 0.12); sashMat.side = THREE.DoubleSide;
  const sash = new THREE.Group(); sash.position.set(-0.225, 1.08, -0.03); sash.rotation.z = 0.1; sash.rotation.x = 0.06; body.add(sash);
  sash.add(makeCape(0.27, 0.95, sashMat, { fold: 0.03, taper: 0.86 }));
  add(body, rbox(0.12, 0.12, 0.34, 0.03), red, 0.23, 1.08, -0.01);
  base.extras.sash = { pivot: sash, baseZ: 0.1 };
  // Long swept-back hair that falls past the shoulders
  add(headPivot, rbox(0.22, 0.12, 0.34, 0.055), base.M.hair, 0, 0.38, -0.03, -0.2, 0, 0);
  add(headPivot, rbox(0.08, 0.17, 0.18, 0.035), base.M.hair, 0, 0.31, 0.12, -0.25, 0, 0);
  add(headPivot, rbox(0.34, 0.44, 0.18, 0.07), base.M.hair, 0, 0.05, -0.15, 0.14, 0, 0);
  add(headPivot, rbox(0.27, 0.075, 0.1, 0.035), base.M.hair, 0.01, 0.355, 0.13, -0.1, 0, 0.16);
  for (const s of [-1, 1]) {
    add(headPivot, rbox(0.09, 0.32, 0.22, 0.045), base.M.hair, s * 0.22, 0.17, 0.015, 0, 0, s * -0.05);
    add(headPivot, capsule(0.058, 0.3, 8), base.M.hair, s * 0.245, -0.07, 0.005, 0.06, 0, s * -0.12);
  }
}

function decorateVision(base) {
  const { add, torsoPivot, headPivot, elbowL, elbowR, armL, armR, body, bootL, bootR } = base;
  const green = base.M.c1, crimson = base.M.hand, yellow = base.M.c4, cloth = base.M.cloth;
  // Hood / cowl
  const hood = add(headPivot, new THREE.SphereGeometry(0.225, 16, 10, 0, TAU, 0, Math.PI * 0.56), green, 0, 0.235, -0.02, -0.22, 0, 0);
  hood.scale.set(0.98, 1.07, 1.04);
  for (const s of [-1, 1]) add(headPivot, rbox(0.055, 0.24, 0.17, 0.025), green, s * 0.19, 0.18, -0.02);
  // Green cowl peak around face
  add(headPivot, rbox(0.26, 0.05, 0.06, 0.025), green, 0, 0.375, 0.11, 0.3, 0, 0);
  // Mind Stone
  const gem = add(headPivot, new THREE.OctahedronGeometry(0.07, 0), glowMat('#ffe45c', 3.0), 0, 0.32, 0.17);
  gem.scale.set(1, 1.25, 0.42);
  const gemGlow = smallGlow('#ffe066', 0.75, 0.85); gemGlow.position.set(0, 0.32, 0.23); headPivot.add(gemGlow); base.ambientGlows.push(gemGlow);
  // Eyes
  for (const s of [-1, 1]) add(headPivot, sphere(0.04, 1.1, 0.65, 0.5, 8, 6), glowMat('#fff3b0', 2.0), s * 0.075, 0.235, 0.172);
  add(headPivot, rbox(0.075, 0.022, 0.035, 0.01), base.M.dark, 0, 0.115, 0.185);
  // Chest harness V + solar gem
  for (const s of [-1, 1]) add(torsoPivot, rbox(0.055, 0.42, 0.045, 0.02), yellow, s * 0.1, 0.47, 0.165, 0, 0, s * 0.32);
  add(torsoPivot, new THREE.OctahedronGeometry(0.075, 0), glowMat('#ffe45c', 2.2), 0, 0.39, 0.19);
  add(torsoPivot, rbox(0.46, 0.075, 0.05, 0.025), yellow, 0, 0.11, 0.16);
  // Collar & cape
  const capePivot = new THREE.Group(); capePivot.position.set(0, 0.56, -0.16); torsoPivot.add(capePivot);
  const cape = makeCape(0.86, 1.3, cloth, { fold: 0.06, taper: 0.84 }); capePivot.add(cape);
  for (const s of [-1, 1]) {
    add(torsoPivot, rbox(0.15, 0.31, 0.07, 0.035), cloth, s * 0.25, 0.68, -0.08, -0.25, 0, s * -0.48);
    add(torsoPivot, rbox(0.05, 0.21, 0.075, 0.02), yellow, s * 0.315, 0.665, -0.08, -0.25, 0, s * -0.48);
  }
  add(torsoPivot, rbox(0.4, 0.22, 0.08, 0.035), cloth, 0, 0.72, -0.17, 0.2, 0, 0);
  base.extras.cape = { pivot: capePivot, mesh: cape, base: 0.1 };
  // Yellow cuffs & belt trim
  for (const el of [elbowL, elbowR]) {
    add(el, rbox(0.19, 0.06, 0.2, 0.025), yellow, 0, -0.07, 0);
    add(el, rbox(0.185, 0.08, 0.195, 0.025), yellow, 0, -0.31, 0);
  }
  for (const kn of [base.kneeL, base.kneeR]) add(kn, rbox(0.19, 0.055, 0.22, 0.025), yellow, 0, -0.13, 0.01);
  // Belt
  add(body, rbox(0.445, 0.07, 0.33, 0.025), yellow, 0, 1.115, 0);
  add(body, new THREE.OctahedronGeometry(0.065, 0), yellow, 0, 1.115, 0.175).scale.z = 0.45;
}

// ---------------------------------------------------------------------------
// Hero build configs + assembly
// ---------------------------------------------------------------------------
const BUILDS = {
  ironman: {
    bulk: 1.04, metal: 0.72, rough: 0.32,
    c: ['#a81f1b', '#d9a13a', '#161a24', '#f1f4f9'], glow: '#8ff4ff', glowInt: 3.0,
    dark: '#0e1118', hair: '#0e1118', skin: '#161a24', headColor: '#161a24', handColor: '#d9a13a',
    outfit: { torso: 'c1', pelvis: 'c1', upperArm: 'c1', forearm: 'c1', thigh: 'c1', shin: 'c1', boot: 'c1', neck: 'c3', belt: 'c2' },
    masked: true, flight: true, flightScale: 1.0,
  },
  cap: {
    bulk: 1.09, metal: 0.25, rough: 0.58,
    c: ['#2456ba', '#c92a2a', '#e8ecf2', '#b8c1d1'],
    dark: '#1a1e2c', brown: '#6b4426', hair: '#d8b26a', skin: '#e8b48f', handColor: '#c92a2a', eyeColor: 0x4f86d8,
    outfit: { torso: 'c1', pelvis: 'c1', upperArm: 'c1', forearm: 'c1', thigh: 'c1', shin: 'c1', boot: 'c2', neck: 'c1', belt: 'c2' },
    masked: true, hasFace: true, flight: false,
  },
  thor: {
    bulk: 1.15, metal: 0.48, rough: 0.44,
    c: ['#1e3c74', '#a9b3c2', '#8c1c22', '#e6c16a'], gold: '#d4a23c', leather: '#4a3120', dark: '#20242f',
    hair: '#e4c069', skin: '#e8b48f', handColor: '#b7bfcc', eyeColor: 0x6fb7ff,
    outfit: { torso: 'c1', pelvis: 'c1', upperArm: 'c2', forearm: 'c2', thigh: '#222633', shin: '#222633', boot: '#4a3120', neck: 'c2', belt: 'c4' },
    hasFace: true, flight: true, flightScale: 1.1,
  },
  hulk: {
    bulk: 1.34, scale: 1.36, metal: 0.04, rough: 0.74,
    c: ['#4d9a35', '#683b9c', '#1e4d1c', '#d6ff9c'], glow: '#b9ff7a', glowInt: 2.2,
    hair: '#1c1a17', skin: '#4d9a35', handColor: '#4d9a35', headColor: '#4d9a35', eyeColor: 0x9bff6a,
    outfit: { torso: 'c1', pelvis: 'c2', upperArm: 'c1', forearm: 'c1', thigh: 'c2', shin: 'c2', boot: 'c2', neck: 'c1', belt: 'c3' },
    hasFace: true, flight: false,
  },
  widow: {
    bulk: 0.93, metal: 0.2, rough: 0.55,
    c: ['#20222c', '#d92c46', '#3a3e4c', '#8d96a6'],
    dark: '#11131a', hair: '#a54626', skin: '#e8b48f', handColor: '#e8b48f', eyeColor: 0x4c8a62, lip: 0xb52a3c,
    outfit: { torso: 'c1', pelvis: 'c1', upperArm: 'c1', forearm: 'c1', thigh: 'c1', shin: 'c1', boot: 'c1', neck: 'c1', belt: 'c4' },
    hasFace: true, flight: false,
  },
  hawkeye: {
    bulk: 1.02, metal: 0.2, rough: 0.6,
    c: ['#5c2c98', '#22232e', '#8a8e9b', '#b7ff5e'], leather: '#4a3524', dark: '#14161d',
    hair: '#3e2c1d', skin: '#e8b48f', handColor: '#e8b48f', eyeColor: 0x5588cc,
    outfit: { torso: 'c1', pelvis: 'c2', upperArm: 'c2', forearm: 'c2', thigh: 'c2', shin: 'c2', boot: 'leather', neck: 'c1', belt: 'leather' },
    hasFace: true, flight: false,
  },
  witch: {
    bulk: 0.95, metal: 0.15, rough: 0.6,
    c: ['#a8173b', '#2a141e', '#5e1428', '#ff567c'], gold: '#c99a3e',
    hair: '#6c2b1c', skin: '#e8b48f', handColor: '#e8b48f', eyeColor: 0x7a4426, lip: 0xb02a44,
    outfit: { torso: 'c1', pelvis: 'c2', upperArm: 'c1', forearm: 'c1', thigh: 'c2', shin: 'c2', boot: 'c2', neck: 'c1', belt: 'c2' },
    hasFace: true, flight: true, flightScale: 1.0,
  },
  strange: {
    bulk: 1.0, metal: 0.2, rough: 0.58,
    c: ['#1f3f8a', '#16203c', '#0d1730', '#d4a23c'], gold: '#d4a23c', redCloak: '#a81f26',
    hair: '#2c2724', skin: '#e8b48f', handColor: '#e8b48f', eyeColor: 0x6a7c8e,
    outfit: { torso: 'c1', pelvis: 'c1', upperArm: 'c1', forearm: 'c1', thigh: 'c1', shin: 'c2', boot: '#2a1b12', neck: 'c2', belt: 'c4' },
    hasFace: true, flight: true, flightScale: 1.05,
  },
  panther: {
    bulk: 1.03, metal: 0.55, rough: 0.38,
    c: ['#24233a', '#6a3ec2', '#bcc4d4', '#a56bff'], glow: '#b06bff', glowInt: 2.6,
    dark: '#11101c', hair: '#24233a', skin: '#24233a', headColor: '#24233a', handColor: '#24233a',
    outfit: { torso: 'c1', pelvis: 'c1', upperArm: 'c1', forearm: 'c1', thigh: 'c1', shin: 'c1', boot: 'c1', neck: 'c1', belt: 'c2' },
    masked: true, flight: false,
  },
  spiderman: {
    bulk: 0.95, metal: 0.15, rough: 0.55,
    c: ['#c4232e', '#2b5bc4', '#141620', '#f1f4fa'],
    dark: '#0d0f16', hair: '#c4232e', skin: '#c4232e', headColor: '#c4232e', handColor: '#c4232e',
    outfit: { torso: 'c1', pelvis: 'c2', upperArm: 'c2', forearm: 'c1', thigh: 'c2', shin: 'c1', boot: 'c1', neck: 'c1', belt: 'c2' },
    masked: true, flight: false,
  },
  marvel: {
    bulk: 1.0, metal: 0.3, rough: 0.5,
    c: ['#1f4fae', '#c4232e', '#e8bf45', '#ffe17a'], glow: '#ffd76a', glowInt: 2.8,
    hair: '#f0cc6e', skin: '#e8b48f', handColor: '#e8b48f', eyeColor: 0x4c80d4,
    outfit: { torso: 'c1', pelvis: 'c1', upperArm: 'c1', forearm: 'c2', thigh: 'c1', shin: 'c2', boot: 'c2', neck: 'c1', belt: 'c3' },
    hasFace: true, flight: true, flightScale: 1.2,
  },
  vision: {
    bulk: 1.04, metal: 0.42, rough: 0.42,
    c: ['#2f8a55', '#1d5c39', '#8a1f2c', '#e8d27a'], cloth: '#d8c56d', glow: '#ffe066', glowInt: 2.8,
    dark: '#23262e', hair: '#2f8a55', skin: '#9b2230', headColor: '#9b2230', handColor: '#9b2230',
    outfit: { torso: 'c1', pelvis: 'c1', upperArm: 'c1', forearm: 'c1', thigh: 'c1', shin: 'c1', boot: 'c4', neck: 'c3', belt: 'c4' },
    masked: true, flight: true, flightScale: 1.05,
  },
};

function pickMat(key, M) {
  if (!key) return null;
  if (M[key]) return M[key];
  return std(key, 0.3, 0.6);
}

function makeHeroMaterials(b) {
  const [c1, c2, c3, c4] = b.c;
  const M = {
    c1: std(c1, b.metal, b.rough),
    c2: std(c2, b.metal, b.rough),
    c3: std(c3, b.metal, b.rough),
    c4: std(c4, b.metal, b.rough),
    dark: std(b.dark || '#141722', 0.3, 0.6),
    brown: std(b.brown || '#5c3d24', 0.15, 0.7),
    leather: std(b.leather || '#44301f', 0.1, 0.72),
    gold: std(b.gold || '#d4a23c', 0.82, 0.28),
    hair: std(b.hair || '#2a1c14', 0.06, 0.8),
    redCloak: std(b.redCloak || '#a8202a', 0.08, 0.8),
    cloth: std(b.cloth || '#d6c36a', 0.08, 0.82),
    torn: std(b.torn || '#5c3490', 0.05, 0.85),
    g1: glowMat(b.glow || '#8ff4ff', b.glowInt || 2.4),
    head: std(b.headColor || b.skin || '#e7b18c', 0.08, 0.62),
    hand: std(b.handColor || b.skin || '#e7b18c', 0.12, 0.58),
  };
  const o = b.outfit;
  M.torso = pickMat(o.torso, M) || M.c1;
  M.pelvis = pickMat(o.pelvis, M) || M.c1;
  M.upperArm = pickMat(o.upperArm, M) || M.torso;
  M.forearm = pickMat(o.forearm, M) || M.upperArm;
  M.thigh = pickMat(o.thigh, M) || M.pelvis;
  M.shin = pickMat(o.shin, M) || M.thigh;
  M.boot = pickMat(o.boot, M) || M.shin;
  M.neck = pickMat(o.neck, M) || M.head;
  M.belt = pickMat(o.belt, M) || M.c2;
  return M;
}

const DECORATE = {
  ironman: decorateIronMan, cap: decorateCap, thor: decorateThor, hulk: decorateHulk,
  widow: decorateWidow, hawkeye: decorateHawkeye, witch: decorateWitch, strange: decorateStrange,
  panther: decoratePanther, spiderman: decorateSpiderman, marvel: decorateMarvel, vision: decorateVision,
};

function buildHeroModel(heroId) {
  const b = BUILDS[heroId] || BUILDS.ironman;
  const M = makeHeroMaterials(b);
  const built = buildBase(M, { bulk: b.bulk || 1 });
  const base = {
    ...built, M, heroId, hero: HEROES[heroId], extras: {}, ambientGlows: [], flightGlows: [],
  };
  if (heroId !== 'ironman') {
    addHumanHead(base, M, { eyes: !b.masked || !!b.hasFace, eyeColor: b.eyeColor, lip: b.lip });
  }
  DECORATE[heroId]?.(base);
  if (b.flight) base.flightGlows = addFlightGlows(base, b.glow || HEROES[heroId]?.glow || '#9fe9ff', true, true, b.flightScale || 1);
  base.group = base.root;
  base.flight = !!b.flight;
  base.scale = b.scale || 1;
  base.animTime = 0;
  base.spinY = 0;
  base.group.scale.setScalar(base.scale);
  base.group.traverse((o) => { if (o.isMesh) { o.castShadow = true; o.receiveShadow = false; } });
  return base;
}

// ---------------------------------------------------------------------------
// Procedural hero animation
// ---------------------------------------------------------------------------
export function animateHero(model, dt, st = {}) {
  if (!model) return;
  const t = (model.animTime += dt);
  const move = clamp(st.move ?? 0, 0, 1);
  const air = !!st.air;
  const flying = !!st.flying; // actively in flight mode
  const attack = clamp(st.attack ?? 0, 0, 1);
  const cast = clamp(st.cast ?? 0, 0, 1);
  const spin = clamp(st.spin ?? 0, 0, 1);
  const hit = clamp(st.hit ?? 0, 0, 1);
  const hover = st.hover ? 1 : 0;
  const k = 1 - Math.exp(-14 * dt);

  let bob = Math.sin(t * 2.1) * 0.018 + Math.sin(t * 3.4 + 1) * 0.006;
  let legLx = 0, legRx = 0, kneeLx = 0, kneeRx = 0;
  let armLx = 0, armRx = 0, armLz = -0.09, armRz = 0.09;
  let elbowLx = 0, elbowRx = 0;
  let torsoX = 0, torsoY = 0, headX = 0;

  const phase = t * (7.5 + move * 4.5);
  if (flying) {
    const lean = 0.42 + move * 0.45;
    bob = Math.sin(t * 2.6) * 0.06;
    torsoX = lean * 0.45;
    legLx = 0.18 + Math.sin(t * 2.2) * 0.06;
    legRx = 0.28 - Math.sin(t * 2.2) * 0.06;
    kneeLx = 0.32; kneeRx = 0.2;
    armLx = 0.55; armRx = 0.55; armLz = -0.42; armRz = 0.42;
    elbowLx = 0.35; elbowRx = 0.35;
    if (move > 0.2) {
      armLx = 0.95; armRx = 0.95;
    }
  } else if (air) {
    bob = 0;
    legLx = -0.32; legRx = 0.28; kneeLx = 0.6; kneeRx = 0.35;
    armLz = -0.55; armRz = 0.55; armLx = -0.2; armRx = -0.25;
    torsoX = 0.08;
  } else if (move > 0.05) {
    const sw = Math.sin(phase);
    const amt = 0.72 * move;
    legLx = -sw * amt; legRx = sw * amt;
    kneeLx = Math.max(0, Math.sin(phase + 1.1)) * 0.85 * move + 0.06;
    kneeRx = Math.max(0, Math.sin(phase + 1.1 + Math.PI)) * 0.85 * move + 0.06;
    armLx = sw * 0.68 * move; armRx = -sw * 0.68 * move;
    elbowLx = -0.35 * move; elbowRx = -0.35 * move;
    torsoX = 0.14 * move;
    torsoY = sw * 0.08 * move;
    bob = Math.abs(Math.sin(phase)) * 0.055 * move + 0.01;
  } else {
    // idle breathing + relaxed stance
    armLz = -0.11 - Math.sin(t * 2.1) * 0.02;
    armRz = 0.11 + Math.sin(t * 2.1) * 0.02;
    armLx = Math.sin(t * 2.1) * 0.03;
    armRx = -Math.sin(t * 2.1) * 0.03;
  }
  if (hover && !flying) {
    bob += Math.sin(t * 3.2) * 0.04 + 0.02;
    armLz = -0.3; armRz = 0.3;
  }

  // Attack (rapid punch / palm blast) overrides right arm
  if (attack > 0.001) {
    const a = smooth(attack);
    armRx = lerp(armRx, -1.65, a);
    armRz = lerp(armRz, 0.18, a);
    elbowRx = lerp(elbowRx, -0.15, a);
    torsoY += -0.34 * a;
    armLx = lerp(armLx, 0.35, a * 0.6);
    torsoX += 0.06 * a;
  }
  // Casting (ability wind-up)
  if (cast > 0.001) {
    const c = smooth(cast);
    armRx = lerp(armRx, -1.5, c);
    elbowRx = lerp(elbowRx, -0.25, c);
    armRz = lerp(armRz, 0.28, c);
    armLx = lerp(armLx, -0.95, c * 0.8);
    armLz = lerp(armLz, -0.4, c);
    elbowLx = lerp(elbowLx, -0.4, c * 0.8);
    torsoX -= 0.1 * c;
  }
  // Spin channel
  if (spin > 0.001) {
    model.spinY += dt * 17;
    armLz = lerp(armLz, -1.35, spin);
    armRz = lerp(armRz, 1.35, spin);
    armLx = lerp(armLx, 0, spin); armRx = lerp(armRx, 0, spin);
  } else if (model.spinY !== 0) {
    model.spinY = 0;
  }
  // Hit recoil
  if (hit > 0.001) {
    torsoX -= 0.22 * hit;
    headX = -0.2 * hit;
    bob -= 0.02 * hit;
  }

  const { armL, armR, elbowL, elbowR, legL, legR, kneeL, kneeR, body, torsoPivot, headPivot } = model;
  if (body) {
    body.position.y = bob;
    body.rotation.y = lerp(body.rotation.y, model.spinY, spin > 0.001 ? 1 : k);
    body.rotation.x = lerp(body.rotation.x, -torsoX, k);
  }
  if (torsoPivot) { torsoPivot.rotation.y = lerp(torsoPivot.rotation.y, torsoY, k); torsoPivot.rotation.x = lerp(torsoPivot.rotation.x, torsoX * 0.5, k); }
  if (headPivot) headPivot.rotation.x = lerp(headPivot.rotation.x, headX, k);
  legL.rotation.x = lerp(legL.rotation.x, legLx, k);
  legR.rotation.x = lerp(legR.rotation.x, legRx, k);
  kneeL.rotation.x = lerp(kneeL.rotation.x, kneeLx, k);
  kneeR.rotation.x = lerp(kneeR.rotation.x, kneeRx, k);
  armL.rotation.x = lerp(armL.rotation.x, armLx, k);
  armR.rotation.x = lerp(armR.rotation.x, armRx, k);
  armL.rotation.z = lerp(armL.rotation.z, armLz, k);
  armR.rotation.z = lerp(armR.rotation.z, armRz, k);
  elbowL.rotation.x = lerp(elbowL.rotation.x, elbowLx, k);
  elbowR.rotation.x = lerp(elbowR.rotation.x, elbowRx, k);

  // Flight boosters / thruster sprites
  if (model.flightGlows) {
    const on = flying || (st.thrust ?? 0) > 0.05;
    const flick = 0.82 + Math.sin(t * 31) * 0.13 + Math.sin(t * 19) * 0.06;
    for (const g of model.flightGlows) {
      g.visible = on;
      if (on) {
        const base = g.userData.baseScale || (g.userData.baseScale = g.scale.x || 1);
        g.scale.setScalar(base * flick * (flying ? 1.15 : 0.9));
      }
    }
  }
  // Ambient glowing accents pulse subtly
  if (model.ambientGlows) {
    const p = 0.9 + Math.sin(t * 3.4) * 0.1;
    for (const g of model.ambientGlows) {
      const base = g.userData.baseScale || (g.userData.baseScale = g.scale.x || 1);
      g.scale.setScalar(base * p);
    }
  }
  // Cape / coat / sash cloth sway
  const wind = flying ? 0.85 : 0.24 * move + 0.05;
  if (model.extras?.cape) {
    const c = model.extras.cape;
    c.pivot.rotation.x = (c.base || 0.1) + wind + Math.sin(t * 3.1) * 0.07 + Math.sin(t * 5.3) * 0.025;
  }
  if (model.extras?.coats) {
    model.extras.coats.forEach((c, i) => {
      c.pivot.rotation.x = (c.baseX || 0) + Math.sin(t * 3.8 + i * 1.3) * 0.055 + wind * 0.7;
    });
  }
  if (model.extras?.sash) {
    const s = model.extras.sash;
    s.pivot.rotation.z = 0.1 + Math.sin(t * 3.2) * 0.06 + wind * 0.3;
  }
  if (model.extras?.hammerGlow) {
    const hg = model.extras.hammerGlow;
    const p = 0.42 + 0.3 * (0.5 + 0.5 * Math.sin(t * 5.2)) + cast * 0.35;
    hg.material.opacity = Math.min(1, p);
  }
}

export function getHeroPreviewIcon(id) {
  return HEROES[id]?.icon || 'cap';
}
