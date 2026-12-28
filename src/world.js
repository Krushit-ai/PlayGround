import * as THREE from 'three';
import { makeGlowSprite, clamp, lerp, rand, TAU } from './fx.js';
import { CACHE_SPOTS } from './data.js';

export const GROUND_Y = 0.06;
export const WORLD_HALF = 246;
const LANDS = [-210, -150, -90, -30, 30, 90, 150, 210];
const ROADS = [-240, -180, -120, -60, 0, 60, 120, 180, 240];
const isCentral = (x, z) => (Math.abs(x) === 30 && Math.abs(z) === 30);

function mulberry32(seed) {
  let a = seed >>> 0;
  return function () {
    a |= 0; a = (a + 0x6D2B79F5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

// ---------------------------------------------------------------------------
// Procedural canvas textures
// ---------------------------------------------------------------------------
function makeRoadTexture() {
  const c = document.createElement('canvas'); c.width = 256; c.height = 256;
  const g = c.getContext('2d');
  g.fillStyle = '#272a35'; g.fillRect(0, 0, 256, 256);
  for (let i = 0; i < 1800; i++) {
    const v = 30 + Math.floor(Math.random() * 28);
    g.fillStyle = `rgba(${v},${v + 3},${v + 10},${0.3 + Math.random() * 0.35})`;
    g.fillRect(Math.random() * 256, Math.random() * 256, 1 + Math.random() * 2, 1 + Math.random() * 2);
  }
  // kerb edges
  g.fillStyle = '#4d5160'; g.fillRect(0, 0, 6, 256); g.fillRect(250, 0, 6, 256);
  g.fillStyle = '#8a8f9c'; g.fillRect(6, 0, 2, 256); g.fillRect(248, 0, 2, 256);
  // double yellow centre line
  g.fillStyle = '#d8a436'; g.fillRect(119, 0, 4, 256); g.fillRect(133, 0, 4, 256);
  // faint lane edge lines
  g.fillStyle = 'rgba(220,225,235,0.22)';
  for (let y = 0; y < 256; y += 48) { g.fillRect(44, y, 3, 24); g.fillRect(209, y, 3, 24); }
  const t = new THREE.CanvasTexture(c);
  t.wrapS = t.wrapT = THREE.RepeatWrapping; t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = 4;
  return t;
}

function makePavingTexture(kind) {
  const c = document.createElement('canvas'); c.width = 256; c.height = 256;
  const g = c.getContext('2d');
  if (kind === 'plaza') {
    g.fillStyle = '#98919c'; g.fillRect(0, 0, 256, 256);
    for (let y = 0; y < 4; y++) for (let x = 0; x < 4; x++) {
      const v = 138 + Math.floor(Math.random() * 22);
      g.fillStyle = `rgb(${v},${v - 5},${v + 4})`;
      g.fillRect(x * 64 + 2, y * 64 + 2, 60, 60);
      g.fillStyle = 'rgba(255,255,255,0.06)';
      g.fillRect(x * 64 + 3, y * 64 + 3, 58, 3);
    }
    g.strokeStyle = 'rgba(54,48,64,0.55)'; g.lineWidth = 2;
    for (let i = 0; i <= 4; i++) { g.beginPath(); g.moveTo(i * 64, 0); g.lineTo(i * 64, 256); g.stroke(); g.beginPath(); g.moveTo(0, i * 64); g.lineTo(256, i * 64); g.stroke(); }
  } else {
    g.fillStyle = '#747887'; g.fillRect(0, 0, 256, 256);
    for (let y = 0; y < 8; y++) for (let x = 0; x < 4; x++) {
      const v = 108 + Math.floor(Math.random() * 18);
      g.fillStyle = `rgb(${v},${v + 2},${v + 12})`;
      g.fillRect(x * 64 + 2 + (y % 2) * 30, y * 32 + 2, 60, 28);
    }
    g.fillStyle = 'rgba(25,28,38,0.5)';
    for (let y = 0; y <= 8; y++) g.fillRect(0, y * 32 - 1, 256, 2);
  }
  for (let i = 0; i < 900; i++) {
    g.fillStyle = `rgba(${Math.random() > 0.5 ? '255,255,255' : '0,0,0'},${Math.random() * 0.05})`;
    g.fillRect(Math.random() * 256, Math.random() * 256, 2, 2);
  }
  const t = new THREE.CanvasTexture(c);
  t.wrapS = t.wrapT = THREE.RepeatWrapping; t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = 4;
  return t;
}

function makeHexTexture() {
  const c = document.createElement('canvas'); c.width = 128; c.height = 128;
  const g = c.getContext('2d');
  g.fillStyle = 'rgba(255,255,255,0.0)'; g.fillRect(0, 0, 128, 128);
  g.strokeStyle = 'rgba(255,255,255,0.75)'; g.lineWidth = 2;
  const r = 16;
  for (let row = -1; row < 6; row++) for (let col = -1; col < 6; col++) {
    const cx = col * r * 1.74 + (row % 2 ? r * 0.87 : 0), cy = row * r * 1.5;
    g.beginPath();
    for (let k = 0; k < 6; k++) { const a = Math.PI / 3 * k + Math.PI / 6; const px = cx + Math.cos(a) * r, py = cy + Math.sin(a) * r; k ? g.lineTo(px, py) : g.moveTo(px, py); }
    g.closePath(); g.stroke();
  }
  const t = new THREE.CanvasTexture(c);
  t.wrapS = t.wrapT = THREE.RepeatWrapping; t.colorSpace = THREE.SRGBColorSpace;
  return t;
}

// ---------------------------------------------------------------------------
// Sky dome
// ---------------------------------------------------------------------------
const SKY_VERT = /* glsl */`
  varying vec3 vDir;
  void main() {
    vDir = normalize(position);
    vec4 mv = modelViewMatrix * vec4(position, 1.0);
    gl_Position = projectionMatrix * mv;
  }
`;
const SKY_FRAG = /* glsl */`
  precision highp float;
  varying vec3 vDir;
  uniform float uTime;
  uniform vec3 uSunDir, uHorizon, uMid, uTop, uLow;
  float hash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
  float noise(vec2 p) {
    vec2 i = floor(p), f = fract(p);
    f = f * f * (3.0 - 2.0 * f);
    return mix(mix(hash(i), hash(i + vec2(1.0, 0.0)), f.x), mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), f.x), f.y);
  }
  float fbm(vec2 p) {
    float v = 0.0, a = 0.55;
    for (int i = 0; i < 4; i++) { v += a * noise(p); p = p * 2.03 + 13.1; a *= 0.5; }
    return v;
  }
  void main() {
    vec3 d = normalize(vDir);
    float h = d.y;
    vec3 col = mix(uHorizon, uMid, smoothstep(0.0, 0.16, h));
    col = mix(col, uTop, smoothstep(0.12, 0.62, h));
    col = mix(col, uLow, smoothstep(0.0, -0.18, h));
    // Sun + layered glow
    float sd = max(dot(d, normalize(uSunDir)), 0.0);
    col += vec3(1.0, 0.42, 0.18) * pow(sd, 5.0) * 0.42;
    col += vec3(1.0, 0.62, 0.32) * pow(sd, 36.0) * 0.7;
    col += vec3(1.0, 0.86, 0.62) * smoothstep(0.9990, 0.99965, sd) * 4.0;
    // High cirrus clouds lit by sunset
    float ang = atan(d.x, -d.z);
    vec2 uv = vec2(ang * 2.4, h * 8.5);
    float n = fbm(uv + vec2(uTime * 0.004, 0.0));
    float n2 = fbm(uv * 1.8 - vec2(uTime * 0.006, 3.0));
    float mask = smoothstep(0.48, 0.78, n * 0.72 + n2 * 0.36) * smoothstep(0.015, 0.11, h) * (1.0 - smoothstep(0.34, 0.7, h));
    vec3 cloudCol = mix(vec3(1.0, 0.42, 0.32), vec3(0.34, 0.2, 0.5), smoothstep(0.04, 0.42, h));
    cloudCol += vec3(1.0, 0.55, 0.3) * pow(sd, 4.0) * 0.75;
    col = mix(col, cloudCol, mask * 0.62);
    // Stars in the upper sky
    vec2 sp = d.xz / max(0.12, d.y) * 26.0;
    float st = step(0.986, hash(floor(sp))) * smoothstep(0.28, 0.72, h) * (0.6 + 0.4 * sin(uTime * 2.0 + hash(floor(sp) + 3.0) * 20.0));
    col += vec3(0.85, 0.92, 1.0) * st * 0.9;
    gl_FragColor = vec4(col, 1.0);
  }
`;

function createSky(scene) {
  const uniforms = {
    uTime: { value: 0 },
    uSunDir: { value: new THREE.Vector3(-0.42, 0.075, -0.9).normalize() },
    uHorizon: { value: new THREE.Color('#ff8d63') },
    uMid: { value: new THREE.Color('#c85577') },
    uTop: { value: new THREE.Color('#0d1a4a') },
    uLow: { value: new THREE.Color('#1a2348') },
  };
  const mat = new THREE.ShaderMaterial({
    vertexShader: SKY_VERT, fragmentShader: SKY_FRAG, uniforms,
    side: THREE.BackSide, depthWrite: false, depthTest: false, fog: false, toneMapped: false,
  });
  const mesh = new THREE.Mesh(new THREE.SphereGeometry(900, 48, 28), mat);
  mesh.frustumCulled = false;
  mesh.renderOrder = -100;
  scene.add(mesh);
  return { mesh, uniforms };
}

// ---------------------------------------------------------------------------
// City generation
// ---------------------------------------------------------------------------
const TINTS = ['#8a6f60', '#6f7f9c', '#9a9aa8', '#4d7b91', '#5b78a8', '#a58d76', '#454f6e', '#8a4a42', '#6d5a8e', '#4b8790', '#9c806a', '#566272'];

function box(list, x, z, w, d, h, tint, special = '') {
  list.push({ x, z, w, d, h, tint, seed: (Math.abs(x * 13.7 + z * 7.3 + w * 3.1)) % 97, special });
}

function generateCity() {
  const boxes = [];
  const colliders = [];
  const footprints = [];
  const landmarkTops = [];
  const landmarks = {
    '-90,-90': { name: 'Avengers Tower', style: 'tower', tint: '#49658f', h: 86 },
    '90,-90': { name: 'Stark Expo', style: 'expo', tint: '#3d7189', h: 68 },
    '-90,30': { name: 'Sanctum Sanctorum', style: 'sanctum', tint: '#8a4a42', h: 34 },
    '30,-150': { name: 'Wakandan Embassy', style: 'wakanda', tint: '#7c6c88', h: 56 },
    '90,90': { name: 'Daily Bugle', style: 'bugle', tint: '#7e8496', h: 62 },
    '-150,-150': { name: 'Oscorp Tower', style: 'oscorp', tint: '#3f5f63', h: 74 },
    '-150,150': { name: 'Midtown Mutual', style: 'mutual', tint: '#7b6b78', h: 58 },
    '150,90': { name: 'Baxter Building', style: 'baxter', tint: '#547896', h: 64 },
  };

  for (const cz of LANDS) for (const cx of LANDS) {
    if (isCentral(cx, cz)) continue;
    const key = `${cx},${cz}`;
    const lm = landmarks[key];
    const rng = mulberry32(cx * 7919 + cz * 104729 + 33);
    if (lm) {
      if (lm.style === 'tower') {
        box(boxes, cx, cz, 42, 42, 12, lm.tint, 'tower-base');
        box(boxes, cx, cz, 30, 30, 62, lm.tint, 'tower-shaft');
        box(boxes, cx, cz, 20, 20, 10, lm.tint, 'tower-crown');
        boxes[boxes.length - 2].seed = 11; boxes[boxes.length - 1].seed = 21; boxes[boxes.length - 3].seed = 5;
        landmarkTops.push({ x: cx, z: cz, h: 84, style: 'tower' });
      } else {
        const podiumH = 10 + Math.floor(rng() * 4);
        box(boxes, cx, cz, 42, 42, podiumH, lm.tint, `${lm.style}-podium`);
        let topH = podiumH;
        if (lm.style === 'expo') { box(boxes, cx - 3, cz - 2, 27, 27, 36, lm.tint, 'expo-shaft'); box(boxes, cx + 8, cz + 8, 16, 16, 48, lm.tint, 'expo-tower'); box(boxes, cx + 8, cz + 8, 9, 9, 8, lm.tint, 'expo-cap'); topH = podiumH + 56; }
        else if (lm.style === 'sanctum') { box(boxes, cx, cz, 30, 32, 20, lm.tint, 'sanctum-main'); box(boxes, cx - 1, cz - 1, 18, 18, 4, lm.tint, 'sanctum-roof'); topH = podiumH + 24; }
        else if (lm.style === 'wakanda') { box(boxes, cx, cz, 32, 32, 30, lm.tint, 'wakanda-mid'); box(boxes, cx, cz, 18, 18, 16, lm.tint, 'wakanda-top'); topH = podiumH + 46; }
        else if (lm.style === 'bugle') { box(boxes, cx, cz, 36, 36, 34, lm.tint, 'bugle-shaft'); box(boxes, cx, cz, 24, 24, 8, lm.tint, 'bugle-cap'); topH = podiumH + 42; }
        else if (lm.style === 'oscorp') { box(boxes, cx, cz, 32, 32, 38, lm.tint, 'oscorp-shaft'); box(boxes, cx, cz, 22, 22, 18, lm.tint, 'oscorp-top'); box(boxes, cx, cz, 12, 12, 8, lm.tint, 'oscorp-cap'); topH = podiumH + 64; }
        else if (lm.style === 'baxter') { box(boxes, cx, cz, 28, 28, 36, lm.tint, 'baxter-shaft'); box(boxes, cx, cz, 20, 20, 12, lm.tint, 'baxter-cap'); topH = podiumH + 48; }
        else { box(boxes, cx, cz, 30, 30, 34, lm.tint, 'mutual-shaft'); box(boxes, cx, cz, 20, 20, 14, lm.tint, 'mutual-cap'); topH = podiumH + 48; }
        landmarkTops.push({ x: cx, z: cz, h: topH, style: lm.style });
      }
      continue;
    }

    const dist = Math.hypot(cx, cz);
    const boost = Math.max(0, 1 - dist / 280) * 10;
    const style = Math.floor(rng() * 4);
    const tintOf = () => TINTS[Math.floor(rng() * TINTS.length)];
    const heightOf = (w, d) => {
      let h = 15 + rng() * 27 + boost;
      if (rng() < 0.14) h += 14 + rng() * 12;
      return Math.min(h, 64);
    };
    const pickTint = tintOf();
    if (style === 0) {
      const w = 27 + rng() * 13, d = 27 + rng() * 13;
      box(boxes, cx, cz, w, d, heightOf(w, d), pickTint);
    } else if (style === 1) {
      const gap = 2.5 + rng() * 2.5, w = (46 - gap) / 2, d = 31 + rng() * 11;
      box(boxes, cx - (w + gap) / 2, cz + (rng() - 0.5) * 4, w, d, heightOf(w, d), pickTint);
      box(boxes, cx + (w + gap) / 2, cz + (rng() - 0.5) * 4, w, d, heightOf(w, d), tintOf());
    } else if (style === 2) {
      const gap = 2.5 + rng() * 2.5, d = (46 - gap) / 2, w = 31 + rng() * 11;
      box(boxes, cx + (rng() - 0.5) * 4, cz - (d + gap) / 2, w, d, heightOf(w, d), pickTint);
      box(boxes, cx + (rng() - 0.5) * 4, cz + (d + gap) / 2, w, d, heightOf(w, d), tintOf());
    } else {
      const gap = 2.4 + rng() * 1.8, s = (46 - gap) / 2;
      for (let a = 0; a < 2; a++) for (let b = 0; b < 2; b++) {
        const w = s - rng() * 2.5, d = s - rng() * 2.5;
        box(boxes, cx + (a ? 1 : -1) * (s / 2 + gap / 2), cz + (b ? 1 : -1) * (s / 2 + gap / 2), w, d, heightOf(w, d), rng() < 0.55 ? pickTint : tintOf());
      }
    }
  }

  for (const b of boxes) {
    colliders.push({ x: b.x, z: b.z, hw: b.w / 2, hd: b.d / 2, h: b.h, special: b.special });
    footprints.push({ x: b.x, z: b.z, w: b.w, d: b.d, special: b.special });
  }
  return { boxes, colliders, footprints, landmarkTops };
}

function createCityMesh(boxes, renderer) {
  const geo = new THREE.BoxGeometry(1, 1, 1);
  geo.translate(0, 0.5, 0);
  const mat = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.8, metalness: 0.12 });
  mat.onBeforeCompile = (shader) => {
    shader.vertexShader = shader.vertexShader
      .replace('#include <common>', `#include <common>
        attribute vec3 aSize;
        attribute float aSeed;
        attribute vec3 aTint;
        varying vec3 vLocalPos;
        varying vec3 vLocalNormal;
        varying vec3 vSize;
        varying float vSeed;
        varying vec3 vTint;`)
      .replace('#include <begin_vertex>', `#include <begin_vertex>
        vLocalPos = position * aSize;
        vLocalNormal = normal;
        vSize = aSize;
        vSeed = aSeed;
        vTint = aTint;`);
    shader.fragmentShader = shader.fragmentShader
      .replace('#include <common>', `#include <common>
        varying vec3 vLocalPos;
        varying vec3 vLocalNormal;
        varying vec3 vSize;
        varying float vSeed;
        varying vec3 vTint;
        float bHash(vec2 p) { p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }`)
      .replace('#include <color_fragment>', `#include <color_fragment>
        vec3 bGlow = vec3(0.0);
        if (vLocalNormal.y > 0.5) {
          diffuseColor.rgb = vTint * 0.34;
        } else if (vLocalNormal.y < -0.5) {
          diffuseColor.rgb = vTint * 0.18;
        } else {
          float isX = step(0.5, abs(vLocalNormal.x));
          float facadeW = mix(vSize.x, vSize.z, isX);
          float colPos = mix(vLocalPos.x + vSize.x * 0.5, vLocalPos.z + vSize.z * 0.5, isX);
          float rows = max(1.0, floor(vSize.y / 3.15));
          float cols = max(2.0, floor(facadeW / 2.9));
          vec2 cell = vec2(colPos / facadeW * cols, vLocalPos.y / vSize.y * rows);
          vec2 f = fract(cell);
          vec2 id = floor(cell);
          float wm = step(0.2, f.x) * step(f.x, 0.8) * step(0.24, f.y) * step(f.y, 0.8);
          float seed = vSeed * 97.31 + id.x * 13.7 + id.y * 7.3 + isX * 31.0;
          float rnd = bHash(vec2(seed, id.y + 0.5));
          float lit = step(0.43, rnd);
          vec3 warm = vec3(1.0, 0.64, 0.32);
          vec3 cool = vec3(0.48, 0.74, 1.0);
          vec3 wcol = mix(warm, cool, step(0.73, bHash(vec2(seed + 3.1, id.x + 0.5))));
          float bright = 0.55 + 0.95 * bHash(vec2(seed + 9.0, id.y + 0.5));
          bGlow += wcol * wm * lit * bright;
          // storefront band at street level
          float fx = fract(colPos / 4.2 + vSeed * 0.37);
          float shop = step(vLocalPos.y, 3.4) * step(0.42, fract(vSeed * 17.0 + isX * 0.3));
          float shopMask = step(0.1, fx) * step(fx, 0.9) * smoothstep(0.35, 0.6, vLocalPos.y) * step(vLocalPos.y, 2.9);
          bGlow += vec3(1.0, 0.58, 0.28) * shop * shopMask * 0.9;
          // neon crown band
          float crown = step(vSize.y - 1.1, vLocalPos.y) * step(vLocalPos.y, vSize.y - 0.25);
          float crownOn = step(0.52, fract(vSeed * 5.73));
          vec3 crownCol = mix(vec3(0.25, 0.85, 1.5), vec3(1.45, 0.66, 0.22), step(0.76, fract(vSeed * 3.31)));
          float crownSeg = step(0.28, fract(colPos / 5.5 + vSeed));
          bGlow += crownCol * crown * crownOn * crownSeg * 1.2;
          diffuseColor.rgb = vTint * (0.62 + 0.32 * abs(vLocalNormal.x) + 0.22 * abs(vLocalNormal.z));
          diffuseColor.rgb = mix(diffuseColor.rgb, diffuseColor.rgb * 0.28, wm * 0.82);
        }`)
      .replace('#include <emissivemap_fragment>', `#include <emissivemap_fragment>
        totalEmissiveRadiance += bGlow * 1.7;`);
  };
  mat.customProgramCacheKey = () => 'avengers-city-v2';
  const mesh = new THREE.InstancedMesh(geo, mat, boxes.length);
  mesh.frustumCulled = false;
  const sizes = new Float32Array(boxes.length * 3);
  const seeds = new Float32Array(boxes.length);
  const tints = new Float32Array(boxes.length * 3);
  const dummy = new THREE.Object3D();
  const col = new THREE.Color();
  boxes.forEach((b, i) => {
    dummy.position.set(b.x, GROUND_Y, b.z);
    dummy.rotation.set(0, 0, 0);
    dummy.scale.set(b.w, b.h, b.d);
    dummy.updateMatrix();
    mesh.setMatrixAt(i, dummy.matrix);
    sizes[i * 3] = b.w; sizes[i * 3 + 1] = b.h; sizes[i * 3 + 2] = b.d;
    seeds[i] = b.seed;
    col.set(b.tint);
    tints[i * 3] = col.r; tints[i * 3 + 1] = col.g; tints[i * 3 + 2] = col.b;
  });
  geo.setAttribute('aSize', new THREE.InstancedBufferAttribute(sizes, 3));
  geo.setAttribute('aSeed', new THREE.InstancedBufferAttribute(seeds, 1));
  geo.setAttribute('aTint', new THREE.InstancedBufferAttribute(tints, 3));
  mesh.instanceMatrix.needsUpdate = true;
  return mesh;
}

// ---------------------------------------------------------------------------
// Billboards & signage
// ---------------------------------------------------------------------------
const F_DISPLAY = '"Bebas Neue", Impact, "Arial Narrow", sans-serif';
const F_UI = '"Rajdhani", "Arial Narrow", Arial, sans-serif';

function fitText(g, text, x, y, maxW, weight, size, family, fill, align = 'center', baseline = 'middle') {
  g.font = `${weight} ${size}px ${family}`;
  let m = g.measureText(text).width;
  if (m > maxW) { size *= maxW / m; g.font = `${weight} ${size}px ${family}`; }
  g.textAlign = align; g.textBaseline = baseline; g.fillStyle = fill;
  g.fillText(text, x, y);
}

function roundRect(g, x, y, w, h, r) {
  g.beginPath();
  g.moveTo(x + r, y); g.arcTo(x + w, y, x + w, y + h, r); g.arcTo(x + w, y + h, x, y + h, r);
  g.arcTo(x, y + h, x, y, r); g.arcTo(x, y, x + w, y, r); g.closePath();
}

function drawAvengersScreen(g, W, H) {
  const bg = g.createLinearGradient(0, 0, 0, H);
  bg.addColorStop(0, '#081126'); bg.addColorStop(0.55, '#13153a'); bg.addColorStop(1, '#2a122c');
  g.fillStyle = bg; g.fillRect(0, 0, W, H);
  // diagonal energy band
  g.save(); g.globalAlpha = 0.9; g.fillStyle = '#b51f2c';
  g.beginPath(); g.moveTo(0, H * 0.8); g.lineTo(W, H * 0.66); g.lineTo(W, H * 0.74); g.lineTo(0, H * 0.9); g.closePath(); g.fill(); g.restore();
  const grd = g.createRadialGradient(W / 2, H * 0.28, 4, W / 2, H * 0.28, W * 0.5);
  grd.addColorStop(0, 'rgba(255,196,80,0.55)'); grd.addColorStop(0.45, 'rgba(255,120,60,0.16)'); grd.addColorStop(1, 'rgba(0,0,0,0)');
  g.fillStyle = grd; g.fillRect(0, 0, W, H);
  // emblem ring
  g.strokeStyle = '#ffd36a'; g.lineWidth = W * 0.035;
  g.beginPath(); g.arc(W / 2, H * 0.28, W * 0.25, 0, TAU); g.stroke();
  g.strokeStyle = 'rgba(255,255,255,0.75)'; g.lineWidth = W * 0.009;
  g.beginPath(); g.arc(W / 2, H * 0.28, W * 0.215, 0, TAU); g.stroke();
  // Stylised A
  const cx = W / 2, cy = H * 0.28, s = W * 0.155;
  g.lineCap = 'round'; g.lineJoin = 'round';
  g.strokeStyle = '#fff6df'; g.lineWidth = W * 0.05;
  g.beginPath(); g.moveTo(cx - s * 0.72, cy + s); g.lineTo(cx, cy - s); g.lineTo(cx + s * 0.72, cy + s); g.stroke();
  g.lineWidth = W * 0.034; g.beginPath(); g.moveTo(cx - s * 0.4, cy + s * 0.3); g.lineTo(cx + s * 0.4, cy + s * 0.3); g.stroke();
  g.fillStyle = '#fff6df'; g.beginPath(); g.moveTo(cx, cy + s * 0.06); g.lineTo(cx + s * 0.22, cy + s * 0.5); g.lineTo(cx - s * 0.22, cy + s * 0.5); g.closePath(); g.fill();
  // title
  g.shadowColor = 'rgba(255,170,60,0.75)'; g.shadowBlur = 24;
  fitText(g, 'AVENGERS', W / 2, H * 0.62, W * 0.86, 900, W * 0.27, F_DISPLAY, '#ffe7b0');
  g.shadowBlur = 0;
  fitText(g, "EARTH'S MIGHTIEST HEROES", W / 2, H * 0.72, W * 0.8, 700, W * 0.058, F_UI, '#ffffff');
  fitText(g, 'WORLD PROTOCOL  //  DEFEND THE CITY', W / 2, H * 0.955, W * 0.84, 700, W * 0.042, F_UI, '#ffe7b0');
  g.strokeStyle = 'rgba(255,255,255,0.2)'; g.lineWidth = 2; g.strokeRect(10, 10, W - 20, H - 20);
}

function drawStarkScreen(g, W, H) {
  const bg = g.createLinearGradient(0, 0, W, H);
  bg.addColorStop(0, '#031424'); bg.addColorStop(0.55, '#062a41'); bg.addColorStop(1, '#060c26');
  g.fillStyle = bg; g.fillRect(0, 0, W, H);
  g.strokeStyle = 'rgba(85,215,255,0.16)'; g.lineWidth = 1.5;
  for (let i = 0; i < 9; i++) { g.beginPath(); g.moveTo(0, H * 0.6 + i * i * 4); g.lineTo(W, H * 0.6 + i * i * 4); g.stroke(); }
  for (let i = 0; i < 12; i++) { g.beginPath(); g.moveTo(W / 2, H * 0.6); g.lineTo((i / 11) * W, H); g.stroke(); }
  // arc reactor
  const cx = W / 2, cy = H * 0.28;
  const grd = g.createRadialGradient(cx, cy, 2, cx, cy, W * 0.36);
  grd.addColorStop(0, 'rgba(190,250,255,0.95)'); grd.addColorStop(0.3, 'rgba(70,205,255,0.55)'); grd.addColorStop(1, 'rgba(0,100,255,0)');
  g.fillStyle = grd; g.fillRect(0, 0, W, H * 0.56);
  g.strokeStyle = '#bff4ff'; g.lineWidth = W * 0.04; g.beginPath(); g.arc(cx, cy, W * 0.21, 0, TAU); g.stroke();
  g.strokeStyle = '#59d7ff'; g.lineWidth = W * 0.02; g.beginPath(); g.arc(cx, cy, W * 0.15, 0, TAU); g.stroke();
  for (let i = 0; i < 10; i++) { const a = i / 10 * TAU; g.strokeStyle = '#8be9ff'; g.lineWidth = W * 0.026; g.beginPath(); g.moveTo(cx + Math.cos(a) * W * 0.08, cy + Math.sin(a) * W * 0.08); g.lineTo(cx + Math.cos(a) * W * 0.125, cy + Math.sin(a) * W * 0.125); g.stroke(); }
  g.fillStyle = '#f2fdff'; g.beginPath(); g.arc(cx, cy, W * 0.062, 0, TAU); g.fill();
  fitText(g, 'STARK EXPO', W / 2, H * 0.64, W * 0.86, 900, W * 0.25, F_DISPLAY, '#eafcff');
  fitText(g, 'FUTURE UNLEASHED', W / 2, H * 0.75, W * 0.7, 700, W * 0.064, F_UI, '#ffcf5a');
  g.fillStyle = '#e63b2e'; g.fillRect(W * 0.12, H * 0.82, W * 0.88, H * 0.055);
  fitText(g, 'A NEW AGE OF HEROES  ·  TOMORROW STARTS NOW', W * 0.56, H * 0.848, W * 0.8, 700, W * 0.038, F_UI, '#ffffff');
  g.strokeStyle = 'rgba(120,225,255,0.4)'; g.lineWidth = 3; g.strokeRect(10, 10, W - 20, H - 20);
}

function drawBugleScreen(g, W, H) {
  g.fillStyle = '#efe6d2'; g.fillRect(0, 0, W, H);
  for (let i = 0; i < 2500; i++) { g.fillStyle = `rgba(80,60,30,${Math.random() * 0.055})`; g.fillRect(Math.random() * W, Math.random() * H, 2, 2); }
  g.fillStyle = '#b31e26'; g.fillRect(0, H * 0.035, W, H * 0.17);
  fitText(g, 'DAILY BUGLE', W / 2, H * 0.12, W * 0.88, 900, W * 0.235, F_DISPLAY, '#fff8e8');
  g.fillStyle = '#1a1920';
  fitText(g, 'NEW YORK\'S FINEST NEWS  ·  LATE EDITION', W / 2, H * 0.235, W * 0.8, 700, W * 0.037, F_UI, '#3a2f26');
  g.fillRect(W * 0.06, H * 0.255, W * 0.88, 4);
  fitText(g, 'SPIDER-MAN:', W / 2, H * 0.345, W * 0.86, 900, W * 0.21, F_DISPLAY, '#121117');
  fitText(g, 'THREAT OR MENACE?', W / 2, H * 0.46, W * 0.86, 900, W * 0.148, F_DISPLAY, '#b31e26');
  g.fillStyle = '#22314d'; g.fillRect(W * 0.08, H * 0.51, W * 0.84, H * 0.29);
  // spider emblem in photo
  g.strokeStyle = '#e9eef8'; g.lineWidth = W * 0.016; g.lineCap = 'round';
  const cx = W * 0.5, cy = H * 0.655, r = W * 0.105;
  g.beginPath(); g.ellipse(cx, cy, r * 0.62, r, 0, 0, TAU); g.stroke();
  for (let s of [-1, 1]) {
    g.beginPath(); g.moveTo(cx, cy); g.quadraticCurveTo(cx + s * r * 1.0, cy - r * 0.8, cx + s * r * 1.45, cy - r * 0.25); g.stroke();
    g.beginPath(); g.moveTo(cx, cy); g.quadraticCurveTo(cx + s * r * 1.0, cy - r * 0.1, cx + s * r * 1.55, cy + r * 0.2); g.stroke();
    g.beginPath(); g.moveTo(cx, cy); g.quadraticCurveTo(cx + s * r * 0.9, cy + r * 0.5, cx + s * r * 1.2, cy + r * 1.1); g.stroke();
    g.beginPath(); g.moveTo(cx, cy); g.quadraticCurveTo(cx + s * r * 0.5, cy + r * 0.6, cx + s * r * 0.55, cy + r * 1.3); g.stroke();
  }
  g.fillStyle = '#e9eef8';
  g.beginPath(); g.ellipse(cx - r * 0.28, cy - r * 0.25, r * 0.26, r * 0.15, -0.35, 0, TAU); g.fill();
  g.beginPath(); g.ellipse(cx + r * 0.28, cy - r * 0.25, r * 0.26, r * 0.15, 0.35, 0, TAU); g.fill();
  // article lines
  for (let i = 0; i < 5; i++) { g.fillStyle = 'rgba(40,32,25,0.6)'; g.fillRect(W * 0.08, H * (0.835 + i * 0.026), W * (0.84 - (i % 2) * 0.2), H * 0.011); }
  fitText(g, 'PHOTOS: P. PARKER', W * 0.92, H * 0.53, W * 0.4, 600, W * 0.03, F_UI, '#d7dbe6', 'right');
}

function drawWakandaScreen(g, W, H) {
  const bg = g.createLinearGradient(0, 0, W, H);
  bg.addColorStop(0, '#160a2d'); bg.addColorStop(0.6, '#2b1156'); bg.addColorStop(1, '#0d0720');
  g.fillStyle = bg; g.fillRect(0, 0, W, H);
  // geometric border
  g.strokeStyle = '#e8b84b'; g.lineWidth = W * 0.018;
  for (let i = 0; i < 9; i++) {
    const x = (i / 8) * W;
    g.beginPath(); g.moveTo(x, H * 0.05); g.lineTo(x + W / 16, H * 0.09); g.lineTo(x, H * 0.13); g.lineTo(x - W / 16, H * 0.09); g.closePath(); g.stroke();
    g.beginPath(); g.moveTo(x, H * 0.95); g.lineTo(x + W / 16, H * 0.91); g.lineTo(x, H * 0.87); g.lineTo(x - W / 16, H * 0.91); g.closePath(); g.stroke();
  }
  // panther mask lines
  const cx = W / 2, cy = H * 0.33, s = W * 0.26;
  const grd = g.createRadialGradient(cx, cy, 4, cx, cy, s * 2);
  grd.addColorStop(0, 'rgba(185,120,255,0.5)'); grd.addColorStop(1, 'rgba(100,40,200,0)');
  g.fillStyle = grd; g.fillRect(0, 0, W, H * 0.68);
  g.strokeStyle = '#f2c55c'; g.lineWidth = W * 0.032; g.lineJoin = 'round'; g.lineCap = 'round';
  g.beginPath();
  g.moveTo(cx - s * 0.95, cy + s * 0.2); g.lineTo(cx - s * 0.72, cy - s * 0.82); g.lineTo(cx - s * 0.3, cy - s * 0.42);
  g.lineTo(cx + s * 0.3, cy - s * 0.42); g.lineTo(cx + s * 0.72, cy - s * 0.82); g.lineTo(cx + s * 0.95, cy + s * 0.2);
  g.lineTo(cx + s * 0.5, cy + s * 0.86); g.lineTo(cx, cy + s * 1.12); g.lineTo(cx - s * 0.5, cy + s * 0.86); g.closePath(); g.stroke();
  g.strokeStyle = '#c893ff'; g.lineWidth = W * 0.038;
  g.beginPath(); g.moveTo(cx - s * 0.62, cy + s * 0.02); g.lineTo(cx - s * 0.2, cy + s * 0.12); g.lineTo(cx - s * 0.45, cy + s * 0.36); g.closePath(); g.stroke();
  g.beginPath(); g.moveTo(cx + s * 0.62, cy + s * 0.02); g.lineTo(cx + s * 0.2, cy + s * 0.12); g.lineTo(cx + s * 0.45, cy + s * 0.36); g.closePath(); g.stroke();
  fitText(g, 'WAKANDA', W / 2, H * 0.65, W * 0.86, 900, W * 0.3, F_DISPLAY, '#f4cf6f');
  fitText(g, 'FOREVER', W / 2, H * 0.77, W * 0.7, 900, W * 0.2, F_DISPLAY, '#ffffff');
  fitText(g, 'EMBASSY ROW  ·  OPEN DAY', W / 2, H * 0.87, W * 0.74, 700, W * 0.05, F_UI, '#d9b4ff');
  g.strokeStyle = 'rgba(242,197,92,0.55)'; g.lineWidth = 3; g.strokeRect(8, 8, W - 16, H - 16);
}

function drawOscorpScreen(g, W, H) {
  const bg = g.createLinearGradient(0, 0, 0, H);
  bg.addColorStop(0, '#04110d'); bg.addColorStop(1, '#0b2b22');
  g.fillStyle = bg; g.fillRect(0, 0, W, H);
  g.strokeStyle = 'rgba(80,240,160,0.18)'; g.lineWidth = 2;
  for (let r = 0; r < 7; r++) for (let c = 0; c < 7; c++) {
    const cx = c * W / 5 + (r % 2 ? W / 10 : 0), cy = r * H / 10, rad = W * 0.07;
    g.beginPath(); for (let k = 0; k < 6; k++) { const a = Math.PI / 3 * k + Math.PI / 6; k ? g.lineTo(cx + Math.cos(a) * rad, cy + Math.sin(a) * rad) : g.moveTo(cx + Math.cos(a) * rad, cy + Math.sin(a) * rad); } g.closePath(); g.stroke();
  }
  fitText(g, 'OSCORP', W / 2, H * 0.42, W * 0.86, 900, W * 0.29, F_DISPLAY, '#eafff2');
  fitText(g, 'TOMORROW, TODAY.', W / 2, H * 0.56, W * 0.74, 700, W * 0.066, F_UI, '#65f2a8');
  g.fillStyle = '#65f2a8'; g.fillRect(W * 0.2, H * 0.62, W * 0.6, 3);
  fitText(g, 'GENETICS  ·  ENERGY  ·  DEFENSE', W / 2, H * 0.72, W * 0.74, 600, W * 0.044, F_UI, '#a7e8c8');
  g.strokeStyle = 'rgba(101,242,168,0.5)'; g.lineWidth = 4; g.strokeRect(10, 10, W - 20, H - 20);
}

function drawTowerLogo(g, W, H) {
  g.clearRect(0, 0, W, H);
  const cx = W / 2, cy = H / 2, r = W * 0.42;
  const grd = g.createRadialGradient(cx, cy, 2, cx, cy, r * 1.2);
  grd.addColorStop(0, 'rgba(60,170,255,0.45)'); grd.addColorStop(0.7, 'rgba(10,30,70,0.85)'); grd.addColorStop(1, 'rgba(5,15,40,0)');
  g.fillStyle = grd; g.fillRect(0, 0, W, H);
  g.fillStyle = 'rgba(7,16,38,0.92)'; g.beginPath(); g.arc(cx, cy, r, 0, TAU); g.fill();
  g.strokeStyle = '#8fe6ff'; g.lineWidth = W * 0.045; g.beginPath(); g.arc(cx, cy, r * 0.94, 0, TAU); g.stroke();
  g.strokeStyle = 'rgba(255,255,255,0.8)'; g.lineWidth = W * 0.015; g.beginPath(); g.arc(cx, cy, r * 0.8, 0, TAU); g.stroke();
  g.strokeStyle = '#ffffff'; g.lineWidth = W * 0.085; g.lineJoin = 'round'; g.lineCap = 'round';
  const s = r * 0.62;
  g.beginPath(); g.moveTo(cx - s * 0.74, cy + s); g.lineTo(cx, cy - s); g.lineTo(cx + s * 0.74, cy + s); g.stroke();
  g.beginPath(); g.moveTo(cx - s * 0.42, cy + s * 0.28); g.lineTo(cx + s * 0.42, cy + s * 0.28); g.stroke();
  g.fillStyle = '#ffffff'; g.beginPath(); g.moveTo(cx, cy - s * 0.12); g.lineTo(cx + s * 0.25, cy + s * 0.46); g.lineTo(cx - s * 0.25, cy + s * 0.46); g.closePath(); g.fill();
}

function drawBanner(g, W, H, kind) {
  if (kind === 'cap') {
    g.fillStyle = '#b31e2b'; g.fillRect(0, 0, W, H);
    g.fillStyle = '#f4f0e8'; g.fillRect(0, H * 0.36, W, H * 0.1); g.fillRect(0, H * 0.56, W, H * 0.1);
    g.fillStyle = '#1e4ba6'; g.fillRect(0, H * 0.44, W, H * 0.12);
    g.fillStyle = '#fff'; g.beginPath();
    const cx = W / 2, cy = H * 0.5, r = W * 0.27;
    for (let i = 0; i < 10; i++) { const a = -Math.PI / 2 + i * Math.PI / 5, rr = i % 2 ? r * 0.42 : r; g.lineTo(cx + Math.cos(a) * rr, cy + Math.sin(a) * rr); }
    g.closePath(); g.fill();
  } else if (kind === 'stark') {
    const grd = g.createLinearGradient(0, 0, 0, H); grd.addColorStop(0, '#0b2a54'); grd.addColorStop(1, '#07142e');
    g.fillStyle = grd; g.fillRect(0, 0, W, H);
    g.strokeStyle = '#ffcf5a'; g.lineWidth = W * 0.07; g.strokeRect(W * 0.08, H * 0.04, W * 0.84, H * 0.92);
    g.fillStyle = '#8be9ff'; g.beginPath(); g.arc(W / 2, H * 0.32, W * 0.2, 0, TAU); g.fill();
    fitText(g, 'STARK', W / 2, H * 0.62, W * 0.8, 900, W * 0.34, F_DISPLAY, '#ffffff');
    fitText(g, 'EXPO', W / 2, H * 0.74, W * 0.7, 900, W * 0.3, F_DISPLAY, '#ffcf5a');
  } else if (kind === 'wakanda') {
    g.fillStyle = '#24104a'; g.fillRect(0, 0, W, H);
    g.strokeStyle = '#f0c65c'; g.lineWidth = W * 0.07;
    for (let i = 0; i < 4; i++) { g.beginPath(); g.moveTo(0, H * (0.08 + i * 0.27)); g.lineTo(W / 2, H * (0.2 + i * 0.27)); g.lineTo(W, H * (0.08 + i * 0.27)); g.stroke(); }
    g.fillStyle = '#c08bff'; g.beginPath(); g.arc(W / 2, H * 0.5, W * 0.16, 0, TAU); g.fill();
  } else {
    g.fillStyle = '#0c2148'; g.fillRect(0, 0, W, H);
    g.fillStyle = '#ffd66b'; g.fillRect(0, H * 0.42, W, H * 0.16);
    g.fillStyle = '#e63b2e'; g.beginPath(); g.arc(W / 2, H * 0.5, W * 0.3, 0, TAU); g.fill();
    g.fillStyle = '#fff'; g.beginPath(); g.arc(W / 2, H * 0.5, W * 0.17, 0, TAU); g.fill();
  }
}

function createScreen(w, h, drawFn, pixelW = 512) {
  const canvas = document.createElement('canvas');
  const pixelH = Math.round(pixelW * h / w);
  canvas.width = pixelW; canvas.height = pixelH;
  const g = canvas.getContext('2d');
  drawFn(g, pixelW, pixelH);
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  const group = new THREE.Group();
  const frameMat = new THREE.MeshStandardMaterial({ color: 0x0d1220, roughness: 0.45, metalness: 0.75 });
  const frame = new THREE.Mesh(new THREE.BoxGeometry(w + 0.9, h + 0.9, 0.5), frameMat);
  frame.position.z = -0.3;
  group.add(frame);
  const mat = new THREE.MeshBasicMaterial({ map: tex, toneMapped: false, fog: true });
  const screen = new THREE.Mesh(new THREE.PlaneGeometry(w, h), mat);
  screen.position.z = 0.02;
  group.add(screen);
  // neon trim
  const trimMat = new THREE.MeshBasicMaterial({ color: 0x55d8ff, toneMapped: false });
  const trim = new THREE.Mesh(new THREE.BoxGeometry(w + 0.95, 0.12, 0.56), trimMat);
  trim.position.set(0, -(h / 2 + 0.5), -0.28);
  group.add(trim);
  return {
    group, canvas, g, tex, drawFn, pixelW, pixelH,
    redraw() { drawFn(g, pixelW, pixelH); tex.needsUpdate = true; },
  };
}

function buildPlazaScreens(scene, screens) {
  const defs = [
    { x: -36, z: -48.4, w: 15, h: 19, draw: drawAvengersScreen, y: 12.1, facing: 0, legs: true },
    { x: 36, z: -48.4, w: 15, h: 19, draw: drawStarkScreen, y: 12.1, facing: 0, legs: true },
    { x: -65.7, z: -18, w: 12, h: 15.5, draw: drawWakandaScreen, y: 11.2, facing: Math.PI / 2, legs: false },
    { x: 65.7, z: -16, w: 12, h: 15.5, draw: drawBugleScreen, y: 11.2, facing: -Math.PI / 2, legs: false },
  ];
  const legMat = new THREE.MeshStandardMaterial({ color: 0x151a26, roughness: 0.5, metalness: 0.7 });
  for (const d of defs) {
    const s = createScreen(d.w, d.h, d.draw, 512);
    s.group.position.set(d.x, d.y, d.z);
    s.group.rotation.y = d.facing;
    scene.add(s.group);
    screens.push(s);
    if (d.legs) {
      for (const off of [-d.w * 0.33, d.w * 0.33]) {
        const leg = new THREE.Mesh(new THREE.BoxGeometry(0.9, 2.6, 0.9), legMat);
        leg.position.set(d.x + off, 1.36, d.z - 0.35);
        scene.add(leg);
      }
      const base = new THREE.Mesh(new THREE.BoxGeometry(d.w + 2.2, 0.35, 1.8), legMat);
      base.position.set(d.x, 0.24, d.z - 0.25);
      scene.add(base);
    }
    // Soft additive glow wash in front of each screen
    const glow = makeGlowSprite(d.facing === 0 ? (d.x < 0 ? '#ff8a4a' : '#55d5ff') : '#c188ff', d.h * 1.5, 0.22);
    glow.position.set(d.x + Math.sin(d.facing) * 2, d.y, d.z + Math.cos(d.facing) * 2);
    scene.add(glow);
  }
  // Oscorp screen high up on the distant tower, facing the plaza
  const osc = createScreen(20, 8, drawOscorpScreen, 512);
  osc.group.position.set(-150, 61, -150 + 12.8);
  scene.add(osc.group);
  screens.push(osc);
}

function drawStarkWide(g, W, H) {
  const bg = g.createLinearGradient(0, 0, W, 0);
  bg.addColorStop(0, '#04182c'); bg.addColorStop(0.5, '#083a56'); bg.addColorStop(1, '#051226');
  g.fillStyle = bg; g.fillRect(0, 0, W, H);
  g.strokeStyle = 'rgba(120,228,255,0.8)'; g.lineWidth = 4; g.strokeRect(7, 7, W - 14, H - 14);
  g.strokeStyle = '#7ee6ff'; g.lineWidth = 7; g.beginPath(); g.arc(H * 0.52, H * 0.5, H * 0.28, 0, TAU); g.stroke();
  g.fillStyle = '#c8f6ff'; g.beginPath(); g.arc(H * 0.52, H * 0.5, H * 0.12, 0, TAU); g.fill();
  fitText(g, 'STARK EXPO', W * 0.6, H * 0.42, W * 0.62, 900, H * 0.65, F_DISPLAY, '#effdff');
  fitText(g, 'FUTURE UNLEASHED', W * 0.6, H * 0.78, W * 0.5, 700, H * 0.2, F_UI, '#ffcf5a');
}

function buildLandmarkDetails(scene, landmarkTops, beacons, screens) {
  const blue = new THREE.MeshBasicMaterial({ color: 0x62dcff, toneMapped: false });
  const purple = new THREE.MeshBasicMaterial({ color: 0xb478ff, toneMapped: false });
  const gold = new THREE.MeshBasicMaterial({ color: 0xffc95a, toneMapped: false });
  const green = new THREE.MeshBasicMaterial({ color: 0x64f0a5, toneMapped: false });
  const red = new THREE.MeshBasicMaterial({ color: 0xff4a3d, toneMapped: false });

  for (const lm of landmarkTops) {
    const { x, z, h, style } = lm;
    // rooftop beacon
    const beacon = makeGlowSprite(style === 'oscorp' ? '#65f2a8' : style === 'expo' ? '#6fe6ff' : style === 'wakanda' ? '#c08bff' : '#ff5a45', 5.5, 0.9);
    beacon.position.set(x, h + 2.6, z);
    scene.add(beacon);
    beacons.push({ sprite: beacon, base: 5.5, speed: 1.2 + Math.random() * 1.4, phase: Math.random() * 6 });
    if (style === 'tower') {
      // Halo rings + spire
      const ringMat = new THREE.MeshBasicMaterial({ color: 0x62dcff, toneMapped: false, transparent: true, opacity: 0.9 });
      const r1 = new THREE.Mesh(new THREE.TorusGeometry(17.5, 0.22, 8, 72), ringMat);
      r1.rotation.x = Math.PI / 2; r1.position.set(x, h - 7, z); scene.add(r1);
      const r2 = new THREE.Mesh(new THREE.TorusGeometry(12.2, 0.16, 8, 64), ringMat);
      r2.rotation.x = Math.PI / 2; r2.position.set(x, h - 2.5, z); scene.add(r2);
      // light bands wrapping the shaft
      for (const y of [h - 22, h - 19.2, h - 10.2]) {
        const band = new THREE.Mesh(new THREE.BoxGeometry(30.5, 0.35, 30.5), blue);
        band.position.set(x, y, z); scene.add(band);
      }
      const spire = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.38, 9, 8), new THREE.MeshStandardMaterial({ color: 0x9aa7bb, metalness: 0.9, roughness: 0.3 }));
      spire.position.set(x, h + 4.5, z); scene.add(spire);
      // A logo on the front face
      const logoTex = document.createElement('canvas'); logoTex.width = logoTex.height = 512;
      drawTowerLogo(logoTex.getContext('2d'), 512, 512);
      const tex = new THREE.CanvasTexture(logoTex); tex.colorSpace = THREE.SRGBColorSpace;
      const logo = new THREE.Mesh(new THREE.PlaneGeometry(15, 15), new THREE.MeshBasicMaterial({ map: tex, transparent: true, toneMapped: false, depthWrite: false }));
      logo.position.set(x, h - 14, z + 15.25); scene.add(logo);
      const glow = makeGlowSprite('#57cfff', 30, 0.35); glow.position.set(x, h - 14, z + 15.7); scene.add(glow);
    } else if (style === 'expo') {
      const cx = x + 8, cz = z + 8;
      const arc = new THREE.Mesh(new THREE.TorusGeometry(5.2, 0.35, 8, 40), blue);
      arc.position.set(cx, h - 8, cz + 4.7); scene.add(arc);
      const core = makeGlowSprite('#7fe8ff', 16, 0.85); core.position.set(cx, h - 8, cz + 5.1); scene.add(core);
      const sign = createScreen(17, 5.4, drawStarkWide, 512);
      sign.group.position.set(cx - 3, 38, cz + 11.75); scene.add(sign.group); screens.push(sign);
    } else if (style === 'sanctum') {
      const win = new THREE.Mesh(new THREE.CircleGeometry(3.4, 32), new THREE.MeshBasicMaterial({ color: 0xffbe5c, toneMapped: false }));
      win.position.set(x, 25, z + 16.15); scene.add(win);
      const wRing = new THREE.Mesh(new THREE.TorusGeometry(3.7, 0.26, 8, 32), gold);
      wRing.position.set(x, 25, z + 16.3); scene.add(wRing);
      const rays = new THREE.Mesh(new THREE.TorusGeometry(2.1, 0.13, 6, 24), gold);
      rays.position.set(x, 25, z + 16.45); scene.add(rays);
      const gl = makeGlowSprite('#ffb347', 12, 0.6); gl.position.set(x, 25, z + 16.8); scene.add(gl);
    } else if (style === 'wakanda') {
      const halo = new THREE.Mesh(new THREE.TorusGeometry(12.5, 0.2, 8, 48), purple);
      halo.rotation.x = Math.PI / 2; halo.position.set(x, h - 4, z); scene.add(halo);
      const gem = makeGlowSprite('#bd7bff', 14, 0.6); gem.position.set(x, h + 1, z); scene.add(gem);
    } else if (style === 'bugle') {
      const sign = createScreen(16, 4.6, (g, W, H) => {
        g.fillStyle = '#b31e26'; g.fillRect(0, 0, W, H);
        g.strokeStyle = '#fff3dd'; g.lineWidth = 6; g.strokeRect(8, 8, W - 16, H - 16);
        fitText(g, 'DAILY BUGLE', W / 2, H * 0.52, W * 0.84, 900, H * 0.78, F_DISPLAY, '#fff8e8');
      }, 512);
      sign.group.position.set(x, h - 5, z - 18.75); sign.group.rotation.y = Math.PI; scene.add(sign.group); screens.push(sign);
    } else if (style === 'oscorp') {
      const halo = new THREE.Mesh(new THREE.TorusGeometry(8.2, 0.22, 8, 48), green);
      halo.rotation.x = Math.PI / 2; halo.position.set(x, h - 9, z); scene.add(halo);
      const gem = makeGlowSprite('#65f2a8', 14, 0.65); gem.position.set(x, h + 4, z); scene.add(gem);
    } else if (style === 'baxter') {
      const sign = createScreen(10, 10, (g, W, H) => {
        g.fillStyle = '#0d2448'; g.fillRect(0, 0, W, H);
        g.strokeStyle = '#7ec8ff'; g.lineWidth = 14; g.strokeRect(16, 16, W - 32, H - 32);
        fitText(g, '4', W / 2, H * 0.55, W * 0.62, 900, H * 0.9, F_DISPLAY, '#eaf7ff');
      }, 256);
      sign.group.position.set(x, h - 4, z - 10.75); sign.group.rotation.y = Math.PI; scene.add(sign.group); screens.push(sign);
    } else {
      const halo = new THREE.Mesh(new THREE.TorusGeometry(7.5, 0.18, 8, 40), gold);
      halo.rotation.x = Math.PI / 2; halo.position.set(x, h - 2, z); scene.add(halo);
    }
  }
}

// ---------------------------------------------------------------------------
// Ground, roads, plaza and landmarks
// ---------------------------------------------------------------------------
function buildGround(scene) {
  // Ocean
  const waterUniforms = { uTime: { value: 0 } };
  const waterMat = new THREE.ShaderMaterial({
    uniforms: waterUniforms,
    vertexShader: `varying vec3 vW; void main(){ vec4 w = modelMatrix * vec4(position,1.0); vW = w.xyz; gl_Position = projectionMatrix * viewMatrix * w; }`,
    fragmentShader: `
      precision highp float; varying vec3 vW; uniform float uTime;
      void main(){
        float w = sin(vW.x*0.08 + uTime*0.5) + sin(vW.z*0.11 - uTime*0.35) + sin((vW.x+vW.z)*0.045 + uTime*0.25);
        vec3 deep = vec3(0.015, 0.035, 0.085);
        vec3 shal = vec3(0.04, 0.10, 0.19);
        vec3 col = mix(deep, shal, 0.45 + w*0.12);
        float glint = smoothstep(0.72, 1.0, sin(vW.x*0.19 + sin(vW.z*0.09 + uTime*0.3)*2.2)*0.5+0.5) * smoothstep(0.78, 1.0, sin(vW.z*0.15 - uTime*0.22 + 1.3)*0.5+0.5);
        col += vec3(1.0, 0.45, 0.25) * glint * 0.55;
        float dsun = max(0.0, 1.0 - abs(vW.x + vW.z * 0.42 + 40.0) / 380.0);
        col += vec3(1.0, 0.38, 0.20) * pow(dsun, 3.0) * 0.23 * (0.7 + 0.3*w);
        float dist = length(vW.xz);
        col = mix(col, vec3(0.62, 0.28, 0.26), smoothstep(420.0, 1150.0, dist));
        gl_FragColor = vec4(col, 1.0);
      }`,
  });
  const water = new THREE.Mesh(new THREE.PlaneGeometry(2600, 2600), waterMat);
  water.rotation.x = -Math.PI / 2; water.position.y = -0.55;
  scene.add(water);

  // Sea wall / land base
  const wall = new THREE.Mesh(new THREE.BoxGeometry(507, 1.0, 507), new THREE.MeshStandardMaterial({ color: 0x333846, roughness: 0.88 }));
  wall.position.y = -0.47; scene.add(wall);
  const base = new THREE.Mesh(new THREE.PlaneGeometry(504, 504), new THREE.MeshStandardMaterial({ color: 0x2a2e38, roughness: 0.95 }));
  base.rotation.x = -Math.PI / 2; base.position.y = 0.0; base.receiveShadow = true; scene.add(base);

  // Roads
  const roadTexV = makeRoadTexture();
  const roadMatV = new THREE.MeshStandardMaterial({ map: roadTexV, roughness: 0.9, metalness: 0.08 });
  const makeRoad = (horizontal, coord, center, len, y) => {
    const tex = makeRoadTexture();
    tex.center.set(0.5, 0.5);
    if (horizontal) { tex.rotation = Math.PI / 2; tex.repeat.set(len / 14, 1); }
    else tex.repeat.set(1, len / 14);
    const mat = new THREE.MeshStandardMaterial({ map: tex, roughness: 0.9, metalness: 0.08 });
    const geo = horizontal ? new THREE.PlaneGeometry(len, 14).rotateX(-Math.PI / 2) : new THREE.PlaneGeometry(14, len).rotateX(-Math.PI / 2);
    const mesh = new THREE.Mesh(geo, mat);
    mesh.position.set(horizontal ? center : coord, y, horizontal ? coord : center);
    mesh.receiveShadow = true;
    scene.add(mesh);
  };
  for (const x of ROADS) {
    if (x === 0) { makeRoad(false, 0, -150, 194, 0.012); makeRoad(false, 0, 150, 194, 0.012); }
    else makeRoad(false, x, 0, 494, 0.012);
  }
  for (const z of ROADS) {
    if (z === 0) { makeRoad(true, 0, -150, 194, 0.016); makeRoad(true, 0, 150, 194, 0.016); }
    else makeRoad(true, z, 0, 494, 0.016);
  }

  // Intersection plates + zebra crossings (instanced)
  const inter = [];
  for (const x of ROADS) for (const z of ROADS) {
    if (x === 0 && z === 0) continue;
    if (x === 0 && Math.abs(z) < 53) continue;
    if (z === 0 && Math.abs(x) < 53) continue;
    inter.push([x, z]);
  }
  const plateGeo = new THREE.PlaneGeometry(14, 14).rotateX(-Math.PI / 2);
  const plateMat = new THREE.MeshStandardMaterial({ color: 0x252833, roughness: 0.93 });
  const plates = new THREE.InstancedMesh(plateGeo, plateMat, inter.length);
  const dummy = new THREE.Object3D();
  const stripes = new THREE.InstancedMesh(
    new THREE.BoxGeometry(1, 0.01, 1),
    new THREE.MeshBasicMaterial({ color: 0xd9dce6, transparent: true, opacity: 0.6, toneMapped: false }), inter.length * 28);
  stripes.frustumCulled = false;
  let si = 0;
  inter.forEach(([x, z], i) => {
    dummy.position.set(x, 0.025, z); dummy.rotation.set(0, 0, 0); dummy.scale.set(1, 1, 1); dummy.updateMatrix();
    plates.setMatrixAt(i, dummy.matrix);
    // north & south zebra crossings (stripes span x)
    for (const s of [-1, 1]) for (let k = 0; k < 7; k++) {
      dummy.position.set(x - 4.86 + k * 1.62, 0.034, z + s * 9.6); dummy.scale.set(0.72, 1, 3.1); dummy.updateMatrix(); stripes.setMatrixAt(si++, dummy.matrix);
    }
    // east & west zebra crossings (stripes span z)
    for (const s of [-1, 1]) for (let k = 0; k < 7; k++) {
      dummy.position.set(x + s * 9.6, 0.034, z - 4.86 + k * 1.62); dummy.scale.set(3.1, 1, 0.72); dummy.updateMatrix(); stripes.setMatrixAt(si++, dummy.matrix);
    }
  });
  plates.instanceMatrix.needsUpdate = true; stripes.instanceMatrix.needsUpdate = true;
  scene.add(plates, stripes);

  // Sidewalk slabs on every non-plaza block
  const sidewalkTex = makePavingTexture('sidewalk');
  sidewalkTex.repeat.set(15, 15);
  const slabGeo = new THREE.BoxGeometry(46, 0.16, 46).translate(0, -0.02, 0);
  const slabMat = new THREE.MeshStandardMaterial({ map: sidewalkTex, roughness: 0.92, metalness: 0.02, color: 0xc8ccd8 });
  const slabs = new THREE.InstancedMesh(slabGeo, slabMat, 60);
  let bi = 0;
  for (const cz of LANDS) for (const cx of LANDS) {
    if (isCentral(cx, cz)) continue;
    dummy.position.set(cx, 0.04, cz); dummy.rotation.set(0, 0, 0); dummy.scale.set(1, 1, 1); dummy.updateMatrix();
    slabs.setMatrixAt(bi++, dummy.matrix);
  }
  slabs.receiveShadow = true;
  scene.add(slabs);

  // Central plaza paving
  const plazaTex = makePavingTexture('plaza');
  plazaTex.repeat.set(15, 15);
  const plaza = new THREE.Mesh(new THREE.PlaneGeometry(106, 106).rotateX(-Math.PI / 2), new THREE.MeshStandardMaterial({ map: plazaTex, roughness: 0.86, metalness: 0.05, color: 0xd4d0da }));
  plaza.position.y = 0.061; plaza.receiveShadow = true;
  scene.add(plaza);

  // Central curb ring
  const curbMat = new THREE.MeshStandardMaterial({ color: 0x8e93a4, roughness: 0.8 });
  for (const [x, z, w, d] of [[0, 53.3, 107, 0.7], [0, -53.3, 107, 0.7], [53.3, 0, 0.7, 107], [-53.3, 0, 0.7, 107]]) {
    const m = new THREE.Mesh(new THREE.BoxGeometry(w, 0.16, d), curbMat); m.position.set(x, 0.04, z); scene.add(m);
  }

  // Concrete strip on the south edge of tower block with logo accents
  return { waterUniforms };
}

function buildPlazaEmblem(scene) {
  const darkMetal = new THREE.MeshStandardMaterial({ color: 0x2b2f40, roughness: 0.45, metalness: 0.75 });
  const gold = new THREE.MeshStandardMaterial({ color: 0xffc64f, roughness: 0.28, metalness: 0.85, emissive: 0xff9a2e, emissiveIntensity: 0.55 });
  const pale = new THREE.MeshStandardMaterial({ color: 0xc9cedd, roughness: 0.5, metalness: 0.5 });

  const disc = new THREE.Mesh(new THREE.CircleGeometry(17.6, 64).rotateX(-Math.PI / 2), darkMetal);
  disc.position.set(0, 0.069, 0); scene.add(disc);
  for (const [r0, r1, mat, y] of [[17.0, 17.45, gold, 0.074], [15.3, 15.5, pale, 0.075], [13.0, 13.2, gold, 0.075], [9.6, 9.72, pale, 0.075]]) {
    const ring = new THREE.Mesh(new THREE.RingGeometry(r0, r1, 80).rotateX(-Math.PI / 2), mat);
    ring.position.set(0, y, 0); scene.add(ring);
  }
  // Giant 'A' laid into the plaza
  const barGeo = new THREE.BoxGeometry(0.95, 0.035, 15.4);
  for (const s of [-1, 1]) {
    const bar = new THREE.Mesh(barGeo, gold);
    bar.position.set(s * 2.55, 0.08, 0.3);
    bar.rotation.y = s * 0.332;
    scene.add(bar);
  }
  const cross = new THREE.Mesh(new THREE.BoxGeometry(5.5, 0.035, 0.85), gold);
  cross.position.set(0, 0.08, 2.6); scene.add(cross);
  // radial tick marks
  const tickGeo = new THREE.BoxGeometry(0.18, 0.02, 1.3);
  for (let i = 0; i < 24; i++) {
    const a = i / 24 * TAU;
    const tick = new THREE.Mesh(tickGeo, pale);
    tick.position.set(Math.cos(a) * 18.5, 0.07, Math.sin(a) * 18.5);
    tick.rotation.y = -a + Math.PI / 2;
    scene.add(tick);
  }
}

function buildQuinjet(scene) {
  const g = new THREE.Group();
  const bodyMat = new THREE.MeshStandardMaterial({ color: 0x1d2638, roughness: 0.34, metalness: 0.8 });
  const panelMat = new THREE.MeshStandardMaterial({ color: 0x39465e, roughness: 0.4, metalness: 0.7 });
  const goldMat = new THREE.MeshStandardMaterial({ color: 0xf2b43a, roughness: 0.35, metalness: 0.8, emissive: 0x5a3200, emissiveIntensity: 0.3 });
  const glassMat = new THREE.MeshStandardMaterial({ color: 0x091b33, roughness: 0.05, metalness: 0.95, emissive: 0x1d6fa8, emissiveIntensity: 0.45 });
  const glowMat = new THREE.MeshBasicMaterial({ color: 0x78e8ff, toneMapped: false });

  const fus = new THREE.Mesh(new THREE.CylinderGeometry(1.28, 1.72, 7.6, 12).rotateX(Math.PI / 2), bodyMat);
  fus.position.set(0, 1.25, -0.5); g.add(fus);
  const nose = new THREE.Mesh(new THREE.ConeGeometry(1.28, 3.6, 12).rotateX(Math.PI / 2), bodyMat);
  nose.position.set(0, 1.25, 5.05); g.add(nose);
  const canopy = new THREE.Mesh(new THREE.SphereGeometry(1.0, 14, 8, 0, TAU, 0, Math.PI / 2), glassMat);
  canopy.scale.set(0.78, 0.72, 2.15); canopy.position.set(0, 2.25, 1.75); g.add(canopy);
  // gold leading-edge accents
  const stripeGeo = new THREE.BoxGeometry(0.12, 0.16, 7.2);
  for (const s of [-1, 1]) {
    const stripe = new THREE.Mesh(stripeGeo, goldMat); stripe.position.set(s * 1.62, 1.22, -0.6); stripe.rotation.z = s * -0.06; g.add(stripe);
  }
  // Wings
  for (const s of [-1, 1]) {
    const wing = new THREE.Mesh(new THREE.BoxGeometry(5.8, 0.2, 2.8), panelMat);
    wing.position.set(s * 3.55, 1.05, -1.45); wing.rotation.y = s * 0.38; wing.rotation.z = s * -0.06; g.add(wing);
    const winglet = new THREE.Mesh(new THREE.BoxGeometry(0.22, 1.15, 1.7), bodyMat);
    winglet.position.set(s * 6.18, 1.45, -2.25); winglet.rotation.z = s * -0.22; g.add(winglet);
    const engine = new THREE.Mesh(new THREE.CylinderGeometry(0.62, 0.72, 3.0, 10).rotateX(Math.PI / 2), bodyMat);
    engine.position.set(s * 2.35, 1.22, -2.4); g.add(engine);
    const nozzle = new THREE.Mesh(new THREE.CircleGeometry(0.56, 16), glowMat);
    nozzle.position.set(s * 2.35, 1.22, -3.92); nozzle.rotation.y = Math.PI; g.add(nozzle);
    const ex = makeGlowSprite('#6fdcff', 4.2, 0.85); ex.position.set(s * 2.35, 1.22, -4.1); g.add(ex);
    const ac = new THREE.Mesh(new THREE.BoxGeometry(2.0, 0.08, 0.7), goldMat); ac.position.set(s * 3.4, 1.16, -1.7); ac.rotation.y = s * 0.38; g.add(ac);
  }
  // Tail fin
  const fin = new THREE.Mesh(new THREE.BoxGeometry(0.22, 2.6, 2.1), bodyMat);
  fin.position.set(0, 2.4, -3.15); fin.rotation.x = -0.28; g.add(fin);
  const finTip = new THREE.Mesh(new THREE.BoxGeometry(0.26, 0.45, 0.8), goldMat);
  finTip.position.set(0, 3.55, -3.7); finTip.rotation.x = -0.28; g.add(finTip);
  // Belly skids
  for (const s of [-1, 1]) {
    const skid = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.5, 3.2), panelMat); skid.position.set(s * 1.1, 0.02, 0.3); g.add(skid);
  }
  g.position.set(0, 0.25, -39);
  g.scale.setScalar(1.12);
  g.traverse((o) => { if (o.isMesh) { o.castShadow = true; o.receiveShadow = true; } });
  scene.add(g);

  // Landing pad
  const pad = new THREE.Mesh(new THREE.CircleGeometry(9.2, 56).rotateX(-Math.PI / 2), new THREE.MeshStandardMaterial({ color: 0x242938, roughness: 0.55, metalness: 0.55 }));
  pad.position.set(0, 0.07, -39); pad.receiveShadow = true; scene.add(pad);
  const ringA = new THREE.Mesh(new THREE.RingGeometry(8.7, 9.15, 64).rotateX(-Math.PI / 2), new THREE.MeshBasicMaterial({ color: 0xffc64f, toneMapped: false }));
  ringA.position.set(0, 0.078, -39); scene.add(ringA);
  const ringB = new THREE.Mesh(new THREE.RingGeometry(5.6, 5.72, 48).rotateX(-Math.PI / 2), new THREE.MeshBasicMaterial({ color: 0x7adeff, toneMapped: false }));
  ringB.position.set(0, 0.08, -39); scene.add(ringB);
  const hGeo = new THREE.BoxGeometry(3.2, 0.02, 0.55);
  const hMat = new THREE.MeshBasicMaterial({ color: 0xd8dce8, toneMapped: false });
  for (const z of [-40.7, -37.3]) { const h = new THREE.Mesh(hGeo, hMat); h.position.set(0, 0.085, z); scene.add(h); }
  for (const x of [-1.35, 1.35]) { const h = new THREE.Mesh(new THREE.BoxGeometry(0.55, 0.02, 3.9), hMat); h.position.set(x, 0.085, -39); scene.add(h); }
  const padGlow = makeGlowSprite('#62d8ff', 10, 0.35); padGlow.position.set(0, 1.3, -39); scene.add(padGlow);
  return g;
}

function makeTree(scene, x, z, s = 1) {
  const g = new THREE.Group();
  const trunk = new THREE.Mesh(new THREE.CylinderGeometry(0.2, 0.32, 3.0, 6), new THREE.MeshStandardMaterial({ color: 0x5b4031, roughness: 0.95 }));
  trunk.position.y = 1.5; g.add(trunk);
  const leafA = new THREE.MeshStandardMaterial({ color: 0x2f6f4f, roughness: 0.92 });
  const leafB = new THREE.MeshStandardMaterial({ color: 0x3e8656, roughness: 0.9 });
  const f1 = new THREE.Mesh(new THREE.IcosahedronGeometry(1.85, 1), leafA); f1.position.y = 4.1; f1.scale.set(1, 0.9, 1); g.add(f1);
  const f2 = new THREE.Mesh(new THREE.IcosahedronGeometry(1.3, 1), leafB); f2.position.set(0.75, 5.2, -0.3); g.add(f2);
  const f3 = new THREE.Mesh(new THREE.IcosahedronGeometry(1.2, 1), leafA); f3.position.set(-0.7, 4.8, 0.5); g.add(f3);
  g.position.set(x, GROUND_Y, z); g.scale.setScalar(s);
  g.traverse((o) => { if (o.isMesh) { o.castShadow = true; o.receiveShadow = true; } });
  scene.add(g);
  return g;
}

function makeBanner(scene, x, z, kind, color, swayList) {
  const c = document.createElement('canvas'); c.width = 160; c.height = 360;
  const g = c.getContext('2d'); drawBanner(g, 160, 360, kind);
  const tex = new THREE.CanvasTexture(c); tex.colorSpace = THREE.SRGBColorSpace;
  const poleMat = new THREE.MeshStandardMaterial({ color: 0x9aa1b2, roughness: 0.35, metalness: 0.85 });
  const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.1, 0.16, 11.5, 8), poleMat); pole.position.set(x, 5.8, z); scene.add(pole);
  const orb = new THREE.Mesh(new THREE.SphereGeometry(0.26, 12, 8), new THREE.MeshBasicMaterial({ color, toneMapped: false })); orb.position.set(x, 11.65, z); scene.add(orb);
  const geo = new THREE.PlaneGeometry(2.25, 5.2, 1, 6);
  const mat = new THREE.MeshStandardMaterial({ map: tex, roughness: 0.8, side: THREE.DoubleSide, emissive: 0xffffff, emissiveMap: tex, emissiveIntensity: 0.22 });
  const flag = new THREE.Mesh(geo, mat); flag.position.set(x + 1.25, 8.4, z); flag.castShadow = true; scene.add(flag);
  swayList.push({ mesh: flag, baseX: x + 1.25, phase: Math.random() * 6 });
}

function makeBench(scene, x, z, rot) {
  const g = new THREE.Group();
  const wood = new THREE.MeshStandardMaterial({ color: 0x6d4d38, roughness: 0.8 });
  const metal = new THREE.MeshStandardMaterial({ color: 0x242a37, roughness: 0.5, metalness: 0.7 });
  const seat = new THREE.Mesh(new THREE.BoxGeometry(3.2, 0.14, 0.8), wood); seat.position.y = 0.62; g.add(seat);
  const back = new THREE.Mesh(new THREE.BoxGeometry(3.2, 0.75, 0.12), wood); back.position.set(0, 1.0, -0.36); back.rotation.x = -0.15; g.add(back);
  for (const s of [-1, 1]) { const leg = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.62, 0.8), metal); leg.position.set(s * 1.3, 0.31, 0); g.add(leg); }
  g.position.set(x, GROUND_Y, z); g.rotation.y = rot;
  g.traverse((o) => { if (o.isMesh) { o.castShadow = true; o.receiveShadow = true; } });
  scene.add(g);
}

function makeLamp(scene, x, z, rot, lamps) {
  const g = new THREE.Group();
  const poleMat = new THREE.MeshStandardMaterial({ color: 0x1c2230, roughness: 0.45, metalness: 0.8 });
  const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.09, 0.15, 6.4, 8), poleMat); pole.position.y = 3.2; g.add(pole);
  const arm = new THREE.Mesh(new THREE.BoxGeometry(0.1, 0.1, 1.4), poleMat); arm.position.set(0, 6.35, 0.6); g.add(arm);
  const head = new THREE.Mesh(new THREE.BoxGeometry(0.45, 0.16, 0.7), poleMat); head.position.set(0, 6.25, 1.25); g.add(head);
  const bulb = new THREE.Mesh(new THREE.SphereGeometry(0.18, 8, 6), new THREE.MeshBasicMaterial({ color: 0xffd9a0, toneMapped: false })); bulb.position.set(0, 6.08, 1.25); g.add(bulb);
  const gl = makeGlowSprite('#ffc27a', 3.4, 0.62); gl.position.set(0, 6.05, 1.25); g.add(gl);
  g.position.set(x, GROUND_Y, z); g.rotation.y = rot;
  scene.add(g);
  lamps.push({ sprite: gl, phase: Math.random() * 6 });
}

function buildPlazaProps(scene, swayList, lamps) {
  for (const [x, z, s] of [[-49, -8, 1.0], [-49.5, 15, 1.1], [-48.5, 35, 0.95], [49, -10, 1.05], [49.5, 13, 0.95], [48.5, 34, 1.1],
    [-45, -42, 1.0], [45, -43, 1.05], [-25, 40.5, 0.9], [26, 40.5, 0.92]]) makeTree(scene, x, z, s);
  for (const [x, z, r] of [[-44, 16, Math.PI / 2], [-44, 24, Math.PI / 2], [44, 16, -Math.PI / 2], [44, 24, -Math.PI / 2], [-18, 42, 0], [18, 42, 0]]) makeBench(scene, x, z, r);
  for (const [x, z, r] of [[-50, -22, Math.PI / 2], [-50, 4, Math.PI / 2], [-50, 28, Math.PI / 2], [-50, 46, Math.PI / 2], [50, -22, -Math.PI / 2], [50, 4, -Math.PI / 2], [50, 28, -Math.PI / 2], [50, 46, -Math.PI / 2]]) makeLamp(scene, x, z, r, lamps);
  makeBanner(scene, -23, -43.5, 'cap', '#ffd66b', swayList);
  makeBanner(scene, 23, -43.5, 'stark', '#6fdcff', swayList);
  makeBanner(scene, -57.5, -41, 'wakanda', '#c08bff', swayList);
  makeBanner(scene, 57.5, -41, 'marvel', '#ffd66b', swayList);
  // A few potted planters near the edges
  const potMat = new THREE.MeshStandardMaterial({ color: 0x3a3f4e, roughness: 0.8 });
  const bushMat = new THREE.MeshStandardMaterial({ color: 0x38724f, roughness: 0.95 });
  for (const [x, z] of [[-33, 38], [33, 38], [-34, -32], [34, -32], [-20, -32], [20, -32]]) {
    const pot = new THREE.Mesh(new THREE.CylinderGeometry(0.85, 0.65, 0.8, 8), potMat); pot.position.set(x, 0.46, z); pot.castShadow = true; scene.add(pot);
    const bush = new THREE.Mesh(new THREE.IcosahedronGeometry(0.82, 1), bushMat); bush.position.set(x, 1.35, z); bush.scale.y = 0.85; bush.castShadow = true; scene.add(bush);
  }
  // Rooftop water towers on a handful of low buildings for skyline texture
  const towerMat = new THREE.MeshStandardMaterial({ color: 0x5a3c2c, roughness: 0.9 });
  const legMat = new THREE.MeshStandardMaterial({ color: 0x1c2330, roughness: 0.7, metalness: 0.5 });
  for (const [x, z, base] of [[-120, -180, 36], [150, -30, 32], [-30, 150, 34], [180, 60, 40], [-180, 60, 32]]) {
    const tank = new THREE.Mesh(new THREE.CylinderGeometry(1.5, 1.7, 2.8, 10), towerMat); tank.position.set(x, base + 3.2, z); scene.add(tank);
    const cone = new THREE.Mesh(new THREE.ConeGeometry(1.7, 1.2, 10), legMat); cone.position.set(x, base + 5.2, z); scene.add(cone);
    for (const [ox, oz] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) { const l = new THREE.Mesh(new THREE.BoxGeometry(0.16, 2.0, 0.16), legMat); l.position.set(x + ox, base + 1.0, z + oz); scene.add(l); }
  }
}

function buildTraffic(scene) {
  const cars = [];
  const roadCenters = [-240, -180, -120, -60, 60, 120, 180, 240];
  const palette = ['#d9a520', '#c23b32', '#2f6ec4', '#d9dce3', '#3a3f4c', '#3f8c5a', '#e2e5ee', '#c2b280'];
  const bodyMats = palette.map((c) => new THREE.MeshStandardMaterial({ color: c, roughness: 0.35, metalness: 0.55 }));
  const glassMat = new THREE.MeshStandardMaterial({ color: 0x101a2c, roughness: 0.12, metalness: 0.9 });
  const tireMat = new THREE.MeshStandardMaterial({ color: 0x0d0f14, roughness: 0.9 });
  const headMat = new THREE.MeshBasicMaterial({ color: 0xfff1c4, toneMapped: false });
  const tailMat = new THREE.MeshBasicMaterial({ color: 0xff3b2e, toneMapped: false });
  const wheelGeo = new THREE.CylinderGeometry(0.34, 0.34, 0.26, 10).rotateZ(Math.PI / 2);
  const rng = mulberry32(9182);
  for (let i = 0; i < 22; i++) {
    const g = new THREE.Group();
    const bodyMat = bodyMats[Math.floor(rng() * bodyMats.length)];
    const body = new THREE.Mesh(new THREE.BoxGeometry(1.95, 0.56, 4.3), bodyMat); body.position.y = 0.62; body.castShadow = true; g.add(body);
    const lower = new THREE.Mesh(new THREE.BoxGeometry(2.02, 0.22, 4.4), bodyMat); lower.position.y = 0.4; g.add(lower);
    const cabin = new THREE.Mesh(new THREE.BoxGeometry(1.7, 0.55, 2.25), glassMat); cabin.position.set(0, 1.06, -0.18); g.add(cabin);
    const roof = new THREE.Mesh(new THREE.BoxGeometry(1.62, 0.1, 1.75), bodyMat); roof.position.set(0, 1.36, -0.22); g.add(roof);
    for (const [sx, sz] of [[-1, 1.35], [1, 1.35], [-1, -1.38], [1, -1.38]]) {
      const w = new THREE.Mesh(wheelGeo, tireMat); w.position.set(sx * 0.92, 0.36, sz); g.add(w);
    }
    for (const sx of [-0.62, 0.62]) {
      const hl = new THREE.Mesh(new THREE.BoxGeometry(0.34, 0.16, 0.06), headMat); hl.position.set(sx, 0.68, 2.16); g.add(hl);
      const tl = new THREE.Mesh(new THREE.BoxGeometry(0.38, 0.13, 0.06), tailMat); tl.position.set(sx, 0.7, -2.16); g.add(tl);
      if (i % 2 === 0) { const gl = makeGlowSprite('#ffe8b0', 1.7, 0.65); gl.position.set(sx, 0.68, 2.35); g.add(gl); }
    }
    const vertical = i % 2 === 0;
    const dir = rng() > 0.5 ? 1 : -1;
    const road = roadCenters[Math.floor(rng() * roadCenters.length)];
    const start = -240 + rng() * 480;
    const speed = 9 + rng() * 7;
    g.position.y = 0.02;
    let x, z, rotY;
    if (vertical) {
      x = road - 3.25 * dir; z = start; rotY = dir > 0 ? 0 : Math.PI;
    } else {
      x = start; z = road + 3.25 * dir; rotY = dir > 0 ? Math.PI / 2 : -Math.PI / 2;
    }
    g.position.set(x, 0.02, z); g.rotation.y = rotY;
    scene.add(g);
    cars.push({ g, vertical, dir, road, speed, lane: 3.25 });
  }
  return cars;
}

function makePed(scene, colors, index) {
  const g = new THREE.Group();
  const coat = new THREE.MeshStandardMaterial({ color: colors[index % colors.length], roughness: 0.85 });
  const pants = new THREE.MeshStandardMaterial({ color: 0x20242f, roughness: 0.9 });
  const skin = new THREE.MeshStandardMaterial({ color: ['#d99a73', '#a86b48', '#f0c09a', '#7a4b31'][index % 4], roughness: 0.8 });
  const legGeo = new THREE.BoxGeometry(0.17, 0.62, 0.22).translate(0, -0.31, 0);
  const legL = new THREE.Mesh(legGeo, pants); legL.position.set(-0.13, 0.68, 0); g.add(legL);
  const legR = new THREE.Mesh(legGeo, pants); legR.position.set(0.13, 0.68, 0); g.add(legR);
  const torso = new THREE.Mesh(new THREE.BoxGeometry(0.46, 0.6, 0.27), coat); torso.position.y = 1.0; g.add(torso);
  const head = new THREE.Mesh(new THREE.SphereGeometry(0.165, 10, 8), skin); head.position.y = 1.46; g.add(head);
  const hair = new THREE.Mesh(new THREE.SphereGeometry(0.17, 10, 6, 0, TAU, 0, Math.PI * 0.55), new THREE.MeshStandardMaterial({ color: [0x2a1d16, 0x6b4a2a, 0x141414, 0xb07a3a][index % 4], roughness: 0.95 }));
  hair.position.y = 1.49; g.add(hair);
  g.scale.setScalar(0.95 + (index % 3) * 0.05);
  g.traverse((o) => { if (o.isMesh) o.castShadow = true; });
  scene.add(g);
  return { g, legL, legR, phase: index * 1.7 };
}

function pointOnRect(cx, cz, hw, hd, t) {
  const per = 4 * (hw + hd);
  let d = ((t % 1) + 1) % 1 * per;
  if (d < hw * 2) return { x: cx - hw + d, z: cz - hd, ang: 0 };
  d -= hw * 2;
  if (d < hd * 2) return { x: cx + hw, z: cz - hd + d, ang: Math.PI / 2 };
  d -= hd * 2;
  if (d < hw * 2) return { x: cx + hw - d, z: cz + hd, ang: Math.PI };
  d -= hw * 2;
  return { x: cx - hw, z: cz + hd - d, ang: -Math.PI / 2 };
}

function buildPedestrians(scene) {
  const peds = [];
  const coatColors = ['#c5483e', '#3b6fbc', '#e0b03a', '#3f8b6d', '#8b55b5', '#d8d5cc', '#b35d2e', '#2b3f63', '#c05b8e'];
  for (let i = 0; i < 14; i++) {
    const p = makePed(scene, coatColors, i);
    p.t = i / 14 + (i % 3) * 0.03;
    p.speed = 0.011 + (i % 4) * 0.0022;
    p.hw = 46; p.hd = 35; p.cx = 0; p.cz = 8;
    peds.push(p);
  }
  return peds;
}

function buildCaches(scene) {
  const caches = [];
  const geo = new THREE.OctahedronGeometry(0.55, 0);
  const mat = new THREE.MeshStandardMaterial({ color: 0xffcf5a, roughness: 0.2, metalness: 0.85, emissive: 0xff9b2e, emissiveIntensity: 0.9 });
  const ringMat = new THREE.MeshBasicMaterial({ color: 0xffd66b, toneMapped: false, transparent: true, opacity: 0.85, side: THREE.DoubleSide });
  CACHE_SPOTS.forEach(([x, z], i) => {
    const g = new THREE.Group();
    g.position.set(x, GROUND_Y, z);
    const mesh = new THREE.Mesh(geo, mat); mesh.position.y = 1.35; mesh.castShadow = true; g.add(mesh);
    const glow = makeGlowSprite('#ffcb5a', 3.4, 0.75); glow.position.y = 1.35; g.add(glow);
    const ring = new THREE.Mesh(new THREE.RingGeometry(0.8, 1.0, 28).rotateX(-Math.PI / 2), ringMat); ring.position.y = 0.06; g.add(ring);
    const beamMat = new THREE.MeshBasicMaterial({ color: 0xffc95a, transparent: true, opacity: 0.14, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide, toneMapped: false });
    const beam = new THREE.Mesh(new THREE.CylinderGeometry(0.32, 0.62, 8, 12, 1, true), beamMat); beam.position.y = 4.1; g.add(beam);
    scene.add(g);
    caches.push({ group: g, mesh, glow, ring, beam, x, z, seed: i * 1.37, collected: false });
  });
  return caches;
}

// ---------------------------------------------------------------------------
// Public world API
// ---------------------------------------------------------------------------
export function createWorld(scene, renderer) {
  const city = generateCity();
  const cityMesh = createCityMesh(city.boxes, renderer);
  scene.add(cityMesh);

  const sky = createSky(scene);
  scene.fog = new THREE.FogExp2(0xcb7c72, 0.00145);

  const hemi = new THREE.HemisphereLight(0x9bb2ff, 0xffb07c, 1.1);
  scene.add(hemi);
  const sun = new THREE.DirectionalLight(0xffc58e, 2.8);
  sun.castShadow = true;
  sun.shadow.mapSize.set(1024, 1024);
  sun.shadow.camera.near = 5; sun.shadow.camera.far = 230;
  sun.shadow.camera.left = -36; sun.shadow.camera.right = 36; sun.shadow.camera.top = 36; sun.shadow.camera.bottom = -36;
  sun.shadow.bias = -0.0005; sun.shadow.normalBias = 0.045;
  scene.add(sun); scene.add(sun.target);
  const rim = new THREE.DirectionalLight(0x6c8dff, 0.85);
  rim.position.set(55, 38, 85); scene.add(rim);
  const warmFill = new THREE.DirectionalLight(0xff8f5c, 0.45);
  warmFill.position.set(-80, 24, 60); scene.add(warmFill);
  const SUN_OFFSET = new THREE.Vector3(-62, 88, -74);

  const water = buildGround(scene);
  buildPlazaEmblem(scene);
  buildQuinjet(scene);

  const screens = [];
  buildPlazaScreens(scene, screens);
  const beacons = [];
  buildLandmarkDetails(scene, city.landmarkTops, beacons, screens);

  // Aviation beacons on tall ordinary towers
  let tall = 0;
  for (const b of city.boxes) {
    if (b.special || b.h < 51 || tall >= 24) continue;
    const glow = makeGlowSprite('#ff5a45', 2.4, 0.85);
    glow.position.set(b.x, b.h + 1.4, b.z);
    scene.add(glow);
    beacons.push({ sprite: glow, base: 2.4, speed: 1.4 + Math.random() * 1.5, phase: Math.random() * 6 });
    tall++;
  }

  const swayList = [];
  const lamps = [];
  buildPlazaProps(scene, swayList, lamps);
  const cars = buildTraffic(scene);
  const peds = buildPedestrians(scene);
  const caches = buildCaches(scene);

  let time = 0;
  const world = {
    colliders: city.colliders,
    footprints: city.footprints,
    caches, screens, sun, sky, water, hemi,
    refreshBillboards() { for (const s of screens) s.redraw(); },
    update(dt, camPos, playerPos) {
      time += dt;
      sky.uniforms.uTime.value = time;
      water.waterUniforms.uTime.value = time;
      if (camPos) sky.mesh.position.copy(camPos);
      if (playerPos) {
        sun.position.copy(playerPos).add(SUN_OFFSET);
        sun.target.position.set(playerPos.x, 0, playerPos.z);
        sun.target.updateMatrixWorld();
      }
      for (const f of swayList) {
        f.mesh.rotation.y = Math.sin(time * 1.9 + f.phase) * 0.16;
        f.mesh.rotation.z = Math.sin(time * 2.6 + f.phase * 1.3) * 0.05;
      }
      for (const l of lamps) l.sprite.material.opacity = 0.55 + Math.sin(time * 2.0 + l.phase) * 0.06;
      for (const b of beacons) {
        const k = 0.55 + 0.45 * Math.sin(time * b.speed + b.phase);
        b.sprite.scale.setScalar(b.base * (0.7 + 0.45 * k));
        b.sprite.material.opacity = 0.35 + 0.6 * k;
      }
      for (const c of cars) {
        const p = c.g.position;
        if (c.vertical) { p.z += c.dir * c.speed * dt; if (p.z > 247) p.z = -247; if (p.z < -247) p.z = 247; }
        else { p.x += c.dir * c.speed * dt; if (p.x > 247) p.x = -247; if (p.x < -247) p.x = 247; }
      }
      for (const p of peds) {
        p.t += p.speed * dt;
        const q = pointOnRect(p.cx, p.cz, p.hw, p.hd, p.t);
        const bob = Math.abs(Math.sin(time * 7 + p.phase));
        p.g.position.set(q.x, GROUND_Y + bob * 0.045, q.z);
        p.g.rotation.y = -q.ang + Math.PI / 2 + Math.PI;
        const sw = Math.sin(time * 7 + p.phase) * 0.55;
        p.legL.rotation.x = sw; p.legR.rotation.x = -sw;
      }
      for (const c of caches) {
        if (c.collected) continue;
        c.mesh.rotation.y = time * 1.6 + c.seed;
        c.mesh.position.y = 1.35 + Math.sin(time * 2.2 + c.seed) * 0.16;
        const pulse = 1 + Math.sin(time * 3 + c.seed) * 0.12;
        c.glow.scale.setScalar(3.4 * pulse);
        c.ring.scale.setScalar(1 + 0.15 * Math.sin(time * 2.4 + c.seed));
      }
    },
  };
  return world;
}

