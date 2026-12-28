// ---------------------------------------------------------------------------
// AVENGERS: WORLD PROTOCOL — game entry point
// ---------------------------------------------------------------------------
import * as THREE from 'three';
import '@fontsource/bebas-neue/400.css';
import '@fontsource/rajdhani/500.css';
import '@fontsource/rajdhani/600.css';
import '@fontsource/rajdhani/700.css';
import './style.css';
import { HEROES, HERO_ORDER, INCIDENTS, zoneAt, xpForLevel } from './data.js';
import { createWorld, GROUND_Y, WORLD_HALF } from './world.js';
import { getHeroModel, animateHero } from './hero.js';
import {
  FX, Sfx, clamp, lerp, damp, rand, randInt, pick, angleDelta, TAU, easeOutCubic, makeGlowSprite,
} from './fx.js';

const $ = (id) => document.getElementById(id);

// ---------------------------------------------------------------------------
// Renderer / scene / world
// ---------------------------------------------------------------------------
const stage = $('stage');
let renderer;
try {
  renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: 'high-performance' });
} catch (err) {
  const sub = $('loader-sub');
  if (sub) sub.textContent = 'WEBGL IS NOT AVAILABLE — PLEASE ENABLE HARDWARE ACCELERATION';
  throw err;
}
renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
renderer.setSize(window.innerWidth, window.innerHeight);
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFShadowMap;
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 1.04;
renderer.outputColorSpace = THREE.SRGBColorSpace;
stage.appendChild(renderer.domElement);

const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(60, window.innerWidth / window.innerHeight, 0.1, 1500);
const world = createWorld(scene, renderer);
const fx = new FX(scene, camera);
const sfx = new Sfx();

// Scratch vectors
const V1 = new THREE.Vector3();
const V2 = new THREE.Vector3();
const V3 = new THREE.Vector3();

// ---------------------------------------------------------------------------
// Game state
// ---------------------------------------------------------------------------
const cam = {
  yaw: Math.PI, pitch: 0.3, dist: 10, target: new THREE.Vector3(0, 1.6, 4),
  shake: 0, fov: 60, fovTarget: 60,
};
const state = {
  mode: 'menu', // 'menu' | 'playing' | 'paused'
  time: 0,
  incident: null,
  incidentKilled: 0,
  nextIncidentT: 0,
  rosterSource: 'menu',
  menuAngle: 0.55,
  menuT: 0,
  loadDone: false,
};
const keys = Object.create(null);
const joy = { x: 0, y: 0, id: null };
const touch = { jumpHeld: false, attackHeld: false };

const player = {
  heroId: 'ironman', hero: HEROES.ironman, model: null,
  pos: new THREE.Vector3(0, GROUND_Y, 10), vel: new THREE.Vector3(), vy: 0,
  facing: 0, facingTarget: 0, onGround: true, flying: false, flight: false,
  hp: HEROES.ironman.hp, maxHp: HEROES.ironman.hp,
  level: 1, xp: 0, xpNeed: xpForLevel(1), score: 0, caches: 0,
  ult: 35, cooldowns: [0, 0, 0], attackCd: 0, dodgeCd: 0,
  attackAnim: 0, castAnim: 0, hurt: 0, invuln: 0,
  combo: 0, comboT: 0,
  spin: null, leap: null, dash: null, dead: 0, timers: [], moveBlend: 0, jumpBuf: 0,
};

const enemies = [];
const projectiles = [];

// ---------------------------------------------------------------------------
// Small helpers
// ---------------------------------------------------------------------------
const sfxLast = Object.create(null);
function playSfx(name, gap = 0.06) {
  const now = performance.now();
  if (now - (sfxLast[name] || 0) < gap * 1000) return;
  sfxLast[name] = now;
  sfx.play(name);
}

function horizDist(a, b) {
  return Math.hypot(a.x - b.x, a.z - b.z);
}

function camForward(out) {
  return out.set(-Math.sin(cam.yaw), 0, -Math.cos(cam.yaw));
}
function camRight(out) {
  return out.set(Math.cos(cam.yaw), 0, -Math.sin(cam.yaw));
}

function disposeObject(obj) {
  obj.traverse((o) => {
    if (o.geometry) o.geometry.dispose();
    if (o.material) {
      if (Array.isArray(o.material)) o.material.forEach((m) => m.dispose());
      else o.material.dispose();
    }
  });
}

// ---------------------------------------------------------------------------
// World collision helpers
// ---------------------------------------------------------------------------
const colliders = world.colliders;

function isInsideCollider(x, y, z, margin = 0) {
  for (const c of colliders) {
    if (y >= c.h) continue;
    if (Math.abs(x - c.x) < c.hw + margin && Math.abs(z - c.z) < c.hd + margin) return c;
  }
  return null;
}

// Push a point out of any building it overlaps horizontally. Buildings lower
// than footY + stepUp are treated as walkable surfaces instead of walls.
function resolveCircle(pos, radius, footY, stepUp = 0.55) {
  for (let iter = 0; iter < 2; iter++) {
    for (const c of colliders) {
      if (c.h <= footY + stepUp) continue;
      const dx = pos.x - c.x;
      const dz = pos.z - c.z;
      const px = c.hw + radius - Math.abs(dx);
      const pz = c.hd + radius - Math.abs(dz);
      if (px > 0 && pz > 0) {
        if (px < pz) pos.x += (dx >= 0 ? 1 : -1) * px;
        else pos.z += (dz >= 0 ? 1 : -1) * pz;
      }
    }
  }
  pos.x = clamp(pos.x, -WORLD_HALF, WORLD_HALF);
  pos.z = clamp(pos.z, -WORLD_HALF, WORLD_HALF);
}

// Highest supporting surface under (x,z) that is not above feetY + step.
function supportAt(x, z, feetY, step = 0.5) {
  let best = GROUND_Y;
  for (const c of colliders) {
    if (c.h > feetY + step) continue;
    if (Math.abs(x - c.x) < c.hw - 0.06 && Math.abs(z - c.z) < c.hd - 0.06) {
      if (c.h > best) best = c.h;
    }
  }
  return best;
}

// ---------------------------------------------------------------------------
// Toast + floating status helpers
// ---------------------------------------------------------------------------
const toastLayer = $('toasts');
// Keep floating HUD labels (toasts, combo, threat pips) clear of the top panels.
// On portrait phones the HUD wraps to two rows, so stack them beneath it.
function placeToasts() {
  if (!toastLayer) return;
  const hud = $('hud'), hudTop = $('hud-top'), combo = $('combo'), threat = $('threat-indicator');
  if (!hud || !hudTop || hud.classList.contains('hidden') || state.mode === 'menu') {
    toastLayer.style.top = '';
    return;
  }
  const bottom = hudTop.getBoundingClientRect().bottom;
  if (bottom <= 0) return;
  const narrow = window.matchMedia('(max-width: 640px)').matches;
  if (threat) threat.style.top = `${Math.round(bottom + (narrow ? 6 : 8))}px`;
  if (combo) combo.style.top = narrow ? `${Math.round(bottom + 18)}px` : '';
  let top = bottom + (narrow ? 42 : 24);
  if (narrow && combo && combo.classList.contains('show')) {
    // Reserve the full combo height (it animates in scaled, so rects read short).
    const numPx = ui.comboNum ? parseFloat(getComputedStyle(ui.comboNum).fontSize) || 44 : 44;
    top = Math.max(top, bottom + 18 + numPx * 0.9 + 22);
  }
  toastLayer.style.top = `${Math.round(top)}px`;
}
function toast(html, cls = '', dur = 3200) {
  if (!toastLayer) return;
  placeToasts();
  while (toastLayer.children.length >= 4) toastLayer.firstElementChild.remove();
  const el = document.createElement('div');
  el.className = `toast ${cls}`;
  el.innerHTML = html;
  toastLayer.appendChild(el);
  setTimeout(() => {
    el.classList.add('out');
    setTimeout(() => el.remove(), 360);
  }, dur);
}
function clearToasts() {
  if (toastLayer) toastLayer.innerHTML = '';
}

// ---------------------------------------------------------------------------
// UI references
// ---------------------------------------------------------------------------
const ui = {
  hud: $('hud'), menu: $('menu'), roster: $('roster'), pause: $('pause'), loader: $('loader'),
  rosterGrid: $('roster-grid'), heroDetail: $('hero-detail'), deployBtn: $('btn-deploy'),
  menuPreview: $('menu-roster-preview'), howPanel: $('how-panel'),
  hudCrest: $('hud-crest'), hudHeroName: $('hud-hero-name'), hudHeroRole: $('hud-hero-role'),
  hpFill: $('hp-fill'), hpText: $('hp-text'), lvlText: $('lvl-text'), xpFill: $('xp-fill'),
  locName: $('loc-name'), objTitle: $('obj-title'), objDesc: $('obj-desc'), objCount: $('obj-count'),
  objFill: $('obj-fill'), objDist: $('obj-dist'), objKicker: $('obj-kicker'), cacheCount: $('cache-count'), scoreText: $('score-text'),
  combo: $('combo'), comboNum: $('combo-num'), threat: $('threat-indicator'),
  flightReadout: $('flight-readout'), flightBtn: $('btn-fly'),
  cdNums: [$('btn-p1').querySelector('.cd-num'), $('btn-p2').querySelector('.cd-num'), $('btn-p3').querySelector('.cd-num')],
  abBtns: [$('btn-p1'), $('btn-p2'), $('btn-p3')],
  minimap: $('minimap'),
};
const mmCtx = ui.minimap ? ui.minimap.getContext('2d') : null;

// Additional UI references
Object.assign(ui, {
  detailCrest: $('detail-crest'), detailAlias: $('detail-alias'), detailName: $('detail-name'),
  detailRole: $('detail-role'), detailDesc: $('detail-desc'), detailStats: $('detail-stats'),
  detailPowers: $('detail-powers'), pauseCrest: $('pause-crest'), pauseHeroName: $('pause-hero-name'),
  pauseHeroRole: $('pause-hero-role'), loaderEl: $('loader'), loaderFill: $('loader-fill'),
  loaderSub: $('loader-sub'), btnSoundMenu: $('btn-sound-menu'), btnPauseSound: $('btn-pause-sound'),
  btnUlt: $('btn-ult'), ultPct: $('ult-pct'), attackLabel: $('attack-label'), jumpLabel: $('jump-label'),
  dashLabel: $('dash-label'), joystick: $('joystick'), joyKnob: $('joy-knob'),
  btnAttack: $('btn-attack'), btnJump: $('btn-jump'), btnDash: $('btn-dash'),
  btnSwitch: $('btn-switch'), btnPause: $('btn-pause'), threatSpans: Array.from(document.querySelectorAll('#threat-indicator span')),
});

state.selectedHero = player.heroId;
state.incidentCursor = 0;
state.nextSpawnDelay = 5.5;
state.locTimer = 0;
state.lastLoc = '';
state.allCaches = false;
state.rosterOpen = false;
state.rosterSource = null;
state.hudCache = Object.create(null);
cam.pos = new THREE.Vector3(0, 5, 0);

// ---------------------------------------------------------------------------
// Shared geometries + materials (projectiles / enemies)
// ---------------------------------------------------------------------------
const GEO = {
  orb: new THREE.SphereGeometry(0.5, 12, 9),
  arrow: new THREE.BoxGeometry(0.13, 0.13, 1.3),
  disc: new THREE.CylinderGeometry(0.5, 0.5, 0.14, 16).rotateX(Math.PI / 2),
  octa: new THREE.OctahedronGeometry(0.58, 0),
  web: new THREE.DodecahedronGeometry(0.55, 0),
  ring: new THREE.RingGeometry(0.82, 1.0, 48).rotateX(-Math.PI / 2),
  barPlane: new THREE.PlaneGeometry(1, 1),
  markerBeam: new THREE.CylinderGeometry(0.5, 0.9, 26, 16, 1, true),
};

const TMP = new THREE.Vector3();
const TV = new THREE.Vector3();
const TV2 = new THREE.Vector3();
const TV3 = new THREE.Vector3();
const TQ = new THREE.Quaternion();

// ---------------------------------------------------------------------------
// General helpers
// ---------------------------------------------------------------------------
function setElText(el, value) {
  if (el && el.textContent !== value) el.textContent = value;
}
function setElWidth(el, pct) {
  if (!el) return;
  const v = `${clamp(pct, 0, 100).toFixed(1)}%`;
  if (el.style.width !== v) el.style.width = v;
}
function schedule(delay, fn) {
  player.timers.push({ t: Math.max(0, delay), fn });
}
function updateTimers(dt) {
  for (let i = player.timers.length - 1; i >= 0; i--) {
    const tm = player.timers[i];
    tm.t -= dt;
    if (tm.t <= 0) {
      player.timers.splice(i, 1);
      try { tm.fn(); } catch (err) { console.error(err); }
    }
  }
}
function levelMul() {
  return 1 + (player.level - 1) * 0.09;
}
function heroScale() {
  return player.model?.scale || 1;
}
function isPlaying() {
  return state.mode === 'playing' && !state.rosterOpen;
}
function clearInputs() {
  for (const k of Object.keys(keys)) keys[k] = false;
  joy.x = 0; joy.y = 0; joy.id = null;
  touch.jumpHeld = false; touch.attackHeld = false; touch.dashHeld = false;
  if (ui.joyKnob) ui.joyKnob.style.transform = '';
  joyPointer = null;
  lookPointer = null;
  document.querySelectorAll('.abtn.pressed').forEach((b) => b.classList.remove('pressed'));
}

function getInputWish(out) {
  let ix = ((keys.KeyD || keys.ArrowRight) ? 1 : 0) - ((keys.KeyA || keys.ArrowLeft) ? 1 : 0) + joy.x;
  let iy = ((keys.KeyW || keys.ArrowUp) ? 1 : 0) - ((keys.KeyS || keys.ArrowDown) ? 1 : 0) + joy.y;
  const mag = Math.hypot(ix, iy);
  if (mag > 1) { ix /= mag; iy /= mag; }
  const f = camForward(TV);
  const r = camRight(TV2);
  out.x = f.x * iy + r.x * ix;
  out.z = f.z * iy + r.z * ix;
  out.mag = Math.min(1, Math.hypot(out.x, out.z));
  return out;
}

function raycastWorld(origin, dir, maxDist) {
  const step = 0.45;
  TV.copy(origin);
  TV.addScaledVector(dir, 0.55);
  for (let d = 0.55; d <= maxDist; d += step) {
    TV.copy(origin).addScaledVector(dir, d);
    if (TV.y <= 0.12) return d;
    if (Math.abs(TV.x) > WORLD_HALF || Math.abs(TV.z) > WORLD_HALF) return d;
    if (isInsideCollider(TV.x, TV.y, TV.z, 0.06)) return Math.max(0.6, d - step * 0.5);
  }
  return maxDist;
}

// Find a collision-free destination along dir from start for movement abilities.
function computeFreeSpot(start, dir, dist, radius = 0.65) {
  let last = start.x, lastZ = start.z;
  for (let d = 0.8; d <= dist; d += 0.55) {
    const x = start.x + dir.x * d;
    const z = start.z + dir.z * d;
    if (Math.abs(x) > WORLD_HALF || Math.abs(z) > WORLD_HALF) break;
    if (isInsideCollider(x, GROUND_Y + 1.0, z, radius)) break;
    last = x; lastZ = z;
  }
  return { x: last, z: lastZ };
}

function getAimTarget(range = 32) {
  const f = camForward(TV);
  const px = player.pos.x, py = player.pos.y + 1.25 * heroScale(), pz = player.pos.z;
  let best = null, bestScore = 1e9;
  for (const e of enemies) {
    if (e.dead || e.spawnT > 0) continue;
    const dx = e.pos.x - px, dz = e.pos.z - pz;
    const d = Math.hypot(dx, dz);
    if (d > range) continue;
    const dy = Math.abs((e.pos.y + e.height * 0.5) - py);
    if (dy > 13 + range * 0.35) continue;
    const dot = d > 0.01 ? (dx * f.x + dz * f.z) / d : 1;
    let score = d * (1.65 - dot);
    if (dot < 0.15 && d > 7) score += 22;
    if (score < bestScore) { bestScore = score; best = e; }
  }
  return best;
}

function aimDirection(range = 40) {
  const origin = new THREE.Vector3(player.pos.x, player.pos.y + 1.25 * heroScale(), player.pos.z);
  const target = getAimTarget(range);
  const dir = new THREE.Vector3();
  if (target) {
    const tx = target.pos.x, ty = target.pos.y + target.height * 0.55, tz = target.pos.z;
    dir.set(tx - origin.x, ty - origin.y, tz - origin.z).normalize();
    player.facingTarget = Math.atan2(dir.x, dir.z);
  } else {
    camForward(dir).normalize();
    if (dir.lengthSq() < 0.01) dir.set(Math.sin(player.facing), 0, Math.cos(player.facing));
  }
  return { origin, dir, target };
}

function horizontalAimDir(range = 30) {
  const target = getAimTarget(range);
  let dx, dz;
  if (target) {
    dx = target.pos.x - player.pos.x; dz = target.pos.z - player.pos.z;
    const d = Math.hypot(dx, dz);
    if (d > 0.3) { dx /= d; dz /= d; player.facingTarget = Math.atan2(dx, dz); return new THREE.Vector3(dx, 0, dz); }
  }
  const f = camForward(TV);
  dx = f.x; dz = f.z;
  const m = Math.hypot(dx, dz);
  if (m < 0.05) { dx = Math.sin(player.facing); dz = Math.cos(player.facing); }
  else { dx /= m; dz /= m; }
  return new THREE.Vector3(dx, 0, dz);
}

function healPlayer(amount) {
  if (!amount || player.dead > 0) return;
  const before = player.hp;
  player.hp = Math.min(player.maxHp, player.hp + amount);
  const healed = Math.round(player.hp - before);
  if (healed > 0) {
    fx.pop(new THREE.Vector3(player.pos.x, player.pos.y + 1.9 * heroScale(), player.pos.z), `+${healed}`, 'heal');
  }
}

function addScore(n) {
  player.score += n;
}

function gainXP(amount) {
  player.xp += amount;
  fx.pop(new THREE.Vector3(player.pos.x, player.pos.y + 2.3 * heroScale(), player.pos.z), `+${amount} XP`, 'xp');
  let leveled = false;
  while (player.xp >= player.xpNeed) {
    player.xp -= player.xpNeed;
    player.level++;
    player.xpNeed = xpForLevel(player.level);
    leveled = true;
  }
  if (leveled) {
    const oldMax = player.maxHp;
    player.maxHp = player.hero.hp + (player.level - 1) * 12;
    player.hp = Math.min(player.maxHp, player.hp + (player.maxHp - oldMax) + 20);
    playSfx('levelup');
    fx.pillar(player.pos, '#ffd66b', 10, 1.4, 0.7);
    fx.ring(player.pos, { color: '#ffd66b', from: 0.6, to: 6, dur: 0.7 });
    fx.flash('#ffd66b', 0.16, 260);
    toast(`<b>LEVEL ${player.level}</b><small>ALL DAMAGE INCREASED · SUIT INTEGRITY BOOSTED</small>`, 'good', 3200);
  }
}

// ---------------------------------------------------------------------------
// Hero switching + hero UI
// ---------------------------------------------------------------------------
function applyHeroUI(hero) {
  document.documentElement.style.setProperty('--hero-color', hero.ui);
  if (ui.hudCrest) ui.hudCrest.innerHTML = `<svg><use href="#i-${hero.icon}"/></svg>`;
  setElText(ui.hudHeroName, hero.name.toUpperCase());
  setElText(ui.hudHeroRole, hero.role);
  hero.abilities.slice(0, 3).forEach((ab, i) => {
    const btn = ui.abBtns[i];
    if (!btn) return;
    setElText(btn.querySelector('.ab-short'), ab.short);
    btn.querySelector('.ab-ico use')?.setAttribute('href', `#i-${ab.icon.replace(/^i-/, '')}`);
    btn.querySelector('.ab-ico')?.style.setProperty('color', hero.ui);
  });
  const ult = hero.abilities[3];
  if (ult && ui.btnUlt) {
    setElText(ui.btnUlt.querySelector('.ab-short'), ult.short);
    ui.btnUlt.querySelector('.ab-ico use')?.setAttribute('href', `#i-${ult.icon.replace(/^i-/, '')}`);
  }
  setElText(ui.attackLabel, hero.basic.label);
  if (ui.flightBtn) ui.flightBtn.classList.toggle('hidden', !hero.flight);
  if (ui.pauseCrest) ui.pauseCrest.innerHTML = `<svg><use href="#i-${hero.icon}"/></svg>`;
  setElText(ui.pauseHeroName, hero.name.toUpperCase());
  setElText(ui.pauseHeroRole, hero.role);
}

function switchHero(id, opts = {}) {
  const hero = HEROES[id];
  if (!hero) return null;
  const prevId = player.heroId;
  const prevMax = player.maxHp || hero.hp;
  const ratio = clamp(player.hp / prevMax, 0, 1);

  if (player.model) {
    if (player.model.group.parent === scene) scene.remove(player.model.group);
  }

  player.heroId = id;
  player.hero = hero;
  player.maxHp = hero.hp + (player.level - 1) * 12;
  if (state.mode === 'menu' || opts.preview) {
    player.hp = player.maxHp;
  } else {
    player.hp = clamp(Math.round(ratio * player.maxHp), 1, player.maxHp);
  }

  const model = getHeroModel(id);
  player.model = model;
  scene.add(model.group);
  model.group.position.copy(player.pos);
  model.group.rotation.set(0, player.facing, 0);
  model.group.scale.setScalar(model.scale);
  model.group.visible = true;

  player.flying = false;
  player.vy = 0;
  player.cooldowns = [0, 0, 0];
  player.attackCd = 0;
  player.spin = null;
  player.leap = null;
  player.dash = null;
  player.timers.length = 0;
  cam.fovTarget = 60;
  if (state.mode === 'playing' && !opts.preview) {
    player.invuln = Math.max(player.invuln, 1.2);
  }
  applyHeroUI(hero);

  if (!opts.silent && state.mode === 'playing' && prevId !== id) {
    playSfx('switch');
    fx.ring(player.pos, { color: hero.ui, from: 0.5, to: 3.8, dur: 0.55 });
    fx.pillar(player.pos, hero.ui, 6.5, 0.9, 0.5);
    fx.burst(new THREE.Vector3(player.pos.x, player.pos.y + 1.3 * (model.scale || 1), player.pos.z), hero.ui, 18, { speed: 7, size: 0.24, life: 0.5 });
    toast(`<b>${hero.name.toUpperCase()}</b><small>${hero.role} · ${hero.abilities[3].name.toUpperCase()} READY</small>`, 'hero', 2400);
  }
  updateMenuPreview();
  if (state.rosterOpen) updateRosterUI();
  return hero;
}

function cycleHero(dir = 1) {
  const idx = HERO_ORDER.indexOf(player.heroId);
  const next = HERO_ORDER[(idx + dir + HERO_ORDER.length) % HERO_ORDER.length];
  if (state.mode === 'menu') {
    state.selectedHero = next;
    switchHero(next, { silent: true, preview: true });
    playSfx('select');
    if (state.rosterOpen) updateRosterUI();
  } else if (state.mode === 'playing') {
    switchHero(next, { silent: false });
  }
}

// ---------------------------------------------------------------------------
// Roster / menu / pause UI
// ---------------------------------------------------------------------------
function heroIconMarkup(icon) {
  return `<svg><use href="#i-${icon}"/></svg>`;
}

function buildRosterUI() {
  if (ui.rosterGrid) {
    ui.rosterGrid.innerHTML = '';
    HERO_ORDER.forEach((id, i) => {
      const h = HEROES[id];
      const card = document.createElement('button');
      card.type = 'button';
      card.className = 'roster-card';
      card.dataset.hero = id;
      card.style.setProperty('--c', h.ui);
      card.innerHTML = `<span class="rc-num">${String(i + 1).padStart(2, '0')}</span>${heroIconMarkup(h.icon)}<span class="rc-name">${h.name.toUpperCase()}</span><span class="rc-role">${h.role}</span>`;
      card.addEventListener('click', () => {
        sfx.init();
        playSfx('select');
        selectRosterHero(id);
      });
      ui.rosterGrid.appendChild(card);
    });
  }
  if (ui.menuPreview) {
    ui.menuPreview.innerHTML = '';
    HERO_ORDER.forEach((id) => {
      const h = HEROES[id];
      const card = document.createElement('button');
      card.type = 'button';
      card.className = 'hero-card';
      card.dataset.hero = id;
      card.dataset.name = h.name.toUpperCase();
      card.style.setProperty('--c', h.ui);
      card.setAttribute('aria-label', h.name);
      card.innerHTML = heroIconMarkup(h.icon);
      card.addEventListener('click', () => {
        sfx.init();
        playSfx('select');
        if (state.mode === 'menu' && !state.rosterOpen) selectRosterHero(id);
      });
      ui.menuPreview.appendChild(card);
    });
  }
}

function updateMenuPreview() {
  if (ui.menuPreview) {
    ui.menuPreview.querySelectorAll('.hero-card').forEach((c) => {
      c.classList.toggle('active', c.dataset.hero === (state.selectedHero || player.heroId));
    });
  }
}

function updateDetail(id) {
  const h = HEROES[id];
  if (!h) return;
  ui.heroDetail?.style.setProperty('--hero-color', h.ui);
  if (ui.detailCrest) ui.detailCrest.innerHTML = heroIconMarkup(h.icon);
  setElText(ui.detailAlias, h.alias.toUpperCase());
  setElText(ui.detailName, h.name.toUpperCase());
  setElText(ui.detailRole, h.role);
  setElText(ui.detailDesc, h.desc);
  if (ui.detailStats) {
    const rows = [['POWER', h.stats.power], ['SPEED', h.stats.speed], ['MOBILITY', h.stats.mobility]];
    ui.detailStats.innerHTML = rows.map(([label, val]) =>
      `<div class="stat-row"><span>${label}</span><div class="stat-bar"><i style="width:${val * 10}%"></i></div><em>${val}</em></div>`
    ).join('');
  }
  if (ui.detailPowers) {
    ui.detailPowers.innerHTML = h.abilities.map((ab) => `
      <div class="power-row">
        <span class="p-ico">${heroIconMarkup(ab.icon.replace(/^i-/, ''))}</span>
        <div class="p-info"><b>${ab.name}</b><small>${ab.desc}</small></div>
        <span class="p-meta ${ab.ult ? 'ult' : ''}">${ab.ult ? 'ULTIMATE' : `CD ${ab.cd}s`}</span>
      </div>`).join('');
  }
  const deploySpan = ui.deployBtn?.querySelector('span');
  if (deploySpan) deploySpan.textContent = state.rosterSource === 'menu' ? 'DEPLOY HERO' : 'SWITCH HERO';
}

function updateRosterUI() {
  const sel = state.selectedHero || player.heroId;
  if (ui.rosterGrid) {
    ui.rosterGrid.querySelectorAll('.roster-card').forEach((c) => {
      c.classList.toggle('active', c.dataset.hero === sel);
    });
  }
  updateDetail(sel);
}

function selectRosterHero(id) {
  if (!HEROES[id]) return;
  state.selectedHero = id;
  if (state.mode === 'menu' && !state.rosterOpen) {
    switchHero(id, { silent: true, preview: true });
  } else if (state.mode === 'menu' && state.rosterSource === 'menu') {
    switchHero(id, { silent: true, preview: true });
  }
  updateRosterUI();
  updateMenuPreview();
}

function openRoster(source) {
  if (state.rosterOpen) return;
  if (state.mode !== 'menu' && state.mode !== 'paused' && state.mode !== 'playing') return;
  state.rosterSource = source;
  state.rosterOpen = true;
  state.selectedHero = player.heroId;
  if (source === 'hud') state.mode = 'paused';
  clearInputs();
  if (ui.pause) ui.pause.classList.add('hidden');
  if (ui.roster) ui.roster.classList.remove('hidden');
  updateRosterUI();
  playSfx('ui');
}

function closeRoster() {
  if (!state.rosterOpen) return;
  const source = state.rosterSource;
  if (ui.roster) ui.roster.classList.add('hidden');
  state.rosterOpen = false;
  state.rosterSource = null;
  clearInputs();
  if (source === 'pause') {
    state.mode = 'paused';
    if (ui.pause) ui.pause.classList.remove('hidden');
  } else if (source === 'hud') {
    state.mode = 'playing';
  } else {
    state.mode = 'menu';
  }
  playSfx('ui');
}

function deployFromRoster() {
  if (!state.rosterOpen) return;
  const id = state.selectedHero || player.heroId;
  const source = state.rosterSource;
  if (ui.roster) ui.roster.classList.add('hidden');
  state.rosterOpen = false;
  state.rosterSource = null;
  clearInputs();
  if (source === 'menu') {
    if (id !== player.heroId) switchHero(id, { silent: true, preview: true });
    startGame();
    return;
  }
  if (ui.pause) ui.pause.classList.add('hidden');
  state.mode = 'playing';
  if (id !== player.heroId) {
    switchHero(id, { silent: false });
  } else {
    player.invuln = Math.max(player.invuln, 1.0);
    playSfx('select');
    fx.ring(player.pos, { color: player.hero.ui, from: 0.5, to: 3.2, dur: 0.45 });
    toast(`<b>${player.hero.name.toUpperCase()}</b><small>SUIT LOCKED IN · BACK IN THE FIGHT</small>`, 'hero', 1900);
  }
  clearInputs();
}

function pauseGame() {
  if (state.mode !== 'playing' || state.rosterOpen) return;
  state.mode = 'paused';
  clearInputs();
  const h = player.hero;
  if (ui.pauseCrest) ui.pauseCrest.innerHTML = heroIconMarkup(h.icon);
  setElText(ui.pauseHeroName, h.name.toUpperCase());
  setElText(ui.pauseHeroRole, h.role);
  if (ui.pause) ui.pause.classList.remove('hidden');
  playSfx('ui');
}

function resumeGame() {
  if (state.mode !== 'paused' || state.rosterOpen) return;
  if (ui.pause) ui.pause.classList.add('hidden');
  state.mode = 'playing';
  clearInputs();
  playSfx('ui');
}

function quitToTitle() {
  if (ui.pause) ui.pause.classList.add('hidden');
  if (ui.roster) ui.roster.classList.add('hidden');
  ui.howPanel?.classList.add('hidden');
  state.rosterOpen = false;
  state.rosterSource = null;
  resetRun();
  enterMenu();
}

function updateSoundUI() {
  const muted = sfx.muted;
  if (ui.btnSoundMenu) ui.btnSoundMenu.innerHTML = heroIconMarkup(muted ? 'mute' : 'sound');
  if (ui.btnPauseSound) {
    const use = ui.btnPauseSound.querySelector('use');
    if (use) use.setAttribute('href', muted ? '#i-mute' : '#i-sound');
    setElText(ui.btnPauseSound.querySelector('span'), muted ? 'SOUND: OFF' : 'SOUND: ON');
  }
}

function toggleSound() {
  sfx.init();
  sfx.setMuted(!sfx.muted);
  try { localStorage.setItem('avengers_world_muted', sfx.muted ? '1' : '0'); } catch { /* ignore */ }
  updateSoundUI();
  if (!sfx.muted) playSfx('ui');
}

// ---------------------------------------------------------------------------
// Run lifecycle
// ---------------------------------------------------------------------------
function clearEnemies() {
  for (const e of enemies) {
    if (e.root?.parent === scene) scene.remove(e.root);
    if (e.bar?.parent === scene) scene.remove(e.bar);
    e.glow?.material?.dispose();
  }
  enemies.length = 0;
}

function clearProjectiles() {
  for (const p of projectiles) {
    if (p.group?.parent === scene) scene.remove(p.group);
    p.group?.traverse((o) => {
      if (o.material && o.material !== undefined && o !== p.mesh) o.material.dispose?.();
    });
    p.mat?.dispose?.();
  }
  projectiles.length = 0;
}

function resetRun() {
  clearEnemies();
  clearProjectiles();
  if (objectiveMarker) objectiveMarker.visible = false;
  state.incident = null;
  state.incidentKilled = 0;
  state.incidentCursor = 0;
  state.nextIncidentT = 1.8;
  state.nextSpawnDelay = 5.5;
  state.allCaches = false;
  state.comboShown = false;
  for (const c of world.caches) {
    c.collected = false;
    c.group.visible = true;
  }
  player.level = 1;
  player.xp = 0;
  player.xpNeed = xpForLevel(1);
  player.score = 0;
  player.caches = 0;
  player.ult = 35;
  player.cooldowns = [0, 0, 0];
  player.attackCd = 0;
  player.dodgeCd = 0;
  player.attackAnim = 0;
  player.castAnim = 0;
  player.hurt = 0;
  player.invuln = 1.6;
  player.combo = 0;
  player.comboT = 0;
  player.spin = null;
  player.leap = null;
  player.dash = null;
  player.dead = 0;
  player.timers.length = 0;
  player.pos.set(0, GROUND_Y, 10);
  player.vel.set(0, 0, 0);
  player.vy = 0;
  player.facing = 0;
  player.facingTarget = 0;
  player.onGround = true;
  player.flying = false;
  player.maxHp = HEROES[state.selectedHero || player.heroId].hp;
  player.hp = player.maxHp;
  cam.yaw = Math.PI; cam.pitch = 0.3; cam.dist = 10; cam.shake = 0; cam.fov = 60; cam.fovTarget = 60;
  cam.target.set(player.pos.x, player.pos.y + 1.6, player.pos.z);
  fx.clear();
  if (player.model) {
    player.model.group.position.copy(player.pos);
    player.model.group.rotation.set(0, 0, 0);
  }
  if (ui.combo) ui.combo.classList.remove('show', 'pop');
  if (ui.threat) ui.threat.classList.remove('show');
  updateSoundUI();
}

function enterMenu() {
  state.mode = 'menu';
  state.rosterOpen = false;
  state.rosterSource = null;
  state.menuT = 0;
  clearInputs();
  clearToasts();
  ui.hud?.classList.add('hidden');
  ui.pause?.classList.add('hidden');
  ui.roster?.classList.add('hidden');
  ui.howPanel?.classList.add('hidden');
  ui.menu?.classList.remove('hidden');
  player.pos.set(0, GROUND_Y, 10);
  player.facing = 0; player.facingTarget = 0;
  player.onGround = true; player.flying = false; player.vy = 0;
  switchHero(state.selectedHero || player.heroId, { silent: true, preview: true });
  updateRosterUI();
  updateMenuPreview();
  // Snap the camera into the title-screen hero framing
  updateMenuCamera(0.016, true);
}

function startGame() {
  sfx.init();
  sfx.startAmbient();
  resetRun();
  const chosen = state.selectedHero || player.heroId;
  if (ui.roster) ui.roster.classList.add('hidden');
  state.rosterOpen = false;
  state.rosterSource = null;
  state.mode = 'playing';
  ui.menu?.classList.add('hidden');
  ui.pause?.classList.add('hidden');
  ui.howPanel?.classList.add('hidden');
  ui.hud?.classList.remove('hidden');
  switchHero(chosen, { silent: true, preview: true });
  player.hp = player.maxHp;
  player.invuln = 1.8;
  cam.yaw = Math.PI; cam.pitch = 0.3; cam.dist = 10; cam.shake = 0;
  cam.fovTarget = 60;
  cam.target.set(player.pos.x, player.pos.y + 1.6, player.pos.z);
  cam.pos.copy(camera.position);
  clearInputs();
  playSfx('deploy');
  fx.ring(player.pos, { color: player.hero.ui, from: 0.6, to: 4.5, dur: 0.65 });
  fx.pillar(player.pos, player.hero.ui, 8, 1.1, 0.55);
  toast(`<b>${player.hero.name.toUpperCase()} DEPLOYED</b><small>DEFEND NEW YORK · RECOVER 32 TECH CACHES</small>`, 'hero', 3200);
  updateObjectiveHud(true);
}

// ---------------------------------------------------------------------------
// Input: keyboard / mouse / touch / joystick / action buttons
// ---------------------------------------------------------------------------
let lookPointer = null, lookLastX = 0, lookLastY = 0, lookMoved = 0, lookStartT = 0;
let joyPointer = null;

function initAudio() {
  sfx.init();
  sfx.startAmbient();
}

function handleCanvasPointerDown(e) {
  if (!isPlaying()) return;
  initAudio();
  if (lookPointer !== null) return;
  if (e.pointerType === 'mouse' && e.button !== 0 && e.button !== 2) return;
  lookPointer = e.pointerId;
  lookLastX = e.clientX; lookLastY = e.clientY;
  lookMoved = 0; lookStartT = performance.now();
  try { renderer.domElement.setPointerCapture(e.pointerId); } catch { /* ignore */ }
}

function handleCanvasPointerMove(e) {
  if (e.pointerId !== lookPointer || !isPlaying()) return;
  const dx = e.clientX - lookLastX;
  const dy = e.clientY - lookLastY;
  lookLastX = e.clientX; lookLastY = e.clientY;
  lookMoved += Math.abs(dx) + Math.abs(dy);
  const sens = e.pointerType === 'touch' ? 0.0058 : 0.0042;
  cam.yaw -= dx * sens;
  cam.pitch = clamp(cam.pitch + dy * sens * 0.85, -0.12, 1.12);
}

function handleCanvasPointerUp(e) {
  if (e.pointerId !== lookPointer) return;
  lookPointer = null;
  try { renderer.domElement.releasePointerCapture(e.pointerId); } catch { /* ignore */ }
  if (!isPlaying()) return;
  if (lookMoved < 10 && performance.now() - lookStartT < 360) {
    tryAttack();
  }
}

function bindActionButton(el, onDown, onUp, { hold = false } = {}) {
  if (!el) return;
  el.addEventListener('pointerdown', (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (!isPlaying()) return;
    initAudio();
    el.classList.add('pressed');
    try { el.setPointerCapture(e.pointerId); } catch { /* ignore */ }
    onDown?.(e);
  });
  const release = (e) => {
    el.classList.remove('pressed');
    onUp?.(e);
    try { if (e?.pointerId !== undefined) el.releasePointerCapture(e.pointerId); } catch { /* ignore */ }
  };
  el.addEventListener('pointerup', release);
  el.addEventListener('pointercancel', release);
  el.addEventListener('lostpointercapture', () => { el.classList.remove('pressed'); if (hold) onUp?.(); });
  el.addEventListener('contextmenu', (e) => e.preventDefault());
}

function bindInputs() {
  const cvs = renderer.domElement;
  cvs.addEventListener('pointerdown', handleCanvasPointerDown);
  cvs.addEventListener('pointermove', handleCanvasPointerMove);
  cvs.addEventListener('pointerup', handleCanvasPointerUp);
  cvs.addEventListener('pointercancel', (e) => {
    if (e.pointerId === lookPointer) { lookPointer = null; try { cvs.releasePointerCapture(e.pointerId); } catch { /* ignore */ } }
  });
  cvs.addEventListener('contextmenu', (e) => e.preventDefault());
  cvs.addEventListener('wheel', (e) => {
    if (!isPlaying()) return;
    e.preventDefault();
    cam.dist = clamp(cam.dist + e.deltaY * 0.006, 5.6, 15.5);
  }, { passive: false });

  // Desktop mouse: clicking the canvas already fires a basic attack on quick click.
  // Keyboard controls
  window.addEventListener('keydown', (e) => {
    const code = e.code;
    if (['Tab', 'Space', 'ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight'].includes(code)) e.preventDefault();
    initAudio();
    if (e.repeat) {
      if (code === 'Space') { if (isPlaying() && player.flying) touch.jumpHeld = true; }
      return;
    }
    if (state.rosterOpen) {
      if (code === 'Escape') closeRoster();
      else if (code === 'Enter') deployFromRoster();
      else if (code === 'Tab') {
        e.preventDefault();
        const idx = HERO_ORDER.indexOf(state.selectedHero || player.heroId);
        const next = HERO_ORDER[(idx + (e.shiftKey ? -1 : 1) + HERO_ORDER.length) % HERO_ORDER.length];
        playSfx('select');
        selectRosterHero(next);
      }
      return;
    }
    if (state.mode === 'menu') {
      if (code === 'Enter') { startGame(); }
      else if (code === 'Tab') { cycleHero(e.shiftKey ? -1 : 1); }
      else if (code === 'Escape') { ui.howPanel?.classList.add('hidden'); }
      return;
    }
    if (state.mode === 'paused') {
      if (code === 'Escape' || code === 'Enter') resumeGame();
      else if (code === 'Tab') openRoster('pause');
      return;
    }
    if (state.mode !== 'playing') return;
    keys[code] = true;
    switch (code) {
      case 'Tab': e.preventDefault(); openRoster('hud'); break;
      case 'Escape': pauseGame(); break;
      case 'Space':
        touch.jumpHeld = true;
        if (!player.flying) tryJump();
        break;
      case 'ShiftLeft': case 'ShiftRight':
        touch.dashHeld = true;
        if (!player.flying) tryDodge();
        break;
      case 'KeyJ': tryAttack(); break;
      case 'KeyQ': tryAbility(0); break;
      case 'KeyE': tryAbility(1); break;
      case 'KeyR': tryAbility(2); break;
      case 'KeyF': tryAbility(3); break;
      case 'KeyX': toggleFlight(); break;
      default: break;
    }
  });

  window.addEventListener('keyup', (e) => {
    keys[e.code] = false;
    if (e.code === 'Space') touch.jumpHeld = false;
    if (e.code === 'ShiftLeft' || e.code === 'ShiftRight') touch.dashHeld = false;
  });

  window.addEventListener('blur', () => clearInputs());
  document.addEventListener('visibilitychange', () => {
    if (document.hidden && state.mode === 'playing' && !state.rosterOpen) pauseGame();
  });

  // Joystick
  const joyEl = ui.joystick;
  if (joyEl) {
    const updateJoy = (e) => {
      const r = joyEl.getBoundingClientRect();
      const cx = r.left + r.width / 2, cy = r.top + r.height / 2;
      let dx = e.clientX - cx, dy = e.clientY - cy;
      const max = r.width * 0.33;
      const len = Math.hypot(dx, dy);
      if (len > max) { dx = (dx / len) * max; dy = (dy / len) * max; }
      if (ui.joyKnob) ui.joyKnob.style.transform = `translate(${dx}px, ${dy}px)`;
      joy.x = dx / max;
      joy.y = -dy / max;
    };
    joyEl.addEventListener('pointerdown', (e) => {
      e.preventDefault(); e.stopPropagation();
      if (!isPlaying()) return;
      initAudio();
      if (joyPointer !== null) return;
      joyPointer = e.pointerId; joy.id = e.pointerId;
      try { joyEl.setPointerCapture(e.pointerId); } catch { /* ignore */ }
      // Center on first touch when tapping the edge
      const r = joyEl.getBoundingClientRect();
      if (e.clientX < r.left + 18 || e.clientX > r.right - 18 || e.clientY < r.top + 18 || e.clientY > r.bottom - 18) {
        joy.x = clamp((e.clientX - (r.left + r.width / 2)) / (r.width * 0.33), -1, 1);
        joy.y = -clamp((e.clientY - (r.top + r.height / 2)) / (r.width * 0.33), -1, 1);
        const m = Math.hypot(joy.x, joy.y);
        if (m > 1) { joy.x /= m; joy.y /= m; }
        if (ui.joyKnob) ui.joyKnob.style.transform = `translate(${joy.x * r.width * 0.33}px, ${-joy.y * r.width * 0.33}px)`;
      } else updateJoy(e);
    });
    joyEl.addEventListener('pointermove', (e) => { if (e.pointerId === joyPointer) { e.preventDefault(); updateJoy(e); } });
    const endJoy = (e) => {
      if (e.pointerId !== joyPointer) return;
      joyPointer = null; joy.id = null; joy.x = 0; joy.y = 0;
      if (ui.joyKnob) ui.joyKnob.style.transform = '';
    };
    joyEl.addEventListener('pointerup', endJoy);
    joyEl.addEventListener('pointercancel', endJoy);
    joyEl.addEventListener('lostpointercapture', endJoy);
  }

  // Action buttons
  bindActionButton(ui.btnAttack, () => { touch.attackHeld = true; tryAttack(); }, () => { touch.attackHeld = false; }, { hold: true });
  bindActionButton(ui.btnJump, () => { touch.jumpHeld = true; if (!player.flying) tryJump(); }, () => { touch.jumpHeld = false; });
  bindActionButton(ui.btnDash, () => { touch.dashHeld = true; if (!player.flying) tryDodge(); }, () => { touch.dashHeld = false; }, { hold: true });
  bindActionButton(ui.flightBtn, () => toggleFlight());
  bindActionButton($('btn-p1'), () => tryAbility(0));
  bindActionButton($('btn-p2'), () => tryAbility(1));
  bindActionButton($('btn-p3'), () => tryAbility(2));
  bindActionButton(ui.btnUlt, () => tryAbility(3));

  // Menu buttons
  $('btn-play')?.addEventListener('click', () => { initAudio(); playSfx('select'); if (!state.rosterOpen) startGame(); });
  $('btn-roster-menu')?.addEventListener('click', () => { initAudio(); openRoster('menu'); });
  $('btn-how')?.addEventListener('click', () => {
    initAudio(); playSfx('ui');
    ui.howPanel?.classList.toggle('hidden');
  });
  $('btn-how-close')?.addEventListener('click', () => { playSfx('ui'); ui.howPanel?.classList.add('hidden'); });
  ui.btnSoundMenu?.addEventListener('click', () => { initAudio(); toggleSound(); });
  $('roster-close')?.addEventListener('click', closeRoster);
  ui.deployBtn?.addEventListener('click', () => { initAudio(); playSfx('deploy'); deployFromRoster(); });
  $('btn-resume')?.addEventListener('click', resumeGame);
  $('btn-pause-roster')?.addEventListener('click', () => openRoster('pause'));
  $('btn-pause-sound')?.addEventListener('click', () => { initAudio(); toggleSound(); });
  $('btn-pause-menu')?.addEventListener('click', quitToTitle);
  ui.btnSwitch?.addEventListener('click', () => { if (state.mode === 'playing') openRoster('hud'); });
  ui.btnPause?.addEventListener('click', pauseGame);
}

// === PART3 ===
// ---------------------------------------------------------------------------
// Runtime state added by the gameplay systems
// ---------------------------------------------------------------------------
let objectiveMarker = null;
let markerRing = null, markerRingMat = null, markerBeamMat = null;
const FORWARD = new THREE.Vector3(0, 0, 1);
const TMP_WISH = { x: 0, z: 0, mag: 0 };

// ---------------------------------------------------------------------------
// Enemy definitions + procedural models
// ---------------------------------------------------------------------------
const ENEMY_KINDS = {
  hydra: {
    name: 'HYDRA TROOPER', hp: 64, speed: 4.7, dmg: 9, range: 15, meleeRange: 2.4, attackCd: 1.65,
    xp: 20, score: 150, color: '#ff4b58', accent: '#ff3347', main: '#2c5138', dark: '#141d18',
    radius: 0.62, height: 2.1, scale: 1.0, ranged: true, boltColor: '#ff6a45', boltSpeed: 27,
  },
  ultron: {
    name: 'ULTRON SENTRY', hp: 88, speed: 4.1, dmg: 12, range: 17, meleeRange: 2.5, attackCd: 1.8,
    xp: 26, score: 220, color: '#ff3654', accent: '#ff2f4f', main: '#9aa7b8', dark: '#343d4c',
    radius: 0.66, height: 2.25, scale: 1.1, ranged: true, boltColor: '#ff3d5a', boltSpeed: 30,
  },
  chitauri: {
    name: 'CHITAURI RAIDER', hp: 56, speed: 6.2, dmg: 11, range: 2.3, meleeRange: 2.3, attackCd: 1.25,
    xp: 22, score: 180, color: '#a56bff', accent: '#b388ff', main: '#3d3552', dark: '#1b1726',
    radius: 0.6, height: 2.05, scale: 1.0, ranged: false,
  },
  merc: {
    name: 'MERCMANDAR', hp: 76, speed: 4.9, dmg: 11, range: 2.4, meleeRange: 2.4, attackCd: 1.35,
    xp: 24, score: 200, color: '#ffb03a', accent: '#ffc14d', main: '#5b4636', dark: '#2a1f1a',
    radius: 0.62, height: 2.05, scale: 1.04, ranged: false,
  },
  drone: {
    name: 'ATTACK DRONE', hp: 42, speed: 6.6, dmg: 8, range: 13, meleeRange: 2.0, attackCd: 1.9,
    xp: 16, score: 130, color: '#ff5a45', accent: '#ff7a5c', main: '#4c5668', dark: '#222936',
    radius: 0.58, height: 1.7, scale: 1.0, ranged: true, hover: 2.0, drone: true, boltColor: '#ff7048', boltSpeed: 28,
  },
  enforcer: {
    name: 'WAR ENFORCER', hp: 270, speed: 3.8, dmg: 17, range: 3.0, meleeRange: 3.0, attackCd: 1.5,
    xp: 80, score: 800, color: '#ff7a3a', accent: '#ff9a4d', main: '#3a3f4c', dark: '#161a22',
    radius: 0.95, height: 3.25, scale: 1.62, ranged: false, elite: true,
  },
};

const EGEO = {
  torso: new THREE.BoxGeometry(0.72, 0.78, 0.44),
  chest: new THREE.BoxGeometry(0.44, 0.26, 0.08),
  head: new THREE.BoxGeometry(0.4, 0.38, 0.42),
  visor: new THREE.BoxGeometry(0.3, 0.09, 0.06),
  limb: new THREE.BoxGeometry(0.21, 0.72, 0.23),
  arm: new THREE.BoxGeometry(0.19, 0.66, 0.21),
  boot: new THREE.BoxGeometry(0.25, 0.2, 0.36),
  hand: new THREE.BoxGeometry(0.2, 0.18, 0.22),
  shoulder: new THREE.BoxGeometry(0.3, 0.2, 0.36),
  pelvis: new THREE.BoxGeometry(0.62, 0.24, 0.38),
  pack: new THREE.BoxGeometry(0.46, 0.44, 0.2),
  gun: new THREE.BoxGeometry(0.13, 0.15, 0.72),
  fin: new THREE.BoxGeometry(0.7, 0.08, 0.34),
  drone: new THREE.OctahedronGeometry(0.52, 0),
  droneCore: new THREE.OctahedronGeometry(0.55, 0),
};
const BAR_GEO = { bg: new THREE.PlaneGeometry(1.06, 0.13), fill: new THREE.PlaneGeometry(0.94, 0.075) };
const enemyMatCache = new Map();

function enemyMats(kind, cfg) {
  if (enemyMatCache.has(kind)) return enemyMatCache.get(kind);
  const main = new THREE.MeshStandardMaterial({ color: new THREE.Color(cfg.main), metalness: 0.55, roughness: 0.45 });
  const dark = new THREE.MeshStandardMaterial({ color: new THREE.Color(cfg.dark), metalness: 0.4, roughness: 0.65 });
  const accent = new THREE.MeshStandardMaterial({
    color: new THREE.Color(cfg.accent), emissive: new THREE.Color(cfg.accent), emissiveIntensity: 2.2, roughness: 0.3, metalness: 0.2,
  });
  const m = { main, dark, accent };
  enemyMatCache.set(kind, m);
  return m;
}

function buildEnemyModel(kind, cfg) {
  const mats = enemyMats(kind, cfg);
  const root = new THREE.Group();
  const body = new THREE.Group();
  root.add(body);
  const parts = { body };
  const add = (parent, geo, mat, x = 0, y = 0, z = 0) => {
    const m = new THREE.Mesh(geo, mat);
    m.position.set(x, y, z);
    m.castShadow = true;
    parent.add(m);
    return m;
  };
  if (cfg.drone) {
    add(body, EGEO.drone, mats.main, 0, 1.5, 0);
    add(body, EGEO.droneCore, mats.accent, 0, 1.5, 0).scale.setScalar(0.34);
    const finL = add(body, EGEO.fin, mats.dark, 0.5, 1.5, 0); finL.rotation.z = 0.35;
    const finR = add(body, EGEO.fin, mats.dark, -0.5, 1.5, 0); finR.rotation.z = -0.35;
    add(body, EGEO.visor, mats.accent, 0, 1.5, 0.42);
    parts.droneBody = body;
  } else {
    const mkLeg = (side) => {
      const leg = new THREE.Group();
      leg.position.set(side * 0.2, 0.86, 0);
      body.add(leg);
      add(leg, EGEO.limb, mats.dark, 0, -0.3, 0);
      add(leg, EGEO.boot, mats.main, 0, -0.68, 0.05);
      return leg;
    };
    parts.legL = mkLeg(-1);
    parts.legR = mkLeg(1);
    add(body, EGEO.pelvis, mats.dark, 0, 0.98, 0);
    add(body, EGEO.torso, mats.main, 0, 1.46, 0);
    add(body, EGEO.chest, mats.accent, 0, 1.54, 0.23);
    add(body, EGEO.pack, mats.dark, 0, 1.5, -0.3);
    add(body, EGEO.head, mats.dark, 0, 2.02, 0);
    add(body, EGEO.visor, mats.accent, 0, 2.04, 0.215);
    add(body, EGEO.shoulder, mats.main, 0.5, 1.78, 0);
    add(body, EGEO.shoulder, mats.main, -0.5, 1.78, 0);
    const mkArm = (side) => {
      const arm = new THREE.Group();
      arm.position.set(side * 0.52, 1.68, 0);
      body.add(arm);
      add(arm, EGEO.arm, mats.main, 0, -0.3, 0);
      add(arm, EGEO.hand, mats.dark, 0, -0.64, 0.02);
      return arm;
    };
    parts.armL = mkArm(-1);
    parts.armR = mkArm(1);
    if (cfg.ranged) add(parts.armR, EGEO.gun, mats.dark, 0, -0.62, 0.32);
  }
  return { root, parts };
}

function spawnEnemy(kind, x, z, opts = {}) {
  const cfg = ENEMY_KINDS[kind] || ENEMY_KINDS.hydra;
  const { root, parts } = buildEnemyModel(kind, cfg);
  const scale = opts.scale || cfg.scale || 1;
  root.scale.setScalar(0.01);
  const baseY = GROUND_Y + (cfg.hover || 0);
  root.position.set(x, baseY + 2.2, z);
  scene.add(root);

  const bar = new THREE.Group();
  const bgMat = new THREE.MeshBasicMaterial({ color: 0x05070d, transparent: true, opacity: 0.72, depthWrite: false, toneMapped: false });
  const fillMat = new THREE.MeshBasicMaterial({ color: new THREE.Color(cfg.color), transparent: true, opacity: 0.95, depthWrite: false, toneMapped: false });
  const bg = new THREE.Mesh(BAR_GEO.bg, bgMat);
  const fill = new THREE.Mesh(BAR_GEO.fill, fillMat);
  bar.add(bg, fill);
  bar.visible = false;
  scene.add(bar);

  const glow = makeGlowSprite(cfg.color, 1.25, 0.6);
  glow.position.set(0, cfg.drone ? 1.5 : 1.55, cfg.drone ? 0 : 0.36);
  root.add(glow);

  const spawnDur = opts.spawnT ?? (0.55 + rand(0, 0.45));
  const hpScale = cfg.elite ? 1 : 1;
  const e = {
    kind, cfg, root, parts, bar, barFill: fill, barBg: bg, barMats: [bgMat, fillMat], glow,
    pos: root.position, baseY,
    scale, radius: (cfg.radius || 0.62) * (scale / (cfg.scale || 1)), height: (cfg.height || 2.0) * scale,
    hp: cfg.hp * hpScale, maxHp: cfg.hp * hpScale, speed: cfg.speed, dmg: cfg.dmg, ranged: !!cfg.ranged,
    attackRange: cfg.ranged ? cfg.range : cfg.meleeRange,
    attackCd: rand(0.8, 1.7), stun: 0, slow: 0, slowT: 0,
    spawnT: spawnDur, spawnDur,
    walkT: rand(0, 6), facing: rand(0, TAU), knock: new THREE.Vector3(),
    dead: false, deathT: 0, attackAnim: 0, lunge: 0, bob: rand(0, 6),
    strafeDir: Math.random() < 0.5 ? -1 : 1, strafeT: rand(1.2, 2.6),
    incident: opts.incident || null, elite: !!cfg.elite, name: cfg.name,
  };
  enemies.push(e);
  return e;
}

function removeEnemyAt(i) {
  const e = enemies[i];
  if (!e) return;
  if (e.root.parent === scene) scene.remove(e.root);
  if (e.bar.parent === scene) scene.remove(e.bar);
  for (const m of e.barMats || []) m.dispose?.();
  e.glow?.material?.dispose?.();
  enemies.splice(i, 1);
}

function findNearestEnemy(pos, range, exclude = null) {
  let best = null, bestD = range;
  for (const e of enemies) {
    if (e.dead || e.spawnT > 0) continue;
    if (exclude && exclude.has && exclude.has(e)) continue;
    const dx = e.pos.x - pos.x, dy = (e.pos.y + e.height * 0.5) - pos.y, dz = e.pos.z - pos.z;
    const d = Math.hypot(dx, dy * 0.6, dz);
    if (d < bestD) { bestD = d; best = e; }
  }
  return best;
}

function findFreeGround(x, z, minR = 0, maxR = 0, avoidPlayerR = 0) {
  for (let i = 0; i < 26; i++) {
    const a = rand(0, TAU);
    const r = maxR <= 0 ? 0 : rand(minR, maxR);
    let px = clamp(x + Math.cos(a) * r, -WORLD_HALF + 3, WORLD_HALF - 3);
    let pz = clamp(z + Math.sin(a) * r, -WORLD_HALF + 3, WORLD_HALF - 3);
    if (avoidPlayerR > 0 && Math.hypot(px - player.pos.x, pz - player.pos.z) < avoidPlayerR) continue;
    if (isInsideCollider(px, GROUND_Y + 1.2, pz, 0.9)) continue;
    return { x: px, z: pz };
  }
  const p = new THREE.Vector3(x, 0, z);
  resolveCircle(p, 1.0, GROUND_Y, 0.5);
  return { x: clamp(p.x, -WORLD_HALF + 2, WORLD_HALF - 2), z: clamp(p.z, -WORLD_HALF + 2, WORLD_HALF - 2) };
}

function addUlt(amount) {
  if (player.dead > 0) return;
  const before = player.ult;
  player.ult = clamp(player.ult + amount, 0, 100);
  if (before < 100 && player.ult >= 100) {
    playSfx('rescue', 0.3);
    fx.ring(player.pos, { color: '#ffd66b', from: 0.6, to: 3.6, dur: 0.5 });
    const btn = ui.btnUlt;
    if (btn) { btn.classList.remove('pop'); void btn.offsetWidth; btn.classList.add('pop'); }
  }
}

function addCombo() {
  player.combo++;
  player.comboT = 3.4;
}

function damageEnemy(e, amount, opts = {}) {
  if (!e || e.dead || e.spawnT > 0) return 0;
  let dmg = amount;
  let crit = false;
  if (!opts.noCrit && !opts.critLock && Math.random() < 0.1) { crit = true; dmg *= 1.55; }
  dmg = Math.max(1, Math.round(dmg));
  e.hp -= dmg;
  e.hitFlash = 1;
  e.attackAnim = Math.max(e.attackAnim, 0.35);
  if (opts.stun) e.stun = Math.max(e.stun, opts.stun);
  if (opts.slow) { e.slow = Math.max(e.slow, opts.slow); e.slowT = Math.max(e.slowT, 2.6); }
  if (opts.knock) {
    let dx, dz;
    if (opts.dir) { dx = opts.dir.x; dz = opts.dir.z; }
    else { dx = e.pos.x - player.pos.x; dz = e.pos.z - player.pos.z; }
    const l = Math.hypot(dx, dz) || 1;
    const k = e.elite ? opts.knock * 0.35 : opts.knock;
    e.knock.x += (dx / l) * k;
    e.knock.z += (dz / l) * k;
  }
  const hp = new THREE.Vector3(e.pos.x, e.pos.y + e.height * 0.62, e.pos.z);
  fx.pop(hp, crit ? `${dmg}!` : `${dmg}`, crit ? 'crit' : 'hit');
  fx.burst(hp, opts.color || '#ffe08a', crit ? 9 : 5, { speed: 4.6, size: 0.17, life: 0.3, grav: 9 });
  if (crit) playSfx('hit', 0.05);
  addUlt(crit ? 2.4 : 1.6);
  addCombo();
  if (e.hp <= 0) killEnemy(e, opts);
  return dmg;
}

function damageArea(center, radius, dmg, opts = {}) {
  let count = 0;
  const list = enemies.slice();
  for (const e of list) {
    if (e.dead || e.spawnT > 0) continue;
    const dh = Math.hypot(e.pos.x - center.x, e.pos.z - center.z);
    if (dh > radius + e.radius) continue;
    if (Math.abs(e.pos.y - center.y) > radius + 5 + e.height) continue;
    let dir = opts.dir;
    if (!dir && opts.knock) {
      const l = dh || 1;
      dir = dh > 0.05 ? { x: (e.pos.x - center.x) / l, z: (e.pos.z - center.z) / l } : { x: rand(-1, 1), z: rand(-1, 1) };
    }
    const dealt = damageEnemy(e, dmg, {
      knock: opts.knock, stun: opts.stun, slow: opts.slow, color: opts.color, source: opts.source, dir, noCrit: opts.noCrit,
    });
    if (dealt > 0) count++;
  }
  return count;
}

function damageLine(origin, dir, len, radius, dmg, opts = {}) {
  let count = 0;
  const list = enemies.slice();
  for (const e of list) {
    if (e.dead || e.spawnT > 0) continue;
    const ex = e.pos.x - origin.x, ey = (e.pos.y + e.height * 0.55) - origin.y, ez = e.pos.z - origin.z;
    let t = ex * dir.x + ey * dir.y + ez * dir.z;
    if (t < -1 || t > len + e.radius) continue;
    t = clamp(t, 0, len);
    const cx = origin.x + dir.x * t, cy = origin.y + dir.y * t, cz = origin.z + dir.z * t;
    const dist = Math.hypot(e.pos.x - cx, (e.pos.y + e.height * 0.55) - cy, e.pos.z - cz);
    if (dist > radius + e.radius) continue;
    const dealt = damageEnemy(e, dmg, {
      knock: opts.knock, stun: opts.stun, slow: opts.slow, color: opts.color, source: opts.source,
      dir: { x: dir.x, z: dir.z }, noCrit: opts.noCrit,
    });
    if (dealt > 0) count++;
  }
  return count;
}

function killEnemy(e, opts = {}) {
  if (e.dead) return;
  e.dead = true;
  e.deathT = 0;
  e.hp = 0;
  if (e.bar) e.bar.visible = false;
  const pos = new THREE.Vector3(e.pos.x, e.pos.y + e.height * 0.5, e.pos.z);
  const cfg = e.cfg;
  fx.burst(pos, cfg.color, e.elite ? 40 : 22, { speed: e.elite ? 14 : 9, size: 0.28, life: 0.65 });
  fx.ring(new THREE.Vector3(e.pos.x, GROUND_Y, e.pos.z), { color: cfg.color, from: 0.4, to: e.elite ? 6 : 3.2, dur: 0.42, y: 0.12 });
  fx.smooth(pos, '#2a3140', e.elite ? 4.4 : 2.6, 0.8);
  if (e.elite) { fx.flashSphere(pos, cfg.color, 4.5, 0.35, 0.65); fx.pillar(new THREE.Vector3(e.pos.x, GROUND_Y, e.pos.z), cfg.color, 10, 1.4, 0.5); }
  playSfx('explosion', e.elite ? 0.02 : 0.07);
  cam.shake = Math.max(cam.shake, e.elite ? 0.6 : 0.16);

  const mult = 1 + Math.min(2, player.combo * 0.03);
  const scoreGain = Math.round(e.cfg.score * mult);
  player.score += scoreGain;
  gainXP(e.cfg.xp);
  addUlt(e.elite ? 16 : 7);
  healPlayer(e.elite ? 28 : 5);
  fx.pop(pos, `+${scoreGain}`, 'info');

  if (state.incident && e.incident === state.incident && !state.incident.done) {
    state.incident.killed++;
    if (state.incident.killed >= state.incident.total) completeIncident();
    else updateObjectiveHud();
  }
}

// ---------------------------------------------------------------------------
// Projectiles & enemy combat
// ---------------------------------------------------------------------------
const PROJ_VIS = {
  orb: { geo: new THREE.SphereGeometry(0.5, 12, 10), scale: 1.7, align: false },
  enemyOrb: { geo: new THREE.SphereGeometry(0.5, 10, 8), scale: 1.7, align: false },
  arrow: { geo: GEO.arrow, scale: 2.4, align: true },
  disc: { geo: GEO.disc, scale: 1.6, align: true },
  octa: { geo: GEO.octa, scale: 1.5, align: false },
  web: { geo: GEO.web, scale: 1.5, align: false },
  missile: { geo: new THREE.ConeGeometry(0.26, 1.0, 8).rotateX(Math.PI / 2), scale: 1.8, align: true },
};
const PROJ_FWD = new THREE.Vector3(0, 0, 1);

function spawnProjectile(cfg) {
  const vis = PROJ_VIS[cfg.visual] || PROJ_VIS.orb;
  const color = cfg.color || '#ffffff';
  const size = cfg.size || 0.3;
  const group = new THREE.Group();
  const mat = new THREE.MeshBasicMaterial({ color: new THREE.Color(color).multiplyScalar(1.85), toneMapped: false });
  const mesh = new THREE.Mesh(vis.geo, mat);
  mesh.scale.setScalar(size * vis.scale);
  group.add(mesh);
  const glow = makeGlowSprite(color, Math.max(1.2, size * 6.5), 0.85);
  group.add(glow);
  group.position.copy(cfg.pos);
  const vel = cfg.vel ? cfg.vel.clone() : cfg.dir.clone().normalize().multiplyScalar(cfg.speed || 40);
  if (vis.align) {
    TQ.setFromUnitVectors(PROJ_FWD, vel.clone().normalize());
    mesh.quaternion.copy(TQ);
  }
  scene.add(group);
  const life = cfg.life || 2;
  const p = {
    group, mesh, mat, glow, pos: group.position, vel, vis, color, size, speed: vel.length(),
    owner: cfg.owner || 'player',
    dmg: cfg.dmg || 0, radius: cfg.radius ?? 0.45,
    aoeRadius: cfg.aoeRadius || 0, stun: cfg.stun || 0, slow: cfg.slow || 0, knock: cfg.knock ?? 2,
    pierce: cfg.pierce || 0, homing: cfg.homing || 0, life, maxLife: life,
    target: cfg.target || null, hitSet: new Set(), source: cfg.source || '',
    trailT: 0, alive: true,
  };
  if (p.homing > 0 && !p.target) p.target = findNearestEnemy(p.pos, 28, p.hitSet) || null;
  projectiles.push(p);
  return p;
}

function removeProjectileAt(i) {
  const p = projectiles[i];
  if (!p) return;
  if (p.group.parent === scene) scene.remove(p.group);
  p.mat?.dispose?.();
  p.glow?.material?.dispose?.();
  projectiles.splice(i, 1);
}

function explodeProjectile(p, pos) {
  const r = p.aoeRadius;
  const color = p.color;
  const gy = GROUND_Y;
  const gp = new THREE.Vector3(pos.x, Math.max(0.4, Math.min(pos.y, 3.5)), pos.z);
  fx.ring(new THREE.Vector3(gp.x, gy, gp.z), { color, from: 0.4, to: r * 1.25, dur: 0.42, y: 0.12 });
  fx.flashSphere(gp, color, r * 0.72, 0.28, 0.65);
  fx.burst(gp, color, 18, { speed: r * 2.4, up: 2, size: 0.3, life: 0.5 });
  fx.smooth(gp, '#30343c', r * 0.6, 0.7);
  if (p.owner === 'player') {
    damageArea(gp, r, p.dmg, { knock: p.knock, stun: p.stun, slow: p.slow, color, source: p.source });
    cam.shake = Math.max(cam.shake, 0.22 + r * 0.025);
    playSfx('explosion', 0.07);
  }
}

// Returns true when the projectile should be removed.
function impactProjectile(p, enemy) {
  if (p.aoeRadius > 0) {
    explodeProjectile(p, p.pos);
    return true;
  }
  if (enemy) {
    damageEnemy(enemy, p.dmg, {
      knock: p.knock, stun: p.stun, slow: p.slow, color: p.color, source: p.source,
      dir: { x: p.vel.x, z: p.vel.z },
    });
    p.hitSet.add(enemy);
    fx.burst(p.pos, p.color, 8, { speed: 5, size: 0.2, life: 0.32 });
    if (p.pierce > 0) {
      p.pierce--;
      p.target = findNearestEnemy(p.pos, 28, p.hitSet) || null;
      return false;
    }
    return true;
  }
  fx.burst(p.pos, p.color, 5, { speed: 3.5, size: 0.16, life: 0.26 });
  return true;
}

function updateProjectiles(dt) {
  for (let i = projectiles.length - 1; i >= 0; i--) {
    const p = projectiles[i];
    p.life -= dt;
    if (p.life <= 0) { removeProjectileAt(i); continue; }
    // homing
    if (p.homing > 0 && p.owner === 'player') {
      let tgt = p.target;
      if (!tgt || tgt.dead || tgt.spawnT > 0 || p.hitSet.has(tgt)) {
        tgt = findNearestEnemy(p.pos, 28, p.hitSet);
        p.target = tgt;
      }
      if (tgt) {
        TV.set(tgt.pos.x - p.pos.x, (tgt.pos.y + tgt.height * 0.55) - p.pos.y, tgt.pos.z - p.pos.z).normalize();
        TV2.copy(p.vel).normalize();
        TV2.lerp(TV, clamp(p.homing * dt, 0, 0.5)).normalize();
        p.vel.copy(TV2).multiplyScalar(p.speed || p.vel.length());
      }
    }
    const totalDist = p.vel.length() * dt;
    const subSteps = Math.max(1, Math.ceil(totalDist / 0.45));
    const subDt = dt / subSteps;
    let removed = false;
    for (let s = 0; s < subSteps && !removed; s++) {
      p.pos.addScaledVector(p.vel, subDt);
      // world collision
      let hitWorld = false;
      if (p.pos.y <= 0.16) { p.pos.y = 0.16; hitWorld = true; }
      else if (Math.abs(p.pos.x) > WORLD_HALF || Math.abs(p.pos.z) > WORLD_HALF) hitWorld = true;
      else if (p.pos.y < 140 && isInsideCollider(p.pos.x, p.pos.y, p.pos.z, 0.06)) hitWorld = true;
      if (hitWorld) {
        if (impactProjectile(p, null)) { removeProjectileAt(i); removed = true; }
        break;
      }
      if (p.owner === 'player') {
        for (const e of enemies) {
          if (e.dead || e.spawnT > 0 || p.hitSet.has(e)) continue;
          const dh = Math.hypot(p.pos.x - e.pos.x, p.pos.z - e.pos.z);
          if (dh > e.radius + p.radius) continue;
          const cy = e.pos.y + e.height * 0.55;
          if (Math.abs(p.pos.y - cy) > e.height * 0.72 + p.radius) continue;
          if (impactProjectile(p, e)) { removeProjectileAt(i); removed = true; break; }
        }
      } else if (player.dead <= 0) {
        const py = player.pos.y + 1.1 * heroScale();
        const dh = Math.hypot(p.pos.x - player.pos.x, p.pos.z - player.pos.z);
        if (dh < 0.62 + p.radius && Math.abs(p.pos.y - py) < 1.35 * heroScale() + p.radius) {
          hurtPlayer(p.dmg, p);
          fx.burst(p.pos, p.color, 8, { speed: 4, size: 0.2, life: 0.3 });
          removeProjectileAt(i);
          removed = true;
          break;
        }
      }
    }
    if (removed) continue;
    if (p.vis.align) {
      TQ.setFromUnitVectors(PROJ_FWD, TV.copy(p.vel).normalize());
      p.mesh.quaternion.copy(TQ);
    } else {
      p.mesh.rotation.y += dt * 7;
      p.mesh.rotation.x += dt * 3;
    }
    // trail sparks
    p.trailT -= dt;
    if (p.trailT <= 0) {
      p.trailT = 0.035;
      fx.burst(p.pos, p.color, 1, { speed: 1.2, up: 0.2, size: p.size * 0.55, life: 0.24, grav: 0.5, spread: 0.35 });
    }
  }
}

function spawnEnemyProjectile(e) {
  const cfg = e.cfg;
  const origin = new THREE.Vector3(e.pos.x + Math.sin(e.facing) * 0.8, e.pos.y + e.height * 0.6, e.pos.z + Math.cos(e.facing) * 0.8);
  const tx = player.pos.x, ty = player.pos.y + 1.15 * heroScale(), tz = player.pos.z;
  const speed = cfg.boltSpeed || 27;
  const dist = Math.hypot(tx - origin.x, tz - origin.z);
  const lead = Math.min(0.65, dist / speed) * 0.75;
  const dir = new THREE.Vector3(
    tx + player.vel.x * lead - origin.x,
    ty + player.vy * lead * 0.25 - origin.y,
    tz + player.vel.z * lead - origin.z,
  );
  if (dir.lengthSq() < 0.01) dir.set(Math.sin(e.facing), 0, Math.cos(e.facing));
  dir.normalize();
  playSfx('repulsor', 0.1);
  fx.flashSphere(origin, cfg.boltColor || cfg.color, 0.7, 0.12, 0.6);
  spawnProjectile({
    owner: 'enemy', pos: origin, dir, speed, visual: 'enemyOrb', color: cfg.boltColor || cfg.color,
    size: e.elite ? 0.36 : 0.25, dmg: e.dmg, radius: 0.3, life: 3.2, knock: 0, source: e.name,
  });
}

function updateEnemyBar(e, dist) {
  const bar = e.bar;
  if (!bar) return;
  if (e.dead) { bar.visible = false; return; }
  const show = e.spawnT <= 0 && dist < 36 && (e.hp < e.maxHp || dist < 20);
  if (!show) { if (bar.visible) bar.visible = false; return; }
  bar.visible = true;
  bar.position.set(e.pos.x, e.pos.y + e.height + 0.7, e.pos.z);
  bar.quaternion.copy(camera.quaternion);
  const ratio = clamp(e.hp / e.maxHp, 0, 1);
  e.barFill.scale.x = Math.max(0.001, ratio);
  e.barFill.position.x = -0.94 * (1 - ratio) * 0.5;
}

function updateEnemies(dt) {
  const px = player.pos.x, pz = player.pos.z;
  for (let i = enemies.length - 1; i >= 0; i--) {
    const e = enemies[i];
    const cfg = e.cfg;
    if (e.dead) {
      e.deathT += dt;
      const k = clamp(e.deathT / 0.72, 0, 1);
      e.root.rotation.x = -k * 1.35;
      e.root.position.y = Math.max(0.02, e.baseY + (1 - k) * 0.25);
      e.root.scale.setScalar(e.scale * Math.max(0.02, 1 - k * k));
      if (e.deathT >= 0.74) removeEnemyAt(i);
      continue;
    }
    if (e.spawnT > 0) {
      e.spawnT -= dt;
      const k = 1 - clamp(e.spawnT / e.spawnDur, 0, 1);
      e.root.scale.setScalar(Math.max(0.02, e.scale * easeOutCubic(k)));
      e.pos.y = e.baseY + (1 - k) * 2.4;
      if (e.spawnT <= 0) { e.root.scale.setScalar(e.scale); e.pos.y = e.baseY; }
      continue;
    }
    const dx = px - e.pos.x, dz = pz - e.pos.z;
    const dist = Math.hypot(dx, dz) || 0.001;
    const dirX = dx / dist, dirZ = dz / dist;
    if (e.stun > 0) e.stun = Math.max(0, e.stun - dt);
    if (e.slowT > 0) { e.slowT -= dt; if (e.slowT <= 0) e.slow = 0; }
    e.attackAnim = Math.max(0, e.attackAnim - dt * 4.5);
    e.lunge = Math.max(0, e.lunge - dt * 3.5);
    e.hitFlash = Math.max(0, (e.hitFlash || 0) - dt * 5);

    if (e.knock.lengthSq() > 0.02) {
      e.pos.x += e.knock.x * dt;
      e.pos.z += e.knock.z * dt;
      e.knock.multiplyScalar(Math.exp(-7 * dt));
      resolveCircle(e.pos, e.radius, GROUND_Y, 0.5);
    } else e.knock.set(0, 0, 0);

    // soft separation so squads don't stack
    for (let j = i - 1; j >= 0; j--) {
      const o = enemies[j];
      if (o.dead || o.spawnT > 0) continue;
      const ox = e.pos.x - o.pos.x, oz = e.pos.z - o.pos.z;
      const od = Math.hypot(ox, oz);
      const minD = e.radius + o.radius;
      if (od > 0.001 && od < minD) {
        const push = (minD - od) * 0.5;
        e.pos.x += (ox / od) * push; e.pos.z += (oz / od) * push;
        o.pos.x -= (ox / od) * push; o.pos.z -= (oz / od) * push;
      }
    }

    let moving = 0;
    if (e.stun <= 0 && player.dead <= 0) {
      const slowMul = e.slowT > 0 ? 0.45 : 1;
      const spd = e.speed * slowMul * (e.attackAnim > 0.25 ? 0.35 : 1);
      let mx = 0, mz = 0;
      const vertGap = Math.abs(player.pos.y - e.pos.y);
      if (e.ranged) {
        const ideal = e.attackRange * 0.72;
        if (dist > ideal + 1.5) { mx += dirX; mz += dirZ; }
        else if (dist < ideal - 3 && dist > 1.5) { mx -= dirX * 1.1; mz -= dirZ * 1.1; }
        e.strafeT -= dt;
        if (e.strafeT <= 0) { e.strafeT = rand(1.4, 3.0); if (Math.random() < 0.4) e.strafeDir *= -1; }
        mx += -dirZ * e.strafeDir * 0.55;
        mz += dirX * e.strafeDir * 0.55;
      } else if (dist > e.attackRange * 0.78) {
        mx += dirX; mz += dirZ;
      }
      const ml = Math.hypot(mx, mz);
      if (ml > 0.05) {
        const step = spd * dt;
        e.pos.x += (mx / ml) * step;
        e.pos.z += (mz / ml) * step;
        resolveCircle(e.pos, e.radius * 0.85, GROUND_Y, 0.5);
        moving = Math.min(1, ml);
      }
      e.facing += angleDelta(e.facing, Math.atan2(dirX, dirZ)) * Math.min(1, dt * 8);
      e.attackCd -= dt;
      const inRange = e.ranged
        ? dist <= e.attackRange + 0.5
        : (dist <= e.attackRange + 0.8 && vertGap < 3.5);
      if (e.attackCd <= 0 && inRange) {
        e.attackCd = cfg.attackCd * rand(0.85, 1.2);
        e.attackAnim = 1;
        e.lunge = 1;
        if (e.ranged) spawnEnemyProjectile(e);
        else {
          const p = new THREE.Vector3(e.pos.x, e.pos.y, e.pos.z);
          fx.slash(p, Math.atan2(dirX, dirZ) + rand(-0.3, 0.3), cfg.color, { scale: e.elite ? 3.4 : 2.1, dur: 0.2, tilt: 0.2 });
          playSfx('hit', 0.09);
          if (dist <= e.attackRange + 1.0 && vertGap < 3.6) hurtPlayer(e.dmg, e);
        }
      }
    } else {
      e.attackCd = Math.max(e.attackCd, 0.35);
    }

    const t = state.time + e.bob;
    e.pos.y = e.baseY + (cfg.hover ? Math.sin(t * 2.4) * 0.22 : 0);
    e.walkT += dt * (4 + e.speed * 0.9) * (0.25 + moving);
    const sw = Math.sin(e.walkT) * 0.6 * Math.min(1, moving + 0.15);
    const parts = e.parts;
    if (cfg.drone) {
      parts.body.rotation.y += dt * 2.2;
      parts.body.position.y = Math.sin(t * 3.1) * 0.1;
    } else if (parts.legL) {
      parts.legL.rotation.x = sw;
      parts.legR.rotation.x = -sw;
      parts.armL.rotation.x = -sw * 0.8 - e.attackAnim * 0.4;
      parts.armR.rotation.x = e.ranged ? (-1.15 - e.attackAnim * 0.25) : (sw * 0.9 - e.attackAnim * 1.8);
      parts.armL.rotation.z = e.ranged ? -0.3 : 0;
      parts.body.position.y = Math.abs(Math.sin(e.walkT)) * 0.045 * moving + Math.sin(t * 2.2) * 0.015;
      parts.body.rotation.x = e.stun > 0 ? -0.22 : e.lunge * 0.12;
      parts.body.rotation.z = e.stun > 0 ? Math.sin(t * 26) * 0.05 : 0;
    }
    e.root.position.x = e.pos.x;
    e.root.position.z = e.pos.z;
    e.root.rotation.y = e.facing;
    if (e.glow) e.glow.scale.setScalar(1.25 + e.hitFlash * 1.6 + Math.sin(t * 5) * 0.12);
    updateEnemyBar(e, dist);
  }
}

// ---------------------------------------------------------------------------
// Basic attacks
// ---------------------------------------------------------------------------
function tryAttack() {
  if (!isPlaying() || player.dead > 0) return;
  if (player.attackCd > 0 || player.leap || player.dash || player.spin) return;
  const hero = player.hero, basic = hero.basic;
  player.attackCd = basic.rate;
  player.attackAnim = 1;
  const dmg = basic.dmg * levelMul();
  if (basic.type === 'melee') {
    const dir = horizontalAimDir(basic.range + 2.5);
    player.faceHold = 0.3;
    const px = player.pos.x, pz = player.pos.z;
    const range = basic.range;
    let hits = 0;
    for (const e of enemies) {
      if (e.dead || e.spawnT > 0) continue;
      const dx = e.pos.x - px, dz = e.pos.z - pz;
      const d = Math.hypot(dx, dz);
      if (d > range + e.radius || Math.abs(e.pos.y - player.pos.y) > 3.6) continue;
      const dot = d > 0.01 ? (dx * dir.x + dz * dir.z) / d : 1;
      if (dot < 0.15 && d > 1.9) continue;
      hits++;
      damageEnemy(e, dmg, { knock: Math.min(9, 4 + dmg * 0.07), dir: { x: dir.x, z: dir.z }, color: basic.color, source: basic.label });
    }
    fx.slash(new THREE.Vector3(px, player.pos.y, pz), Math.atan2(dir.x, dir.z), basic.color, { scale: range * 0.72 + 0.8, dur: 0.22, tilt: 0.18 });
    if (hits) {
      playSfx(hero.id === 'hulk' ? 'thunder' : 'punch', 0.05);
      cam.shake = Math.max(cam.shake, 0.2 + Math.min(0.28, hits * 0.06));
    } else {
      playSfx('dash', 0.09);
    }
  } else {
    const aim = aimDirection(46);
    player.faceHold = 0.35;
    const fxName = basic.fx || '';
    const visual = fxName === 'arrow' ? 'arrow' : fxName === 'web' ? 'web' : fxName === 'bite' ? 'octa' : 'orb';
    spawnProjectile({
      owner: 'player', pos: aim.origin, dir: aim.dir, speed: basic.speed, visual, color: basic.color,
      size: basic.size || 0.25, dmg, radius: 0.4, knock: 1.4, life: 1.9, source: basic.label,
    });
    const mpos = aim.origin.clone().addScaledVector(aim.dir, 0.95);
    fx.burst(mpos, basic.color, 3, { speed: 2.6, size: 0.16, life: 0.18, grav: 0, dir: aim.dir });
    fx.flashSphere(mpos, basic.color, 0.55, 0.12, 0.55);
    playSfx(hero.id === 'spiderman' || hero.id === 'hawkeye' ? 'web' : hero.id === 'ironman' ? 'repulsor' : 'blast', 0.05);
    player.castAnim = Math.max(player.castAnim, 0.35);
  }
}

// ---------------------------------------------------------------------------
// Signature abilities
// ---------------------------------------------------------------------------
function heroChestOrigin() {
  const s = heroScale();
  return new THREE.Vector3(
    player.pos.x + Math.sin(player.facing) * 0.35,
    player.pos.y + 1.3 * s,
    player.pos.z + Math.cos(player.facing) * 0.35,
  );
}

function rotateDir(dir, deg) {
  const a = (deg * Math.PI) / 180;
  const c = Math.cos(a), s = Math.sin(a);
  return new THREE.Vector3(dir.x * c + dir.z * s, dir.y, -dir.x * s + dir.z * c);
}

function projectileVisual(fxName) {
  switch (fxName) {
    case 'arrow': case 'explosivearrow': case 'arrowrain': return 'arrow';
    case 'shield': case 'shieldrush': return 'disc';
    case 'web': case 'webbomb': case 'webstrike': case 'webswing': case 'spiderstrike': return 'web';
    case 'grenade': case 'bite': return 'octa';
    case 'missile': case 'houseparty': return 'missile';
    default: return 'orb';
  }
}

function abilitySound(ab) {
  switch (ab.fx) {
    case 'unibeam': case 'photonbeam': case 'solarbeam': case 'beam': return 'beam';
    case 'lightningbolt': case 'chain': case 'thunder': case 'storm': return 'thunder';
    case 'chaos': case 'chaosorb': case 'hex': case 'realitywarp': return 'chaos';
    case 'portal': case 'blink': case 'timeloop': case 'mystic': case 'mirror': case 'telekinesis': case 'mindstone': case 'spark': return 'magic';
    case 'web': case 'webbomb': case 'webstrike': case 'webswing': case 'spiderstrike': return 'web';
    case 'repulsor': case 'houseparty': return 'repulsor';
    default: return 'blast';
  }
}

let lastUltHint = -10;
function flashUltHint() {
  if (state.time - lastUltHint < 2.5) return;
  lastUltHint = state.time;
  toast(`<b>ULTIMATE CHARGING</b><small>${Math.floor(player.ult)}% — LAND HITS TO BUILD ENERGY</small>`, 'alert', 1500);
}

function spawnHeroBolt(ab, dmg, opts = {}) {
  let dir = opts.dir ? opts.dir.clone() : null;
  let origin = opts.origin ? opts.origin.clone() : null;
  if (!dir) {
    const aim = aimDirection(46);
    dir = aim.dir.clone();
    origin = origin || aim.origin;
  }
  if (!origin) origin = heroChestOrigin();
  if (opts.spreadDeg) dir = rotateDir(dir, rand(-opts.spreadDeg, opts.spreadDeg));
  dir.normalize();
  const fxName = opts.fx || ab.fx || '';
  const visual = opts.visual || projectileVisual(fxName);
  const aoe = opts.aoe ?? 0;
  const speed = opts.speed ?? ab.speed ?? 60;
  const life = opts.life ?? clamp((opts.range || 46) / speed + 0.35, 0.75, 2.6);
  return spawnProjectile({
    owner: 'player', pos: origin, dir, speed, visual,
    color: opts.color || ab.color || player.hero.ui,
    size: opts.size ?? ab.size ?? 0.3, dmg,
    radius: opts.radius ?? 0.42, aoeRadius: aoe,
    stun: opts.stun ?? ab.stun ?? 0, slow: opts.slow ?? ab.slow ?? 0,
    knock: opts.knock ?? (aoe > 0 ? 7 : 2.2),
    pierce: opts.pierce ?? 0, homing: opts.homing ?? 0, life,
    source: opts.source || ab.name || '',
  });
}

function tryAbility(slot) {
  if (!isPlaying() || player.dead > 0) return;
  const ab = player.hero.abilities[slot];
  if (!ab) return;
  if (ab.ult) {
    if (player.ult < 100) { playSfx('deny', 0.14); flashUltHint(); return; }
  } else if (player.cooldowns[slot] > 0) {
    playSfx('deny', 0.12);
    return;
  }
  if (player.leap) return;
  if (player.dash && !player.dash.dodge) return;
  if (player.spin) return;

  if (ab.ult) {
    player.ult = 0;
    playSfx('ult');
    fx.flash(ab.color || player.hero.ui, 0.16, 300);
  } else {
    player.cooldowns[slot] = ab.cd;
  }
  player.castAnim = 1;
  const dmg = (ab.dmg || 0) * levelMul();
  player.cooldowns[slot] = player.cooldowns[slot] || 0;
  switch (ab.kind) {
    case 'barrage': castBarrage(ab, dmg); break;
    case 'beam': castBeam(ab, dmg); break;
    case 'rain': castRain(ab, dmg); break;
    case 'strike': castStrike(ab, dmg); break;
    case 'chain': castChain(ab, dmg); break;
    case 'nova': castNova(ab, dmg); break;
    case 'bolt': castBoltVolley(ab, dmg); break;
    case 'dash': castDash(ab, dmg); break;
    case 'leap': castLeap(ab, dmg); break;
    case 'webzip': castWebZip(ab, dmg); break;
    case 'spin': castSpin(ab, dmg); break;
    case 'ultimate': castUltimate(ab, dmg); break;
    default: castBoltVolley(ab, dmg); break;
  }
}

function castBarrage(ab, dmg) {
  const count = ab.count || 5;
  const interval = ab.interval || 0.06;
  const spread = ab.spread || 0;
  const color = ab.color || player.hero.ui;
  horizontalAimDir(42);
  player.faceHold = 0.45;
  for (let i = 0; i < count; i++) {
    schedule(i * interval, () => {
      if (!isPlaying() || player.dead > 0 || player.leap) return;
      const aim = aimDirection(46);
      player.faceHold = 0.3;
      let dir = aim.dir;
      if (spread > 0 && count > 1) {
        const fan = ((i / (count - 1)) - 0.5) * 2 * spread + rand(-0.2, 0.2) * spread;
        dir = rotateDir(aim.dir, fan);
      }
      spawnHeroBolt(ab, dmg, { dir, origin: aim.origin, color, speed: ab.speed, size: ab.size, range: 46 });
      fx.burst(aim.origin.clone().addScaledVector(dir, 0.8), color, 2, { speed: 2.2, size: 0.15, life: 0.18, grav: 0, dir });
      player.attackAnim = Math.max(player.attackAnim, 0.55);
      player.castAnim = Math.max(player.castAnim, 0.6);
      playSfx(abilitySound(ab), 0.04);
    });
  }
  playSfx(abilitySound(ab), 0.02);
  cam.shake = Math.max(cam.shake, 0.12);
}

function castBoltVolley(ab, dmg) {
  const count = ab.count || 1;
  const spread = ab.spread || 0;
  const color = ab.color || player.hero.ui;
  const aim = aimDirection(46);
  player.faceHold = 0.4;
  const hasPierce = !!ab.pierce;
  const aoe = hasPierce ? 0 : (ab.radius && ab.radius > 1.05 ? ab.radius * 0.74 : 0);
  for (let i = 0; i < count; i++) {
    let dir = aim.dir.clone();
    if (count > 1) {
      const off = ((i / (count - 1)) - 0.5) * 2 * spread;
      dir = rotateDir(dir, off);
    }
    const origin = aim.origin.clone();
    origin.y += (i - (count - 1) / 2) * 0.12;
    spawnHeroBolt(ab, dmg, {
      dir, origin, color, speed: ab.speed, size: ab.size, range: 46,
      aoe, stun: ab.stun, slow: ab.slow, pierce: hasPierce ? ab.pierce : 0, homing: ab.homing || 0, radius: 0.48,
    });
  }
  const muzzle = aim.origin.clone().addScaledVector(aim.dir, 0.9);
  fx.burst(muzzle, color, 8, { speed: 4, size: 0.2, life: 0.25, grav: 0, dir: aim.dir });
  fx.flashSphere(muzzle, color, count > 1 ? 1.5 : 1.1, 0.16, 0.6);
  cam.shake = Math.max(cam.shake, 0.22);
  playSfx(abilitySound(ab), 0.05);
}

function castBeam(ab, dmg) {
  const range = ab.range || 38;
  const width = ab.width || 1.0;
  const color = ab.color || player.hero.ui;
  const aim = aimDirection(range + 2);
  const origin = aim.origin;
  const dir = aim.dir;
  player.faceHold = 0.45;
  const worldD = raycastWorld(origin, dir, range);
  const end = origin.clone().addScaledVector(dir, worldD);
  const resolved = aim.target ? Math.min(worldD, origin.distanceTo(new THREE.Vector3(aim.target.pos.x, aim.target.pos.y + aim.target.height * 0.55, aim.target.pos.z))) : worldD;
  const fxEnd = origin.clone().addScaledVector(dir, worldD);
  fx.beam(origin, fxEnd, color, width, 0.55, { core: true });
  fx.beam(origin, fxEnd, '#ffffff', width * 0.42, 0.32, { core: false, opacity: 0.9 });
  fx.flashSphere(origin, color, 1.5, 0.2, 0.65);
  fx.flashSphere(fxEnd, color, 2.4, 0.3, 0.75);
  fx.burst(fxEnd, color, 16, { speed: 9, size: 0.3, life: 0.4 });
  for (let k = 0; k < 3; k++) {
    const t = resolved * rand(0.35, 0.95);
    const p = origin.clone().addScaledVector(dir, t);
    fx.burst(p, color, 2, { speed: 3, size: 0.22, life: 0.35 });
  }
  damageLine(origin, dir, resolved, width * 1.1 + 0.85, dmg, { knock: ab.knock, stun: ab.stun, slow: ab.slow, color, source: ab.name });
  cam.shake = Math.max(cam.shake, 0.38);
  playSfx('beam', 0.04);
}

function castNova(ab, dmg) {
  const color = ab.color || player.hero.ui;
  const r = ab.radius || 7;
  const pos = new THREE.Vector3(player.pos.x, player.pos.y, player.pos.z);
  player.faceHold = 0.2;
  fx.ring(pos, { color, from: 0.8, to: r, dur: 0.5, y: 0.15 });
  fx.ring(pos, { color: '#ffffff', from: 0.4, to: r * 0.7, dur: 0.36, y: 0.22 });
  fx.flashSphere(new THREE.Vector3(pos.x, pos.y + 1.2, pos.z), color, r * 0.55, 0.3, 0.6);
  fx.pillar(pos, color, 8, 1.3, 0.45);
  fx.burst(new THREE.Vector3(pos.x, pos.y + 1.2, pos.z), color, 28, { speed: r * 1.7, up: 2, size: 0.32, life: 0.55 });
  cam.shake = Math.max(cam.shake, 0.6);
  damageArea(pos, r, dmg, {
    knock: ab.knock ?? 9, stun: ab.stun, slow: ab.slow, color, source: ab.name,
    dir: { x: Math.sin(player.facing), z: Math.cos(player.facing) },
  });
  const heavy = ab.fx === 'thunder' || ab.fx === 'seismic' || ab.fx === 'clap' || ab.fx === 'density' || ab.fx === 'kinetic' || ab.fx === 'stellar';
  playSfx(heavy ? 'thunder' : abilitySound(ab), 0.05);
}

function castChain(ab, dmg) {
  const range = ab.range || 15;
  const color = ab.color || '#8ee7ff';
  const count = ab.count || 5;
  let from = heroChestOrigin();
  const used = new Set();
  for (let i = 0; i < count; i++) {
    const e = findNearestEnemy(from, i === 0 ? range : range * 0.85, used);
    if (!e) break;
    used.add(e);
    const p = new THREE.Vector3(e.pos.x, e.pos.y + e.height * 0.6, e.pos.z);
    fx.lightning(from, p, color, { dur: 0.3, width: 1.15 - i * 0.07, jag: 0.9 });
    fx.burst(p, color, 8, { speed: 5, size: 0.22, life: 0.35 });
    fx.flashSphere(p, color, 1.3, 0.16, 0.6);
    damageEnemy(e, i === count - 1 ? dmg * 1.15 : dmg, { stun: ab.stun, color, source: ab.name });
    from = p;
  }
  cam.shake = Math.max(cam.shake, 0.35);
  playSfx('thunder', 0.05);
}

function castRain(ab, dmg) {
  const color = ab.color || player.hero.ui;
  const radius = ab.radius || 3.2;
  const count = ab.count || 8;
  const interval = ab.interval || 0.06;
  const range = ab.range || 30;
  let center;
  const tgt = getAimTarget(range);
  if (tgt) center = new THREE.Vector3(tgt.pos.x, GROUND_Y, tgt.pos.z);
  else {
    const f = camForward(TV);
    const d = Math.min(15, range * 0.55);
    center = new THREE.Vector3(player.pos.x + f.x * d, GROUND_Y, player.pos.z + f.z * d);
  }
  center.x = clamp(center.x, -WORLD_HALF + 4, WORLD_HALF - 4);
  center.z = clamp(center.z, -WORLD_HALF + 4, WORLD_HALF - 4);
  if (isInsideCollider(center.x, 1, center.z, 0.5)) {
    for (let k = 0; k < 12; k++) {
      const a = (k / 12) * TAU, rr = 6 + k * 1.3;
      const x = clamp(center.x + Math.cos(a) * rr, -WORLD_HALF + 4, WORLD_HALF - 4);
      const z = clamp(center.z + Math.sin(a) * rr, -WORLD_HALF + 4, WORLD_HALF - 4);
      if (!isInsideCollider(x, 1, z, 0.8)) { center.x = x; center.z = z; break; }
    }
  }
  const isArrow = ab.fx === 'arrowrain' || ab.fx === 'arrow';
  if (ab.ult) {
    fx.ring(center, { color, from: radius * 2, to: radius * 0.7, dur: 0.6, y: 0.14 });
    fx.pillar(center, color, 20, 1.6, 0.6);
    cam.shake = Math.max(cam.shake, 0.45);
  }
  playSfx(isArrow ? 'web' : 'repulsor', 0.05);
  for (let i = 0; i < count; i++) {
    schedule(0.16 + i * interval, () => {
      if (!isPlaying()) return;
      const a = rand(0, TAU), rr = Math.sqrt(Math.random()) * radius * 0.85;
      let x = center.x + Math.cos(a) * rr, z = center.z + Math.sin(a) * rr;
      x = clamp(x, -WORLD_HALF + 2, WORLD_HALF - 2); z = clamp(z, -WORLD_HALF + 2, WORLD_HALF - 2);
      if (isInsideCollider(x, GROUND_Y + 1.5, z, 0.4)) { x = lerp(x, center.x, 0.65); z = lerp(z, center.z, 0.65); }
      const start = new THREE.Vector3(x + rand(-2, 2), 28 + rand(0, 9), z + rand(-2, 2));
      spawnProjectile({
        owner: 'player', pos: start, vel: new THREE.Vector3(rand(-0.08, 0.08), -1, rand(-0.08, 0.08)).normalize().multiplyScalar(58),
        visual: isArrow ? 'arrow' : 'missile', color, size: isArrow ? 0.42 : 0.4, dmg,
        radius: 0.5, aoeRadius: radius * 0.72, knock: 7, stun: ab.stun || 0, life: 2.4, source: ab.name,
      });
    });
  }
}

function castStrike(ab, dmg) {
  const color = ab.color || '#c5f2ff';
  const count = ab.count || 9;
  const range = ab.range || 40;
  const radius = ab.radius || 4.2;
  const interval = ab.interval || 0.09;
  const cand = enemies
    .filter((e) => !e.dead && e.spawnT <= 0 && horizDist(e.pos, player.pos) <= range)
    .sort((a, b) => horizDist(a.pos, player.pos) - horizDist(b.pos, player.pos));
  const ahead = horizontalAimDir(30);
  for (let i = 0; i < count; i++) {
    let px, pz;
    if (cand.length && i < cand.length && i < count - 1) {
      px = cand[i].pos.x; pz = cand[i].pos.z;
    } else if (i === 0 && !cand.length) {
      px = player.pos.x + ahead.x * 12; pz = player.pos.z + ahead.z * 12;
    } else {
      const a = rand(0, TAU), r = rand(2, 16);
      px = player.pos.x + Math.cos(a) * r; pz = player.pos.z + Math.sin(a) * r;
    }
    const point = new THREE.Vector3(clamp(px, -WORLD_HALF + 2, WORLD_HALF - 2), GROUND_Y, clamp(pz, -WORLD_HALF + 2, WORLD_HALF - 2));
    schedule(i * interval, () => {
      if (!isPlaying()) return;
      const top = new THREE.Vector3(point.x + rand(-2.5, 2.5), 36, point.z + rand(-2.5, 2.5));
      fx.lightning(top, new THREE.Vector3(point.x, 0.3, point.z), color, { dur: 0.34, width: 1.8, jag: 1.2, segments: 11, branches: 3 });
      fx.pillar(point, color, 28, 1.2, 0.35);
      fx.flashSphere(new THREE.Vector3(point.x, 1.2, point.z), color, radius * 0.72, 0.28, 0.7);
      fx.ring(point, { color, from: 0.6, to: radius, dur: 0.45, y: 0.12 });
      fx.burst(new THREE.Vector3(point.x, 1, point.z), color, 18, { speed: 10, up: 5, size: 0.28, life: 0.5 });
      damageArea(point, radius, dmg, { stun: ab.stun, color, knock: 4, source: ab.name });
      cam.shake = Math.max(cam.shake, 0.42);
      playSfx('thunder', 0.07);
    });
  }
  cam.shake = Math.max(cam.shake, 0.3);
}

function castDash(ab, dmg) {
  const color = ab.color || player.hero.ui;
  const dir = horizontalAimDir(30);
  const dist = ab.distance || 12;
  player.faceHold = 0.4;
  if (ab.teleport) {
    const from = player.pos.clone();
    const target = getAimTarget(dist + 8);
    let dest;
    if (target) {
      let tx = target.pos.x - from.x, tz = target.pos.z - from.z;
      const tl = Math.hypot(tx, tz) || 1;
      tx /= tl; tz /= tl;
      const through = target.radius + 1.35;
      const reach = Math.min(dist, tl + through * 0.75);
      const spot = computeFreeSpot(from, new THREE.Vector3(tx, 0, tz), reach, 0.85);
      dest = spot;
      dir.set(tx, 0, tz);
    } else {
      dest = computeFreeSpot(from, dir, dist, 0.85);
    }
    fx.portal(from, color, { radius: 2.3, dur: 0.6 });
    fx.burst(new THREE.Vector3(from.x, from.y + 1.2, from.z), color, 14, { speed: 6, size: 0.26, life: 0.45 });
    player.pos.set(dest.x, player.pos.y, dest.z);
    resolveCircle(player.pos, 0.55, player.pos.y, 0.55);
    player.vel.set(0, 0, 0);
    player.invuln = Math.max(player.invuln, ab.invuln || 0.5);
    fx.portal(player.pos, color, { radius: 2.5, dur: 0.65 });
    fx.ring(player.pos, { color, from: 0.5, to: ab.radius || 3.5, dur: 0.42, y: 0.15 });
    fx.flashSphere(new THREE.Vector3(player.pos.x, player.pos.y + 1.2, player.pos.z), color, (ab.radius || 3.5) * 0.55, 0.28, 0.6);
    fx.burst(new THREE.Vector3(player.pos.x, player.pos.y + 1.1, player.pos.z), color, 16, { speed: 7, size: 0.26, life: 0.4 });
    damageArea(player.pos, ab.radius || 3.5, dmg, { knock: 8, color, source: ab.name });
    cam.shake = Math.max(cam.shake, 0.35);
    playSfx('magic', 0.05);
    player.model.group.position.copy(player.pos);
    player.facing = Math.atan2(dir.x, dir.z);
    player.facingTarget = player.facing;
    player.model.group.rotation.set(0, player.facing, 0);
    return;
  }
  player.dash = {
    dir: dir.clone(), speed: dist / 0.26, time: 0.26, maxTime: 0.26, dmg, radius: ab.radius || 1.9,
    fx: ab.fx, color, hitSet: new Set(), trailT: 0, ability: true, name: ab.name, knock: 6, dodge: false,
  };
  player.invuln = Math.max(player.invuln, 0.35);
  player.facingTarget = Math.atan2(dir.x, dir.z);
  fx.burst(new THREE.Vector3(player.pos.x, player.pos.y + 1.1, player.pos.z), color, 10, { speed: 5, size: 0.24, life: 0.35 });
  playSfx('dash', 0.04);
  cam.shake = Math.max(cam.shake, 0.2);
}

function castLeap(ab, dmg) {
  const color = ab.color || player.hero.ui;
  const dir = horizontalAimDir(34);
  const maxDist = ab.distance || 12;
  let dist = maxDist;
  // Aimed leaps land on the targeted enemy instead of overshooting the whole fight.
  const tgt = getAimTarget(maxDist + 7);
  if (tgt) {
    const d0 = Math.hypot(tgt.pos.x - player.pos.x, tgt.pos.z - player.pos.z);
    dist = clamp(d0 + 1.2, 3.2, maxDist);
  }
  const dest = computeFreeSpot(player.pos, dir, dist, 0.9);
  const from = player.pos.clone();
  const dur = clamp(0.5 + dist * 0.014, 0.55, 0.85);
  player.leap = {
    from, dest, t: 0, dur, up: ab.up || 9, dmg, radius: ab.radius || 5,
    color, fx: ab.fx, name: ab.name, knock: ab.knock ?? 8, trailT: 0,
  };
  player.vy = 0;
  player.flying = false;
  player.onGround = false;
  player.facingTarget = Math.atan2(dir.x, dir.z);
  player.faceHold = 0.6;
  fx.ring(player.pos, { color, from: 0.5, to: 3.5, dur: 0.35 });
  fx.burst(new THREE.Vector3(player.pos.x, player.pos.y + 0.3, player.pos.z), color, 14, { speed: 6, up: 2, size: 0.26, life: 0.4 });
  playSfx('dash', 0.04);
}

function castWebZip(ab, dmg) {
  const color = ab.color || '#f2f7ff';
  let target = getAimTarget(ab.range || 20);
  if (!target) target = findNearestEnemy(player.pos, ab.range || 20);
  if (!target) {
    const dir = horizontalAimDir(20);
    player.dash = {
      dir: dir.clone(), speed: 12 / 0.24, time: 0.24, maxTime: 0.24, dmg: dmg * 0.6, radius: ab.radius || 2.7,
      fx: ab.fx, color, hitSet: new Set(), trailT: 0, ability: true, name: ab.name, knock: 6, dodge: false,
    };
    player.invuln = Math.max(player.invuln, 0.3);
    player.facingTarget = Math.atan2(dir.x, dir.z);
    player.faceHold = 0.4;
    playSfx('web', 0.04);
    return;
  }
  const from = new THREE.Vector3(player.pos.x, player.pos.y + 1.2, player.pos.z);
  const to = new THREE.Vector3(target.pos.x, target.pos.y + target.height * 0.6, target.pos.z);
  fx.beam(from, to, '#f2f7ff', 0.16, 0.35, { core: true });
  let dx = player.pos.x - target.pos.x, dz = player.pos.z - target.pos.z;
  const dl = Math.hypot(dx, dz) || 1;
  dx /= dl; dz /= dl;
  const destX = target.pos.x + dx * (target.radius + 1.35);
  const destZ = target.pos.z + dz * (target.radius + 1.35);
  player.pos.x = destX;
  player.pos.z = destZ;
  resolveCircle(player.pos, 0.55, player.pos.y, 0.55);
  player.vel.set(0, 0, 0);
  player.invuln = Math.max(player.invuln, 0.35);
  player.facingTarget = Math.atan2(target.pos.x - player.pos.x, target.pos.z - player.pos.z);
  player.faceHold = 0.45;
  fx.burst(to, color, 16, { speed: 7, size: 0.26, life: 0.45 });
  fx.ring(player.pos, { color, from: 0.5, to: ab.radius || 2.7, dur: 0.4, y: 0.15 });
  fx.slash(player.pos, player.facingTarget, color, { scale: 3.2, dur: 0.25 });
  damageArea(player.pos, ab.radius || 2.7, dmg, { knock: 8, color, source: ab.name });
  cam.shake = Math.max(cam.shake, 0.35);
  playSfx('web', 0.04);
  player.castAnim = 1;
}

function castSpin(ab, dmg) {
  const color = ab.color || player.hero.ui;
  player.spin = {
    time: ab.duration || 1.8, interval: ab.interval || 0.15, tickT: 0.04, radius: ab.radius || 5.2,
    tickDmg: ab.tickDmg || 12, color, fx: ab.fx, sfx: ab.fx === 'redroom' ? 'dash' : 'magic',
  };
  if (ab.heal) healPlayer(ab.heal);
  player.invuln = Math.max(player.invuln, ab.ult ? 0.9 : 0.45);
  fx.ring(player.pos, { color, from: 0.5, to: player.spin.radius, dur: 0.5, y: 0.3 });
  fx.pillar(player.pos, color, 10, 1.4, 0.5);
  fx.flashSphere(new THREE.Vector3(player.pos.x, player.pos.y + 1.2, player.pos.z), color, player.spin.radius * 0.45, 0.35, 0.55);
  fx.burst(new THREE.Vector3(player.pos.x, player.pos.y + 1.2, player.pos.z), color, 22, { speed: 9, size: 0.3, life: 0.5 });
  if (ab.ult) { fx.flash(color, 0.16, 280); cam.shake = Math.max(cam.shake, 0.65); }
  playSfx('dash', 0.05);
}

function castUltimate(ab, dmg) {
  const color = ab.color || player.hero.ui;
  const pos = new THREE.Vector3(player.pos.x, player.pos.y, player.pos.z);
  const r = ab.radius || 16;
  const fxName = ab.fx || '';
  player.invuln = Math.max(player.invuln, 1.1);
  player.faceHold = 0.6;
  const cy = new THREE.Vector3(pos.x, pos.y + 1.3 * heroScale(), pos.z);
  fx.pillar(pos, color, 15, 2.2, 0.6);
  fx.ring(pos, { color, from: 0.8, to: r, dur: 0.65, y: 0.16 });
  fx.ring(pos, { color: '#ffffff', from: 0.5, to: r * 0.7, dur: 0.5, y: 0.22 });
  fx.flashSphere(cy, color, r * 0.42, 0.4, 0.7);
  fx.burst(cy, color, 46, { speed: r * 2.1, up: 4, size: 0.38, life: 0.8 });
  cam.shake = Math.max(cam.shake, 1.0);
  cam.fovTarget = 72;
  schedule(0.5, () => { if (!player.flying) cam.fovTarget = 60; });

  if (fxName === 'houseparty') {
    for (let i = 0; i < 12; i++) {
      const a = (i / 12) * TAU + rand(-0.2, 0.2), rr = rand(2.5, r * 0.85);
      schedule(0.08 + i * 0.055, () => {
        if (!isPlaying()) return;
        const px = clamp(player.pos.x + Math.cos(a) * rr, -WORLD_HALF + 3, WORLD_HALF - 3);
        const pz = clamp(player.pos.z + Math.sin(a) * rr, -WORLD_HALF + 3, WORLD_HALF - 3);
        const p = new THREE.Vector3(px, 0.3, pz);
        fx.ring(p, { color: '#ffcf5a', from: 0.4, to: 4.2, dur: 0.4, y: 0.12 });
        fx.flashSphere(new THREE.Vector3(px, 1.2, pz), '#ffb347', 3.2, 0.3, 0.65);
        fx.burst(new THREE.Vector3(px, 1, pz), '#ffb347', 14, { speed: 9, up: 3, size: 0.3, life: 0.5 });
        fx.smooth(new THREE.Vector3(px, 0.6, pz), '#2c2f36', 3.4, 0.7);
        fx.pillar(new THREE.Vector3(px, 0, pz), '#ffb347', 18, 0.8, 0.35);
        playSfx('explosion', 0.08);
      });
    }
  } else if (fxName === 'assemble') {
    fx.ring(pos, { color: '#ffd66b', from: 2, to: r * 1.15, dur: 0.8, y: 0.3 });
    for (let i = 0; i < 8; i++) fx.slash(pos, (i / 8) * TAU, '#ffd66b', { scale: 4.5, dur: 0.4, tilt: 0.2 });
  } else if (fxName === 'worldbreaker') {
    for (let i = 0; i < 3; i++) {
      schedule(i * 0.16, () => {
        if (!isPlaying()) return;
        const p = player.pos.clone();
        fx.ring(p, { color: '#9dff6b', from: 0.8, to: r * (0.8 + i * 0.1), dur: 0.45, y: 0.14 });
        fx.burst(new THREE.Vector3(p.x, 1, p.z), '#9dff6b', 26, { speed: 12, up: 5, size: 0.34, life: 0.55 });
        fx.smooth(new THREE.Vector3(p.x, 0.5, p.z), '#3a3f44', 5, 0.8);
        cam.shake = Math.max(cam.shake, 0.8);
        playSfx('thunder', 0.08);
      });
    }
  } else if (fxName === 'realitywarp') {
    for (let i = 0; i < 5; i++) {
      schedule(i * 0.07, () => {
        if (isPlaying()) fx.ring(pos, { color: '#ff3c78', from: 1, to: r * (0.6 + i * 0.1), dur: 0.5, y: 0.4 + i * 0.5, tilt: rand(-0.3, 0.3) });
      });
    }
    for (let i = 0; i < 6; i++) {
      const a = (i / 6) * TAU;
      const p = new THREE.Vector3(pos.x + Math.cos(a) * r * 0.55, 1, pos.z + Math.sin(a) * r * 0.55);
      fx.lightning(new THREE.Vector3(p.x, 16, p.z), p, '#ff3c78', { dur: 0.4, width: 1.2 });
    }
  } else if (fxName === 'timeloop') {
    fx.ring(pos, { color: '#ffae42', from: 2, to: r, dur: 0.7, y: 0.5 });
    fx.portal(new THREE.Vector3(pos.x, pos.y + 1, pos.z), '#ffae42', { radius: 5.5, dur: 1.1 });
    for (const e of enemies) {
      if (e.dead || e.spawnT > 0 || horizDist(e.pos, pos) > r) continue;
      fx.lightning(new THREE.Vector3(e.pos.x, e.pos.y + 7, e.pos.z), new THREE.Vector3(e.pos.x, e.pos.y + 0.4, e.pos.z), '#ffae42', { dur: 0.4, width: 0.9 });
    }
  } else if (fxName === 'spiderstrike') {
    for (const e of enemies) {
      if (e.dead || e.spawnT > 0 || horizDist(e.pos, pos) > r) continue;
      const ep = new THREE.Vector3(e.pos.x, e.pos.y + e.height * 0.6, e.pos.z);
      fx.beam(cy, ep, '#f4f8ff', 0.22, 0.28, { core: true });
      fx.slash(e.pos, rand(0, TAU), '#ff5a5a', { scale: 3, dur: 0.25 });
    }
  } else if (fxName === 'binary') {
    for (let i = 0; i < 3; i++) {
      schedule(i * 0.09, () => {
        if (isPlaying()) fx.flashSphere(cy, i === 0 ? '#ffffff' : '#ffe17a', r * (0.35 + i * 0.1), 0.45, 0.55);
      });
    }
    fx.pillar(pos, '#ffe17a', 40, 3.2, 0.9);
  } else if (fxName === 'mindstone') {
    fx.pillar(pos, '#ffe066', 26, 2.4, 0.7);
    fx.lightning(new THREE.Vector3(pos.x, 30, pos.z), new THREE.Vector3(pos.x, 1, pos.z), '#ffe066', { dur: 0.6, width: 2.4, jag: 0.5, branches: 5 });
  }

  schedule(0.16, () => {
    if (!isPlaying()) return;
    const p = new THREE.Vector3(player.pos.x, player.pos.y, player.pos.z);
    damageArea(p, r, dmg, { knock: ab.knock ?? 14, stun: ab.stun, slow: ab.slow, color, source: ab.name, noCrit: true });
    fx.pop(new THREE.Vector3(p.x, p.y + 2.6, p.z), `${ab.short}!`, 'ult');
  });
  if (ab.heal) healPlayer(ab.heal);
}

function toggleFlight() {
  if (!isPlaying() || player.dead > 0) return;
  if (!player.hero.flight) {
    playSfx('deny', 0.2);
    if (state.time - (state.lastFlyHint || -10) > 2.5) {
      state.lastFlyHint = state.time;
      toast(`<b>${player.hero.name.toUpperCase()}</b><small>NO FLIGHT SUIT — USE MOBILITY POWERS</small>`, 'alert', 1400);
    }
    return;
  }
  if (player.leap) return;
  player.flying = !player.flying;
  if (player.flying) {
    player.onGround = false;
    player.vy = 2.6;
    player.pos.y = Math.max(player.pos.y, GROUND_Y + 0.9);
    const color = player.hero.glow || player.hero.ui;
    fx.ring(player.pos, { color, from: 0.5, to: 3.4, dur: 0.4, y: 0.25 });
    fx.pillar(player.pos, color, 6, 0.9, 0.45);
    cam.fovTarget = 68;
    playSfx('flight', 0.1);
  } else {
    player.vy = 0;
    cam.fovTarget = 60;
    fx.burst(player.pos, player.hero.glow || player.hero.ui, 10, { speed: 4, size: 0.22, life: 0.35 });
    playSfx('ui', 0.1);
  }
}

function tryJump() {
  if (!isPlaying() || player.dead > 0) return;
  if (player.flying || player.leap) return;
  if (!player.onGround) { player.jumpBuf = 0.14; return; }
  player.vy = 10.4;
  player.onGround = false;
  player.jumpBuf = 0;
  playSfx('dash', 0.08);
}

function tryDodge() {
  if (!isPlaying() || player.dead > 0) return;
  if (player.flying || player.leap || player.dash || player.spin) return;
  if (player.dodgeCd > 0) return;
  const wish = getInputWish(TMP_WISH);
  let dx, dz;
  if (wish.mag > 0.12) {
    const l = Math.hypot(wish.x, wish.z) || 1;
    dx = wish.x / l; dz = wish.z / l;
  } else {
    dx = -Math.sin(player.facing); dz = -Math.cos(player.facing);
  }
  player.dash = {
    dir: new THREE.Vector3(dx, 0, dz), speed: 23, time: 0.22, maxTime: 0.22, dmg: 0, radius: 0,
    fx: 'dodge', color: player.hero.ui, hitSet: new Set(), trailT: 0, ability: false, dodge: true, name: 'dodge',
  };
  player.dodgeCd = 0.85;
  player.invuln = Math.max(player.invuln, 0.34);
  playSfx('dash', 0.06);
  fx.burst(new THREE.Vector3(player.pos.x, player.pos.y + 1.0, player.pos.z), player.hero.ui, 8, { speed: 4, size: 0.2, life: 0.3 });
}

function hurtPlayer(amount, source) {
  if (!isPlaying() || player.dead > 0 || player.invuln > 0) return;
  const dmg = Math.max(1, Math.round(amount * (1 - Math.min(0.35, (player.level - 1) * 0.025))));
  player.hp -= dmg;
  player.lastHurtT = state.time;
  player.hurt = 1;
  player.invuln = 0.55;
  player.combo = 0;
  player.comboT = 0;
  cam.shake = Math.max(cam.shake, 0.45);
  fx.flash('#ff2a3c', 0.2, 210);
  fx.pop(new THREE.Vector3(player.pos.x, player.pos.y + 2.0 * heroScale(), player.pos.z), `-${dmg}`, 'hurt');
  playSfx('hurt', 0.1);
  if (player.hp <= 0) {
    player.hp = 0;
    playerDown();
  }
}

function playerDown() {
  player.dead = 1.9;
  player.spin = null;
  player.leap = null;
  player.dash = null;
  player.flying = false;
  cam.fovTarget = 60;
  const pos = new THREE.Vector3(player.pos.x, player.pos.y + 1.1, player.pos.z);
  fx.burst(pos, player.hero.ui, 34, { speed: 12, up: 4, size: 0.32, life: 0.75 });
  fx.ring(player.pos, { color: '#ff5563', from: 0.5, to: 6, dur: 0.6, y: 0.15 });
  fx.flashSphere(pos, '#ff5563', 3.2, 0.35, 0.65);
  fx.flash('#ff2a3c', 0.3, 320);
  cam.shake = Math.max(cam.shake, 0.9);
  if (player.model) player.model.group.visible = false;
  playSfx('explosion', 0.05);
  toast('<b>SUIT CRITICAL</b><small>EMERGENCY REDEPLOYMENT IN PROGRESS</small>', 'alert', 2000);
}

function respawnPlayer() {
  player.dead = 0;
  player.pos.set(0, GROUND_Y, 10);
  player.vel.set(0, 0, 0);
  player.vy = 0;
  player.flying = false;
  player.onGround = true;
  player.hp = player.maxHp;
  player.invuln = 2.6;
  player.combo = 0;
  player.comboT = 0;
  player.faceHold = 0;
  if (player.model) player.model.group.visible = true;
  cam.target.set(player.pos.x, player.pos.y + 1.6, player.pos.z);
  cam.fovTarget = 60;
  fx.pillar(player.pos, player.hero.ui, 8, 1.1, 0.55);
  fx.ring(player.pos, { color: player.hero.ui, from: 0.6, to: 4.5, dur: 0.6 });
  toast(`<b>${player.hero.name.toUpperCase()} REDEPLOYED</b><small>SUIT RESTORED · BACK IN THE FIGHT</small>`, 'hero', 2200);
  playSfx('deploy', 0.1);
}

function updatePlayerTimers(dt) {
  for (let i = 0; i < 3; i++) if (player.cooldowns[i] > 0) player.cooldowns[i] = Math.max(0, player.cooldowns[i] - dt);
  if (player.attackCd > 0) player.attackCd -= dt;
  if (player.dodgeCd > 0) player.dodgeCd -= dt;
  if (player.invuln > 0) player.invuln -= dt;
  if (player.faceHold > 0) player.faceHold -= dt;
  player.attackAnim = damp(player.attackAnim, 0, 11, dt);
  player.castAnim = damp(player.castAnim, 0, 9, dt);
  player.hurt = damp(player.hurt, 0, 7, dt);
  if (player.comboT > 0) {
    player.comboT -= dt;
    if (player.comboT <= 0) player.combo = 0;
  }
  if (player.dead <= 0 && player.hp < player.maxHp && state.time - (player.lastHurtT ?? -99) > 5) {
    player.hp = Math.min(player.maxHp, player.hp + 7 * dt);
  }
  updateTimers(dt);
  if (isPlaying()) {
    if (touch.attackHeld || keys.KeyJ) tryAttack();
  }
}

function updateDash(dt) {
  const d = player.dash;
  if (!d) return;
  d.time -= dt;
  player.pos.x += d.dir.x * d.speed * dt;
  player.pos.z += d.dir.z * d.speed * dt;
  resolveCircle(player.pos, 0.55, player.pos.y, 0.55);
  if (!player.flying) {
    const floor = supportAt(player.pos.x, player.pos.z, player.pos.y, 0.55);
    if (player.pos.y < floor) {
      player.pos.y = floor; player.vy = 0; player.onGround = true;
    } else if (player.pos.y > floor + 0.06) {
      player.vy -= 27 * dt;
      player.pos.y = Math.max(floor, player.pos.y + player.vy * dt);
      if (player.pos.y <= floor + 0.001) { player.pos.y = floor; player.vy = 0; player.onGround = true; }
    } else {
      player.pos.y = floor; player.vy = 0; player.onGround = true;
    }
  }
  d.trailT -= dt;
  if (d.trailT <= 0) {
    d.trailT = 0.032;
    fx.burst(new THREE.Vector3(player.pos.x, player.pos.y + 0.7 + rand(0, 0.8), player.pos.z), d.color, 2, {
      speed: 2.2, size: d.dodge ? 0.18 : 0.24, life: 0.3, grav: 1, up: 0.5, spread: 0.5,
    });
    if (d.ability && Math.random() < 0.65) {
      fx.slash(new THREE.Vector3(player.pos.x, player.pos.y, player.pos.z), player.facing + rand(-0.4, 0.4), d.color, {
        scale: (d.radius || 2) * 0.95, dur: 0.2, tilt: 0.15,
      });
    }
  }
  if (d.ability && d.radius > 0) {
    for (const e of enemies) {
      if (e.dead || e.spawnT > 0 || d.hitSet.has(e)) continue;
      if (horizDist(e.pos, player.pos) > d.radius + e.radius) continue;
      if (Math.abs(e.pos.y - player.pos.y) > 3.6 + e.height) continue;
      d.hitSet.add(e);
      fx.slash(new THREE.Vector3(e.pos.x, e.pos.y, e.pos.z), rand(0, TAU), d.color, { scale: 2.4, dur: 0.22 });
      damageEnemy(e, d.dmg, { knock: d.knock || 6, color: d.color, dir: d.dir, source: d.name });
    }
  }
  player.facing += angleDelta(player.facing, player.facingTarget) * Math.min(1, dt * 20);
  if (player.model) {
    player.model.group.position.copy(player.pos);
    player.model.group.rotation.set(0, player.facing, 0);
  }
  player.moveBlend = damp(player.moveBlend, 1, 16, dt);
  animateHero(player.model, dt, { move: 1, flying: player.flying, air: !player.onGround, attack: 0.5, cast: 0.4 });
  if (d.time <= 0) {
    player.dash = null;
    player.vel.set(d.dir.x * 4, 0, d.dir.z * 4);
  }
}

function updateLeap(dt) {
  const l = player.leap;
  if (!l) return;
  l.t += dt;
  const k = clamp(l.t / l.dur, 0, 1);
  const x = lerp(l.from.x, l.dest.x, k);
  const z = lerp(l.from.z, l.dest.z, k);
  const y = lerp(l.from.y, GROUND_Y, k) + 4 * l.up * k * (1 - k);
  player.pos.set(x, y, z);
  player.vy = 0;
  player.onGround = false;
  player.facing += angleDelta(player.facing, player.facingTarget) * Math.min(1, dt * 14);
  if (player.model) {
    player.model.group.position.copy(player.pos);
    player.model.group.rotation.set(0, player.facing, 0);
  }
  player.moveBlend = 1;
  animateHero(player.model, dt, { move: 0.4, air: true, cast: 0.7 });
  l.trailT -= dt;
  if (l.trailT <= 0) {
    l.trailT = 0.04;
    fx.burst(new THREE.Vector3(x, y + 0.5, z), l.color, 2, { speed: 2, size: 0.26, life: 0.35 });
  }
  if (l.t >= l.dur) {
    player.leap = null;
    player.pos.set(l.dest.x, GROUND_Y, l.dest.z);
    resolveCircle(player.pos, 0.55, GROUND_Y, 0.55);
    player.onGround = true;
    player.vy = 0;
    const p = new THREE.Vector3(player.pos.x, GROUND_Y, player.pos.z);
    fx.ring(p, { color: l.color, from: 0.8, to: l.radius, dur: 0.5, y: 0.14 });
    fx.ring(p, { color: '#ffffff', from: 0.4, to: l.radius * 0.65, dur: 0.36, y: 0.2 });
    fx.pillar(p, l.color, 9, 1.5, 0.45);
    fx.flashSphere(new THREE.Vector3(p.x, 1.2, p.z), l.color, l.radius * 0.6, 0.3, 0.65);
    fx.burst(new THREE.Vector3(p.x, 0.8, p.z), l.color, 26, { speed: l.radius * 2, up: 3, size: 0.32, life: 0.55 });
    fx.smooth(new THREE.Vector3(p.x, 0.5, p.z), '#3a3f44', l.radius * 0.8, 0.7);
    cam.shake = Math.max(cam.shake, 0.75);
    damageArea(p, l.radius, l.dmg, { knock: l.knock, color: l.color, source: l.name });
    playSfx('explosion', 0.05);
  }
}

function updatePlayer(dt) {
  const model = player.model;
  if (!model) return;
  if (player.dead > 0) {
    player.dead -= dt;
    cam.fovTarget = 60;
    if (player.dead <= 0) respawnPlayer();
    return;
  }
  if (player.leap) { updateLeap(dt); return; }
  if (player.dash) { updateDash(dt); return; }

  const hero = player.hero;
  const wish = getInputWish(TMP_WISH);
  const speedBase = hero.speed * (player.spin ? 0.72 : 1);
  if (wish.mag > 0.06 && (player.faceHold ?? 0) <= 0 && !player.spin) {
    player.facingTarget = Math.atan2(wish.x, wish.z);
  }

  if (player.flying) {
    const speed = speedBase * 1.65;
    player.vel.x = damp(player.vel.x, wish.x * speed, 7, dt);
    player.vel.z = damp(player.vel.z, wish.z * speed, 7, dt);
    let climb = 0;
    if (touch.jumpHeld) climb += 1;
    if (touch.dashHeld) climb -= 1;
    player.vy = damp(player.vy, climb * 8.8, 6, dt);
    player.pos.x += player.vel.x * dt;
    player.pos.z += player.vel.z * dt;
    player.pos.y += player.vy * dt;
    resolveCircle(player.pos, 0.55, player.pos.y, 0.55);
    const floor = supportAt(player.pos.x, player.pos.z, player.pos.y, 0.55);
    if (player.pos.y < floor + 1.0) { player.pos.y = floor + 1.0; if (player.vy < 0) player.vy = 0; }
    if (player.pos.y > 64) { player.pos.y = 64; player.vy = Math.min(0, player.vy); }
    player.onGround = false;
    cam.fovTarget = 66 + Math.min(6, Math.hypot(player.vel.x, player.vel.z) * 0.22);
    player.flightFxT = (player.flightFxT || 0) - dt;
    if (player.flightFxT <= 0) {
      player.flightFxT = 0.085;
      const c = hero.glow || hero.ui;
      fx.burst(new THREE.Vector3(player.pos.x, player.pos.y + 0.4, player.pos.z), c, 2, {
        speed: 2, up: -2.5, grav: 1, size: 0.15, life: 0.36, spread: 0.4,
      });
    }
  } else {
    player.vel.x = damp(player.vel.x, wish.x * speedBase, player.onGround ? 14 : 5, dt);
    player.vel.z = damp(player.vel.z, wish.z * speedBase, player.onGround ? 14 : 5, dt);
    player.pos.x += player.vel.x * dt;
    player.pos.z += player.vel.z * dt;
    player.vy -= 27 * dt;
    player.pos.y += player.vy * dt;
    resolveCircle(player.pos, 0.55, player.pos.y, 0.55);
    const floor = supportAt(player.pos.x, player.pos.z, Math.max(player.pos.y, GROUND_Y), 0.55);
    if (player.pos.y <= floor) {
      if (player.vy < -19) {
        fx.burst(new THREE.Vector3(player.pos.x, floor + 0.15, player.pos.z), '#c8d2e0', 10, { speed: 5, up: 1.5, size: 0.22, life: 0.4 });
        cam.shake = Math.max(cam.shake, 0.25);
        playSfx('punch', 0.1);
      }
      player.pos.y = floor;
      player.vy = 0;
      player.onGround = true;
    } else if (player.vy <= 0 && player.pos.y - floor < 0.1) {
      player.pos.y = floor; player.vy = 0; player.onGround = true;
    } else {
      player.onGround = false;
    }
    if ((player.jumpBuf ?? 0) > 0) {
      player.jumpBuf -= dt;
      if (player.onGround && !player.spin) {
        player.vy = 10.4;
        player.onGround = false;
        player.jumpBuf = 0;
        playSfx('dash', 0.08);
      }
    }
    cam.fovTarget = 60;
  }

  // Spin channel (Widow / Panther ultimates)
  if (player.spin) {
    const s = player.spin;
    s.time -= dt;
    s.tickT -= dt;
    if (s.tickT <= 0) {
      s.tickT = s.interval;
      const p = new THREE.Vector3(player.pos.x, player.pos.y, player.pos.z);
      fx.ring(p, { color: s.color, from: 0.5, to: s.radius, dur: 0.34, y: 0.35 + rand(0, 0.5) });
      for (let k = 0; k < 3; k++) {
        fx.slash(p, rand(0, TAU), s.color, { scale: s.radius * 0.72, dur: 0.22, tilt: 0.2, angle: rand(0, TAU) });
      }
      damageArea(p, s.radius, s.tickDmg * levelMul(), { knock: 4, color: s.color, source: 'spin', noCrit: true });
      playSfx(s.sfx || 'dash', 0.1);
    }
    if (s.time <= 0) {
      player.spin = null;
      fx.ring(new THREE.Vector3(player.pos.x, player.pos.y, player.pos.z), { color: s.color, from: s.radius * 0.5, to: s.radius * 1.25, dur: 0.4, y: 0.25 });
    }
  }

  player.facing += angleDelta(player.facing, player.facingTarget) * Math.min(1, dt * 14);
  model.group.position.copy(player.pos);
  model.group.rotation.set(0, player.facing, 0);
  const spdNow = Math.hypot(player.vel.x, player.vel.z);
  const targetBlend = player.flying ? clamp(0.35 + spdNow / Math.max(1, speedBase), 0, 1) : clamp(spdNow / Math.max(1, hero.speed), 0, 1.25);
  player.moveBlend = damp(player.moveBlend, targetBlend, 10, dt);
  animateHero(model, dt, {
    move: player.moveBlend,
    air: !player.onGround && !player.flying,
    flying: player.flying,
    hover: player.flying,
    attack: player.attackAnim,
    cast: player.castAnim,
    spin: player.spin ? 1 : 0,
    hit: player.hurt,
    thrust: player.flying ? clamp(Math.abs(player.vy) * 0.12 + wish.mag, 0, 1) : 0,
  });
}

// ---------------------------------------------------------------------------
// Camera
// ---------------------------------------------------------------------------
function updateCamera(dt) {
  const scale = heroScale();
  const targetY = player.pos.y + 1.55 * scale + (player.flying ? 0.2 : 0);
  cam.target.x = damp(cam.target.x, player.pos.x, 14, dt);
  cam.target.y = damp(cam.target.y, targetY, 8, dt);
  cam.target.z = damp(cam.target.z, player.pos.z, 14, dt);
  const cp = Math.cos(cam.pitch), sp = Math.sin(cam.pitch);
  const desired = TV.set(
    cam.target.x + Math.sin(cam.yaw) * cp * cam.dist,
    cam.target.y + sp * cam.dist,
    cam.target.z + Math.cos(cam.yaw) * cp * cam.dist,
  );
  const dx = desired.x - cam.target.x, dy = desired.y - cam.target.y, dz = desired.z - cam.target.z;
  const dl = Math.hypot(dx, dy, dz) || 1;
  TV2.set(dx / dl, dy / dl, dz / dl);
  const hitD = raycastWorld(cam.target, TV2, dl);
  const useD = Math.max(2.0, Math.min(dl, hitD - 0.35));
  desired.set(cam.target.x + TV2.x * useD, cam.target.y + TV2.y * useD, cam.target.z + TV2.z * useD);
  if (desired.y < 0.55) desired.y = 0.55;
  const k = 1 - Math.exp(-11 * dt);
  cam.pos.x += (desired.x - cam.pos.x) * k;
  cam.pos.y += (desired.y - cam.pos.y) * k;
  cam.pos.z += (desired.z - cam.pos.z) * k;
  cam.shake = damp(cam.shake, 0, 7, dt);
  let sx = 0, sy = 0, sz = 0;
  if (cam.shake > 0.002) {
    sx = (Math.random() - 0.5) * cam.shake * 0.6;
    sy = (Math.random() - 0.5) * cam.shake * 0.5;
    sz = (Math.random() - 0.5) * cam.shake * 0.4;
  }
  camera.position.set(cam.pos.x + sx, cam.pos.y + sy, cam.pos.z + sz);
  TV3.set(cam.target.x, cam.target.y + 0.12, cam.target.z);
  camera.lookAt(TV3);
  cam.fov = damp(cam.fov, cam.fovTarget, 5, dt);
  if (Math.abs(camera.fov - cam.fov) > 0.01) {
    camera.fov = cam.fov;
    camera.updateProjectionMatrix();
  }
  if (player.model) player.model.group.visible = player.dead <= 0;
}

function updateMenuCamera(dt, snap = false) {
  const t = state.menuT;
  const hs = player.model?.scale || 1;
  const a = 0.55 + Math.sin(t * 0.22) * 0.48;
  // Larger heroes (Hulk, Thor, Enforcer-sized bruisers) need more breathing room.
  const radius = 5.3 * Math.pow(hs, 0.95);
  TV3.set(player.pos.x, player.pos.y + 1.04 * hs, player.pos.z + 0.05);
  const px = TV3.x + Math.sin(a) * radius;
  const pz = TV3.z + Math.cos(a) * radius;
  const py = TV3.y + 0.8 * Math.pow(hs, 0.8) + Math.sin(t * 0.33) * 0.16;
  if (snap) cam.pos.set(px, py, pz);
  else {
    const k = 1 - Math.exp(-4.5 * dt);
    cam.pos.x += (px - cam.pos.x) * k;
    cam.pos.y += (py - cam.pos.y) * k;
    cam.pos.z += (pz - cam.pos.z) * k;
  }
  camera.position.copy(cam.pos);
  // On wide screens, frame the hero just right of center so the title copy stays clean.
  const shiftFrac = camera.aspect > 1.15 ? 0.2 : 0.06;
  const shift = shiftFrac * Math.tan((44 * Math.PI) / 360) * radius * camera.aspect;
  camera.lookAt(TV3.x - Math.cos(a) * shift, TV3.y + 0.08, TV3.z + Math.sin(a) * shift);
  cam.fov = damp(cam.fov, 44, 3, dt);
  if (Math.abs(camera.fov - cam.fov) > 0.01) {
    camera.fov = cam.fov;
    camera.updateProjectionMatrix();
  }
}

// ---------------------------------------------------------------------------
// HUD, objective text and minimap
// ---------------------------------------------------------------------------
function updateObjectiveHud() {
  const inc = state.incident;
  let title, desc, count, fillPct, distText;
  if (inc) {
    title = inc.title;
    desc = inc.desc;
    count = `${Math.min(inc.killed, inc.total)} / ${inc.total}`;
    fillPct = clamp((inc.killed / Math.max(1, inc.total)) * 100, 0, 100);
    distText = `${Math.round(Math.hypot(inc.x - player.pos.x, inc.z - player.pos.z))}m`;
  } else {
    const t = Math.max(0, state.nextIncidentT || 0);
    title = 'PATROL SECTOR';
    desc = 'Scanning for hostiles — new incident inbound';
    count = `${Math.ceil(t)}s`;
    fillPct = 100 - clamp((t / 7) * 100, 0, 100);
    distText = '--';
  }
  setElText(ui.objTitle, title);
  setElText(ui.objKicker, inc ? 'PRIORITY INCIDENT' : 'SECTOR SCAN');
  setElText(ui.objDesc, desc);
  setElText(ui.objCount, count);
  setElWidth(ui.objFill, fillPct);
  setElText(ui.objDist, distText);
  setElText(ui.cacheCount, `${player.caches} / ${world.caches.length}`);
  setElText(ui.scoreText, String(player.score).padStart(6, '0'));
  setElText(ui.locName, zoneAt(player.pos.x, player.pos.z));
}

function updateHud(dt) {
  const hc = state.hudCache;
  const hpRatio = clamp(player.hp / player.maxHp, 0, 1);
  setElWidth(ui.hpFill, hpRatio * 100);
  const low = hpRatio < 0.3;
  if (ui.hpFill && ui.hpFill.classList.contains('low') !== low) ui.hpFill.classList.toggle('low', low);
  setElText(ui.hpText, String(Math.max(0, Math.ceil(player.hp))));
  setElText(ui.lvlText, `LV ${player.level}`);
  setElWidth(ui.xpFill, clamp(player.xp / player.xpNeed, 0, 1) * 100);

  for (let i = 0; i < 3; i++) {
    const btn = ui.abBtns[i], ab = player.hero.abilities[i], cd = player.cooldowns[i] || 0;
    const num = ui.cdNums[i];
    if (!btn || !ab) continue;
    const cooling = cd > 0.02;
    if (btn.classList.contains('cooling') !== cooling) btn.classList.toggle('cooling', cooling);
    if (cooling) {
      const p = clamp(cd / ab.cd, 0, 1).toFixed(3);
      if (hc['cdp' + i] !== p) { hc['cdp' + i] = p; btn.style.setProperty('--p', p); }
      const txt = cd > 1 ? String(Math.ceil(cd)) : cd.toFixed(1);
      if (num && hc['cdt' + i] !== txt) { hc['cdt' + i] = txt; num.textContent = txt; }
    } else if (hc['cdt' + i] !== '') {
      hc['cdt' + i] = '';
      if (num) num.textContent = '';
    }
  }
  const ultReady = player.ult >= 100;
  if (ui.btnUlt && ui.btnUlt.classList.contains('ready') !== ultReady) ui.btnUlt.classList.toggle('ready', ultReady);
  setElText(ui.ultPct, ultReady ? '100%' : `${Math.floor(player.ult)}%`);

  const flying = player.flying && !!player.hero.flight;
  if (ui.flightBtn && ui.flightBtn.classList.contains('active') !== flying) ui.flightBtn.classList.toggle('active', flying);
  if (ui.flightReadout) {
    const hidden = !player.flying;
    if (ui.flightReadout.classList.contains('hidden') !== hidden) ui.flightReadout.classList.toggle('hidden', hidden);
  }
  setElText(ui.jumpLabel, player.flying ? 'ASCEND' : 'JUMP');
  setElText(ui.dashLabel, player.flying ? 'DESCEND' : 'DASH');

  const showCombo = player.combo >= 2 && player.comboT > 0;
  if (ui.combo) {
    if (ui.combo.classList.contains('show') !== showCombo) {
      ui.combo.classList.toggle('show', showCombo);
      placeToasts();
    }
    if (showCombo) {
      setElText(ui.comboNum, String(player.combo));
      if (state.lastComboPop !== player.combo) {
        state.lastComboPop = player.combo;
        ui.combo.classList.remove('pop');
        void ui.combo.offsetWidth;
        ui.combo.classList.add('pop');
      }
    }
  }

  let near = 0, danger = 0;
  for (const e of enemies) {
    if (e.dead || e.spawnT > 0) continue;
    const d = Math.hypot(e.pos.x - player.pos.x, e.pos.z - player.pos.z);
    if (d < 26) near++;
    if (d < 14) danger++;
  }
  const lvl = danger > 0 ? clamp(danger, 1, 3) : (near > 0 ? 1 : 0);
  if (ui.threat) {
    const show = lvl > 0;
    if (ui.threat.classList.contains('show') !== show) ui.threat.classList.toggle('show', show);
    ui.threatSpans.forEach((sp, i) => {
      const hot = i < lvl;
      if (sp.classList.contains('hot') !== hot) sp.classList.toggle('hot', hot);
    });
  }

  state.hudT = (state.hudT || 0) - dt;
  if (state.hudT <= 0) {
    state.hudT = 0.12;
    updateObjectiveHud();
    drawMinimap();
  }
}

function drawMinimap() {
  const ctx = mmCtx;
  if (!ctx || !ui.minimap) return;
  const W = ui.minimap.width, H = ui.minimap.height;
  const cx = W / 2, cy = H / 2, R = W / 2 - 4;
  const scale = R / (WORLD_HALF + 8);
  const t = state.time;
  ctx.clearRect(0, 0, W, H);
  ctx.save();
  ctx.beginPath(); ctx.arc(cx, cy, R, 0, TAU); ctx.clip();
  const bg = ctx.createRadialGradient(cx, cy, 20, cx, cy, R);
  bg.addColorStop(0, '#142644');
  bg.addColorStop(1, '#071226');
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, W, H);

  // City blocks
  ctx.fillStyle = 'rgba(84, 118, 178, 0.2)';
  for (let gx = -210; gx <= 210; gx += 60) {
    for (let gz = -210; gz <= 210; gz += 60) {
      if (Math.abs(gx) === 30 && Math.abs(gz) === 30) continue;
      ctx.fillRect(cx + (gx - 23) * scale, cy + (gz - 23) * scale, 46 * scale, 46 * scale);
    }
  }
  // Central plaza
  ctx.fillStyle = 'rgba(92, 138, 206, 0.26)';
  ctx.fillRect(cx - 30 * scale, cy - 30 * scale, 60 * scale, 60 * scale);
  // Building footprints
  for (const f of world.footprints) {
    ctx.fillStyle = f.special ? 'rgba(255, 205, 95, 0.62)' : 'rgba(130, 162, 220, 0.55)';
    ctx.fillRect(cx + (f.x - f.w / 2) * scale, cy + (f.z - f.d / 2) * scale, Math.max(1.6, f.w * scale), Math.max(1.6, f.d * scale));
  }
  ctx.strokeStyle = 'rgba(150, 190, 255, 0.25)';
  ctx.lineWidth = 2;
  ctx.strokeRect(cx - WORLD_HALF * scale, cy - WORLD_HALF * scale, WORLD_HALF * 2 * scale, WORLD_HALF * 2 * scale);

  // Caches
  for (const c of world.caches) {
    if (c.collected) continue;
    const x = cx + c.x * scale, y = cy + c.z * scale;
    ctx.globalAlpha = 0.7 + 0.3 * Math.sin(t * 4 + c.seed);
    ctx.fillStyle = '#ffd66b';
    ctx.beginPath(); ctx.arc(x, y, 4.4, 0, TAU); ctx.fill();
    ctx.globalAlpha = 1;
  }

  // Incident marker
  if (state.incident) {
    const inc = state.incident;
    const x = cx + inc.x * scale, y = cy + inc.z * scale;
    const px = cx + player.pos.x * scale, py = cy + player.pos.z * scale;
    ctx.strokeStyle = 'rgba(255, 85, 99, 0.4)';
    ctx.lineWidth = 2.5;
    ctx.setLineDash([6, 6]);
    ctx.beginPath(); ctx.moveTo(px, py); ctx.lineTo(x, y); ctx.stroke();
    ctx.setLineDash([]);
    const pr = 10 + Math.sin(t * 4) * 3;
    ctx.strokeStyle = '#ff5563';
    ctx.lineWidth = 3.5;
    ctx.beginPath(); ctx.arc(x, y, pr, 0, TAU); ctx.stroke();
    ctx.fillStyle = '#ff5563';
    ctx.beginPath(); ctx.arc(x, y, 4.2, 0, TAU); ctx.fill();
  }

  // Enemies
  for (const e of enemies) {
    if (e.dead || e.spawnT > 0) continue;
    const x = cx + e.pos.x * scale, y = cy + e.pos.z * scale;
    ctx.fillStyle = e.elite ? '#ffb03a' : '#ff4b58';
    ctx.beginPath(); ctx.arc(x, y, e.elite ? 5 : 3.3, 0, TAU); ctx.fill();
  }

  // Player arrow + camera cone
  const px = cx + player.pos.x * scale, py = cy + player.pos.z * scale;
  const fwd = camForward(TV3);
  ctx.save();
  ctx.translate(px, py);
  ctx.rotate(Math.atan2(fwd.x, -fwd.z));
  ctx.fillStyle = 'rgba(160, 220, 255, 0.16)';
  ctx.beginPath();
  ctx.moveTo(0, 0);
  ctx.arc(0, 0, 36, -Math.PI / 2 - 0.58, -Math.PI / 2 + 0.58);
  ctx.closePath();
  ctx.fill();
  ctx.restore();
  ctx.save();
  ctx.translate(px, py);
  ctx.rotate(Math.atan2(Math.sin(player.facing), -Math.cos(player.facing)));
  ctx.fillStyle = player.hero.ui;
  ctx.strokeStyle = '#ffffff';
  ctx.lineWidth = 2.2;
  ctx.beginPath();
  ctx.moveTo(0, -9);
  ctx.lineTo(6, 6.5);
  ctx.lineTo(0, 3);
  ctx.lineTo(-6, 6.5);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();
  ctx.restore();

  ctx.restore();
  ctx.strokeStyle = 'rgba(255, 255, 255, 0.16)';
  ctx.lineWidth = 3;
  ctx.beginPath(); ctx.arc(cx, cy, R - 1.5, 0, TAU); ctx.stroke();
}

function initObjectiveMarker() {
  objectiveMarker = new THREE.Group();
  const beamMat = new THREE.MeshBasicMaterial({
    color: 0xff5a5a, transparent: true, opacity: 0.24, blending: THREE.AdditiveBlending,
    depthWrite: false, side: THREE.DoubleSide, toneMapped: false, fog: false,
  });
  const beam = new THREE.Mesh(GEO.markerBeam, beamMat);
  beam.position.y = 13;
  objectiveMarker.add(beam);
  markerBeamMat = beamMat;
  const ringMat = new THREE.MeshBasicMaterial({
    color: 0xff6a5a, transparent: true, opacity: 0.85, blending: THREE.AdditiveBlending,
    depthWrite: false, side: THREE.DoubleSide, toneMapped: false, fog: false,
  });
  markerRing = new THREE.Mesh(GEO.ring, ringMat);
  markerRing.scale.setScalar(8.5);
  markerRing.position.y = 0.12;
  objectiveMarker.add(markerRing);
  markerRingMat = ringMat;
  objectiveMarker.visible = false;
  scene.add(objectiveMarker);
}

function updateObjectiveMarker() {
  if (!objectiveMarker) return;
  if (state.incident) {
    objectiveMarker.visible = true;
    objectiveMarker.position.set(state.incident.x, 0.02, state.incident.z);
    const pulse = 1 + Math.sin(state.time * 3.2) * 0.12;
    markerRing.scale.setScalar(8.5 * pulse);
    markerRing.rotation.y = state.time * 0.6;
    markerBeamMat.opacity = 0.16 + 0.08 * (0.5 + 0.5 * Math.sin(state.time * 4));
  } else if (objectiveMarker.visible) {
    objectiveMarker.visible = false;
  }
}

// ---------------------------------------------------------------------------
// Incidents, ambient squads and caches
// ---------------------------------------------------------------------------
function startIncident() {
  if (state.incident) return;
  if (enemies.length > 14) { state.nextIncidentT = 2.5; return; }
  const def = INCIDENTS[state.incidentCursor % INCIDENTS.length];
  state.incidentCursor++;
  const inc = {
    id: state.incidentCursor, title: def.title, desc: def.desc, x: def.x, z: def.z,
    total: def.enemyCount, killed: 0, done: false,
  };
  state.incident = inc;
  const pool = ['hydra', 'ultron', 'chitauri', 'merc'];
  const eliteCount = def.enemyCount >= 7 ? 1 : 0;
  for (let i = 0; i < def.enemyCount; i++) {
    const kind = i >= def.enemyCount - eliteCount ? 'enforcer' : pick(pool);
    const a = rand(0, TAU), r = rand(i === 0 ? 2.5 : 4.5, 11);
    const spot = findFreeGround(inc.x + Math.cos(a) * r, inc.z + Math.sin(a) * r, 2, 12, 5);
    spawnEnemy(kind, spot.x, spot.z, { incident: inc, spawnT: 0.45 + rand(0, 0.75) });
  }
  const mp = new THREE.Vector3(inc.x, GROUND_Y, inc.z);
  fx.ring(mp, { color: '#ff5563', from: 2, to: 13, dur: 0.9, y: 0.12 });
  fx.pillar(mp, '#ff5563', 28, 1.4, 0.9);
  toast(`<b>${inc.title}</b><small>${inc.desc.toUpperCase()} · ${inc.total} HOSTILES</small>`, 'alert', 3600);
  playSfx('rescue', 0.2);
  cam.shake = Math.max(cam.shake, 0.25);
  updateObjectiveHud();
  placeToasts();
}

function completeIncident() {
  const inc = state.incident;
  if (!inc) return;
  inc.done = true;
  const bonus = 800 + inc.total * 90;
  player.score += bonus;
  addUlt(16);
  healPlayer(20);
  gainXP(70 + inc.total * 12);
  toast(`<b>INCIDENT CLEARED</b><small>${inc.title} · +${bonus} PTS BONUS</small>`, 'good', 3400);
  playSfx('clear', 0.1);
  fx.ring(new THREE.Vector3(player.pos.x, GROUND_Y, player.pos.z), { color: '#67e8a0', from: 1, to: 9, dur: 0.7, y: 0.14 });
  fx.pillar(player.pos, '#67e8a0', 14, 1.5, 0.6);
  state.incident = null;
  state.nextIncidentT = 7;
  updateObjectiveHud();
}

function spawnAmbientSquad() {
  const count = randInt(2, 3);
  const base = rand(0, TAU);
  const pool = ['hydra', 'merc', 'chitauri', 'drone'];
  for (let i = 0; i < count; i++) {
    if (enemies.length >= 16) break;
    const a = base + (i / count) * 1.5 + rand(-0.3, 0.3);
    const dist = rand(24, 36);
    const gx = clamp(player.pos.x + Math.cos(a) * dist, -WORLD_HALF + 4, WORLD_HALF - 4);
    const gz = clamp(player.pos.z + Math.sin(a) * dist, -WORLD_HALF + 4, WORLD_HALF - 4);
    const spot = findFreeGround(gx, gz, 0, 7);
    if (horizDist(spot, player.pos) < 14) continue;
    spawnEnemy(pick(pool), spot.x, spot.z, { spawnT: rand(0.5, 1.1) });
  }
}

function updateIncidents(dt) {
  if (!state.incident) {
    state.nextIncidentT -= dt;
    if (state.nextIncidentT <= 0) startIncident();
  }
  state.nextSpawnDelay -= dt;
  if (state.nextSpawnDelay <= 0) {
    state.nextSpawnDelay = 17 + rand(0, 8);
    let ambient = 0;
    for (const e of enemies) if (!e.dead && !e.incident) ambient++;
    if (ambient < 3 && enemies.length < 15) spawnAmbientSquad();
  }
}

function collectCache(c) {
  if (c.collected) return;
  c.collected = true;
  c.group.visible = false;
  player.caches++;
  player.score += 300;
  addUlt(8);
  healPlayer(12);
  gainXP(40);
  playSfx('pickup', 0.05);
  const p = new THREE.Vector3(c.x, GROUND_Y + 1.2, c.z);
  fx.burst(p, '#ffd66b', 18, { speed: 7, up: 3, size: 0.28, life: 0.6 });
  fx.ring(new THREE.Vector3(c.x, GROUND_Y, c.z), { color: '#ffd66b', from: 0.5, to: 3.6, dur: 0.5, y: 0.1 });
  fx.pillar(new THREE.Vector3(c.x, GROUND_Y, c.z), '#ffd66b', 7, 0.7, 0.5);
  const total = world.caches.length;
  if (player.caches >= total) {
    state.allCaches = true;
    player.score += 5000;
    gainXP(300);
    healPlayer(player.maxHp);
    fx.flash('#ffd66b', 0.28, 400);
    toast(`<b>ALL ${total} TECH CACHES RECOVERED</b><small>STARK PROTOCOL COMPLETE · +5000 PTS</small>`, 'good', 4200);
    playSfx('levelup');
  } else {
    toast(`<b>TECH CACHE ${player.caches} / ${total}</b><small>+300 PTS · +40 XP · SUIT PATCHED</small>`, '', 2000);
  }
  updateObjectiveHud();
}

function updateCaches() {
  if (player.dead > 0) return;
  const px = player.pos.x, py = player.pos.y, pz = player.pos.z;
  for (const c of world.caches) {
    if (c.collected) continue;
    if (Math.abs(c.x - px) > 2.3 || Math.abs(c.z - pz) > 2.3) continue;
    if (Math.hypot(c.x - px, c.z - pz) < 2.15 && Math.abs(py - GROUND_Y) < 3.4) collectCache(c);
  }
}

// ---------------------------------------------------------------------------
// Game loop, loader, init
// ---------------------------------------------------------------------------
function updatePlaying(dt) {
  updatePlayerTimers(dt);
  updatePlayer(dt);
  updateProjectiles(dt);
  updateEnemies(dt);
  updateIncidents(dt);
  updateCaches();
  updateObjectiveMarker();
  updateCamera(dt);
  fx.update(dt);
  world.update(dt, camera.position, player.pos);
  updateHud(dt);
}

let loaderT = 0;
let loaderDone = false;
function updateLoader(dt) {
  if (loaderDone) return;
  loaderT += dt;
  const pct = clamp(loaderT / 1.6, 0, 1);
  if (ui.loaderFill) ui.loaderFill.style.width = `${Math.round(easeOutCubic(pct) * 100)}%`;
  let sub = 'INITIALIZING NEW YORK…';
  if (pct > 1) sub = 'AVENGERS ASSEMBLE';
  else if (pct > 0.85) sub = 'AVENGERS ASSEMBLE';
  else if (pct > 0.6) sub = 'SYNCING CITY GRID…';
  else if (pct > 0.3) sub = 'CALIBRATING HERO SUITS…';
  setElText(ui.loaderSub, sub);
  if (pct >= 1) {
    loaderDone = true;
    state.loadDone = true;
    ui.loader?.classList.add('done');
    setTimeout(() => { if (ui.loader) ui.loader.style.display = 'none'; }, 700);
  }
}

let lastFrameT = performance.now();
function frame(now) {
  requestAnimationFrame(frame);
  let dt = (now - lastFrameT) / 1000;
  lastFrameT = now;
  if (!(dt > 0)) dt = 0.016;
  updateLoader(dt);
  const rawDt = Math.min(dt, 0.05);
  if (state.mode === 'playing' && !state.rosterOpen) {
    state.time += rawDt;
    updatePlaying(rawDt);
  } else if (state.mode === 'menu') {
    state.menuT += rawDt;
    animateHero(player.model, rawDt, { move: 0 });
    updateMenuCamera(rawDt, false);
    world.update(rawDt, camera.position, player.pos);
    fx.update(rawDt);
  } else {
    world.update(rawDt * 0.35, camera.position, player.pos);
  }
  renderer.render(scene, camera);
}

function onResize() {
  const w = window.innerWidth, h = window.innerHeight;
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  renderer.setSize(w, h);
  camera.aspect = w / h;
  camera.updateProjectionMatrix();
  placeToasts();
}

function init() {
  try { if (localStorage.getItem('avengers_world_muted') === '1') sfx.setMuted(true); } catch { /* ignore */ }
  initObjectiveMarker();
  buildRosterUI();
  updateSoundUI();
  bindInputs();
  updateRosterUI();
  updateMenuPreview();
  enterMenu();
  updateObjectiveHud();
  window.addEventListener('resize', onResize);
  document.addEventListener('visibilitychange', () => { lastFrameT = performance.now(); });
  if (document.fonts?.ready) {
    document.fonts.ready.then(() => {
      try { world.refreshBillboards(); } catch { /* ignore */ }
    });
  }
  requestAnimationFrame((t) => { lastFrameT = t; requestAnimationFrame(frame); });
}

if (new URLSearchParams(location.search).has('debug')) {
  window.__avengers = {
    state, player, enemies, projectiles, cam, world,
    startGame, resetRun, switchHero, spawnEnemy, spawnAmbientSquad, startIncident, clearEnemies,
    tryAbility, tryAttack, toggleFlight, tryJump, tryDodge, hurtPlayer, addUlt, damageEnemy, killEnemy,
    collectCache, gainXP, openRoster, closeRoster, deployFromRoster, pauseGame, resumeGame, quitToTitle,
    HERO_ORDER, HEROES,
  };
}

init();

