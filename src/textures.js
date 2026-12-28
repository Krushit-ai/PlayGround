import * as THREE from 'three'

export function mulberry32(seed) {
  let a = seed >>> 0
  return function () {
    a |= 0
    a = (a + 0x6d2b79f5) | 0
    let t = Math.imul(a ^ (a >>> 15), 1 | a)
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

function canvasTexture(canvas, { srgb = true, anisotropy = 4 } = {}) {
  const tex = new THREE.CanvasTexture(canvas)
  if (srgb) tex.colorSpace = THREE.SRGBColorSpace
  tex.anisotropy = anisotropy
  tex.needsUpdate = true
  return tex
}

/* ------------------------------------------------------------------ */
/* Glow / sprite helpers                                               */
/* ------------------------------------------------------------------ */

export function makeGlowTexture(size = 128, inner = 'rgba(255,255,255,1)', mid = 'rgba(255,255,255,0.45)') {
  const c = document.createElement('canvas')
  c.width = c.height = size
  const ctx = c.getContext('2d')
  const g = ctx.createRadialGradient(size / 2, size / 2, 0, size / 2, size / 2, size / 2)
  g.addColorStop(0, inner)
  g.addColorStop(0.28, mid)
  g.addColorStop(0.6, 'rgba(255,255,255,0.1)')
  g.addColorStop(1, 'rgba(255,255,255,0)')
  ctx.fillStyle = g
  ctx.fillRect(0, 0, size, size)
  return canvasTexture(c, { srgb: false, anisotropy: 1 })
}

export function makeWebSplatTexture() {
  const s = 256
  const c = document.createElement('canvas')
  c.width = c.height = s
  const ctx = c.getContext('2d')
  ctx.translate(s / 2, s / 2)
  ctx.strokeStyle = 'rgba(255,255,255,0.95)'
  ctx.lineCap = 'round'
  const rays = 9
  for (let r = 0; r < rays; r++) {
    const a = (r / rays) * Math.PI * 2 + (r % 2 ? 0.08 : -0.04)
    const len = 88 + (r % 3) * 12
    ctx.lineWidth = 5 - (r % 2)
    ctx.beginPath()
    ctx.moveTo(Math.cos(a) * 8, Math.sin(a) * 8)
    ctx.lineTo(Math.cos(a) * len, Math.sin(a) * len)
    ctx.stroke()
  }
  for (let ring = 0; ring < 4; ring++) {
    const rr = 24 + ring * 20
    ctx.lineWidth = 3
    ctx.beginPath()
    for (let r = 0; r <= rays; r++) {
      const a = (r / rays) * Math.PI * 2
      const rr2 = rr * (0.9 + 0.12 * Math.sin(r * 2.3 + ring))
      if (r === 0) ctx.moveTo(Math.cos(a) * rr2, Math.sin(a) * rr2)
      else ctx.lineTo(Math.cos(a) * rr2, Math.sin(a) * rr2)
    }
    ctx.stroke()
  }
  return canvasTexture(c, { srgb: false, anisotropy: 1 })
}

/* ------------------------------------------------------------------ */
/* Suit textures                                                       */
/* ------------------------------------------------------------------ */

export function makeWebFabricTexture(base = '#d51f2f') {
  const s = 256
  const c = document.createElement('canvas')
  c.width = c.height = s
  const ctx = c.getContext('2d')
  const g = ctx.createLinearGradient(0, 0, s, s)
  g.addColorStop(0, shade(base, 1.12))
  g.addColorStop(0.5, base)
  g.addColorStop(1, shade(base, 0.9))
  ctx.fillStyle = g
  ctx.fillRect(0, 0, s, s)

  // fine fabric weave
  ctx.fillStyle = 'rgba(0,0,0,0.055)'
  for (let y = 0; y < s; y += 3) ctx.fillRect(0, y, s, 1)
  ctx.fillStyle = 'rgba(255,255,255,0.035)'
  for (let x = 0; x < s; x += 3) ctx.fillRect(x, 0, 1, s)

  ctx.strokeStyle = 'rgba(56,3,12,0.68)'
  ctx.lineWidth = 1.7
  const cx = s / 2
  const cy = s / 2
  for (let i = 0; i < 18; i++) {
    const a = (i / 18) * Math.PI * 2
    ctx.beginPath()
    ctx.moveTo(cx, cy)
    ctx.lineTo(cx + Math.cos(a) * 260, cy + Math.sin(a) * 260)
    ctx.stroke()
  }
  for (let r = 12; r < 240; r += 17) {
    ctx.beginPath()
    for (let i = 0; i <= 36; i++) {
      const a = (i / 36) * Math.PI * 2
      const sag = r * (1 + 0.045 * Math.cos(a * 9))
      const x = cx + Math.cos(a) * sag
      const y = cy + Math.sin(a) * sag
      if (i === 0) ctx.moveTo(x, y)
      else ctx.lineTo(x, y)
    }
    ctx.closePath()
    ctx.stroke()
  }
  // subtle fabric sheen
  const sheen = ctx.createLinearGradient(0, 0, 0, s)
  sheen.addColorStop(0, 'rgba(255,255,255,0.17)')
  sheen.addColorStop(0.4, 'rgba(255,255,255,0)')
  sheen.addColorStop(1, 'rgba(0,0,0,0.14)')
  ctx.fillStyle = sheen
  ctx.fillRect(0, 0, s, s)
  return canvasTexture(c)
}

export function makeSuitBlueTexture() {
  const s = 128
  const c = document.createElement('canvas')
  c.width = c.height = s
  const ctx = c.getContext('2d')
  const g = ctx.createLinearGradient(0, 0, s, s)
  g.addColorStop(0, '#2c63d4')
  g.addColorStop(0.55, '#1c49ab')
  g.addColorStop(1, '#13327f')
  ctx.fillStyle = g
  ctx.fillRect(0, 0, s, s)
  // faint diagonal weave
  ctx.strokeStyle = 'rgba(255,255,255,0.07)'
  ctx.lineWidth = 1
  for (let i = -s; i < s * 2; i += 7) {
    ctx.beginPath()
    ctx.moveTo(i, 0)
    ctx.lineTo(i + s, s)
    ctx.stroke()
  }
  ctx.strokeStyle = 'rgba(0,0,20,0.12)'
  for (let i = -s; i < s * 2; i += 7) {
    ctx.beginPath()
    ctx.moveTo(i + s, 0)
    ctx.lineTo(i, s)
    ctx.stroke()
  }
  return canvasTexture(c)
}

/* ------------------------------------------------------------------ */
/* Spider emblem                                                       */
/* ------------------------------------------------------------------ */

export function makeSpiderEmblemTexture(color = '#10080c', bg = null) {
  const s = 256
  const c = document.createElement('canvas')
  c.width = c.height = s
  const ctx = c.getContext('2d')
  if (bg) {
    ctx.fillStyle = bg
    ctx.fillRect(0, 0, s, s)
  }
  ctx.translate(s / 2, s / 2)
  ctx.fillStyle = color
  ctx.strokeStyle = color
  ctx.lineCap = 'round'
  ctx.lineJoin = 'round'
  // legs
  const legs = [
    [0, -30, 0, -62, 38, -104, 68, -128],
    [0, -22, 0, -58, 50, -76, 96, -92],
    [0, -10, 0, -50, 58, -42, 108, -34],
    [0, 2, 0, -38, 60, -6, 104, 20],
  ]
  ctx.lineWidth = 11
  for (const [x0, y0, x1, y1, x2, y2, x3, y3] of legs) {
    for (const sign of [-1, 1]) {
      ctx.beginPath()
      ctx.moveTo(x0 * sign, y0)
      ctx.quadraticCurveTo(x1 * sign, y1, x2 * sign, y2)
      ctx.quadraticCurveTo((x2 + (x3 - x2) * 0.35) * sign, y2 + (y3 - y2) * 0.2, x3 * sign, y3)
      ctx.stroke()
    }
  }
  // body
  ctx.beginPath()
  ctx.ellipse(0, 16, 22, 44, 0, 0, Math.PI * 2)
  ctx.fill()
  ctx.beginPath()
  ctx.ellipse(0, -34, 17, 20, 0, 0, Math.PI * 2)
  ctx.fill()
  // little fangs
  ctx.lineWidth = 7
  for (const sign of [-1, 1]) {
    ctx.beginPath()
    ctx.moveTo(6 * sign, -50)
    ctx.lineTo(11 * sign, -64)
    ctx.stroke()
  }
  return canvasTexture(c, { srgb: true, anisotropy: 2 })
}

/* ------------------------------------------------------------------ */
/* Facade textures                                                     */
/* ------------------------------------------------------------------ */

const FACADE_PALETTES = [
  { wall: '#d9ccb4', wall2: '#b7a78c', trim: '#f2e7d3', frame: '#564c3f', glassA: '#c6e3f4', glassB: '#5f8bab', accent: '#b8593f', style: 'stone' },
  { wall: '#b0604a', wall2: '#874233', trim: '#e2c9a4', frame: '#3c2d27', glassA: '#bcd9ea', glassB: '#416882', accent: '#f0d7a8', style: 'brick' },
  { wall: '#5a88ad', wall2: '#355f82', trim: '#d7e3eb', frame: '#1c3c55', glassA: '#d5f0ff', glassB: '#3d739e', accent: '#eaf6ff', style: 'glass' },
  { wall: '#a07b67', wall2: '#7a5a49', trim: '#dcc8ae', frame: '#3d2c25', glassA: '#c2dce9', glassB: '#54798e', accent: '#8f3d34', style: 'stone' },
  { wall: '#cdd0cd', wall2: '#a8adac', trim: '#eef0ed', frame: '#3e4649', glassA: '#cfe8f6', glassB: '#5e8ca8', accent: '#d97a3a', style: 'modern' },
  { wall: '#c88562', wall2: '#9c6146', trim: '#eddcc1', frame: '#49332a', glassA: '#c1deee', glassB: '#517b93', accent: '#f3e3c8', style: 'stone' },
  { wall: '#768a9d', wall2: '#546779', trim: '#dfe9f0', frame: '#2b3a47', glassA: '#cbe7f7', glassB: '#4a7d9f', accent: '#f2c45c', style: 'modern' },
  { wall: '#e4d8bf', wall2: '#c3b392', trim: '#f8efe0', frame: '#5e5441', glassA: '#c8e6f5', glassB: '#5b86a3', accent: '#3c7f86', style: 'stone' },
  { wall: '#466981', wall2: '#28465d', trim: '#bccbd6', frame: '#173349', glassA: '#d0ecfa', glassB: '#3f7095', accent: '#dfeef7', style: 'glass' },
  { wall: '#c9a981', wall2: '#a78760', trim: '#ecdfc7', frame: '#4b3a29', glassA: '#c5e2f0', glassB: '#5e849b', accent: '#a94d3b', style: 'brick' },
]

const WINDOW_TINTS = ['#d6efff', '#b9dff5', '#e8f6ff', '#a9d4ec', '#d2eaf2', '#c2e3f6']

export function makeFacadeTexture(seed, variant = 0) {
  const rng = mulberry32(seed)
  const pal = FACADE_PALETTES[variant % FACADE_PALETTES.length]
  const W = 256
  const H = 512
  const c = document.createElement('canvas')
  c.width = W
  c.height = H
  const ctx = c.getContext('2d')

  // Sun-washed masonry base with a subtle vertical light falloff.
  const wallGrad = ctx.createLinearGradient(0, 0, 0, H)
  wallGrad.addColorStop(0, pal.wall)
  wallGrad.addColorStop(0.55, shade(pal.wall, 0.94))
  wallGrad.addColorStop(1, shade(pal.wall2, 0.94))
  ctx.fillStyle = wallGrad
  ctx.fillRect(0, 0, W, H)

  // Brick / stone grain.
  if (pal.style === 'brick') {
    for (let i = 0; i < 4200; i++) {
      const v = rng()
      ctx.fillStyle = v > 0.52 ? `rgba(255,235,215,${0.035 + rng() * 0.08})` : `rgba(30,10,6,${0.04 + rng() * 0.1})`
      ctx.fillRect(rng() * W, rng() * H, 2 + rng() * 5, 1 + rng() * 1.6)
    }
    ctx.strokeStyle = 'rgba(45,24,18,0.14)'
    ctx.lineWidth = 1
    for (let y = 0; y < H; y += 5) {
      ctx.beginPath()
      ctx.moveTo(0, y + 0.5)
      ctx.lineTo(W, y + 0.5)
      ctx.stroke()
    }
  } else {
    for (let i = 0; i < 1500; i++) {
      ctx.fillStyle = rng() > 0.5 ? 'rgba(255,255,255,0.035)' : 'rgba(20,24,32,0.035)'
      const w = 2 + rng() * 10
      ctx.fillRect(rng() * W, rng() * H, w, 1 + rng() * 3)
    }
  }

  // Gentle weathering streaks from the cornice.
  for (let i = 0; i < 14; i++) {
    const x = rng() * W
    const g = ctx.createLinearGradient(0, 0, 0, 80 + rng() * 160)
    g.addColorStop(0, 'rgba(35,30,28,0.16)')
    g.addColorStop(1, 'rgba(35,30,28,0)')
    ctx.fillStyle = g
    ctx.fillRect(x, 0, 2 + rng() * 5, 110 + rng() * 130)
  }

  const cols = pal.style === 'glass' ? 5 : 6
  const rows = 14
  const padX = pal.style === 'glass' ? 9 : 14
  const gapX = pal.style === 'glass' ? 5 : 9
  const winW = (W - padX * 2 - gapX * (cols - 1)) / cols
  const bottomBand = 10
  const topBand = 12
  const usableH = H - bottomBand - topBand
  const rowH = usableH / rows
  const winH = rowH * (pal.style === 'glass' ? 0.78 : 0.61)

  // Vertical pilasters / piers.
  if (pal.style !== 'glass') {
    for (let cl = 0; cl <= cols; cl++) {
      const px = padX + cl * (winW + gapX) - gapX / 2 - 2
      ctx.fillStyle = 'rgba(255,255,255,0.13)'
      ctx.fillRect(px, topBand, 2.5, usableH)
      ctx.fillStyle = 'rgba(0,0,0,0.14)'
      ctx.fillRect(px + 2.5, topBand, 1.6, usableH)
    }
  }

  for (let r = 0; r < rows; r++) {
    const y = topBand + r * rowH + (rowH - winH) * 0.5
    // Floor spandrel band.
    ctx.fillStyle =
      pal.style === 'glass' ? shade(pal.wall2, 0.94) : r % 2 === 0 ? 'rgba(0,0,0,0.1)' : 'rgba(255,255,255,0.07)'
    ctx.fillRect(0, y + winH + (rowH - winH) * 0.4, W, Math.max(2, (rowH - winH) * 0.55))
    if (pal.style !== 'glass') {
      ctx.fillStyle = shade(pal.trim, 0.94)
      ctx.fillRect(0, y + winH + 1, W, 2)
    }
    for (let cl = 0; cl < cols; cl++) {
      const x = padX + cl * (winW + gapX)
      // Frame & sill.
      ctx.fillStyle = pal.style === 'glass' ? pal.frame : shade(pal.trim, 0.98)
      ctx.fillRect(x - 2.5, y - 2.5, winW + 5, winH + 5)
      ctx.fillStyle = 'rgba(20,18,16,0.32)'
      ctx.fillRect(x - 2.5, y + winH + 2.5, winW + 5, 2.4)

      const rv = rng()
      const tint = rv < 0.2 ? shade(WINDOW_TINTS[0], 1.04) : rv < 0.45 ? WINDOW_TINTS[1] : rv < 0.65 ? WINDOW_TINTS[2] : rv < 0.82 ? WINDOW_TINTS[3] : WINDOW_TINTS[4]
      const g = ctx.createLinearGradient(x, y, x + winW * 0.35, y + winH)
      g.addColorStop(0, shade(tint, 1.06))
      g.addColorStop(0.45, tint)
      g.addColorStop(1, pal.glassB)
      ctx.fillStyle = g
      ctx.fillRect(x, y, winW, winH)

      // Glass reflection diagonal skylight band.
      ctx.save()
      ctx.beginPath()
      ctx.rect(x, y, winW, winH)
      ctx.clip()
      const rg = ctx.createLinearGradient(x, y, x + winW, y + winH)
      rg.addColorStop(0, 'rgba(255,255,255,0.0)')
      rg.addColorStop(0.36, 'rgba(255,255,255,0.0)')
      rg.addColorStop(0.46, 'rgba(255,255,255,0.46)')
      rg.addColorStop(0.56, 'rgba(255,255,255,0.15)')
      rg.addColorStop(0.66, 'rgba(255,255,255,0)')
      ctx.fillStyle = rg
      ctx.fillRect(x, y, winW, winH)

      // Occasional blinds, curtains or a silhouette.
      const detail = rng()
      if (detail < 0.24) {
        ctx.fillStyle = 'rgba(238,231,214,0.76)'
        const bh = winH * (0.25 + rng() * 0.35)
        ctx.fillRect(x, y, winW, bh)
        ctx.fillStyle = 'rgba(110,96,80,0.28)'
        for (let b = 3; b < bh; b += 5) ctx.fillRect(x, y + b, winW, 1)
      } else if (detail < 0.38) {
        ctx.fillStyle = 'rgba(30,45,62,0.42)'
        ctx.fillRect(x, y, winW * (0.25 + rng() * 0.22), winH)
        ctx.fillStyle = 'rgba(30,45,62,0.28)'
        ctx.fillRect(x + winW * 0.76, y, winW * 0.24, winH)
      } else if (detail < 0.48) {
        // A warm desk lamp / interior glow, subtle in daytime.
        const lg = ctx.createRadialGradient(x + winW * (0.3 + rng() * 0.4), y + winH * 0.68, 1, x + winW * 0.5, y + winH * 0.68, winW * 0.55)
        lg.addColorStop(0, 'rgba(255,231,174,0.72)')
        lg.addColorStop(1, 'rgba(255,214,140,0)')
        ctx.fillStyle = lg
        ctx.fillRect(x, y, winW, winH)
      }
      ctx.restore()

      // Mullions.
      const mull = pal.style === 'glass' ? pal.frame : 'rgba(35,42,52,0.72)'
      ctx.fillStyle = mull
      const mw = pal.style === 'glass' ? 1.6 : 2
      ctx.fillRect(x + winW / 2 - mw / 2, y, mw, winH)
      ctx.fillRect(x, y + winH * 0.48 - mw / 2, winW, mw)
      if (winH > 24) ctx.fillRect(x, y + winH * 0.24, winW, 1)
      if (winH > 24) ctx.fillRect(x, y + winH * 0.74, winW, 1)
    }
  }

  // Cornice.
  ctx.fillStyle = shade(pal.trim, 0.88)
  ctx.fillRect(0, 0, W, 9)
  ctx.fillStyle = 'rgba(255,255,255,0.36)'
  ctx.fillRect(0, 0, W, 2.5)
  ctx.fillStyle = 'rgba(0,0,0,0.3)'
  ctx.fillRect(0, 9, W, 3)

  // Base course (the 3D storefront strip sits in front of the lowest floors).
  const sy = H - bottomBand
  ctx.fillStyle = shade(pal.wall2, 0.86)
  ctx.fillRect(0, sy, W, bottomBand)
  ctx.fillStyle = shade(pal.trim, 0.9)
  ctx.fillRect(0, sy, W, 3)

  const tex = canvasTexture(c, { anisotropy: 8 })
  tex.wrapS = tex.wrapT = THREE.RepeatWrapping
  return tex
}

export function makeRoofTexture(seed = 7) {
  const rng = mulberry32(seed)
  const s = 256
  const c = document.createElement('canvas')
  c.width = c.height = s
  const ctx = c.getContext('2d')
  const base = ctx.createLinearGradient(0, 0, s, s)
  base.addColorStop(0, '#b7b5af')
  base.addColorStop(0.5, '#9fa29f')
  base.addColorStop(1, '#8d9391')
  ctx.fillStyle = base
  ctx.fillRect(0, 0, s, s)
  // membrane panels / gravel patches
  for (let i = 0; i < 90; i++) {
    ctx.fillStyle = rng() > 0.5 ? `rgba(255,255,255,${0.03 + rng() * 0.06})` : `rgba(30,34,36,${0.035 + rng() * 0.08})`
    ctx.fillRect(rng() * s, rng() * s, 14 + rng() * 42, 10 + rng() * 32)
  }
  for (let i = 0; i < 1500; i++) {
    const v = rng()
    ctx.fillStyle = v > 0.5 ? 'rgba(255,255,255,0.12)' : 'rgba(25,28,30,0.16)'
    const sz = 1 + rng() * 2
    ctx.fillRect(rng() * s, rng() * s, sz, sz)
  }
  // Roof seams.
  ctx.strokeStyle = 'rgba(40,44,46,0.4)'
  ctx.lineWidth = 2
  for (let i = 0; i <= s; i += 64) {
    ctx.beginPath()
    ctx.moveTo(i, 0)
    ctx.lineTo(i, s)
    ctx.stroke()
    ctx.beginPath()
    ctx.moveTo(0, i)
    ctx.lineTo(s, i)
    ctx.stroke()
  }
  ctx.strokeStyle = 'rgba(255,255,255,0.2)'
  ctx.lineWidth = 1
  for (let i = 0; i <= s; i += 64) {
    ctx.beginPath()
    ctx.moveTo(i + 2, 0)
    ctx.lineTo(i + 2, s)
    ctx.stroke()
  }
  return canvasTexture(c, { anisotropy: 8 })
}

/* ------------------------------------------------------------------ */
/* City ground                                                         */
/* ------------------------------------------------------------------ */

function roundRect(ctx, x, y, w, h, r) {
  const rr = Math.min(r, w / 2, h / 2)
  ctx.beginPath()
  ctx.moveTo(x + rr, y)
  ctx.arcTo(x + w, y, x + w, y + h, rr)
  ctx.arcTo(x + w, y + h, x, y + h, rr)
  ctx.arcTo(x, y + h, x, y, rr)
  ctx.arcTo(x, y, x + w, y, rr)
  ctx.closePath()
}

export function makeGroundTexture(blockSize, blockCount) {
  const S = 2048
  // world span covered by canvas (island + surrounding river)
  const SPAN = 640
  const half = blockSize / 2
  const c = document.createElement('canvas')
  c.width = c.height = S
  const ctx = c.getContext('2d')
  const ppm = S / SPAN // pixels per meter
  const wx = (x) => (x + SPAN / 2) * ppm
  const wz = (z) => (z + SPAN / 2) * ppm
  const rng = mulberry32(4411)

  // ---- River water base (the city is an island ringed by water) ----
  const water = ctx.createLinearGradient(0, 0, S, S)
  water.addColorStop(0, '#3f86b3')
  water.addColorStop(0.5, '#5da6ce')
  water.addColorStop(1, '#478cb8')
  ctx.fillStyle = water
  ctx.fillRect(0, 0, S, S)
  for (let i = 0; i < 520; i++) {
    const x = rng() * S
    const y = rng() * S
    const len = 5 + rng() * 26
    ctx.strokeStyle = rng() > 0.5 ? 'rgba(255,255,255,0.11)' : 'rgba(18,66,104,0.14)'
    ctx.lineWidth = 1 + rng() * 1.6
    ctx.beginPath()
    ctx.moveTo(x, y)
    ctx.quadraticCurveTo(x + len * 0.5, y + (rng() - 0.5) * 4, x + len, y)
    ctx.stroke()
  }

  const cxS = S / 2
  const islandHalf = 266
  // Shoreline foam halo
  ctx.strokeStyle = 'rgba(255,255,255,0.42)'
  ctx.lineWidth = 1.6 * ppm
  roundRect(ctx, cxS - (islandHalf + 1.2) * ppm, cxS - (islandHalf + 1.2) * ppm, (islandHalf + 1.2) * 2 * ppm, (islandHalf + 1.2) * 2 * ppm, 30 * ppm)
  ctx.stroke()
  // Green park promenade belt around the outside of the ring road
  ctx.fillStyle = '#79ad5e'
  roundRect(ctx, cxS - islandHalf * ppm, cxS - islandHalf * ppm, islandHalf * 2 * ppm, islandHalf * 2 * ppm, 28 * ppm)
  ctx.fill()
  // Light stone esplanade between lawn and ring road
  const esplanade = 257
  ctx.fillStyle = '#d4cab4'
  roundRect(ctx, cxS - esplanade * ppm, cxS - esplanade * ppm, esplanade * 2 * ppm, esplanade * 2 * ppm, 22 * ppm)
  ctx.fill()
  // Lawn texture tufts
  for (let i = 0; i < 900; i++) {
    const a = rng() * Math.PI * 2
    const r = (islandHalf - 4.5 - rng() * 4.5) * ppm
    const lx = cxS + Math.cos(a) * r * 1.2
    const ly = cxS + Math.sin(a) * r * 1.2
    if (Math.max(Math.abs(lx - cxS), Math.abs(ly - cxS)) < (esplanade + 1) * ppm) continue
    ctx.fillStyle = rng() > 0.5 ? 'rgba(230,255,190,0.16)' : 'rgba(30,80,30,0.16)'
    ctx.fillRect(lx, ly, 2 + rng() * 3, 2 + rng() * 2)
  }

  // Sunlit asphalt island deck
  const deck = 250.2
  const asphalt = ctx.createLinearGradient(cxS - deck * ppm, cxS - deck * ppm, cxS + deck * ppm, cxS + deck * ppm)
  asphalt.addColorStop(0, '#5c6268')
  asphalt.addColorStop(0.5, '#525860')
  asphalt.addColorStop(1, '#5a6066')
  ctx.fillStyle = asphalt
  roundRect(ctx, cxS - deck * ppm, cxS - deck * ppm, deck * 2 * ppm, deck * 2 * ppm, 14 * ppm)
  ctx.fill()

  // Only paint street markings on the island deck.
  ctx.save()
  roundRect(ctx, cxS - deck * ppm, cxS - deck * ppm, deck * 2 * ppm, deck * 2 * ppm, 14 * ppm)
  ctx.clip()

  // Aggregate speckle / tar patches
  for (let i = 0; i < 34000; i++) {
    const v = rng()
    ctx.fillStyle = v > 0.5 ? 'rgba(255,255,255,0.055)' : 'rgba(10,12,16,0.075)'
    const sz = 1 + rng() * 2
    ctx.fillRect(rng() * S, rng() * S, sz, sz)
  }
  for (let i = 0; i < 110; i++) {
    ctx.fillStyle = rng() > 0.5 ? `rgba(20,22,26,${0.04 + rng() * 0.05})` : `rgba(150,155,160,${0.025 + rng() * 0.035})`
    ctx.beginPath()
    ctx.ellipse(rng() * S, rng() * S, 20 + rng() * 80, 8 + rng() * 26, rng() * Math.PI, 0, Math.PI * 2)
    ctx.fill()
  }
  // Faint tar crack lines
  ctx.strokeStyle = 'rgba(24,26,30,0.2)'
  ctx.lineWidth = 1.2
  for (let i = 0; i < 36; i++) {
    let x = rng() * S
    let y = rng() * S
    ctx.beginPath()
    ctx.moveTo(x, y)
    for (let k = 0; k < 5; k++) {
      x += (rng() - 0.5) * 40
      y += (rng() - 0.5) * 40
      ctx.lineTo(x, y)
    }
    ctx.stroke()
  }

  // road centers
  const roadLines = []
  for (let k = -blockCount - 1; k <= blockCount; k++) roadLines.push((k + 0.5) * blockSize)

  const drawDashed = (x1, z1, x2, z2, color, width, dash, gap) => {
    const dx = x2 - x1
    const dz = z2 - z1
    const len = Math.hypot(dx, dz)
    const n = Math.max(1, Math.floor(len / (dash + gap)))
    ctx.strokeStyle = color
    ctx.lineWidth = Math.max(1.1, width * ppm)
    ctx.lineCap = 'butt'
    for (let i = 0; i < n; i++) {
      const t0 = (i * (dash + gap)) / len
      const t1 = Math.min(1, (i * (dash + gap) + dash) / len)
      ctx.beginPath()
      ctx.moveTo(wx(x1 + dx * t0), wz(z1 + dz * t0))
      ctx.lineTo(wx(x1 + dx * t1), wz(z1 + dz * t1))
      ctx.stroke()
    }
  }

  const edge = 252
  const LANE = 'rgba(246,243,232,0.82)'
  const YELLOW = 'rgba(244,192,58,0.92)'
  for (const c0 of roadLines) {
    // horizontal road (z = c0)
    for (const off of [-4.1, 4.1]) drawDashed(-edge, c0 + off, edge, c0 + off, LANE, 0.15, 4.2, 6.0)
    drawDashed(-edge, c0 - 0.28, edge, c0 - 0.28, YELLOW, 0.17, 30, 0)
    drawDashed(-edge, c0 + 0.28, edge, c0 + 0.28, YELLOW, 0.17, 30, 0)
    // vertical road (x = c0)
    for (const off of [-4.1, 4.1]) drawDashed(c0 + off, -edge, c0 + off, edge, LANE, 0.15, 4.2, 6.0)
    drawDashed(c0 - 0.28, -edge, c0 - 0.28, edge, YELLOW, 0.17, 30, 0)
    drawDashed(c0 + 0.28, -edge, c0 + 0.28, edge, YELLOW, 0.17, 30, 0)
  }

  // Crosswalks at every intersection (zebra bars across each road arm)
  const ROAD_HALF = 6.2
  const XWALK = ROAD_HALF + 1.35
  for (const rx of roadLines) {
    for (const rz of roadLines) {
      for (const side of [-1, 1]) {
        const cx = rx + side * XWALK
        for (let z = rz - 5.6; z <= 5.6; z += 1.28) {
          ctx.fillStyle = 'rgba(248,246,236,0.88)'
          ctx.fillRect(wx(cx - 1.45), wz(z - 0.32), 2.9 * ppm, 0.64 * ppm)
        }
        const cz = rz + side * XWALK
        for (let x = rx - 5.6; x <= 5.6; x += 1.28) {
          ctx.fillStyle = 'rgba(248,246,236,0.88)'
          ctx.fillRect(wx(x - 0.32), wz(cz - 1.45), 0.64 * ppm, 2.9 * ppm)
        }
      }
    }
  }

  ctx.restore()

  // Lane arrows and manholes for a lived-in street.
  for (let i = 0; i < 30; i++) {
    const c0 = roadLines[Math.floor(rng() * roadLines.length)]
    const horiz = i % 2 === 0
    const along = (rng() * 2 - 1) * 205
    const lane = (rng() > 0.5 ? 1 : -1) * 3.2
    const px = horiz ? along : c0 + lane
    const pz = horiz ? c0 + lane : along
    ctx.save()
    ctx.translate(wx(px), wz(pz))
    ctx.rotate(horiz ? (rng() > 0.5 ? 0 : Math.PI) : rng() > 0.5 ? Math.PI / 2 : -Math.PI / 2)
    ctx.fillStyle = 'rgba(246,243,232,0.66)'
    ctx.beginPath()
    ctx.moveTo(0, -1.5 * ppm)
    ctx.lineTo(0.55 * ppm, -0.2 * ppm)
    ctx.lineTo(0.2 * ppm, -0.2 * ppm)
    ctx.lineTo(0.2 * ppm, 1.4 * ppm)
    ctx.lineTo(-0.2 * ppm, 1.4 * ppm)
    ctx.lineTo(-0.2 * ppm, -0.2 * ppm)
    ctx.lineTo(-0.55 * ppm, -0.2 * ppm)
    ctx.closePath()
    ctx.fill()
    ctx.restore()
  }
  for (let i = 0; i < 22; i++) {
    const c0 = roadLines[Math.floor(rng() * roadLines.length)]
    const px = (rng() * 2 - 1) * 200
    const pz = c0 + (rng() - 0.5) * 8
    ctx.fillStyle = 'rgba(32,35,40,0.6)'
    ctx.beginPath()
    ctx.arc(wx(px), wz(pz), 0.55 * ppm, 0, Math.PI * 2)
    ctx.fill()
    ctx.strokeStyle = 'rgba(150,155,160,0.35)'
    ctx.lineWidth = 1.5
    ctx.stroke()
  }

  // Blocks: warm concrete sidewalks & plazas
  const n = blockCount
  for (let i = -n; i <= n; i++) {
    for (let j = -n; j <= n; j++) {
      if (i === 0 && j === 0) continue
      const x = i * blockSize
      const z = j * blockSize
      const outer = half - 6.2
      // Curb shadow
      ctx.fillStyle = 'rgba(20,22,26,0.5)'
      roundRect(ctx, wx(x - outer - 0.45), wz(z - outer - 0.45), (outer * 2 + 0.9) * ppm, (outer * 2 + 0.9) * ppm, 2.1 * ppm)
      ctx.fill()
      const grad = ctx.createLinearGradient(wx(x - outer), wz(z - outer), wx(x + outer), wz(z + outer))
      grad.addColorStop(0, '#d3c9b8')
      grad.addColorStop(0.5, '#c3b9a7')
      grad.addColorStop(1, '#b2a795')
      ctx.fillStyle = grad
      roundRect(ctx, wx(x - outer), wz(z - outer), outer * 2 * ppm, outer * 2 * ppm, 1.8 * ppm)
      ctx.fill()
      // Curb highlight
      ctx.strokeStyle = 'rgba(255,252,240,0.7)'
      ctx.lineWidth = 0.3 * ppm
      ctx.stroke()
      // Paving joints
      ctx.strokeStyle = 'rgba(70,60,48,0.24)'
      ctx.lineWidth = 1
      const inner = outer - 2.2
      for (let p = -inner; p <= inner; p += 3.2) {
        ctx.beginPath()
        ctx.moveTo(wx(x + p), wz(z - inner))
        ctx.lineTo(wx(x + p), wz(z + inner))
        ctx.stroke()
        ctx.beginPath()
        ctx.moveTo(wx(x - inner), wz(z + p))
        ctx.lineTo(wx(x + inner), wz(z + p))
        ctx.stroke()
      }
      // Paving stains and light variation
      for (let k = 0; k < 46; k++) {
        const px = x + (rng() * 2 - 1) * (inner - 1)
        const pz = z + (rng() * 2 - 1) * (inner - 1)
        ctx.fillStyle = rng() > 0.5 ? 'rgba(255,255,255,0.06)' : 'rgba(60,48,36,0.055)'
        ctx.beginPath()
        ctx.ellipse(wx(px), wz(pz), (0.6 + rng() * 2.4) * ppm, (0.5 + rng() * 1.6) * ppm, rng() * Math.PI, 0, Math.PI * 2)
        ctx.fill()
      }
      // Inner building plot slab (slightly darker) so sidewalks read as a frame
      const plot = outer - 4.4
      ctx.fillStyle = 'rgba(78,72,66,0.22)'
      roundRect(ctx, wx(x - plot), wz(z - plot), plot * 2 * ppm, plot * 2 * ppm, 1.2 * ppm)
      ctx.fill()
      ctx.strokeStyle = 'rgba(55,48,40,0.3)'
      ctx.lineWidth = 0.25 * ppm
      ctx.stroke()
    }
  }

  // Central Park
  {
    const x = 0
    const z = 0
    const outer = half - 6.5
    // Curb
    ctx.fillStyle = 'rgba(35,38,34,0.4)'
    roundRect(ctx, wx(x - outer - 0.4), wz(z - outer - 0.4), (outer * 2 + 0.8) * ppm, (outer * 2 + 0.8) * ppm, 3.2 * ppm)
    ctx.fill()
    const g = ctx.createRadialGradient(wx(x - 6), wz(z - 8), 20, wx(x), wz(z), outer * ppm)
    g.addColorStop(0, '#8ec765')
    g.addColorStop(0.55, '#71b154')
    g.addColorStop(0.85, '#5d9b47')
    g.addColorStop(1, '#4f893f')
    ctx.fillStyle = g
    roundRect(ctx, wx(x - outer), wz(z - outer), outer * 2 * ppm, outer * 2 * ppm, 3 * ppm)
    ctx.fill()
    // Mown stripes + grass tufts
    for (let s = -3; s <= 3; s++) {
      ctx.fillStyle = s % 2 === 0 ? 'rgba(255,255,220,0.055)' : 'rgba(20,70,25,0.06)'
      ctx.fillRect(wx(x - outer + 2), wz(z + s * 6 - 2.8), (outer * 2 - 4) * ppm, 5.6 * ppm)
    }
    for (let k = 0; k < 2200; k++) {
      const px = x + (rng() * 2 - 1) * (outer - 2)
      const pz = z + (rng() * 2 - 1) * (outer - 2)
      if (Math.hypot(px, pz) > outer - 1.5) continue
      if (Math.hypot(px, pz) < 10.2) continue
      ctx.fillStyle = rng() > 0.5 ? 'rgba(225,250,170,0.12)' : 'rgba(20,70,30,0.14)'
      ctx.fillRect(wx(px), wz(pz), 1.5 + rng() * 2.5, 1.5 + rng() * 2)
    }
    // flowerbed specks
    for (let k = 0; k < 150; k++) {
      const ang = rng() * Math.PI * 2
      const rad = 11.5 + rng() * 5.5
      ctx.fillStyle = ['#fff2a8', '#ff8da2', '#ffd2e6', '#fffaf0'][Math.floor(rng() * 4)]
      ctx.globalAlpha = 0.72
      ctx.beginPath()
      ctx.arc(wx(x + Math.cos(ang) * rad), wz(z + Math.sin(ang) * rad), 1.3 + rng() * 1.4, 0, Math.PI * 2)
      ctx.fill()
      ctx.globalAlpha = 1
    }
    // Pond
    const pond = ctx.createRadialGradient(wx(x - 10), wz(z - 10.5), 2, wx(x - 10), wz(z - 10.5), 7 * ppm)
    pond.addColorStop(0, '#a8e2f2')
    pond.addColorStop(0.45, '#6ebedf')
    pond.addColorStop(1, '#3d93c4')
    ctx.fillStyle = pond
    ctx.beginPath()
    ctx.ellipse(wx(x - 10), wz(z - 10.5), 5.8 * ppm, 4.1 * ppm, -0.38, 0, Math.PI * 2)
    ctx.fill()
    ctx.strokeStyle = 'rgba(240,236,222,0.85)'
    ctx.lineWidth = 0.55 * ppm
    ctx.stroke()
    ctx.strokeStyle = 'rgba(255,255,255,0.45)'
    ctx.lineWidth = 0.18 * ppm
    ctx.beginPath()
    ctx.ellipse(wx(x - 10), wz(z - 10.5), 5.6 * ppm, 3.9 * ppm, -0.38, Math.PI * 1.05, Math.PI * 1.65)
    ctx.stroke()

    // Winding paths (sandy gravel, double edge)
    const drawPath = (width, color, secondary) => {
      ctx.lineCap = 'round'
      ctx.lineJoin = 'round'
      const strokeMain = () => {
        ctx.beginPath()
        ctx.moveTo(wx(x - outer + 1), wz(z + 2))
        ctx.quadraticCurveTo(wx(x - 8), wz(z + 6), wx(x), wz(z))
        ctx.quadraticCurveTo(wx(x + 9), wz(z - 7), wx(x + outer - 1), wz(z - 2))
        ctx.stroke()
        ctx.beginPath()
        ctx.moveTo(wx(x + 2), wz(z + outer - 1))
        ctx.quadraticCurveTo(wx(x + 4), wz(z + 8), wx(x), wz(z))
        ctx.quadraticCurveTo(wx(x - 5), wz(z - 8), wx(x - 2), wz(z - outer + 1))
        ctx.stroke()
      }
      ctx.strokeStyle = color
      ctx.lineWidth = width * ppm
      strokeMain()
      if (secondary) {
        ctx.strokeStyle = secondary
        ctx.lineWidth = Math.max(1, (width - 0.55) * ppm)
        strokeMain()
      }
    }
    drawPath(3.0, 'rgba(92,80,58,0.55)', null)
    drawPath(2.35, '#dbcba6', 'rgba(255,246,220,0.5)')
    ctx.strokeStyle = 'rgba(150,128,92,0.28)'
    ctx.lineWidth = 0.16 * ppm
    ctx.setLineDash([0.7 * ppm, 0.8 * ppm])
    ctx.beginPath()
    ctx.moveTo(wx(x - outer + 1), wz(z + 2))
    ctx.quadraticCurveTo(wx(x - 8), wz(z + 6), wx(x), wz(z))
    ctx.quadraticCurveTo(wx(x + 9), wz(z - 7), wx(x + outer - 1), wz(z - 2))
    ctx.stroke()
    ctx.setLineDash([])

    // Central plaza (stone rings + radial paving)
    const plaza = ctx.createRadialGradient(wx(x), wz(z), 1, wx(x), wz(z), 9.4 * ppm)
    plaza.addColorStop(0, '#e3d7c2')
    plaza.addColorStop(0.72, '#d2c5ad')
    plaza.addColorStop(1, '#b9aa92')
    ctx.fillStyle = plaza
    ctx.beginPath()
    ctx.arc(wx(x), wz(z), 9.4 * ppm, 0, Math.PI * 2)
    ctx.fill()
    ctx.strokeStyle = 'rgba(95,82,66,0.48)'
    ctx.lineWidth = 0.3 * ppm
    for (const rr of [9.3, 6.7, 3.7]) {
      ctx.beginPath()
      ctx.arc(wx(x), wz(z), rr * ppm, 0, Math.PI * 2)
      ctx.stroke()
    }
    ctx.strokeStyle = 'rgba(255,250,235,0.45)'
    ctx.lineWidth = 0.16 * ppm
    for (const rr of [9.1, 6.5]) {
      ctx.beginPath()
      ctx.arc(wx(x), wz(z), rr * ppm, 0, Math.PI * 2)
      ctx.stroke()
    }
    ctx.strokeStyle = 'rgba(95,82,66,0.36)'
    ctx.lineWidth = 0.25 * ppm
    for (let a = 0; a < 16; a++) {
      ctx.beginPath()
      ctx.moveTo(wx(x + Math.cos((a / 16) * Math.PI * 2) * 3.7), wz(z + Math.sin((a / 16) * Math.PI * 2) * 3.7))
      ctx.lineTo(wx(x + Math.cos((a / 16) * Math.PI * 2) * 9.3), wz(z + Math.sin((a / 16) * Math.PI * 2) * 9.3))
      ctx.stroke()
    }
  }

  const tex = canvasTexture(c, { anisotropy: 16 })
  tex.wrapS = tex.wrapT = THREE.ClampToEdgeWrapping
  return { texture: tex, span: SPAN }
}


/* ------------------------------------------------------------------ */
/* Billboards                                                          */
/* ------------------------------------------------------------------ */

export function makeBillboardTexture({ title, subtitle = '', accent = '#ff2a3d', accent2 = '#54e6ff', vertical = false, icon = 'web' }) {
  const W = vertical ? 256 : 512
  const H = vertical ? 512 : 256
  const c = document.createElement('canvas')
  c.width = W
  c.height = H
  const ctx = c.getContext('2d')
  const ink = '#101a2e'
  const mix = (a, b, t) => {
    const ca = new THREE.Color(a)
    const cb = new THREE.Color(b)
    return `#${ca.lerp(cb, t).getHexString()}`
  }

  if (vertical) {
    const bg = ctx.createLinearGradient(0, 0, W, H)
    bg.addColorStop(0, accent)
    bg.addColorStop(0.55, shade(accent, 0.82))
    bg.addColorStop(1, shade(accent2, 0.78))
    ctx.fillStyle = bg
    ctx.fillRect(0, 0, W, H)
    // sunburst rays
    ctx.save()
    ctx.translate(W / 2, H * 0.42)
    ctx.globalAlpha = 0.12
    ctx.fillStyle = '#ffffff'
    for (let i = 0; i < 16; i++) {
      const a0 = (i / 16) * Math.PI * 2
      ctx.beginPath()
      ctx.moveTo(0, 0)
      ctx.arc(0, 0, 460, a0, a0 + Math.PI / 16)
      ctx.closePath()
      ctx.fill()
    }
    ctx.restore()
    // white inner frame
    ctx.strokeStyle = 'rgba(255,255,255,0.92)'
    ctx.lineWidth = 7
    roundRect(ctx, 12, 12, W - 24, H - 24, 16)
    ctx.stroke()
    ctx.strokeStyle = 'rgba(255,255,255,0.35)'
    ctx.lineWidth = 2.5
    roundRect(ctx, 25, 25, W - 50, H - 50, 10)
    ctx.stroke()
  } else {
    // Bright painted ad hoarding: cream board, tinted corners and a colour swoosh.
    const bg = ctx.createLinearGradient(0, 0, W, H)
    bg.addColorStop(0, mix(accent2, '#ffffff', 0.86))
    bg.addColorStop(0.55, '#fffaf0')
    bg.addColorStop(1, mix(accent, '#ffffff', 0.74))
    ctx.fillStyle = bg
    ctx.fillRect(0, 0, W, H)
    // colour swoosh along the bottom
    ctx.fillStyle = accent
    ctx.beginPath()
    ctx.moveTo(0, H * 0.82)
    ctx.quadraticCurveTo(W * 0.3, H * 0.66, W * 0.62, H * 0.86)
    ctx.quadraticCurveTo(W * 0.85, H * 1.0, W, H * 0.78)
    ctx.lineTo(W, H)
    ctx.lineTo(0, H)
    ctx.closePath()
    ctx.fill()
    ctx.fillStyle = accent2
    ctx.beginPath()
    ctx.moveTo(0, H * 0.93)
    ctx.quadraticCurveTo(W * 0.35, H * 0.8, W * 0.72, H * 0.95)
    ctx.lineTo(W, H * 0.9)
    ctx.lineTo(W, H)
    ctx.lineTo(0, H)
    ctx.closePath()
    ctx.fill()
    // halftone dots corner
    ctx.fillStyle = mix(accent, '#ffffff', 0.35)
    for (let y = 0; y < 84; y += 12) {
      for (let x = 0; x < 84; x += 12) {
        const r = 1.2 + ((x + y) % 24) / 24 * 2.0
        ctx.beginPath()
        ctx.arc(W - 26 - x, H - 26 - y, r, 0, Math.PI * 2)
        ctx.fill()
      }
    }
    // crisp border
    ctx.strokeStyle = mix(accent, '#0e1628', 0.35)
    ctx.lineWidth = 9
    roundRect(ctx, 8, 8, W - 16, H - 16, 14)
    ctx.stroke()
    ctx.strokeStyle = 'rgba(255,255,255,0.9)'
    ctx.lineWidth = 3
    roundRect(ctx, 19, 19, W - 38, H - 38, 9)
    ctx.stroke()
  }

  const drawSpider = (cx, cy, scale, color) => {
    ctx.save()
    ctx.translate(cx, cy)
    ctx.scale(scale, scale)
    ctx.strokeStyle = color
    ctx.fillStyle = color
    ctx.lineCap = 'round'
    ctx.lineWidth = 5
    const legs = [
      [0, -12, 0, -25, 17, -43, 30, -54],
      [0, -9, 0, -23, 22, -31, 42, -38],
      [0, -4, 0, -20, 25, -17, 46, -13],
      [0, 1, 0, -15, 26, -3, 44, 8],
    ]
    for (const [a, b, c1, d, e, f, g, h] of legs) {
      for (const s of [-1, 1]) {
        ctx.beginPath()
        ctx.moveTo(a * s, b)
        ctx.quadraticCurveTo(c1 * s, d, e * s, f)
        ctx.quadraticCurveTo((e + (g - e) * 0.3) * s, f + (h - f) * 0.2, g * s, h)
        ctx.stroke()
      }
    }
    ctx.beginPath()
    ctx.ellipse(0, 7, 10, 19, 0, 0, Math.PI * 2)
    ctx.fill()
    ctx.beginPath()
    ctx.ellipse(0, -14, 8, 9, 0, 0, Math.PI * 2)
    ctx.fill()
    ctx.restore()
  }

  const lines = title.split('\n')
  if (vertical) {
    // white badge + accent spider
    ctx.fillStyle = '#ffffff'
    ctx.beginPath()
    ctx.arc(W / 2, 88, 54, 0, Math.PI * 2)
    ctx.fill()
    drawSpider(W / 2, 92, 1.2, shade(accent, 0.72))
    let fontSize = lines.length > 1 ? 54 : 68
    ctx.font = `900 ${fontSize}px Impact, "Arial Black", sans-serif`
    let widest = 1
    for (const line of lines) widest = Math.max(widest, ctx.measureText(line).width)
    if (widest > W - 48) fontSize = Math.floor(fontSize * ((W - 48) / widest))
    ctx.textAlign = 'center'
    ctx.textBaseline = 'middle'
    ctx.font = `900 ${fontSize}px Impact, "Arial Black", sans-serif`
    lines.forEach((line, i) => {
      const y = 232 + i * (fontSize + 6)
      ctx.lineJoin = 'round'
      ctx.strokeStyle = shade(accent, 0.55)
      ctx.lineWidth = 9
      ctx.strokeText(line, W / 2, y)
      ctx.fillStyle = '#ffffff'
      ctx.fillText(line, W / 2, y)
    })
    if (subtitle) {
      ctx.font = '700 24px "Trebuchet MS", sans-serif'
      ctx.fillStyle = 'rgba(255,255,255,0.94)'
      ctx.fillText(subtitle, W / 2, H - 54)
    }
  } else {
    // circular badge with spider mark
    ctx.fillStyle = accent
    ctx.beginPath()
    ctx.arc(80, H / 2 + 4, 56, 0, Math.PI * 2)
    ctx.fill()
    ctx.strokeStyle = '#ffffff'
    ctx.lineWidth = 6
    ctx.beginPath()
    ctx.arc(80, H / 2 + 4, 56, 0, Math.PI * 2)
    ctx.stroke()
    drawSpider(80, H / 2 + 8, 1.05, '#ffffff')
    let fontSize = lines.length > 1 ? 54 : 72
    ctx.font = `900 ${fontSize}px Impact, "Arial Black", sans-serif`
    let widest = 1
    for (const line of lines) widest = Math.max(widest, ctx.measureText(line).width)
    const avail = W - 150 - 26
    if (widest > avail) fontSize = Math.max(20, Math.floor(fontSize * (avail / widest)))
    ctx.textAlign = 'left'
    ctx.textBaseline = 'middle'
    ctx.font = `900 ${fontSize}px Impact, "Arial Black", sans-serif`
    lines.forEach((line, i) => {
      const total = lines.length * (fontSize + 2)
      const y = H / 2 - total / 2 + fontSize * 0.55 + i * (fontSize + 2) + (subtitle ? -14 : -4)
      ctx.lineJoin = 'round'
      ctx.strokeStyle = 'rgba(255,255,255,0.85)'
      ctx.lineWidth = 7
      ctx.strokeText(line, 150, y)
      ctx.fillStyle = ink
      ctx.fillText(line, 150, y)
    })
    if (subtitle) {
      ctx.font = '800 25px "Trebuchet MS", sans-serif'
      ctx.fillStyle = shade(accent, 0.7)
      ctx.fillText(subtitle, 153, H - 66)
    }
  }

  return canvasTexture(c, { anisotropy: 8 })
}

/* ------------------------------------------------------------------ */
/* Misc                                                                */
/* ------------------------------------------------------------------ */

export function shade(hex, mult) {
  const col = new THREE.Color(hex)
  col.multiplyScalar(mult)
  return `#${col.getHexString()}`
}

export function makeSunTexture() {
  const s = 512
  const c = document.createElement('canvas')
  c.width = c.height = s
  const ctx = c.getContext('2d')
  const g = ctx.createRadialGradient(s / 2, s / 2, 6, s / 2, s / 2, s / 2)
  g.addColorStop(0, 'rgba(255,255,250,1)')
  g.addColorStop(0.12, 'rgba(255,250,225,1)')
  g.addColorStop(0.2, 'rgba(255,243,196,0.9)')
  g.addColorStop(0.36, 'rgba(255,231,170,0.38)')
  g.addColorStop(0.62, 'rgba(255,222,160,0.12)')
  g.addColorStop(1, 'rgba(255,220,160,0)')
  ctx.fillStyle = g
  ctx.fillRect(0, 0, s, s)
  return canvasTexture(c, { srgb: true, anisotropy: 1 })
}

export function makeCloudTexture() {
  const W = 512
  const H = 240
  const c = document.createElement('canvas')
  c.width = W
  c.height = H
  const ctx = c.getContext('2d')
  const rng = mulberry32(99)
  // Layered soft cumulus: cool shaded bellies first, then bright sunlit crowns.
  for (let i = 0; i < 30; i++) {
    const x = 70 + rng() * (W - 140)
    const y = H * 0.62 + (rng() - 0.5) * 34
    const r = 34 + rng() * 58
    const g = ctx.createRadialGradient(x, y, 1, x, y, r)
    g.addColorStop(0, 'rgba(176,198,222,0.3)')
    g.addColorStop(0.7, 'rgba(190,210,230,0.14)')
    g.addColorStop(1, 'rgba(200,220,238,0)')
    ctx.fillStyle = g
    ctx.beginPath()
    ctx.ellipse(x, y, r * 1.25, r * 0.58, 0, 0, Math.PI * 2)
    ctx.fill()
  }
  for (let i = 0; i < 34; i++) {
    const x = 64 + rng() * (W - 128)
    const y = H * 0.46 + (rng() - 0.5) * 48
    const rx = 36 + rng() * 66
    const ry = 20 + rng() * 30
    const g = ctx.createRadialGradient(x - rx * 0.15, y - ry * 0.25, 1, x, y, rx)
    g.addColorStop(0, 'rgba(255,255,255,0.95)')
    g.addColorStop(0.55, 'rgba(250,252,255,0.7)')
    g.addColorStop(0.85, 'rgba(236,244,252,0.28)')
    g.addColorStop(1, 'rgba(230,240,250,0)')
    ctx.fillStyle = g
    ctx.beginPath()
    ctx.ellipse(x, y, rx, ry, 0, 0, Math.PI * 2)
    ctx.fill()
  }
  return canvasTexture(c, { srgb: true, anisotropy: 1 })
}

export function makeParticleDotTexture() {
  const s = 64
  const c = document.createElement('canvas')
  c.width = c.height = s
  const ctx = c.getContext('2d')
  const g = ctx.createRadialGradient(s / 2, s / 2, 0, s / 2, s / 2, s / 2)
  g.addColorStop(0, 'rgba(255,255,255,1)')
  g.addColorStop(0.35, 'rgba(255,255,255,0.8)')
  g.addColorStop(1, 'rgba(255,255,255,0)')
  ctx.fillStyle = g
  ctx.fillRect(0, 0, s, s)
  return canvasTexture(c, { srgb: false, anisotropy: 1 })
}

/* ------------------------------------------------------------------ */
/* Extra city dressing textures                                        */
/* ------------------------------------------------------------------ */

/** Tileable street-level shop front strip (crisp neon windows & awnings). */
export function makeStorefrontTexture() {
  const W = 1024
  const H = 128
  const c = document.createElement('canvas')
  c.width = W
  c.height = H
  const ctx = c.getContext('2d')
  const rng = mulberry32(9182)

  const bays = 8
  const bw = W / bays
  // [glass tint, shopfront accent, awning stripe colour]
  const palettes = [
    ['#d7ecf7', '#c9482f', '#f4e7cf'],
    ['#d3ebf4', '#2c7fb0', '#eef3f5'],
    ['#e6e0f1', '#8e4e9e', '#f3ebf2'],
    ['#d8eedf', '#2f8f6d', '#eef4e8'],
    ['#f4e3d8', '#c25c3a', '#fbf2e4'],
    ['#f1e8c9', '#b98a28', '#fbf5e2'],
    ['#dbe6f3', '#3d5f96', '#eff3f9'],
    ['#f6dfe1', '#b64a58', '#faf0ee'],
  ]
  // [awning/fascia, pale stripe] for alternate bays
  const awningCols = [
    ['#c9482f', '#f6ead6'],
    ['#2c7fb0', '#eef5f9'],
    ['#2f8f6d', '#f1f6e8'],
    ['#b98a28', '#fbf3df'],
    ['#8e4e9e', '#f5eef5'],
    ['#33455e', '#f0f2f4'],
  ]

  // base wall / lintel
  ctx.fillStyle = '#4b5562'
  ctx.fillRect(0, 0, W, H)

  for (let i = 0; i < bays; i++) {
    const x0 = i * bw
    const ci = (i * 3 + Math.floor(rng() * 2)) % palettes.length
    const pal = palettes[ci]
    const awn = awningCols[(i * 2 + Math.floor(rng() * 3)) % awningCols.length]
    const isDoorBay = rng() < 0.3
    const striped = rng() < 0.55

    // stone / metal pier framing the bay
    ctx.fillStyle = i % 2 === 0 ? '#b8b2a4' : '#a9a69c'
    ctx.fillRect(x0, 0, bw, H)
    ctx.fillStyle = 'rgba(255,255,255,0.28)'
    ctx.fillRect(x0 + 1, 0, 3, H)
    ctx.fillStyle = 'rgba(20,24,30,0.35)'
    ctx.fillRect(x0 + 3, 0, 3, H)
    ctx.fillStyle = 'rgba(20,24,30,0.28)'
    ctx.fillRect(x0 + bw - 4, 0, 4, H)

    // signboard fascia across the top of the shop
    const fasciaH = 26
    ctx.fillStyle = awn[0]
    ctx.fillRect(x0 + 6, 0, bw - 12, fasciaH)
    ctx.fillStyle = 'rgba(255,255,255,0.2)'
    ctx.fillRect(x0 + 6, 0, bw - 12, 3)
    ctx.fillStyle = 'rgba(0,0,0,0.28)'
    ctx.fillRect(x0 + 6, fasciaH, bw - 12, 4)
    // abstract shop lettering on the fascia
    ctx.fillStyle = awn[1]
    const textW = bw * (0.34 + rng() * 0.18)
    ctx.fillRect(x0 + bw / 2 - textW / 2, 9, textW, 4)
    ctx.fillRect(x0 + bw / 2 - textW / 2, 16, textW * 0.62, 3)

    // striped fabric awning hanging below the fascia
    const awnH = 12
    if (striped) {
      for (let s = 0; s < bw - 10; s += 13) {
        ctx.fillStyle = (s / 13) % 2 === 0 ? awn[0] : awn[1]
        ctx.fillRect(x0 + 5 + s, fasciaH + 3, Math.min(13, bw - 10 - s), awnH)
      }
    } else {
      ctx.fillStyle = awn[0]
      ctx.fillRect(x0 + 5, fasciaH + 3, bw - 10, awnH)
    }
    ctx.fillStyle = 'rgba(255,255,255,0.22)'
    ctx.fillRect(x0 + 5, fasciaH + 3, bw - 10, 2)
    ctx.fillStyle = 'rgba(10,14,20,0.35)'
    ctx.fillRect(x0 + 5, fasciaH + 3 + awnH, bw - 10, 4)

    // recessed shopfront glass
    const wx = x0 + 11
    const wy = fasciaH + 3 + awnH + 7
    const ww = bw - 22
    const wh = H - wy - 13
    ctx.fillStyle = '#39424f'
    ctx.fillRect(wx - 3, wy - 3, ww + 6, wh + 6)

    // bright daytime glass gradient
    const g = ctx.createLinearGradient(0, wy, 0, wy + wh)
    g.addColorStop(0, '#e9f6ff')
    g.addColorStop(0.32, pal[0])
    g.addColorStop(0.72, '#8fb4c9')
    g.addColorStop(1, '#425a6c')
    ctx.fillStyle = g
    ctx.fillRect(wx, wy, ww, wh)

    // warm interior visible through the glass
    ctx.save()
    ctx.beginPath()
    ctx.rect(wx, wy, ww, wh)
    ctx.clip()
    ctx.fillStyle = 'rgba(255,246,222,0.42)'
    ctx.fillRect(wx, wy + wh * 0.22, ww, wh * 0.78)
    // display shelves & goods
    const shelfY = wy + wh * (0.52 + rng() * 0.12)
    ctx.fillStyle = 'rgba(62,52,44,0.5)'
    ctx.fillRect(wx + 3, shelfY, ww - 6, 3)
    ctx.fillStyle = 'rgba(62,52,44,0.36)'
    ctx.fillRect(wx + 3, shelfY + wh * 0.26, ww - 6, 3)
    for (let k = 0; k < 6; k++) {
      const gx = wx + 5 + rng() * (ww - 16)
      const gw = 4 + rng() * 7
      const gh = 6 + rng() * 12
      const gc = ['#d9534f', '#3d7cc9', '#e0a53a', '#4a9c76', '#8a63b8', '#e8e2d2'][Math.floor(rng() * 6)]
      ctx.fillStyle = gc
      ctx.globalAlpha = 0.72
      ctx.fillRect(gx, shelfY - gh, gw, gh)
      ctx.globalAlpha = 1
    }
    // interior back silhouettes (counter / shopper)
    if (rng() < 0.5) {
      ctx.fillStyle = 'rgba(46,54,66,0.45)'
      const px = wx + ww * (0.3 + rng() * 0.45)
      ctx.fillRect(px, wy + wh * 0.38, 7, wh * 0.36)
      ctx.beginPath()
      ctx.arc(px + 3.5, wy + wh * 0.32, 4, 0, Math.PI * 2)
      ctx.fill()
    }
    // pendant lights
    for (let k = 0; k < 2; k++) {
      const lx = wx + ww * (0.28 + k * 0.44)
      const lg = ctx.createRadialGradient(lx, wy + 10, 1, lx, wy + 10, 11)
      lg.addColorStop(0, 'rgba(255,250,224,0.98)')
      lg.addColorStop(0.4, 'rgba(255,240,196,0.5)')
      lg.addColorStop(1, 'rgba(255,236,186,0)')
      ctx.fillStyle = lg
      ctx.fillRect(lx - 11, wy, 22, 22)
    }
    // sky reflection streak across the glass
    const rg = ctx.createLinearGradient(wx, wy, wx + ww * 0.9, wy + wh)
    rg.addColorStop(0, 'rgba(255,255,255,0.55)')
    rg.addColorStop(0.3, 'rgba(255,255,255,0.16)')
    rg.addColorStop(0.52, 'rgba(255,255,255,0)')
    rg.addColorStop(0.74, 'rgba(210,238,255,0.34)')
    rg.addColorStop(1, 'rgba(210,238,255,0)')
    ctx.fillStyle = rg
    ctx.fillRect(wx, wy, ww, wh)
    ctx.restore()

    // mullions & door
    ctx.fillStyle = '#333d4a'
    ctx.fillRect(wx + ww / 2 - 2, wy, 4, wh)
    ctx.fillRect(wx, wy + wh * 0.42, ww, 3)
    if (isDoorBay) {
      const dx = x0 + bw * 0.55
      const dw = bw * 0.32
      ctx.fillStyle = '#3a4553'
      ctx.fillRect(dx, wy + 2, dw, wh - 2)
      const dg = ctx.createLinearGradient(dx, wy, dx + dw, wy + wh)
      dg.addColorStop(0, '#d4ecf8')
      dg.addColorStop(0.55, '#86a9bd')
      dg.addColorStop(1, '#3a4f60')
      ctx.fillStyle = dg
      ctx.fillRect(dx + 4, wy + 7, dw - 8, wh - 18)
      ctx.fillStyle = 'rgba(255,255,255,0.7)'
      ctx.fillRect(dx + dw - 9, wy + wh * 0.55, 2.5, 9)
      // recessed entrance step
      ctx.fillStyle = '#9c968a'
      ctx.fillRect(x0 + 8, H - 9, bw - 16, 9)
    }
    // base plinth and sill
    ctx.fillStyle = '#39424f'
    ctx.fillRect(x0 + 6, H - 12, bw - 12, 12)
    ctx.fillStyle = 'rgba(255,255,255,0.16)'
    ctx.fillRect(x0 + 6, H - 12, bw - 12, 2)
  }

  const tex = canvasTexture(c, { anisotropy: 8 })
  tex.wrapS = THREE.RepeatWrapping
  tex.wrapT = THREE.ClampToEdgeWrapping
  return tex
}

/** Pale crescent moon for the dusk sky. */
export function makeMoonTexture() {
  const s = 256
  const c = document.createElement('canvas')
  c.width = c.height = s
  const ctx = c.getContext('2d')
  // soft halo
  const halo = ctx.createRadialGradient(s / 2, s / 2, 20, s / 2, s / 2, s / 2)
  halo.addColorStop(0, 'rgba(190,215,255,0.30)')
  halo.addColorStop(0.45, 'rgba(150,170,255,0.12)')
  halo.addColorStop(1, 'rgba(120,130,255,0)')
  ctx.fillStyle = halo
  ctx.fillRect(0, 0, s, s)
  // moon disc
  ctx.fillStyle = '#eef3ff'
  ctx.beginPath()
  ctx.arc(s / 2, s / 2, 52, 0, Math.PI * 2)
  ctx.fill()
  // carve crescent
  ctx.globalCompositeOperation = 'destination-out'
  ctx.beginPath()
  ctx.arc(s / 2 + 26, s / 2 - 14, 48, 0, Math.PI * 2)
  ctx.fill()
  ctx.globalCompositeOperation = 'source-over'
  return canvasTexture(c, { srgb: true, anisotropy: 1 })
}
