import * as THREE from 'three';

export const TAU = Math.PI * 2;
export const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
export const lerp = (a, b, t) => a + (b - a) * t;
export const damp = (cur, target, lambda, dt) => lerp(cur, target, 1 - Math.exp(-lambda * dt));
export const rand = (a = 1, b) => (b === undefined ? Math.random() * a : a + Math.random() * (b - a));
export const randInt = (a, b) => Math.floor(rand(a, b + 1));
export const pick = (arr) => arr[Math.floor(Math.random() * arr.length)];
export const easeOutCubic = (t) => 1 - Math.pow(1 - t, 3);
export const easeOutQuart = (t) => 1 - Math.pow(1 - t, 4);
export const easeInCubic = (t) => t * t * t;
export const smooth = (t) => t * t * (3 - 2 * t);
export const angleDelta = (a, b) => {
  let d = (b - a) % TAU;
  if (d > Math.PI) d -= TAU;
  if (d < -Math.PI) d += TAU;
  return d;
};

// ---------------------------------------------------------------------------
// Shared textures
// ---------------------------------------------------------------------------
function makeGlowTexture() {
  const c = document.createElement('canvas');
  c.width = c.height = 128;
  const g = c.getContext('2d');
  const grad = g.createRadialGradient(64, 64, 0, 64, 64, 64);
  grad.addColorStop(0, 'rgba(255,255,255,1)');
  grad.addColorStop(0.22, 'rgba(255,255,255,0.9)');
  grad.addColorStop(0.5, 'rgba(255,255,255,0.32)');
  grad.addColorStop(1, 'rgba(255,255,255,0)');
  g.fillStyle = grad;
  g.fillRect(0, 0, 128, 128);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
}

function makeSmokeTexture() {
  const c = document.createElement('canvas');
  c.width = c.height = 128;
  const g = c.getContext('2d');
  for (let i = 0; i < 10; i++) {
    const x = 34 + Math.random() * 60, y = 34 + Math.random() * 60, r = 22 + Math.random() * 26;
    const grad = g.createRadialGradient(x, y, 0, x, y, r);
    grad.addColorStop(0, 'rgba(255,255,255,0.24)');
    grad.addColorStop(1, 'rgba(255,255,255,0)');
    g.fillStyle = grad;
    g.fillRect(0, 0, 128, 128);
  }
  const t = new THREE.CanvasTexture(c);
  return t;
}

export const GLOW_TEX = makeGlowTexture();
export const SMOKE_TEX = makeSmokeTexture();

export function makeGlowSprite(color = '#ffffff', scale = 1, opacity = 1) {
  const mat = new THREE.SpriteMaterial({
    map: GLOW_TEX, color, transparent: true, opacity,
    blending: THREE.AdditiveBlending, depthWrite: false, toneMapped: false, fog: false,
  });
  const s = new THREE.Sprite(mat);
  s.scale.setScalar(scale);
  return s;
}

// ---------------------------------------------------------------------------
// FX manager
// ---------------------------------------------------------------------------
export class FX {
  constructor(scene, camera) {
    this.scene = scene;
    this.camera = camera;
    this.items = [];
    this.dummy = new THREE.Object3D();
    this.tmpColor = new THREE.Color();

    // Instanced spark particles
    this.maxParticles = 520;
    this.parts = [];
    for (let i = 0; i < this.maxParticles; i++) {
      this.parts.push({ active: false, pos: new THREE.Vector3(), vel: new THREE.Vector3(), life: 0, max: 1, size: 0.2, grav: 10, drag: 0.9, color: new THREE.Color() });
    }
    this.partCursor = 0;
    const geo = new THREE.OctahedronGeometry(0.5, 0);
    const mat = new THREE.MeshBasicMaterial({
      color: 0xffffff, transparent: true, opacity: 1, blending: THREE.AdditiveBlending,
      depthWrite: false, toneMapped: false,
    });
    this.partMesh = new THREE.InstancedMesh(geo, mat, this.maxParticles);
    this.partMesh.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
    this.partMesh.frustumCulled = false;
    for (let i = 0; i < this.maxParticles; i++) {
      this.partMesh.setColorAt(i, this.tmpColor.setRGB(0, 0, 0));
      this.dummy.position.set(0, -999, 0);
      this.dummy.scale.setScalar(0.0001);
      this.dummy.updateMatrix();
      this.partMesh.setMatrixAt(i, this.dummy.matrix);
    }
    this.partMesh.instanceColor.needsUpdate = true;
    scene.add(this.partMesh);

    // Shared geometries
    this.ringGeo = new THREE.RingGeometry(0.8, 1.0, 56, 1);
    this.ringGeo.rotateX(-Math.PI / 2);
    this.slashGeo = new THREE.RingGeometry(0.55, 1.0, 28, 1, -0.85, 1.7);
    this.slashGeo.rotateX(-Math.PI / 2);
    this.sphereGeo = new THREE.SphereGeometry(1, 18, 12);
    this.planeGeo = new THREE.PlaneGeometry(1, 1);
    this.cylGeo = new THREE.CylinderGeometry(1, 1, 1, 10, 1, true);
    this.lineGeo = new THREE.BufferGeometry();

    this.popupLayer = document.getElementById('dmg-layer');
    this.flashEl = document.getElementById('flash');
    this.popCount = 0;
  }

  // ---- particles ----
  burst(pos, color = '#ffffff', count = 16, opts = {}) {
    const { speed = 9, up = 3, grav = 14, size = 0.26, life = 0.6, spread = 1, dir = null, drag = 0.9, bright = 1.6 } = opts;
    const c = this.tmpColor.set(color).multiplyScalar(bright);
    for (let i = 0; i < count; i++) {
      const p = this.parts[this.partCursor];
      this.partCursor = (this.partCursor + 1) % this.maxParticles;
      p.active = true;
      p.pos.copy(pos); p.pos.x += rand(-0.3, 0.3) * spread; p.pos.y += rand(-0.1, 0.3) * spread; p.pos.z += rand(-0.3, 0.3) * spread;
      const a = rand(0, TAU), r = Math.pow(Math.random(), 0.6);
      p.vel.set(Math.cos(a) * r * speed * spread, rand(0.25, 1) * speed * 0.65 + up, Math.sin(a) * r * speed * spread);
      if (dir) { p.vel.x += dir.x * speed; p.vel.z += dir.z * speed; }
      p.life = p.max = life * rand(0.55, 1.25);
      p.size = size * rand(0.55, 1.35);
      p.grav = grav; p.drag = drag;
      p.color.copy(c);
    }
  }

  ring(pos, opts = {}) {
    const { color = '#ffcf5a', from = 0.6, to = 5, dur = 0.45, thickness = 1, y = 0.09, opacity = 1, tilt = 0, delay = 0, bright = 1.8 } = opts;
    const mat = new THREE.MeshBasicMaterial({
      color: new THREE.Color(color).multiplyScalar(bright), transparent: true, opacity: 0,
      blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide, toneMapped: false, fog: false,
    });
    const mesh = new THREE.Mesh(this.ringGeo, mat);
    mesh.position.copy(pos); mesh.position.y += y;
    mesh.rotation.x = tilt;
    mesh.visible = delay <= 0;
    this.scene.add(mesh);
    this.items.push({
      obj: mesh, t: -delay, dur,
      update: (k) => {
        if (k <= 0) { mesh.visible = false; return; }
        const e = easeOutCubic(k);
        const r = lerp(from, to, e);
        mesh.scale.set(r, 1, r);
        mat.opacity = (1 - k) * opacity;
        mat.color.set(color).multiplyScalar(bright);
      },
      cleanup: () => { mat.dispose(); },
    });
  }

  flashSphere(pos, color = '#ffffff', radius = 2.5, dur = 0.28, opacity = 0.7) {
    const mat = new THREE.MeshBasicMaterial({
      color: new THREE.Color(color).multiplyScalar(1.5), transparent: true, opacity,
      blending: THREE.AdditiveBlending, depthWrite: false, toneMapped: false, fog: false,
    });
    const mesh = new THREE.Mesh(this.sphereGeo, mat);
    mesh.position.copy(pos);
    mesh.scale.setScalar(radius * 0.5);
    this.scene.add(mesh);
    this.items.push({
      obj: mesh, t: 0, dur,
      update: (k) => {
        mesh.scale.setScalar(lerp(radius * 0.45, radius, easeOutCubic(k)));
        mat.opacity = (1 - k) * opacity;
      },
      cleanup: () => mat.dispose(),
    });
  }

  pillar(pos, color = '#ffffff', height = 6, radius = 0.8, dur = 0.5, delay = 0) {
    const mat = new THREE.MeshBasicMaterial({
      color: new THREE.Color(color).multiplyScalar(1.4), transparent: true, opacity: 0,
      blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide, toneMapped: false, fog: false,
    });
    const geo = new THREE.CylinderGeometry(radius * 0.65, radius, height, 14, 1, true);
    const mesh = new THREE.Mesh(geo, mat);
    mesh.position.copy(pos); mesh.position.y += height * 0.5;
    this.scene.add(mesh);
    let spun = 0;
    this.items.push({
      obj: mesh, t: -delay, dur,
      update: (k, dt) => {
        if (k <= 0) return;
        spun += dt * 4;
        mesh.rotation.y = spun;
        const s = 0.65 + 0.35 * easeOutCubic(Math.min(1, k * 2.5));
        mesh.scale.set(s, 1, s);
        mat.opacity = Math.sin(Math.min(1, k) * Math.PI) * 0.55;
      },
      cleanup: () => { mat.dispose(); geo.dispose(); },
    });
  }

  beam(a, b, color = '#ffffff', width = 0.5, dur = 0.28, opts = {}) {
    const { core = true, opacity = 1, glow = 1.6 } = opts;
    const start = new THREE.Vector3().copy(a);
    const end = new THREE.Vector3().copy(b);
    const dir = new THREE.Vector3().subVectors(end, start);
    const len = dir.length();
    if (len < 0.01) return;
    const mid = new THREE.Vector3().addVectors(start, end).multiplyScalar(0.5);
    const q = new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), dir.clone().normalize());
    const group = new THREE.Group();

    const outerMat = new THREE.MeshBasicMaterial({ color: new THREE.Color(color).multiplyScalar(glow), transparent: true, opacity, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide, toneMapped: false, fog: false });
    const outer = new THREE.Mesh(this.cylGeo, outerMat);
    outer.position.copy(mid); outer.quaternion.copy(q); outer.scale.set(width * 0.5, len, width * 0.5);
    group.add(outer);
    let coreMat = null;
    if (core) {
      coreMat = new THREE.MeshBasicMaterial({ color: new THREE.Color('#ffffff').multiplyScalar(2.0), transparent: true, opacity, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide, toneMapped: false, fog: false });
      const inner = new THREE.Mesh(this.cylGeo, coreMat);
      inner.position.copy(mid); inner.quaternion.copy(q); inner.scale.set(width * 0.22, len, width * 0.22);
      group.add(inner);
    }
    const g1 = makeGlowSprite(color, width * 5.5, opacity); g1.position.copy(start);
    const g2 = makeGlowSprite(color, width * 6.5, opacity); g2.position.copy(end);
    group.add(g1, g2);
    this.scene.add(group);
    let grow = 0;
    this.items.push({
      obj: group, t: 0, dur,
      update: (k, dt) => {
        grow += dt;
        const flick = 1 + Math.sin(grow * 70) * 0.12;
        const w = Math.max(0.01, width * (0.65 + 0.5 * Math.min(1, k * 3)) * flick);
        outer.scale.x = w * 0.75; outer.scale.z = w * 0.75;
        const fade = k < 0.55 ? 1 : 1 - (k - 0.55) / 0.45;
        outerMat.opacity = opacity * fade;
        if (coreMat) coreMat.opacity = opacity * fade;
        g1.material.opacity = opacity * fade; g2.material.opacity = opacity * fade;
      },
      cleanup: () => { outerMat.dispose(); coreMat?.dispose(); g1.material.dispose(); g2.material.dispose(); },
    });
  }

  lightning(a, b, color = '#8ee7ff', opts = {}) {
    const { dur = 0.26, jag = 0.9, segments = 9, width = 1, opacity = 1, branches = 2 } = opts;
    const group = new THREE.Group();
    const start = new THREE.Vector3().copy(a);
    const end = new THREE.Vector3().copy(b);
    const dir = new THREE.Vector3().subVectors(end, start);
    const len = dir.length();
    if (len < 0.05) return;
    const perp1 = new THREE.Vector3(-dir.z, 0, dir.x).normalize();
    if (perp1.lengthSq() < 0.01) perp1.set(1, 0, 0);
    const perp2 = new THREE.Vector3().crossVectors(dir.clone().normalize(), perp1).normalize();
    const mats = [];
    const addBolt = (s, e, jitter, segs, colorMul, op) => {
      const pts = [];
      for (let i = 0; i <= segs; i++) {
        const t = i / segs;
        const p = new THREE.Vector3().lerpVectors(s, e, t);
        if (i > 0 && i < segs) {
          const f = Math.sin(t * Math.PI) * jitter * len * 0.11;
          p.addScaledVector(perp1, rand(-1, 1) * f).addScaledVector(perp2, rand(-1, 1) * f * 0.6);
        }
        pts.push(p);
      }
      const geo = new THREE.BufferGeometry().setFromPoints(pts);
      const mat = new THREE.LineBasicMaterial({ color: new THREE.Color(color).multiplyScalar(colorMul), transparent: true, opacity: op, blending: THREE.AdditiveBlending, depthWrite: false, toneMapped: false, fog: false });
      mats.push(mat);
      const line = new THREE.Line(geo, mat);
      group.add(line);
      return { pts, geo, mat };
    };
    const main = addBolt(start, end, jag * width, segments, 2.2, opacity);
    addBolt(start, end, jag * width * 1.45, segments, 1.0, opacity * 0.75);
    for (let i = 0; i < branches; i++) {
      const idx = Math.floor(rand(2, segments - 1));
      const s = main.pts[idx];
      const e = s.clone().add(new THREE.Vector3(rand(-1, 1), rand(-1.1, 0.2), rand(-1, 1)).multiplyScalar(len * 0.13));
      const b = addBolt(s, e, jag * 0.45, 4, 0.9, opacity * 0.6);
      b.geo.userData.side = true;
    }
    this.scene.add(group);
    const self = this;
    this.items.push({
      obj: group, t: 0, dur,
      update: (k) => {
        const fade = (1 - k) * (0.72 + Math.random() * 0.28);
        for (const m of mats) m.opacity = fade * opacity;
      },
      cleanup: () => {
        for (const m of mats) m.dispose();
        group.traverse((o) => { if (o.geometry && o.geometry !== self.lineGeo) o.geometry.dispose(); });
      },
    });
  }

  slash(pos, yaw, color = '#ffcf5a', opts = {}) {
    const { scale = 2.6, dur = 0.24, angle = 0, tilt = 0.25, inner = 0.55 } = opts;
    const mat = new THREE.MeshBasicMaterial({ color: new THREE.Color(color).multiplyScalar(1.8), transparent: true, opacity: 0.95, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide, toneMapped: false, fog: false });
    const geo = new THREE.RingGeometry(inner, 1.0, 26, 1, -0.95, 1.9);
    geo.rotateX(-Math.PI / 2);
    const mesh = new THREE.Mesh(geo, mat);
    mesh.position.copy(pos); mesh.position.y += 1.1;
    mesh.rotation.set(0, yaw + angle, tilt);
    mesh.scale.setScalar(scale * 0.8);
    this.scene.add(mesh);
    this.items.push({
      obj: mesh, t: 0, dur,
      update: (k) => {
        const s = scale * (0.8 + 0.35 * easeOutCubic(k));
        mesh.scale.set(s, 1, s);
        mesh.rotation.y = yaw + angle + k * 0.7;
        mat.opacity = (1 - k * k) * 0.95;
      },
      cleanup: () => { mat.dispose(); geo.dispose(); },
    });
  }

  portal(pos, color = '#ffb44a', { radius = 2.4, dur = 0.75, delay = 0 } = {}) {
    const group = new THREE.Group();
    const mats = [];
    for (let i = 0; i < 3; i++) {
      const geo = new THREE.RingGeometry(radius * (0.55 + i * 0.16), radius * (0.55 + i * 0.16) + 0.11, 36, 1, 0, Math.PI * 1.6);
      const mat = new THREE.MeshBasicMaterial({ color: new THREE.Color(color).multiplyScalar(1.8 - i * 0.25), transparent: true, opacity: 0.9, side: THREE.DoubleSide, blending: THREE.AdditiveBlending, depthWrite: false, toneMapped: false, fog: false });
      mats.push({ mat, geo });
      const m = new THREE.Mesh(geo, mat);
      m.rotation.z = i * 2.1;
      group.add(m);
    }
    const g = makeGlowSprite(color, radius * 3.2, 0.75);
    group.add(g);
    group.position.copy(pos); group.position.y += 1.3;
    this.scene.add(group);
    this.items.push({
      obj: group, t: -delay, dur,
      update: (k) => {
        if (k <= 0) { group.visible = false; return; }
        group.visible = true;
        group.children.forEach((c) => {
          if (c.isMesh) c.rotation.z += 0.16;
          if (c.isSprite) c.material.rotation += 0.1;
        });
        const s = 0.4 + 0.75 * easeOutCubic(Math.min(1, k * 2.6));
        group.scale.setScalar(s);
        const op = k > 0.7 ? 1 - (k - 0.7) / 0.3 : 1;
        for (const m of mats) m.mat.opacity = 0.85 * op;
        g.material.opacity = 0.7 * op;
      },
      cleanup: () => { for (const m of mats) { m.mat.dispose(); m.geo.dispose(); } g.material.dispose(); },
    });
  }

  // ---- floating combat text (DOM) ----
  pop(worldPos, text, kind = 'hit') {
    if (!this.popupLayer || this.popCount > 26) return;
    const v = new THREE.Vector3().copy(worldPos);
    v.y += 2.0;
    v.project(this.camera);
    if (v.z > 1) return;
    const x = (v.x * 0.5 + 0.5) * window.innerWidth;
    const y = (-v.y * 0.5 + 0.5) * window.innerHeight;
    const el = document.createElement('div');
    el.className = `dmg dmg-${kind}`;
    el.textContent = text;
    el.style.left = `${x + rand(-18, 18)}px`;
    el.style.top = `${y + rand(-10, 10)}px`;
    this.popupLayer.appendChild(el);
    this.popCount++;
    setTimeout(() => { el.remove(); this.popCount--; }, 850);
  }

  flash(color = '#ffcf5a', alpha = 0.25, dur = 240) {
    if (!this.flashEl) return;
    this.flashEl.style.background = color;
    this.flashEl.animate([{ opacity: alpha }, { opacity: 0 }], { duration: dur, easing: 'ease-out' });
  }

  smooth(pos, color = '#ffffff', radius = 3, dur = 0.9) {
    const mat = new THREE.SpriteMaterial({ map: SMOKE_TEX, color: new THREE.Color(color), transparent: true, opacity: 0.55, depthWrite: false, toneMapped: false });
    const sp = new THREE.Sprite(mat);
    sp.position.copy(pos); sp.position.y += 1;
    sp.scale.setScalar(radius);
    this.scene.add(sp);
    this.items.push({
      obj: sp, t: 0, dur,
      update: (k) => {
        const s = radius * (0.6 + easeOutCubic(k) * 1.4);
        sp.scale.setScalar(s);
        sp.position.y += 0.012;
        mat.opacity = (1 - k) * 0.5;
        mat.rotation += 0.01;
      },
      cleanup: () => mat.dispose(),
    });
  }

  update(dt) {
    // particles
    for (let i = 0; i < this.maxParticles; i++) {
      const p = this.parts[i];
      if (!p.active) continue;
      p.life -= dt;
      if (p.life <= 0) {
        p.active = false;
        this.dummy.position.set(0, -999, 0); this.dummy.scale.setScalar(0.0001); this.dummy.updateMatrix();
        this.partMesh.setMatrixAt(i, this.dummy.matrix);
        continue;
      }
      p.vel.y -= p.grav * dt;
      p.vel.multiplyScalar(Math.pow(p.drag, dt * 60));
      p.pos.addScaledVector(p.vel, dt);
      if (p.pos.y < 0.08) { p.pos.y = 0.08; p.vel.y = Math.abs(p.vel.y) * 0.35; p.vel.x *= 0.7; p.vel.z *= 0.7; }
      const f = p.life / p.max;
      const s = p.size * Math.sqrt(f) * 2;
      this.dummy.position.copy(p.pos);
      this.dummy.rotation.set(p.life * 7, p.life * 5, 0);
      this.dummy.scale.setScalar(Math.max(0.0001, s));
      this.dummy.updateMatrix();
      this.partMesh.setMatrixAt(i, this.dummy.matrix);
      this.tmpColor.copy(p.color).multiplyScalar(0.25 + f * 0.9);
      this.partMesh.setColorAt(i, this.tmpColor);
    }
    this.partMesh.instanceMatrix.needsUpdate = true;
    if (this.partMesh.instanceColor) this.partMesh.instanceColor.needsUpdate = true;

    // transient items
    for (let i = this.items.length - 1; i >= 0; i--) {
      const it = this.items[i];
      it.t += dt;
      if (it.t < 0) continue;
      const k = Math.min(1, it.t / it.dur);
      it.update(k, dt);
      if (k >= 1) {
        this.scene.remove(it.obj);
        it.cleanup?.();
        this.items.splice(i, 1);
      }
    }
  }

  clear() {
    for (const it of this.items) {
      this.scene.remove(it.obj);
      it.cleanup?.();
    }
    this.items.length = 0;
    for (let i = 0; i < this.maxParticles; i++) {
      const p = this.parts[i];
      if (!p.active) continue;
      p.active = false;
      this.dummy.position.set(0, -999, 0); this.dummy.scale.setScalar(0.0001); this.dummy.updateMatrix();
      this.partMesh.setMatrixAt(i, this.dummy.matrix);
    }
    this.partMesh.instanceMatrix.needsUpdate = true;
  }
}

// ---------------------------------------------------------------------------
// Procedural sound with WebAudio
// ---------------------------------------------------------------------------
export class Sfx {
  constructor() {
    this.ctx = null;
    this.master = null;
    this.muted = false;
    this.ambient = null;
    this.noiseBuf = null;
  }

  init() {
    if (this.ctx) {
      if (this.ctx.state === 'suspended') this.ctx.resume().catch(() => {});
      return;
    }
    try {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return;
      this.ctx = new AC();
      this.master = this.ctx.createGain();
      this.master.gain.value = this.muted ? 0 : 0.55;
      this.master.connect(this.ctx.destination);
      const len = this.ctx.sampleRate * 1.5;
      this.noiseBuf = this.ctx.createBuffer(1, len, this.ctx.sampleRate);
      const d = this.noiseBuf.getChannelData(0);
      for (let i = 0; i < len; i++) d[i] = Math.random() * 2 - 1;
    } catch { this.ctx = null; }
  }

  setMuted(m) {
    this.muted = m;
    if (this.master) this.master.gain.setTargetAtTime(m ? 0 : 0.55, this.ctx.currentTime, 0.04);
  }

  startAmbient() {
    if (!this.ctx || this.ambient) return;
    try {
      const c = this.ctx;
      const g = c.createGain(); g.gain.value = 0.0;
      const filt = c.createBiquadFilter(); filt.type = 'lowpass'; filt.frequency.value = 260;
      const oscs = [];
      for (const [f, det, vol] of [[55, 0, 0.16], [82.4, 4, 0.09], [110, -5, 0.06], [164.8, 3, 0.035]]) {
        const o = c.createOscillator(); o.type = 'sawtooth'; o.frequency.value = f; o.detune.value = det;
        const og = c.createGain(); og.gain.value = vol;
        o.connect(og); og.connect(filt); o.start(); oscs.push(o);
      }
      filt.connect(g); g.connect(this.master);
      const lfo = c.createOscillator(); lfo.frequency.value = 0.07;
      const lg = c.createGain(); lg.gain.value = 60;
      lfo.connect(lg); lg.connect(filt.frequency); lfo.start(); oscs.push(lfo);
      g.gain.setTargetAtTime(0.38, c.currentTime, 2.5);
      this.ambient = { g, oscs };
    } catch { /* ignore */ }
  }

  tone(f0, f1, dur, type = 'sine', gain = 0.1, delay = 0, dest = null) {
    const c = this.ctx; if (!c) return;
    const t = c.currentTime + delay;
    const o = c.createOscillator(); o.type = type;
    o.frequency.setValueAtTime(Math.max(20, f0), t);
    o.frequency.exponentialRampToValueAtTime(Math.max(20, f1), t + dur);
    const g = c.createGain();
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(gain, t + 0.008);
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    o.connect(g); g.connect(dest || this.master);
    o.start(t); o.stop(t + dur + 0.03);
  }

  noise(dur, gain = 0.1, f0 = 1200, f1 = 300, type = 'lowpass', q = 0.8, delay = 0) {
    const c = this.ctx; if (!c) return;
    const t = c.currentTime + delay;
    const s = c.createBufferSource(); s.buffer = this.noiseBuf; s.loop = true;
    const f = c.createBiquadFilter(); f.type = type; f.Q.value = q;
    f.frequency.setValueAtTime(Math.max(30, f0), t);
    f.frequency.exponentialRampToValueAtTime(Math.max(30, f1), t + dur);
    const g = c.createGain();
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(gain, t + Math.min(0.02, dur * 0.2));
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    s.connect(f); f.connect(g); g.connect(this.master);
    s.start(t, Math.random()); s.stop(t + dur + 0.03);
  }

  play(name) {
    if (!this.ctx || this.muted) return;
    try {
      switch (name) {
        case 'ui': this.tone(520, 820, 0.08, 'triangle', 0.08); break;
        case 'select': this.tone(440, 660, 0.07, 'triangle', 0.07); this.tone(660, 990, 0.09, 'triangle', 0.06, 0.06); break;
        case 'deploy': this.tone(180, 520, 0.25, 'sawtooth', 0.07); this.noise(0.3, 0.08, 600, 3200, 'bandpass'); break;
        case 'repulsor': this.tone(980, 260, 0.14, 'sawtooth', 0.065); this.noise(0.08, 0.04, 2800, 900, 'highpass'); break;
        case 'punch': this.noise(0.09, 0.16, 420, 90, 'lowpass'); this.tone(150, 48, 0.1, 'sine', 0.13); break;
        case 'hit': this.noise(0.06, 0.1, 1800, 500, 'bandpass'); this.tone(260, 130, 0.06, 'square', 0.045); break;
        case 'blast': this.tone(520, 70, 0.28, 'sawtooth', 0.11); this.noise(0.3, 0.1, 1600, 250, 'lowpass'); break;
        case 'beam': this.tone(190, 72, 0.65, 'sawtooth', 0.09); this.tone(380, 150, 0.6, 'square', 0.035); this.noise(0.65, 0.09, 2400, 600, 'bandpass', 2); break;
        case 'thunder': this.noise(0.65, 0.26, 2400, 120, 'lowpass'); this.tone(85, 28, 0.7, 'sine', 0.22); this.noise(0.12, 0.14, 4200, 900, 'highpass'); break;
        case 'explosion': this.noise(0.5, 0.24, 900, 70, 'lowpass'); this.tone(120, 28, 0.5, 'sine', 0.22); break;
        case 'web': this.noise(0.09, 0.08, 3200, 900, 'bandpass', 3); this.tone(1300, 520, 0.09, 'triangle', 0.04); break;
        case 'magic': this.tone(660, 1320, 0.16, 'sine', 0.07); this.tone(990, 1980, 0.14, 'sine', 0.035, 0.02); break;
        case 'chaos': this.tone(340, 96, 0.28, 'sawtooth', 0.075); this.tone(680, 180, 0.22, 'triangle', 0.05, 0.02); break;
        case 'dash': this.noise(0.18, 0.12, 700, 3600, 'bandpass', 1.2); break;
        case 'pickup': [660, 880, 1320].forEach((f, i) => this.tone(f, f * 1.02, 0.12, 'triangle', 0.08, i * 0.065)); break;
        case 'switch': this.noise(0.35, 0.09, 300, 2600, 'bandpass'); this.tone(240, 720, 0.28, 'sine', 0.07); break;
        case 'hurt': this.tone(190, 65, 0.18, 'sawtooth', 0.1); this.noise(0.12, 0.1, 700, 160, 'lowpass'); break;
        case 'ult': this.tone(55, 110, 0.5, 'sawtooth', 0.18); [440, 554, 659, 880].forEach((f) => this.tone(f, f * 1.5, 0.7, 'triangle', 0.045)); this.noise(0.8, 0.15, 200, 2800, 'bandpass'); break;
        case 'levelup': [523, 659, 784, 1047].forEach((f, i) => this.tone(f, f, 0.22, 'triangle', 0.08, i * 0.09)); break;
        case 'deny': this.tone(180, 130, 0.12, 'square', 0.055); break;
        case 'clear': [440, 554, 659, 880].forEach((f, i) => this.tone(f, f, 0.25, 'sawtooth', 0.035, i * 0.1)); break;
        case 'flight': this.noise(0.5, 0.08, 300, 1800, 'bandpass', 0.8); break;
        case 'rescue': this.tone(392, 784, 0.3, 'sine', 0.08); this.tone(523, 1046, 0.32, 'triangle', 0.05, 0.08); break;
        default: this.tone(600, 700, 0.08, 'sine', 0.05);
      }
    } catch { /* ignore audio errors */ }
  }
}
