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
  g.addColorStop(0, base)
  g.addColorStop(0.5, '#bf1425')
  g.addColorStop(1, base)
  ctx.fillStyle = g
  ctx.fillRect(0, 0, s, s)

  ctx.strokeStyle = 'rgba(45,0,8,0.62)'
  ctx.lineWidth = 1.6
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
  sheen.addColorStop(0, 'rgba(255,255,255,0.12)')
  sheen.addColorStop(0.4, 'rgba(255,255,255,0)')
  sheen.addColorStop(1, 'rgba(0,0,0,0.18)')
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
  g.addColorStop(0, '#1c49a8')
  g.addColorStop(0.55, '#14337d')
  g.addColorStop(1, '#0e2460')
  ctx.fillStyle = g
  ctx.fillRect(0, 0, s, s)
  // faint diagonal weave
  ctx.strokeStyle = 'rgba(255,255,255,0.05)'
  ctx.lineWidth = 1
  for (let i = -s; i < s * 2; i += 8) {
    ctx.beginPath()
    ctx.moveTo(i, 0)
    ctx.lineTo(i + s, s)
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
  { wall: '#141b2c', wall2: '#0d1220', frame: '#080b13', accent: '#ffd68a' },
  { wall: '#251a2b', wall2: '#160f1c', frame: '#0b0710', accent: '#ffe0a3' },
  { wall: '#10252d', wall2: '#0a171e', frame: '#061015', accent: '#9cecff' },
  { wall: '#2a2220', wall2: '#181312', frame: '#0d0a09', accent: '#ffcb7d' },
  { wall: '#1b1d33', wall2: '#111224', frame: '#090a17', accent: '#ffb7f2' },
  { wall: '#20262a', wall2: '#13181b', frame: '#0a0d10', accent: '#ffe8b0' },
]

const WINDOW_COLORS = ['#ffd685', '#ffe9b5', '#ffc06a', '#fff3d9', '#9be9ff', '#ff9fe0', '#ffd685', '#ffe9b5']

export function makeFacadeTexture(seed, variant = 0) {
  const rng = mulberry32(seed)
  const pal = FACADE_PALETTES[variant % FACADE_PALETTES.length]
  const W = 256
  const H = 512
  const c = document.createElement('canvas')
  c.width = W
  c.height = H
  const ctx = c.getContext('2d')

  const wallGrad = ctx.createLinearGradient(0, 0, W, 0)
  wallGrad.addColorStop(0, pal.wall2)
  wallGrad.addColorStop(0.45, pal.wall)
  wallGrad.addColorStop(1, pal.wall2)
  ctx.fillStyle = wallGrad
  ctx.fillRect(0, 0, W, H)

  // vertical piers
  ctx.fillStyle = 'rgba(255,255,255,0.035)'
  for (let x = 0; x < W; x += 16) ctx.fillRect(x, 0, 2, H)
  ctx.fillStyle = 'rgba(0,0,0,0.22)'
  for (let x = 8; x < W; x += 32) ctx.fillRect(x, 0, 1, H)

  const cols = 6
  const rows = 12
  const padX = 12
  const gapX = 8
  const winW = (W - padX * 2 - gapX * (cols - 1)) / cols
  const bottomBand = 58
  const topBand = 16
  const usableH = H - bottomBand - topBand
  const rowH = usableH / rows
  const winH = rowH * 0.6

  for (let r = 0; r < rows; r++) {
    const y = topBand + r * rowH + (rowH - winH) * 0.5
    // floor band
    ctx.fillStyle = 'rgba(0,0,0,0.24)'
    ctx.fillRect(0, y + winH + 2, W, 2)
    for (let cl = 0; cl < cols; cl++) {
      const x = padX + cl * (winW + gapX)
      // frame
      ctx.fillStyle = pal.frame
      ctx.fillRect(x - 2, y - 2, winW + 4, winH + 4)
      const lit = rng() < 0.5
      if (lit) {
        const col = rng() < 0.1 ? WINDOW_COLORS[4] : rng() < 0.07 ? WINDOW_COLORS[5] : WINDOW_COLORS[Math.floor(rng() * 4)]
        const bright = 0.55 + rng() * 0.45
        const g = ctx.createLinearGradient(0, y, 0, y + winH)
        g.addColorStop(0, shade(col, bright))
        g.addColorStop(1, shade(col, bright * 0.55))
        ctx.fillStyle = g
        ctx.fillRect(x, y, winW, winH)
        // occasional blinds / silhouette
        if (rng() < 0.28) {
          ctx.fillStyle = 'rgba(10,8,20,0.35)'
          const bh = winH * (0.2 + rng() * 0.35)
          ctx.fillRect(x, y, winW, bh)
        }
        if (rng() < 0.14) {
          ctx.fillStyle = 'rgba(10,8,20,0.45)'
          ctx.fillRect(x + winW * (0.2 + rng() * 0.4), y + winH * 0.38, winW * 0.24, winH * 0.62)
        }
      } else {
        const g = ctx.createLinearGradient(0, y, 0, y + winH)
        g.addColorStop(0, '#121a2a')
        g.addColorStop(1, '#080c16')
        ctx.fillStyle = g
        ctx.fillRect(x, y, winW, winH)
        ctx.fillStyle = 'rgba(120,170,255,0.08)'
        ctx.beginPath()
        ctx.moveTo(x, y)
        ctx.lineTo(x + winW * 0.6, y)
        ctx.lineTo(x + winW * 0.2, y + winH)
        ctx.lineTo(x, y + winH)
        ctx.closePath()
        ctx.fill()
      }
      // mullion
      ctx.fillStyle = 'rgba(5,8,14,0.72)'
      ctx.fillRect(x + winW / 2 - 1, y, 2, winH)
      ctx.fillRect(x, y + winH / 2 - 1, winW, 2)
    }
  }

  // cornice
  ctx.fillStyle = 'rgba(0,0,0,0.4)'
  ctx.fillRect(0, 0, W, 6)
  ctx.fillStyle = 'rgba(255,255,255,0.13)'
  ctx.fillRect(0, 6, W, 3)

  // street-level storefront band (bottom of texture)
  const sy = H - bottomBand
  ctx.fillStyle = '#090c14'
  ctx.fillRect(0, sy, W, bottomBand)
  ctx.fillStyle = shade(pal.accent, 0.28)
  ctx.fillRect(0, sy, W, 4)
  for (let i = 0; i < 3; i++) {
    const sx = 14 + i * 82
    const g = ctx.createLinearGradient(0, sy + 14, 0, H - 8)
    g.addColorStop(0, shade(pal.accent, 0.95))
    g.addColorStop(1, shade(pal.accent, 0.38))
    ctx.fillStyle = i === 1 ? '#0c111c' : g
    ctx.fillRect(sx, sy + 14, 68, bottomBand - 22)
    if (i === 1) {
      ctx.strokeStyle = 'rgba(255,255,255,0.15)'
      ctx.lineWidth = 2
      ctx.strokeRect(sx + 2, sy + 16, 64, bottomBand - 26)
      ctx.fillStyle = shade(pal.accent, 0.75)
      ctx.fillRect(sx + 30, sy + 22, 8, bottomBand - 30)
    }
  }

  return canvasTexture(c, { anisotropy: 8 })
}

export function makeRoofTexture(seed = 7) {
  const rng = mulberry32(seed)
  const s = 256
  const c = document.createElement('canvas')
  c.width = c.height = s
  const ctx = c.getContext('2d')
  ctx.fillStyle = '#1a1d27'
  ctx.fillRect(0, 0, s, s)
  for (let i = 0; i < 700; i++) {
    const v = 26 + Math.floor(rng() * 22)
    ctx.fillStyle = `rgba(${v},${v + 2},${v + 9},${0.12 + rng() * 0.25})`
    const w = 1 + rng() * 4
    ctx.fillRect(rng() * s, rng() * s, w, w)
  }
  ctx.strokeStyle = 'rgba(0,0,0,0.32)'
  ctx.lineWidth = 3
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
  ctx.strokeStyle = 'rgba(255,255,255,0.06)'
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
  // world span covered by canvas
  const SPAN = 560
  const half = blockSize / 2
  const c = document.createElement('canvas')
  c.width = c.height = S
  const ctx = c.getContext('2d')
  const ppm = S / SPAN // pixels per meter
  const wx = (x) => (x + SPAN / 2) * ppm
  const wz = (z) => (z + SPAN / 2) * ppm
  const rng = mulberry32(4411)

  // asphalt base
  const asphalt = ctx.createLinearGradient(0, 0, S, S)
  asphalt.addColorStop(0, '#141724')
  asphalt.addColorStop(0.5, '#191c2b')
  asphalt.addColorStop(1, '#121421')
  ctx.fillStyle = asphalt
  ctx.fillRect(0, 0, S, S)

  // asphalt noise
  for (let i = 0; i < 26000; i++) {
    const v = rng()
    ctx.fillStyle = v > 0.5 ? 'rgba(255,255,255,0.028)' : 'rgba(0,0,0,0.09)'
    const sz = 1 + rng() * 2.4
    ctx.fillRect(rng() * S, rng() * S, sz, sz)
  }
  // patches / tire wear
  for (let i = 0; i < 90; i++) {
    ctx.fillStyle = `rgba(${rng() > 0.5 ? '0,0,0' : '90,100,140'},${0.025 + rng() * 0.04})`
    ctx.beginPath()
    ctx.ellipse(rng() * S, rng() * S, 20 + rng() * 90, 8 + rng() * 30, rng() * Math.PI, 0, Math.PI * 2)
    ctx.fill()
  }

  // road centers
  const roadLines = []
  for (let k = -blockCount; k <= blockCount; k++) roadLines.push((k + 0.5) * blockSize)

  // lane markings: dashed white side lanes & double yellow center
  const drawDashed = (x1, z1, x2, z2, color, width, dash, gap) => {
    const dx = x2 - x1
    const dz = z2 - z1
    const len = Math.hypot(dx, dz)
    const n = Math.floor(len / (dash + gap))
    ctx.strokeStyle = color
    ctx.lineWidth = width * ppm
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

  const edge = blockCount * blockSize + half + 6
  for (const c0 of roadLines) {
    // horizontal road (z = c0), lane lines offset
    for (const off of [-4.1, 4.1]) {
      drawDashed(-edge, c0 + off, edge, c0 + off, 'rgba(220,225,245,0.32)', 0.16, 4.6, 5.4)
    }
    drawDashed(-edge, c0 - 0.32, edge, c0 - 0.32, 'rgba(255,196,72,0.62)', 0.2, 30, 0)
    drawDashed(-edge, c0 + 0.32, edge, c0 + 0.32, 'rgba(255,196,72,0.62)', 0.2, 30, 0)
    // vertical road (x = c0)
    for (const off of [-4.1, 4.1]) {
      drawDashed(c0 + off, -edge, c0 + off, edge, 'rgba(220,225,245,0.32)', 0.16, 4.6, 5.4)
    }
    drawDashed(c0 - 0.32, -edge, c0 - 0.32, edge, 'rgba(255,196,72,0.62)', 0.2, 30, 0)
    drawDashed(c0 + 0.32, -edge, c0 + 0.32, edge, 'rgba(255,196,72,0.62)', 0.2, 30, 0)
  }

  // crosswalks at every intersection (road center lines cross)
  const halfRoad = half - 18.5 // street half width (~8.5)
  for (const rx of roadLines) {
    for (const rz of roadLines) {
      // stripes crossing the horizontal road on both sides of vertical road
      for (const side of [-1, 1]) {
        const cx = rx + side * (halfRoad + 0.9)
        for (let z = rz - 5.4; z <= rz + 5.4; z += 1.35) {
          ctx.fillStyle = 'rgba(232,236,250,0.48)'
          ctx.fillRect(wx(cx - 1.3), wz(z - 0.32), 2.6 * ppm, 0.64 * ppm)
        }
      }
      // stripes crossing the vertical road above/below intersection
      for (const side of [-1, 1]) {
        const cz = rz + side * (halfRoad + 0.9)
        for (let x = rx - 5.4; x <= rx + 5.4; x += 1.35) {
          ctx.fillStyle = 'rgba(232,236,250,0.48)'
          ctx.fillRect(wx(x - 0.32), wz(cz - 1.3), 0.64 * ppm, 2.6 * ppm)
        }
      }
    }
  }

  // blocks: sidewalks & plazas
  const n = blockCount
  for (let i = -n; i <= n; i++) {
    for (let j = -n; j <= n; j++) {
      const x = i * blockSize
      const z = j * blockSize
      const outer = half - 6.2
      // sidewalk
      const grad = ctx.createLinearGradient(wx(x - outer), wz(z - outer), wx(x + outer), wz(z + outer))
      grad.addColorStop(0, '#343747')
      grad.addColorStop(0.5, '#292c3a')
      grad.addColorStop(1, '#222532')
      ctx.fillStyle = grad
      roundRect(ctx, wx(x - outer), wz(z - outer), outer * 2 * ppm, outer * 2 * ppm, 1.8 * ppm)
      ctx.fill()
      // curb highlight
      ctx.strokeStyle = 'rgba(180,188,220,0.24)'
      ctx.lineWidth = 0.32 * ppm
      ctx.stroke()
      ctx.strokeStyle = 'rgba(0,0,0,0.4)'
      ctx.lineWidth = 0.55 * ppm
      roundRect(ctx, wx(x - outer + 0.5), wz(z - outer + 0.5), (outer * 2 - 1) * ppm, (outer * 2 - 1) * ppm, 1.6 * ppm)
      ctx.stroke()
      // paving grid
      ctx.strokeStyle = 'rgba(0,0,0,0.17)'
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
    }
  }

  // central park
  {
    const x = 0
    const z = 0
    const outer = half - 6.5
    const g = ctx.createRadialGradient(wx(x - 5), wz(z - 8), 20, wx(x), wz(z), outer * ppm)
    g.addColorStop(0, '#1e4b3b')
    g.addColorStop(0.62, '#173c32')
    g.addColorStop(1, '#0e2a27')
    ctx.fillStyle = g
    roundRect(ctx, wx(x - outer), wz(z - outer), outer * 2 * ppm, outer * 2 * ppm, 3 * ppm)
    ctx.fill()
    ctx.strokeStyle = 'rgba(190,200,225,0.35)'
    ctx.lineWidth = 0.4 * ppm
    ctx.stroke()
    // grass speckles
    for (let k = 0; k < 1600; k++) {
      const px = x + (rng() * 2 - 1) * (outer - 2)
      const pz = z + (rng() * 2 - 1) * (outer - 2)
      if (Math.hypot(px, pz) > outer - 1.5) continue
      ctx.fillStyle = rng() > 0.5 ? 'rgba(100,210,150,0.08)' : 'rgba(0,0,0,0.13)'
      ctx.fillRect(wx(px), wz(pz), 1.5 + rng() * 2, 1.5 + rng() * 2)
    }
    // pond
    const pond = ctx.createRadialGradient(wx(x - 9), wz(z - 9), 2, wx(x - 9), wz(z - 9), 7 * ppm)
    pond.addColorStop(0, '#2e7f9e')
    pond.addColorStop(0.6, '#1a4b72')
    pond.addColorStop(1, '#102c4a')
    ctx.fillStyle = pond
    ctx.beginPath()
    ctx.ellipse(wx(x - 9.5), wz(z - 9.5), 6.3 * ppm, 4.2 * ppm, -0.5, 0, Math.PI * 2)
    ctx.fill()
    ctx.strokeStyle = 'rgba(160,220,255,0.28)'
    ctx.lineWidth = 0.28 * ppm
    ctx.stroke()
    // paths
    ctx.strokeStyle = '#6d6457'
    ctx.lineWidth = 2.2 * ppm
    ctx.lineCap = 'round'
    ctx.beginPath()
    ctx.moveTo(wx(x - outer + 1), wz(z + 2))
    ctx.quadraticCurveTo(wx(x - 8), wz(z + 6), wx(x), wz(z))
    ctx.quadraticCurveTo(wx(x + 9), wz(z - 7), wx(x + outer - 1), wz(z - 2))
    ctx.stroke()
    ctx.strokeStyle = 'rgba(255,235,190,0.22)'
    ctx.lineWidth = 0.3 * ppm
    ctx.stroke()
    ctx.strokeStyle = '#5f584d'
    ctx.lineWidth = 1.7 * ppm
    ctx.beginPath()
    ctx.moveTo(wx(x + 2), wz(z + outer - 1))
    ctx.quadraticCurveTo(wx(x + 4), wz(z + 8), wx(x), wz(z))
    ctx.quadraticCurveTo(wx(x - 5), wz(z - 8), wx(x - 2), wz(z - outer + 1))
    ctx.stroke()
    // central plaza
    const plaza = ctx.createRadialGradient(wx(x), wz(z), 1, wx(x), wz(z), 9.2 * ppm)
    plaza.addColorStop(0, '#515062')
    plaza.addColorStop(0.75, '#3d3c4c')
    plaza.addColorStop(1, '#2e2d3c')
    ctx.fillStyle = plaza
    ctx.beginPath()
    ctx.arc(wx(x), wz(z), 9.2 * ppm, 0, Math.PI * 2)
    ctx.fill()
    ctx.strokeStyle = 'rgba(210,215,235,0.3)'
    ctx.lineWidth = 0.32 * ppm
    for (const rr of [9.1, 6.6, 3.7]) {
      ctx.beginPath()
      ctx.arc(wx(x), wz(z), rr * ppm, 0, Math.PI * 2)
      ctx.stroke()
    }
    for (let a = 0; a < 12; a++) {
      ctx.beginPath()
      ctx.moveTo(wx(x + Math.cos((a / 12) * Math.PI * 2) * 3.7), wz(z + Math.sin((a / 12) * Math.PI * 2) * 3.7))
      ctx.lineTo(wx(x + Math.cos((a / 12) * Math.PI * 2) * 9.1), wz(z + Math.sin((a / 12) * Math.PI * 2) * 9.1))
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
  // panel
  const bg = ctx.createLinearGradient(0, 0, W, H)
  bg.addColorStop(0, '#0b0d1c')
  bg.addColorStop(0.55, '#15132e')
  bg.addColorStop(1, '#1e0b22')
  ctx.fillStyle = bg
  ctx.fillRect(0, 0, W, H)

  // border neon
  ctx.save()
  ctx.shadowColor = accent
  ctx.shadowBlur = 22
  ctx.strokeStyle = accent
  ctx.lineWidth = 7
  roundRect(ctx, 10, 10, W - 20, H - 20, 14)
  ctx.stroke()
  ctx.shadowBlur = 10
  ctx.strokeStyle = accent2
  ctx.lineWidth = 2.5
  roundRect(ctx, 22, 22, W - 44, H - 44, 8)
  ctx.stroke()
  ctx.restore()

  // decorative halftone dots corner
  ctx.fillStyle = 'rgba(255,255,255,0.09)'
  for (let y = 0; y < 70; y += 10) {
    for (let x = 0; x < 70; x += 10) {
      if ((x + y) % 20 === 0) continue
      ctx.beginPath()
      ctx.arc(W - 20 - x, H - 20 - y, 1.8, 0, Math.PI * 2)
      ctx.fill()
    }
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
    drawSpider(W / 2, 92, 1.25, accent)
    const fontSize = lines.length > 1 ? 58 : 72
    ctx.textAlign = 'center'
    ctx.textBaseline = 'middle'
    ctx.font = `900 ${fontSize}px Impact, "Arial Black", sans-serif`
    lines.forEach((line, i) => {
      const y = 228 + i * (fontSize + 8)
      ctx.save()
      ctx.shadowColor = accent2
      ctx.shadowBlur = 18
      ctx.fillStyle = '#ffffff'
      ctx.fillText(line, W / 2, y)
      ctx.restore()
    })
    if (subtitle) {
      ctx.font = '700 24px "Trebuchet MS", sans-serif'
      ctx.fillStyle = accent
      ctx.textAlign = 'center'
      ctx.fillText(subtitle, W / 2, H - 54)
    }
  } else {
    drawSpider(78, H / 2 + 4, 1.25, accent)
    const fontSize = lines.length > 1 ? 58 : 74
    ctx.textAlign = 'left'
    ctx.textBaseline = 'middle'
    ctx.font = `900 ${fontSize}px Impact, "Arial Black", sans-serif`
    lines.forEach((line, i) => {
      const total = lines.length * (fontSize + 2)
      const y = H / 2 - total / 2 + fontSize * 0.55 + i * (fontSize + 2) + (subtitle ? -10 : 0)
      ctx.save()
      ctx.shadowColor = accent2
      ctx.shadowBlur = 16
      ctx.fillStyle = '#ffffff'
      ctx.fillText(line, 144, y)
      ctx.restore()
    })
    if (subtitle) {
      ctx.font = '700 25px "Trebuchet MS", sans-serif'
      ctx.fillStyle = accent
      ctx.fillText(subtitle, 148, H - 52)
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
  const g = ctx.createRadialGradient(s / 2, s / 2, 10, s / 2, s / 2, s / 2)
  g.addColorStop(0, 'rgba(255,247,220,1)')
  g.addColorStop(0.16, 'rgba(255,214,150,0.98)')
  g.addColorStop(0.22, 'rgba(255,150,105,0.72)')
  g.addColorStop(0.45, 'rgba(255,95,105,0.25)')
  g.addColorStop(0.75, 'rgba(190,70,150,0.08)')
  g.addColorStop(1, 'rgba(120,50,140,0)')
  ctx.fillStyle = g
  ctx.fillRect(0, 0, s, s)
  return canvasTexture(c, { srgb: true, anisotropy: 1 })
}

export function makeCloudTexture() {
  const W = 512
  const H = 200
  const c = document.createElement('canvas')
  c.width = W
  c.height = H
  const ctx = c.getContext('2d')
  const rng = mulberry32(99)
  for (let i = 0; i < 26; i++) {
    const x = 60 + rng() * (W - 120)
    const y = H * 0.52 + (rng() - 0.5) * 50
    const rx = 40 + rng() * 75
    const ry = 16 + rng() * 28
    const g = ctx.createRadialGradient(x, y, 1, x, y, rx)
    g.addColorStop(0, 'rgba(255,200,215,0.24)')
    g.addColorStop(0.55, 'rgba(220,140,210,0.11)')
    g.addColorStop(1, 'rgba(160,110,220,0)')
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
  const palettes = [
    ['#ffb95e', '#ff7a3d', '#ffe3ad'],
    ['#54e6ff', '#2f8bff', '#d6f8ff'],
    ['#ff5ad8', '#b14dff', '#ffd6f6'],
    ['#5bf0a5', '#1d9e7a', '#d8ffe9'],
    ['#ff4d5e', '#ff8a3d', '#ffd7d7'],
    ['#ffd23f', '#ff9d2e', '#fff2bf'],
    ['#c77dff', '#6a5bff', '#ecd9ff'],
    ['#ff9f6b', '#ff5577', '#ffe6d0'],
  ]

  ctx.fillStyle = '#06080f'
  ctx.fillRect(0, 0, W, H)

  for (let i = 0; i < bays; i++) {
    const x0 = i * bw
    // randomly rotate palette order so neighbours never clash
    const pal = palettes[(i * 3 + Math.floor(rng() * 3)) % palettes.length]
    const isDoorBay = rng() < 0.35

    // recessed shop body
    ctx.fillStyle = '#0a0d17'
    ctx.fillRect(x0 + 3, 0, bw - 6, H)

    // awning (top band) with stripes
    const awnH = 24
    for (let s = 0; s < bw - 4; s += 14) {
      ctx.fillStyle = (s / 14) % 2 === 0 ? pal[1] : '#141826'
      ctx.fillRect(x0 + 2 + s, 0, Math.min(14, bw - 4 - s), awnH)
    }
    // awning highlight + scalloped shadow
    ctx.fillStyle = 'rgba(255,255,255,0.18)'
    ctx.fillRect(x0 + 2, 0, bw - 4, 3)
    ctx.fillStyle = 'rgba(0,0,0,0.55)'
    ctx.fillRect(x0 + 2, awnH, bw - 4, 5)

    // neon strip under awning
    ctx.fillStyle = pal[2]
    ctx.fillRect(x0 + 12, awnH + 6, bw - 24, 3)

    // glowing shop window
    const wx = x0 + 12
    const wy = awnH + 14
    const ww = bw - 24
    const wh = H - wy - 12
    const g = ctx.createLinearGradient(0, wy, 0, wy + wh)
    g.addColorStop(0, pal[0])
    g.addColorStop(0.55, pal[1])
    g.addColorStop(1, '#1a1020')
    ctx.fillStyle = g
    ctx.fillRect(wx, wy, ww, wh)

    // interior shelf silhouettes / counters
    ctx.fillStyle = 'rgba(8,8,18,0.5)'
    const shelfY = wy + wh * (0.55 + rng() * 0.15)
    ctx.fillRect(wx + 4, shelfY, ww - 8, 4)
    for (let k = 0; k < 4; k++) {
      if (rng() < 0.7) {
        const sw = 6 + rng() * 12
        const sh = 8 + rng() * 16
        ctx.fillStyle = `rgba(${10 + rng() * 30},${8 + rng() * 20},${20 + rng() * 30},0.62)`
        ctx.fillRect(wx + 6 + rng() * (ww - sw - 12), shelfY - sh, sw, sh)
      }
    }
    // hanging pendant lamps
    for (let k = 0; k < 2; k++) {
      const lx = wx + ww * (0.3 + k * 0.4) + (rng() - 0.5) * 8
      ctx.fillStyle = 'rgba(255,250,225,0.95)'
      ctx.beginPath()
      ctx.arc(lx, wy + 7, 3.2, 0, Math.PI * 2)
      ctx.fill()
      ctx.fillStyle = 'rgba(255,246,214,0.35)'
      ctx.beginPath()
      ctx.arc(lx, wy + 7, 8, 0, Math.PI * 2)
      ctx.fill()
    }

    // mullions
    ctx.fillStyle = 'rgba(6,8,14,0.85)'
    ctx.fillRect(x0 + bw / 2 - 2, wy, 4, wh)
    ctx.fillRect(wx, wy + wh * 0.45, ww, 3)

    // door on some bays
    if (isDoorBay) {
      ctx.fillStyle = 'rgba(8,10,18,0.88)'
      ctx.fillRect(x0 + bw * 0.56, wy + 10, bw * 0.3, wh - 10)
      ctx.fillStyle = pal[0]
      ctx.fillRect(x0 + bw * 0.56 + 4, wy + 16, bw * 0.3 - 8, 3)
      ctx.fillStyle = 'rgba(255,255,255,0.75)'
      ctx.fillRect(x0 + bw * 0.82, wy + wh * 0.55, 2, 6)
    }

    // glass reflection streak
    const rg = ctx.createLinearGradient(wx, wy, wx + ww * 0.6, wy + wh)
    rg.addColorStop(0, 'rgba(255,255,255,0.28)')
    rg.addColorStop(0.35, 'rgba(255,255,255,0.05)')
    rg.addColorStop(1, 'rgba(255,255,255,0)')
    ctx.fillStyle = rg
    ctx.beginPath()
    ctx.moveTo(wx, wy)
    ctx.lineTo(wx + ww * 0.34, wy)
    ctx.lineTo(wx + ww * 0.12, wy + wh)
    ctx.lineTo(wx, wy + wh)
    ctx.closePath()
    ctx.fill()

    // frame between bays
    ctx.fillStyle = '#05070d'
    ctx.fillRect(x0, 0, 4, H)
    ctx.fillStyle = 'rgba(255,255,255,0.06)'
    ctx.fillRect(x0 + 4, 0, 1, H)
  }

  // plinth
  ctx.fillStyle = '#05070d'
  ctx.fillRect(0, H - 7, W, 7)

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
