import * as THREE from 'three'
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js'
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js'
import {
  mulberry32,
  makeFacadeTexture,
  makeRoofTexture,
  makeGroundTexture,
  makeGlowTexture,
  makeBillboardTexture,
  makeSunTexture,
  makeCloudTexture,
  makeParticleDotTexture,
  makeStorefrontTexture,
  makeMoonTexture,
} from './textures.js'

export const CITY = {
  BLOCK: 54,
  COUNT: 4,
  BOUNDS: 228,
  GROUND_Y: 0,
}

const RESERVED = {
  '-1,2': { kind: 'spawn', h: 42, id: 'spawn' },
  '2,0': { kind: 'hive', h: 46, id: 0 },
  '0,-2': { kind: 'hive', h: 64, id: 1 },
  '-2,0': { kind: 'hive', h: 54, id: 2 },
  '1,-1': { kind: 'hive', h: 72, id: 3 },
  '-2,1': { kind: 'hive', h: 40, id: 4 },
}

const LANDMARKS = {
  '0,-1': { h: 96, sign: 'DAILY\nBUGLE', sub: "THE CITY'S FINEST NEWS", accent: '#ff3b4f', accent2: '#ffd23f' },
  '2,1': { h: 88, sign: 'OSCORP', sub: 'BUILDING A BETTER TOMORROW', accent: '#5bf0a5', accent2: '#54e6ff' },
  '-1,-1': { h: 86, sign: 'ALCHEMAX', sub: 'TOMORROW, TODAY', accent: '#c77dff', accent2: '#54e6ff' },
  '-2,-1': { h: 76, sign: 'ROXXON', sub: 'POWERING THE CITY', accent: '#ffd23f', accent2: '#ff7a3d' },
  '2,-1': { h: 68, sign: 'WEB\nFM 89.9', sub: 'THE SOUND OF THE CITY', accent: '#54e6ff', accent2: '#ff2a3d' },
  '1,2': { h: 52, sign: 'BUGLE\nNEWS', sub: '', accent: '#ff3b4f', accent2: '#ffd23f' },
  '-3,0': { h: 104, sign: 'EMPIRE\nSTATE', sub: '', accent: '#ffd23f', accent2: '#ff8a3d' },
  '0,1': { h: 72, sign: 'NEON\nARCADE', sub: 'PLAY ALL NIGHT', accent: '#ff5ad8', accent2: '#54e6ff' },
}

const SHOP_SIGNS = [
  { key: '-1,2', title: 'PIZZA', sub: 'HOT & FRESH', accent: '#ff7a3d', accent2: '#ffd23f', yOff: 0.68, w: 6.4 },
  { key: '0,2', title: 'BODEGA', sub: 'OPEN 24 HOURS', accent: '#54e6ff', accent2: '#ff5ad8', yOff: 0.62, w: 7.0 },
  { key: '1,2', title: 'NOODLE BAR', sub: 'SLURP CITY', accent: '#ffd23f', accent2: '#ff3b4f', yOff: 0.38, w: 7.6 },
  { key: '-2,2', title: 'COMICS', sub: 'ISSUE #1', accent: '#ff3b4f', accent2: '#54e6ff', yOff: 0.64, w: 6.8 },
  { key: '2,2', title: 'COFFEE', sub: 'FUEL THE NIGHT', accent: '#ffb36b', accent2: '#c77dff', yOff: 0.68, w: 6.5 },
  { key: '-2,-2', title: 'HOTEL', sub: 'VACANCY', accent: '#c77dff', accent2: '#54e6ff', yOff: 0.58, w: 6.0 },
  { key: '1,0', title: 'RECORDS', sub: 'VINYL & TAPES', accent: '#5bf0a5', accent2: '#ffd23f', yOff: 0.66, w: 6.8 },
  { key: '-1,0', title: 'THREADS', sub: 'SUITS & MORE', accent: '#ff5ad8', accent2: '#ffd23f', yOff: 0.7, w: 6.2 },
]

/* ------------------------------------------------------------------ */
/* Geometry batching helpers (static city is merged / instanced to    */
/* keep draw calls low enough for smooth software & mobile rendering)  */
/* ------------------------------------------------------------------ */

const _m4a = new THREE.Matrix4()
const _m4b = new THREE.Matrix4()
const _q = new THREE.Quaternion()
const _e = new THREE.Euler()
const _p = new THREE.Vector3()
const _s = new THREE.Vector3()

function makeMat(x = 0, y = 0, z = 0, rx = 0, ry = 0, rz = 0, sx = 1, sy = 1, sz = 1) {
  _p.set(x, y, z)
  _q.setFromEuler(_e.set(rx, ry, rz))
  _s.set(sx, sy, sz)
  return new THREE.Matrix4().compose(_p, _q, _s)
}

/** Clone to non-indexed and bake a transform matrix into the vertices. */
function baked(geo, matrix) {
  const g = geo.index ? geo.toNonIndexed() : geo.clone()
  if (matrix) g.applyMatrix4(matrix)
  return g
}

/**
 * Split a box into "sides" (4 walls) and "roof" parts, both non-indexed.
 * Facade UVs are scaled to real-world metres so windows keep a believable
 * size on towers of any height (TILE_W x TILE_H metres per texture repeat).
 */
const FACADE_TILE_W = 28
const FACADE_TILE_H = 46
function boxParts(w, h, d) {
  const g = new THREE.BoxGeometry(w, h, d).toNonIndexed()
  const slice = (start, count) => {
    const out = new THREE.BufferGeometry()
    for (const name of ['position', 'normal', 'uv']) {
      const a = g.attributes[name]
      const arr = a.array.slice(a.itemSize * start, a.itemSize * (start + count))
      out.setAttribute(name, new THREE.BufferAttribute(arr, a.itemSize))
    }
    return out
  }
  // BoxGeometry face order: +x, -x, +y, -y, +z, -z (6 verts each)
  const sides = mergeGeometries([slice(0, 12), slice(24, 12)])
  const roof = slice(12, 12)
  g.dispose()
  const uv = sides.attributes.uv
  const uScaleX = d / FACADE_TILE_W
  const uScaleZ = w / FACADE_TILE_W
  const vScale = h / FACADE_TILE_H
  for (let i = 0; i < uv.count; i++) {
    const u = uv.getX(i) * (i < 12 ? uScaleX : uScaleZ)
    const v = uv.getY(i) * vScale
    uv.setXY(i, u, v)
  }
  return { sides, roof }
}

function addInstanced(root, geo, mat, items, { castShadow = false, receiveShadow = false } = {}) {
  if (!items.length) return null
  const im = new THREE.InstancedMesh(geo, mat, items.length)
  const dummy = new THREE.Object3D()
  items.forEach((it, i) => {
    dummy.position.set(it.x, it.y, it.z)
    dummy.rotation.set(it.rx || 0, it.ry || 0, it.rz || 0)
    dummy.scale.set(it.sx ?? 1, it.sy ?? 1, it.sz ?? 1)
    dummy.updateMatrix()
    im.setMatrixAt(i, dummy.matrix)
  })
  im.instanceMatrix.needsUpdate = true
  im.castShadow = castShadow
  im.receiveShadow = receiveShadow
  im.frustumCulled = false
  root.add(im)
  return im
}

function addMerged(root, geos, mat, { castShadow = true, receiveShadow = true, name = '' } = {}) {
  if (!geos.length) return null
  const merged = mergeGeometries(geos)
  if (name) merged.name = name
  const mesh = new THREE.Mesh(merged, mat)
  mesh.castShadow = castShadow
  mesh.receiveShadow = receiveShadow
  root.add(mesh)
  for (const g of geos) g.dispose()
  return mesh
}

function addGlow(root, map, color, position, scale, opacity = 0.8) {
  const mat = new THREE.SpriteMaterial({
    map,
    color,
    transparent: true,
    opacity,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
    toneMapped: false,
  })
  const sprite = new THREE.Sprite(mat)
  sprite.position.copy(position)
  sprite.scale.setScalar(scale)
  root.add(sprite)
  return sprite
}

export function buildCity(scene) {
  const rng = mulberry32(20261227)
  const B = CITY.BLOCK
  const N = CITY.COUNT
  const HALF = B / 2
  const SIDEWALK = 20.8

  const root = new THREE.Group()
  root.name = 'city'
  scene.add(root)

  const colliders = []
  const buildings = []
  const buildingByKey = new Map()
  const anchors = []
  const reserved = { spawn: null, hives: [] }
  const spinners = []
  const glowTex = makeGlowTexture()
  const dotTex = makeParticleDotTexture()

  /* ---------------- ground ---------------- */
  const groundData = makeGroundTexture(B, N)
  const groundMat = new THREE.MeshStandardMaterial({
    map: groundData.texture,
    roughness: 0.93,
    metalness: 0.08,
    color: 0xffffff,
  })
  const underlay = new THREE.Mesh(
    new THREE.PlaneGeometry(2400, 2400),
    new THREE.MeshStandardMaterial({ color: 0x4f96c2, roughness: 0.42, metalness: 0.18 }),
  )
  underlay.rotation.x = -Math.PI / 2
  underlay.position.y = -0.09
  underlay.receiveShadow = true
  root.add(underlay)

  // Distant borough shoreline across the river, beneath the far skyline ring.
  const farShore = new THREE.Mesh(
    new THREE.RingGeometry(332, 1200, 72),
    new THREE.MeshStandardMaterial({ color: 0x7d9c8f, roughness: 0.96, metalness: 0.02 }),
  )
  farShore.rotation.x = -Math.PI / 2
  farShore.position.y = -0.06
  farShore.receiveShadow = false
  root.add(farShore)

  const ground = new THREE.Mesh(new THREE.PlaneGeometry(groundData.span, groundData.span), groundMat)
  ground.rotation.x = -Math.PI / 2
  ground.receiveShadow = true
  root.add(ground)

  /* ---------------- shared building materials ---------------- */
  const roofTex = makeRoofTexture(11)
  const roofMat = new THREE.MeshStandardMaterial({ map: roofTex, roughness: 0.94, metalness: 0.04, color: 0xffffff })
  const facadeMats = []
  for (let i = 0; i < 10; i++) {
    const tex = makeFacadeTexture(1000 + i * 37, i)
    const glassy = i === 2 || i === 6 || i === 8
    facadeMats.push(
      new THREE.MeshStandardMaterial({
        map: tex,
        roughness: glassy ? 0.42 : 0.8,
        metalness: glassy ? 0.18 : 0.04,
        color: 0xffffff,
      }),
    )
  }
  const AC_MAT = new THREE.MeshStandardMaterial({ color: 0xb9c1c9, roughness: 0.55, metalness: 0.45 })
  const AC_MAT_2 = new THREE.MeshStandardMaterial({ color: 0x7e8893, roughness: 0.62, metalness: 0.42 })
  const DARK_METAL = new THREE.MeshStandardMaterial({ color: 0x323a4a, roughness: 0.5, metalness: 0.6 })
  const TOWER_WOOD = new THREE.MeshStandardMaterial({ color: 0x866044, roughness: 0.92 })
  const TOWER_ROOF = new THREE.MeshStandardMaterial({ color: 0x5c4338, roughness: 0.88 })
  const TRIM_MATS = [
    new THREE.MeshStandardMaterial({ color: 0xeadfc9, roughness: 0.88, metalness: 0.02 }),
    new THREE.MeshStandardMaterial({ color: 0xdfe6eb, roughness: 0.7, metalness: 0.12 }),
    new THREE.MeshStandardMaterial({ color: 0xc4a98a, roughness: 0.9, metalness: 0.02 }),
  ]
  const SOLAR_MAT = new THREE.MeshStandardMaterial({ color: 0x1e3c66, roughness: 0.28, metalness: 0.5, emissive: 0x0a1a33, emissiveIntensity: 0.25 })
  const RED_LIGHT = new THREE.MeshBasicMaterial({ color: 0xff3344, toneMapped: false })

  const acGeo = new RoundedBoxGeometry(1.9, 1.1, 1.5, 2, 0.12)
  const acTopGeo = new THREE.CylinderGeometry(0.48, 0.48, 0.12, 14)
  const mechGeo = new THREE.BoxGeometry(1, 1, 1)
  const antennaGeo = new THREE.CylinderGeometry(0.09, 0.16, 1, 6)
  const wtBodyGeo = new THREE.CylinderGeometry(1.5, 1.6, 2.8, 12)
  const wtRoofGeo = new THREE.ConeGeometry(1.75, 1.1, 12)
  const wtLegGeo = new THREE.CylinderGeometry(0.08, 0.08, 2.6, 6)

  // Batched static geometry buckets (flushed into a handful of meshes after generation)
  const sideBuckets = facadeMats.map(() => [])
  const roofGeos = []
  const trimBuckets = TRIM_MATS.map(() => [])
  const acItems = [[], []]
  const fanItems = []
  const mechItems = [[], []]
  const mechCapItems = []
  const wtLegGeos = []
  const wtBodyGeos = []
  const wtCapGeos = []
  const antennaItems = []
  const beaconItems = []
  const beaconGlowPositions = []
  const padPostItems = []
  const solarItems = []
  const ventItems = []

  const addBox = (b, halfX, halfZ, y0, y1, matIndex, opts = {}) => {
    const w = halfX * 2
    const d = halfZ * 2
    const h = y1 - y0
    const { sides, roof } = boxParts(w, h, d)
    const m = makeMat(b.x, y0 + h / 2, b.z)
    sides.applyMatrix4(m)
    roof.applyMatrix4(m)
    sideBuckets[matIndex % facadeMats.length].push(sides)
    roofGeos.push(roof)
    // Architectural cornice / base ledge give the flat box silhouettes real edges in daylight.
    const trim = trimBuckets[matIndex % trimBuckets.length]
    trim.push(baked(new THREE.BoxGeometry(w + 0.52, 0.36, d + 0.52), makeMat(b.x, y1 - 0.16, b.z)))
    trim.push(baked(new THREE.BoxGeometry(w + 0.2, 0.14, d + 0.2), makeMat(b.x, y1 - 0.42, b.z)))
    if (y0 < 0.5) {
      trim.push(baked(new THREE.BoxGeometry(w + 0.34, 0.28, d + 0.34), makeMat(b.x, 0.14, b.z)))
    } else {
      trim.push(baked(new THREE.BoxGeometry(w + 0.3, 0.22, d + 0.3), makeMat(b.x, y0 + 0.11, b.z)))
    }
    const box = {
      minX: b.x - halfX,
      maxX: b.x + halfX,
      minZ: b.z - halfZ,
      maxZ: b.z + halfZ,
      minY: y0,
      maxY: y1,
      building: b,
    }
    colliders.push(box)
    b.boxes.push(box)
    // Swing anchors sit just outside the roof edge / wall corner so the arc
    // below an anchor clears the facade instead of clipping into it.
    const out = 0.6
    const ax = halfX + out
    const az = halfZ + out
    const corners = [
      [-ax, -az],
      [ax, -az],
      [ax, az],
      [-ax, az],
      [0, -az],
      [ax, 0],
      [0, az],
      [-ax, 0],
    ]
    for (const [ox, oz] of corners) {
      anchors.push({
        pos: new THREE.Vector3(b.x + ox, y1 - 0.2, b.z + oz),
        building: b,
        top: y1,
      })
    }
    // Facade anchors at several heights so street-level swinging always
    // has something to latch onto between the towers.
    const tall = h
    if (tall > 22) {
      for (const frac of [0.46, 0.66, 0.85]) {
        const ay = y0 + tall * frac
        if (ay < 13) continue
        for (const [ox, oz] of [
          [-ax, -az],
          [ax, -az],
          [ax, az],
          [-ax, az],
        ]) {
          anchors.push({
            pos: new THREE.Vector3(b.x + ox, ay, b.z + oz),
            building: b,
            top: y1,
            facade: true,
          })
        }
      }
    }
    return box
  }

  const addRoofProps = (b, topBox, halfX, halfZ, special) => {
    const rngP = mulberry32(b.seed + 91)
    const top = topBox.maxY
    const cx = b.x
    const cz = b.z
    // corner AC units (always, kept clear of the landing pad)
    const cornerSigns = [
      [-1, -1],
      [1, -1],
      [1, 1],
      [-1, 1],
    ]
    const cornerCount = special ? 4 : 2 + Math.floor(rngP() * 2)
    for (let k = 0; k < cornerCount; k++) {
      const [sx, sz] = cornerSigns[k]
      const px = cx + sx * (halfX - 2.5)
      const pz = cz + sz * (halfZ - 2.5)
      acItems[k % 2].push({ x: px, y: top + 0.55, z: pz, ry: rngP() * 0.5 - 0.25 })
      fanItems.push({ x: px, y: top + 1.15, z: pz })
    }
    if (special) return

    // mechanical penthouse
    if (halfX > 12.5) {
      const mw = 3.4 + rngP() * 2.2
      const md = 2.8 + rngP() * 1.6
      const mh = 2.2 + rngP() * 1.2
      const sideX = rngP() > 0.5 ? 1 : -1
      const px = cx + sideX * (halfX - mw * 0.65 - 2.2)
      const pz = cz + (rngP() > 0.5 ? 1 : -1) * (halfZ * 0.35)
      const mechMatIdx = rngP() > 0.5 ? 0 : 1
      mechItems[mechMatIdx].push({ x: px, y: top + mh / 2, z: pz, sx: mw, sy: mh, sz: md })
      mechCapItems.push({ x: px, y: top + mh + 0.09, z: pz, sx: mw + 0.35, sy: 0.18, sz: md + 0.35 })
    }

    // rooftop solar array (clean daytime skyline detail)
    if (halfX > 11.5 && rngP() < 0.52) {
      const ssx = rngP() > 0.5 ? 1 : -1
      const ssz = rngP() > 0.5 ? 1 : -1
      const bx = cx + ssx * (halfX - 5.8)
      const bz = cz + ssz * (halfZ - 5.4)
      for (let row = 0; row < 2; row++) {
        for (let col = 0; col < 3; col++) {
          solarItems.push({
            x: bx + (col - 1) * 2.55,
            y: top + 0.52,
            z: bz + (row - 0.5) * 1.65,
            rx: -0.34,
            ry: 0,
          })
        }
      }
    }
    // low steel vents & roof hatches
    if (rngP() < 0.7) {
      const vx = cx + (rngP() - 0.5) * halfX * 1.1
      const vz = cz + (rngP() - 0.5) * halfZ * 1.1
      ventItems.push({ x: vx, y: top + 0.65, z: vz })
    }

    // water tower on some mid-rise roofs
    if (b.height < 86 && rngP() < 0.5) {
      const px = cx - (halfX - 4.4)
      const pz = cz + (rngP() > 0.5 ? 1 : -1) * (halfZ - 4.6)
      for (const [lx, lz] of [
        [-0.9, -0.9],
        [0.9, -0.9],
        [0.9, 0.9],
        [-0.9, 0.9],
      ]) {
        wtLegGeos.push(baked(wtLegGeo, makeMat(px + lx, top + 1.3, pz + lz)))
      }
      wtBodyGeos.push(baked(wtBodyGeo, makeMat(px, top + 3.8, pz)))
      wtCapGeos.push(baked(wtRoofGeo, makeMat(px, top + 5.75, pz)))
    }

    // antenna + beacon on taller buildings
    if (b.height > 46 && rngP() < 0.66) {
      const ah = 7 + rngP() * 8
      const px = cx + (rngP() - 0.5) * (halfX * 0.9)
      const pz = cz + (rngP() - 0.5) * (halfZ * 0.9)
      antennaItems.push({ x: px, y: top + ah / 2, z: pz, sy: ah })
      beaconItems.push({ x: px, y: top + ah + 0.1, z: pz })
      beaconGlowPositions.push(px, top + ah + 0.1, pz)
    }
  }

  const addLandingPad = (b, color) => {
    const top = b.height + 0.06
    const ringMat = new THREE.MeshBasicMaterial({
      color,
      transparent: true,
      opacity: 0.82,
      side: THREE.DoubleSide,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
      toneMapped: false,
    })
    const ring = new THREE.Mesh(new THREE.RingGeometry(7.0, 7.28, 64), ringMat)
    ring.rotation.x = -Math.PI / 2
    ring.position.set(b.x, top, b.z)
    root.add(ring)
    spinners.push({ mesh: ring, speed: 0.35, axis: 'z' })

    const ring2 = new THREE.Mesh(
      new THREE.RingGeometry(5.5, 5.6, 64),
      new THREE.MeshBasicMaterial({
        color,
        transparent: true,
        opacity: 0.35,
        side: THREE.DoubleSide,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
        toneMapped: false,
      }),
    )
    ring2.rotation.x = -Math.PI / 2
    ring2.position.set(b.x, top + 0.01, b.z)
    root.add(ring2)

    const disc = new THREE.Mesh(
      new THREE.CircleGeometry(5.5, 48),
      new THREE.MeshBasicMaterial({ color, transparent: true, opacity: 0.07, depthWrite: false, toneMapped: false }),
    )
    disc.rotation.x = -Math.PI / 2
    disc.position.set(b.x, top, b.z)
    root.add(disc)

    // four corner posts
    for (const [sx, sz] of [
      [-1, -1],
      [1, -1],
      [1, 1],
      [-1, 1],
    ]) {
      padPostItems.push({ x: b.x + sx * 7.9, y: b.height + 0.6, z: b.z + sz * 7.9 })
      addGlow(root, glowTex, color, new THREE.Vector3(b.x + sx * 7.9, b.height + 1.22, b.z + sz * 7.9), 1.8, 0.9)
    }
  }

  const addBuildingSign = (b, topBox, cfg) => {
    const topHalfX = (topBox.maxX - topBox.minX) / 2
    const w = Math.min(topHalfX * 1.72, 21)
    const h = w / 2
    const tex = makeBillboardTexture({
      title: cfg.sign,
      subtitle: cfg.sub || '',
      accent: cfg.accent,
      accent2: cfg.accent2,
    })
    const mat = new THREE.MeshBasicMaterial({ map: tex, toneMapped: false, transparent: true })
    const plane = new THREE.Mesh(new THREE.PlaneGeometry(w, h), mat)
    const tierH = topBox.maxY - topBox.minY
    const y = topBox.minY + Math.max(tierH * 0.56, Math.min(tierH - h / 2 - 1.5, h / 2 + 3.5))
    const z = topBox.maxZ + 0.22
    plane.position.set(b.x, y, z)
    root.add(plane)
    // dark backing frame sits behind the artwork (front face must stay clear of the plane)
    const frame = new THREE.Mesh(new THREE.BoxGeometry(w + 0.7, h + 0.7, 0.3), DARK_METAL)
    frame.position.set(b.x, y, z - 0.24)
    root.add(frame)
    addGlow(root, glowTex, new THREE.Color(cfg.accent), new THREE.Vector3(b.x, y, z + 1.2), w * 1.25, 0.18)
  }

  /* ---------------- generate buildings ---------------- */
  for (let i = -N; i <= N; i++) {
    for (let j = -N; j <= N; j++) {
      const key = `${i},${j}`
      if (key === '0,0') continue
      const isRes = !!RESERVED[key]
      const lm = LANDMARKS[key]
      const spec = RESERVED[key]
      let x = i * B
      let z = j * B
      if (!isRes) {
        x += (rng() - 0.5) * 1.6
        z += (rng() - 0.5) * 1.6
      }
      const halfX = isRes ? 16.3 : 15.2 + rng() * 2.1
      const halfZ = isRes ? 16.3 : 15.2 + rng() * 2.1
      let height
      if (spec) height = spec.h
      else if (lm) height = lm.h
      else {
        const dist = Math.hypot(i, j)
        height = 32 + rng() * 30 + Math.max(0, 3.6 - dist) * 5.2
        if (i === 0 || j === 0) height += 5
        height = Math.round(height)
      }
      const b = {
        key,
        i,
        j,
        x,
        z,
        height,
        halfX,
        halfZ,
        special: spec ? spec.kind : null,
        boxes: [],
        seed: Math.floor(rng() * 1e9),
        topBox: null,
        palIndex: Math.floor(rng() * 10),
      }
      let topBox
      const twoTier = !isRes && height >= 60
      if (twoTier) {
        const h1 = Math.round(height * (0.56 + rng() * 0.12))
        const factor = 0.72 + rng() * 0.1
        const podium = addBox(b, halfX, halfZ, 0, h1, b.palIndex)
        topBox = addBox(b, halfX * factor, halfZ * factor, h1, height, (b.palIndex + 3) % facadeMats.length)
        b.podiumBox = podium
        b.baseBox = podium
        b.roofHalfX = halfX * factor
        b.roofHalfZ = halfZ * factor
      } else {
        topBox = addBox(b, halfX, halfZ, 0, height, b.palIndex)
        b.baseBox = topBox
        b.roofHalfX = halfX
        b.roofHalfZ = halfZ
      }
      b.topBox = topBox
      addRoofProps(b, topBox, b.roofHalfX, b.roofHalfZ, !!spec)

      if (spec?.kind === 'spawn') {
        addLandingPad(b, 0x66e6ff)
        reserved.spawn = { x: b.x, z: b.z, y: height, building: b, yaw: 0 }
      } else if (spec?.kind === 'hive') {
        addLandingPad(b, 0xc77dff)
        reserved.hives.push({ id: spec.id, x: b.x, z: b.z, y: height, building: b })
      }
      if (lm) addBuildingSign(b, topBox, lm)

      buildings.push(b)
      buildingByKey.set(key, b)
    }
  }

  /* ---------------- street-level storefront strips ---------------- */
  {
    const storeTex = makeStorefrontTexture()
    const quads = []
    const pushQuad = (p0, p1, p2, p3, uMax) => {
      const positions = new Float32Array([...p0, ...p1, ...p2, ...p0, ...p2, ...p3])
      const uvs = new Float32Array([0, 0, uMax, 0, uMax, 1, 0, 0, uMax, 1, 0, 1])
      const g = new THREE.BufferGeometry()
      g.setAttribute('position', new THREE.BufferAttribute(positions, 3))
      g.setAttribute('uv', new THREE.BufferAttribute(uvs, 2))
      quads.push(g)
    }
    for (const b of buildings) {
      const box = b.baseBox
      if (!box) continue
      const y0 = 0.26
      const y1 = 4.6
      const off = 0.09
      const minX = box.minX - off
      const maxX = box.maxX + off
      const minZ = box.minZ - off
      const maxZ = box.maxZ + off
      const w = maxX - minX
      const d = maxZ - minZ
      pushQuad([minX, y0, maxZ], [maxX, y0, maxZ], [maxX, y1, maxZ], [minX, y1, maxZ], w / 34)
      pushQuad([maxX, y0, minZ], [minX, y0, minZ], [minX, y1, minZ], [maxX, y1, minZ], w / 34)
      pushQuad([maxX, y0, maxZ], [maxX, y0, minZ], [maxX, y1, minZ], [maxX, y1, maxZ], d / 34)
      pushQuad([minX, y0, minZ], [minX, y0, maxZ], [minX, y1, maxZ], [minX, y1, minZ], d / 34)
    }
    const storeMat = new THREE.MeshStandardMaterial({ map: storeTex, color: 0xffffff, roughness: 0.62, metalness: 0.08 })
    addMerged(root, quads, storeMat, { castShadow: false, receiveShadow: true, name: 'storefronts' })
  }

  /* ---------------- landmark crowns & spires ---------------- */
  const crownDark = []
  const crownAccent = new Map()
  const addCrown = (b, lm) => {
    const top = b.height
    const rhx = b.roofHalfX
    const rhz = b.roofHalfZ
    const cx = b.x
    const cz = b.z
    const box = (w, h, d, y) => baked(new THREE.BoxGeometry(w, h, d), makeMat(cx, y, cz))
    // stepped art-deco tiers
    crownDark.push(box(rhx * 2 * 1.02, 2.0, rhz * 2 * 1.02, top + 1.0))
    crownDark.push(box(rhx * 2 * 0.74, 2.8, rhz * 2 * 0.74, top + 3.4))
    crownDark.push(box(rhx * 2 * 0.46, 3.4, rhz * 2 * 0.46, top + 6.5))
    crownDark.push(box(rhx * 2 * 0.24, 3.6, rhz * 2 * 0.24, top + 10.0))
    crownDark.push(baked(new THREE.CylinderGeometry(0.12, 0.8, 14, 6), makeMat(cx, top + 18.8, cz)))
    // glowing LED bands & fins in the landmark's accent colour
    const hex = new THREE.Color(lm.accent).getHex()
    if (!crownAccent.has(hex)) crownAccent.set(hex, [])
    const acc = crownAccent.get(hex)
    // LED bands wrap the base of each tier as thin rims (never a painted roof slab).
    acc.push(box(rhx * 2 * 1.05, 0.26, rhz * 2 * 1.05, top + 0.52))
    acc.push(box(rhx * 2 * 0.775, 0.24, rhz * 2 * 0.775, top + 2.42))
    acc.push(box(rhx * 2 * 0.495, 0.24, rhz * 2 * 0.495, top + 5.12))
    for (const [sx, sz] of [
      [-1, -1],
      [1, -1],
      [1, 1],
      [-1, 1],
    ]) {
      acc.push(baked(new THREE.BoxGeometry(0.26, 4.2, 0.26), makeMat(cx + sx * rhx * 0.37, top + 5.8, cz + sz * rhz * 0.37)))
    }
    addGlow(root, glowTex, new THREE.Color(lm.accent), new THREE.Vector3(cx, top + 25.9, cz), 5.5, 0.85)
  }
  for (const b of buildings) {
    const lm = LANDMARKS[b.key]
    if (lm) addCrown(b, lm)
  }
  addMerged(root, crownDark, DARK_METAL, { castShadow: false, name: 'crowns' })
  for (const [hex, geos] of crownAccent) {
    addMerged(root, geos, new THREE.MeshBasicMaterial({ color: hex, toneMapped: false }), {
      castShadow: false,
      receiveShadow: false,
    })
  }

  /* ---------------- flush batched building geometry ---------------- */
  for (let i = 0; i < facadeMats.length; i++) {
    addMerged(root, sideBuckets[i], facadeMats[i], { castShadow: true, name: `facade-${i}` })
  }
  addMerged(root, roofGeos, roofMat, { castShadow: true, name: 'roofs' })
  for (let i = 0; i < TRIM_MATS.length; i++) {
    addMerged(root, trimBuckets[i], TRIM_MATS[i], { castShadow: true, name: `trim-${i}` })
  }
  addInstanced(root, acGeo, AC_MAT_2, acItems[0], { receiveShadow: true })
  addInstanced(root, acGeo, AC_MAT, acItems[1], { receiveShadow: true })
  addInstanced(root, acTopGeo, DARK_METAL, fanItems)
  addInstanced(root, mechGeo, AC_MAT_2, mechItems[0], { receiveShadow: true })
  addInstanced(root, mechGeo, TOWER_WOOD, mechItems[1], { receiveShadow: true })
  addInstanced(root, mechGeo, DARK_METAL, mechCapItems)
  addMerged(root, wtLegGeos, DARK_METAL, { castShadow: false })
  addMerged(root, wtBodyGeos, TOWER_WOOD, { castShadow: true })
  addMerged(root, wtCapGeos, TOWER_ROOF, { castShadow: true })
  addInstanced(root, antennaGeo, DARK_METAL, antennaItems)
  addInstanced(root, new THREE.BoxGeometry(2.35, 0.085, 1.42), SOLAR_MAT, solarItems, { castShadow: false })
  addInstanced(root, new THREE.CylinderGeometry(0.28, 0.42, 1.3, 8), AC_MAT, ventItems, { castShadow: false })
  addInstanced(root, new THREE.CylinderGeometry(0.06, 0.09, 1.2, 6), DARK_METAL, padPostItems)
  addInstanced(root, new THREE.SphereGeometry(0.22, 8, 8), RED_LIGHT, beaconItems)
  if (beaconGlowPositions.length) {
    const bg = new THREE.BufferGeometry()
    bg.setAttribute('position', new THREE.Float32BufferAttribute(beaconGlowPositions, 3))
    const bp = new THREE.Points(
      bg,
      new THREE.PointsMaterial({
        map: glowTex,
        color: 0xff3b4f,
        size: 3.2,
        sizeAttenuation: true,
        transparent: true,
        opacity: 0.8,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
        toneMapped: false,
      }),
    )
    bp.frustumCulled = false
    root.add(bp)
  }

  // small neon shop signs on south-facing facades
  for (const s of SHOP_SIGNS) {
    const b = buildingByKey.get(s.key)
    if (!b) continue
    const box = b.podiumBox || b.topBox
    const halfZ = (box.maxZ - box.minZ) / 2
    const w = Math.min(s.w, (box.maxX - box.minX) * 0.52)
    const h = w / 2
    const tex = makeBillboardTexture({ title: s.title, subtitle: s.sub, accent: s.accent, accent2: s.accent2 })
    const plane = new THREE.Mesh(
      new THREE.PlaneGeometry(w, h),
      new THREE.MeshBasicMaterial({ map: tex, toneMapped: false, transparent: true }),
    )
    const y = THREE.MathUtils.clamp(b.height * s.yOff, 9.5, box.maxY - h / 2 - 1.2)
    plane.position.set(b.x + 1.2, y, box.maxZ + 0.14)
    root.add(plane)
    addGlow(root, glowTex, new THREE.Color(s.accent), new THREE.Vector3(b.x + 1.2, y, box.maxZ + 1.0), w * 1.4, 0.16)
  }

  /* ---------------- vertical blade signs ---------------- */
  {
    const BLADE_SIGNS = [
      { key: '0,2', title: 'NEON\nARCADE', accent: '#ff5ad8', accent2: '#54e6ff', side: 'z', dir: 1, u: -0.35 },
      { key: '-1,1', title: 'PIZZA', accent: '#ff7a3d', accent2: '#ffd23f', side: 'z', dir: 1, u: 0.34 },
      { key: '1,1', title: 'HOTEL', accent: '#c77dff', accent2: '#54e6ff', side: 'x', dir: -1, u: 0.3 },
      { key: '1,-2', title: 'DINER', accent: '#5bf0a5', accent2: '#ffd23f', side: 'z', dir: -1, u: 0.32 },
      { key: '2,2', title: 'CAFE', accent: '#ffd23f', accent2: '#ff5ad8', side: 'x', dir: -1, u: -0.3 },
    ]
    const frames = []
    for (const s of BLADE_SIGNS) {
      const b = buildingByKey.get(s.key)
      if (!b) continue
      const box = b.baseBox || b.topBox
      const w = 2.5
      const h = 11
      const y = THREE.MathUtils.clamp(b.height * 0.44, 13.5, Math.max(14, b.height - h / 2 - 5))
      const tex = makeBillboardTexture({ title: s.title, subtitle: '', accent: s.accent, accent2: s.accent2, vertical: true })
      const mat = new THREE.MeshBasicMaterial({ map: tex, toneMapped: false })
      let cx
      let cz
      if (s.side === 'z') {
        const wallZ = s.dir > 0 ? box.maxZ : box.minZ
        cx = b.x + s.u * ((box.maxX - box.minX) / 2)
        cz = wallZ + s.dir * (0.45 + w / 2)
        const p1 = new THREE.Mesh(new THREE.PlaneGeometry(w, h), mat)
        p1.rotation.y = -Math.PI / 2
        p1.position.set(cx - 0.1, y, cz)
        const p2 = new THREE.Mesh(new THREE.PlaneGeometry(w, h), mat)
        p2.rotation.y = Math.PI / 2
        p2.position.set(cx + 0.1, y, cz)
        root.add(p1, p2)
        frames.push(baked(new THREE.BoxGeometry(0.18, h + 0.5, w + 0.5), makeMat(cx, y, cz)))
        for (const dy of [-h * 0.32, h * 0.32]) {
          frames.push(baked(new THREE.BoxGeometry(0.14, 0.16, 0.9), makeMat(cx, y + dy, wallZ + s.dir * 0.3)))
        }
        addGlow(root, glowTex, new THREE.Color(s.accent), new THREE.Vector3(cx, y, cz), 8.5, 0.13)
      } else {
        const wallX = s.dir > 0 ? box.maxX : box.minX
        cz = b.z + s.u * ((box.maxZ - box.minZ) / 2)
        cx = wallX + s.dir * (0.45 + w / 2)
        const p1 = new THREE.Mesh(new THREE.PlaneGeometry(w, h), mat)
        p1.position.set(cx, y, cz + 0.1)
        const p2 = new THREE.Mesh(new THREE.PlaneGeometry(w, h), mat)
        p2.rotation.y = Math.PI
        p2.position.set(cx, y, cz - 0.1)
        root.add(p1, p2)
        frames.push(baked(new THREE.BoxGeometry(w + 0.5, h + 0.5, 0.18), makeMat(cx, y, cz)))
        for (const dy of [-h * 0.32, h * 0.32]) {
          frames.push(baked(new THREE.BoxGeometry(0.9, 0.16, 0.14), makeMat(wallX + s.dir * 0.3, y + dy, cz)))
        }
        addGlow(root, glowTex, new THREE.Color(s.accent), new THREE.Vector3(cx, y, cz), 8.5, 0.13)
      }
    }
    addMerged(root, frames, DARK_METAL, { castShadow: false })
  }

  /* ---------------- central park ---------------- */
  const park = new THREE.Group()
  root.add(park)
  const trunkMat = new THREE.MeshStandardMaterial({ color: 0x6b4a34, roughness: 0.95 })
  const leafMats = [
    new THREE.MeshStandardMaterial({ color: 0x4f9a45, roughness: 0.92 }),
    new THREE.MeshStandardMaterial({ color: 0x6ab654, roughness: 0.92 }),
    new THREE.MeshStandardMaterial({ color: 0x3f8448, roughness: 0.92 }),
    new THREE.MeshStandardMaterial({ color: 0x8ac95e, roughness: 0.92 }),
  ]
  const trunkGeo = new THREE.CylinderGeometry(0.26, 0.46, 3.6, 8)
  const leafGeo = new THREE.IcosahedronGeometry(2.15, 2)
  const treeSpots = []
  const rngT = mulberry32(77)
  for (let a = 0; a < 240 && treeSpots.length < 42; a++) {
    const ang = (a / 240) * Math.PI * 2 * 7 + rngT() * 0.22
    const rad = 12.9 + rngT() * 5.6
    const x = Math.cos(ang) * rad
    const z = Math.sin(ang) * rad
    // keep the north/south path entries, park arch and pond clear
    if (Math.abs(x) < 3.1 || Math.abs(z) < 2.6) continue
    if (z > 13 && Math.abs(x) < 4.8) continue
    if (Math.hypot((x + 10) / 6.7, (z + 10.5) / 5.2) < 1.0) continue
    if (treeSpots.some((p) => Math.hypot(p.x - x, p.z - z) < 2.9)) continue
    treeSpots.push({ x, z })
  }
  const treeTrunkGeos = []
  const treeLeafGeos = leafMats.map(() => [])
  for (const t of treeSpots) {
    const ry = rngT() * Math.PI * 2
    const rootM = makeMat(t.x, 0, t.z, 0, ry, 0)
    treeTrunkGeos.push(baked(trunkGeo, makeMat(t.x, 1.7, t.z, 0, ry, 0)))
    const li = Math.floor(rngT() * leafMats.length)
    const big = 0.95 + rngT() * 0.55
    const part = (x, y, z, sx, sy, sz) => {
      const m = new THREE.Matrix4().multiplyMatrices(rootM, makeMat(x, y, z, 0, 0, 0, sx, sy, sz))
      treeLeafGeos[li].push(baked(leafGeo, m))
    }
    part(0, 5.25, 0, 1.28 * big, 1.08 * big, 1.28 * big)
    part(1.25 * big, 4.3, 0.55 * big, 0.78 * big, 0.76 * big, 0.78 * big)
    part(-1.15 * big, 4.45, -0.62 * big, 0.72 * big, 0.7 * big, 0.72 * big)
    part(0.2 * big, 6.25, -0.25 * big, 0.82 * big, 0.7 * big, 0.82 * big)
    part(-0.55 * big, 4.85, 1.05 * big, 0.6 * big, 0.56 * big, 0.6 * big)
  }
  addMerged(park, treeTrunkGeos, trunkMat, { castShadow: true })
  for (let i = 0; i < leafMats.length; i++) {
    addMerged(park, treeLeafGeos[i], leafMats[i], { castShadow: true })
  }

  // benches
  const benchMat = new THREE.MeshStandardMaterial({ color: 0x4a3328, roughness: 0.8 })
  const benchGeos = []
  const benchLegGeos = []
  const seatGeo = new THREE.BoxGeometry(2.8, 0.18, 0.75)
  const backGeo = new THREE.BoxGeometry(2.8, 0.75, 0.14)
  const benchLegGeo = new THREE.BoxGeometry(0.14, 0.62, 0.65)
  for (let k = 0; k < 4; k++) {
    const ang = (k / 4) * Math.PI * 2 + Math.PI / 4
    const r = 11.8
    const px = Math.cos(ang) * r
    const pz = Math.sin(ang) * r
    const yaw = Math.atan2(-px, -pz)
    const rootM = makeMat(px, 0, pz, 0, yaw, 0)
    benchGeos.push(baked(seatGeo, new THREE.Matrix4().multiplyMatrices(rootM, makeMat(0, 0.62, 0))))
    benchGeos.push(baked(backGeo, new THREE.Matrix4().multiplyMatrices(rootM, makeMat(0, 1.02, -0.32))))
    for (const sx of [-1, 1]) {
      benchLegGeos.push(baked(benchLegGeo, new THREE.Matrix4().multiplyMatrices(rootM, makeMat(sx * 1.1, 0.31, 0))))
    }
  }
  addMerged(park, benchGeos, benchMat, { castShadow: true })
  addMerged(park, benchLegGeos, DARK_METAL, { castShadow: false })

  // peaceful pond in the south-west corner of the park
  const pondX = -10
  const pondZ = -10.5
  const pondMat = new THREE.MeshStandardMaterial({
    color: 0x2f8fbe,
    roughness: 0.08,
    metalness: 0.55,
    emissive: 0x1c6f9c,
    emissiveIntensity: 0.22,
  })
  const pond = new THREE.Mesh(new THREE.CircleGeometry(1, 44), pondMat)
  pond.rotation.x = -Math.PI / 2
  pond.position.set(pondX, 0.07, pondZ)
  pond.scale.set(4.3, 3.1, 1)
  park.add(pond)
  const pondRim = new THREE.Mesh(
    new THREE.RingGeometry(0.95, 1.09, 44),
    new THREE.MeshStandardMaterial({ color: 0xd8cfbd, roughness: 0.86, metalness: 0.04 }),
  )
  pondRim.rotation.x = -Math.PI / 2
  pondRim.position.set(pondX, 0.05, pondZ)
  pondRim.scale.set(4.34, 3.14, 1)
  park.add(pondRim)
  // lily pads
  const padMat = new THREE.MeshStandardMaterial({ color: 0x4a9e58, roughness: 0.85, side: THREE.DoubleSide })
  const padMat2 = new THREE.MeshStandardMaterial({ color: 0xffa6d2, roughness: 0.7, side: THREE.DoubleSide })
  for (let k = 0; k < 8; k++) {
    const ang = rngT() * Math.PI * 2
    const rr = Math.sqrt(rngT()) * 0.72
    const px = pondX + Math.cos(ang) * rr * 3.9
    const pz = pondZ + Math.sin(ang) * rr * 2.8
    const pad = new THREE.Mesh(new THREE.CircleGeometry(0.22 + rngT() * 0.16, 10), k % 3 === 0 ? padMat2 : padMat)
    pad.rotation.x = -Math.PI / 2
    pad.position.set(px, 0.1, pz)
    park.add(pad)
  }
  const pondGlints = []
  for (let k = 0; k < 4; k++) {
    const gs = addGlow(park, glowTex, 0xe6f8ff, new THREE.Vector3(pondX - 2.2 + k * 1.5, 0.16, pondZ - 1.2 + (k % 2) * 1.9), 1.9 + k * 0.35, 0.16)
    gs.material.blending = THREE.AdditiveBlending
    pondGlints.push(gs)
  }

  // park entrance arch on the south path (visible when approaching the boss arena)
  {
    const stoneMat = new THREE.MeshStandardMaterial({ color: 0xcbbfa9, roughness: 0.86, metalness: 0.04 })
    const stone = []
    const archZ = 15.2
    for (const sx of [-3.3, 3.3]) {
      stone.push(baked(new THREE.BoxGeometry(0.66, 4.4, 0.66), makeMat(sx, 2.2, archZ)))
      stone.push(baked(new THREE.BoxGeometry(0.92, 0.34, 0.92), makeMat(sx, 4.52, archZ)))
      stone.push(baked(new THREE.BoxGeometry(0.86, 0.3, 0.86), makeMat(sx, 0.16, archZ)))
      addGlow(park, glowTex, 0xffe2a8, new THREE.Vector3(sx, 4.9, archZ), 1.5, 0.45)
    }
    stone.push(baked(new THREE.BoxGeometry(8.0, 0.5, 0.72), makeMat(0, 4.92, archZ)))
    stone.push(baked(new THREE.BoxGeometry(1.5, 0.62, 0.82), makeMat(0, 4.95, archZ)))
    addMerged(park, stone, stoneMat, { castShadow: true })
    const archTex = makeBillboardTexture({
      title: 'CENTRAL PARK',
      subtitle: 'WELCOME TO THE GREEN',
      accent: '#2f9e6b',
      accent2: '#ffd23f',
    })
    const archMat = new THREE.MeshBasicMaterial({ map: archTex, toneMapped: false, transparent: true, side: THREE.DoubleSide })
    const sign = new THREE.Mesh(new THREE.PlaneGeometry(6.7, 1.65), archMat)
    sign.position.set(0, 4.16, archZ + 0.08)
    park.add(sign)
  }

  // sunlit pollen / butterflies drifting over the park
  let fireflyMat = null
  {
    const rngF = mulberry32(404)
    const pts = []
    for (let k = 0; k < 54; k++) {
      const ang = rngF() * Math.PI * 2
      const rad = 6.5 + rngF() * 8.5
      pts.push(Math.cos(ang) * rad, 0.7 + rngF() * 4.6, Math.sin(ang) * rad)
    }
    const fg = new THREE.BufferGeometry()
    fg.setAttribute('position', new THREE.Float32BufferAttribute(pts, 3))
    fireflyMat = new THREE.PointsMaterial({
      map: glowTex,
      color: 0xfff3c4,
      size: 0.52,
      sizeAttenuation: true,
      transparent: true,
      opacity: 0.5,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
      toneMapped: false,
    })
    const fireflies = new THREE.Points(fg, fireflyMat)
    fireflies.frustumCulled = false
    park.add(fireflies)
  }

  // colourful flower beds ringing the plaza
  {
    const rngFl = mulberry32(818)
    const flowerGeo = new THREE.SphereGeometry(0.1, 6, 5)
    const leafGeo = new THREE.CircleGeometry(0.19, 6)
    leafGeo.rotateX(-Math.PI / 2)
    const flowerCols = [0xffd24a, 0xff8fb0, 0xfff3df, 0xff9a4d, 0xc79bff, 0xffffff]
    const buckets = flowerCols.map(() => [])
    const leafBuckets = []
    for (let k = 0; k < 260; k++) {
      const ang = rngFl() * Math.PI * 2
      const rad = 10.65 + rngFl() * 0.7 + (rngFl() > 0.68 ? rngFl() * 2.6 : 0)
      const x = Math.cos(ang) * rad
      const z = Math.sin(ang) * rad
      if (Math.hypot((x + 10) / 6.7, (z + 10.5) / 5.2) < 1.02) continue
      if (Math.abs(x) < 2.9 || Math.abs(z) < 2.5) continue
      const b = buckets[Math.floor(rngFl() * buckets.length)]
      b.push({ x, y: 0.13 + rngFl() * 0.09, z })
      if (k % 2 === 0) leafBuckets.push({ x: x + 0.05, y: 0.055, z: z - 0.03, ry: rngFl() * 6.28 })
    }
    const leafMat = new THREE.MeshStandardMaterial({ color: 0x3f8a49, roughness: 0.9, side: THREE.DoubleSide })
    addInstanced(park, leafGeo, leafMat, leafBuckets, { receiveShadow: true })
    for (let i = 0; i < buckets.length; i++) {
      addInstanced(park, flowerGeo, new THREE.MeshStandardMaterial({ color: flowerCols[i], roughness: 0.74 }), buckets[i])
    }
  }

  // corrupted spires around the plaza (boss arena flavour)
  const spireMat = new THREE.MeshStandardMaterial({
    color: 0x2a1240,
    roughness: 0.3,
    metalness: 0.35,
    emissive: 0x7b2fd6,
    emissiveIntensity: 0.7,
    flatShading: true,
  })
  const bossSpireGlows = []
  const spireGeos = []
  const spireGeo = new THREE.ConeGeometry(0.55, 2.8, 5)
  for (let k = 0; k < 6; k++) {
    const ang = (k / 6) * Math.PI * 2 + 0.35
    const x = Math.cos(ang) * 10.15
    const z = Math.sin(ang) * 10.15
    spireGeos.push(baked(spireGeo, makeMat(x, 1.4, z, 0, rngT() * 2, (rngT() - 0.5) * 0.3)))
    const gl = addGlow(park, glowTex, 0xb14dff, new THREE.Vector3(x, 2.55, z), 3.2, 0.0)
    bossSpireGlows.push(gl)
  }
  addMerged(park, spireGeos, spireMat, { castShadow: true })

  // park lamps
  const parkPoleGeo = new THREE.CylinderGeometry(0.08, 0.12, 3.6, 6)
  const parkBulbGeo = new THREE.SphereGeometry(0.2, 10, 10)
  const parkBulbMat = new THREE.MeshBasicMaterial({ color: 0xffe1a6, toneMapped: false })
  const parkPoleItems = []
  const parkBulbItems = []
  for (let k = 0; k < 4; k++) {
    const ang = (k / 4) * Math.PI * 2 + Math.PI / 4
    const x = Math.cos(ang) * 9.4
    const z = Math.sin(ang) * 9.4
    parkPoleItems.push({ x, y: 1.8, z })
    parkBulbItems.push({ x, y: 3.7, z })
    addGlow(park, glowTex, 0xffd28a, new THREE.Vector3(x, 3.7, z), 1.5, 0.35)
  }
  addInstanced(park, parkPoleGeo, DARK_METAL, parkPoleItems)
  addInstanced(park, parkBulbGeo, parkBulbMat, parkBulbItems)

  /* ---------------- street lights ---------------- */
  const lampPositions = []
  {
    const poleGeo = new THREE.CylinderGeometry(0.075, 0.12, 6.0, 7)
    const poleMat = new THREE.MeshStandardMaterial({ color: 0x2f3844, roughness: 0.45, metalness: 0.65 })
    const bulbGeo = new THREE.SphereGeometry(0.22, 10, 8)
    const bulbMat = new THREE.MeshBasicMaterial({ color: 0xfff0cf, toneMapped: false })
    const inset = HALF - 6.0
    const spots = []
    for (let i = -N; i <= N; i++) {
      for (let j = -N; j <= N; j++) {
        for (const [sx, sz] of [
          [-1, -1],
          [1, 1],
        ]) {
          spots.push([i * B + sx * inset, j * B + sz * inset])
        }
      }
    }
    const poles = new THREE.InstancedMesh(poleGeo, poleMat, spots.length)
    const bulbs = new THREE.InstancedMesh(bulbGeo, bulbMat, spots.length)
    const dummy = new THREE.Object3D()
    spots.forEach(([x, z], idx) => {
      dummy.position.set(x, 3.0, z)
      dummy.rotation.set(0, 0, 0)
      dummy.scale.set(1, 1, 1)
      dummy.updateMatrix()
      poles.setMatrixAt(idx, dummy.matrix)
      dummy.position.set(x, 6.05, z)
      dummy.updateMatrix()
      bulbs.setMatrixAt(idx, dummy.matrix)
      lampPositions.push(x, 6.25, z)
    })
    poles.instanceMatrix.needsUpdate = true
    bulbs.instanceMatrix.needsUpdate = true
    poles.castShadow = false
    root.add(poles, bulbs)
    const pg = new THREE.BufferGeometry()
    pg.setAttribute('position', new THREE.Float32BufferAttribute(lampPositions, 3))
    const pm = new THREE.PointsMaterial({
      map: glowTex,
      color: 0xffe9bf,
      size: 0.85,
      sizeAttenuation: true,
      transparent: true,
      opacity: 0.35,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
      toneMapped: false,
    })
    const pts = new THREE.Points(pg, pm)
    pts.frustumCulled = false
    root.add(pts)
  }

  /* ---------------- traffic (instanced) ---------------- */
  const cars = []
  const carMeshes = {}
  const CAR_RANGE = CITY.BOUNDS + 44
  const roadCenters = []
  for (let k = -N - 1; k <= N; k++) roadCenters.push((k + 0.5) * B)
  {
    const CAR_COUNT = 64
    const carBodyGeo = new RoundedBoxGeometry(1.9, 0.58, 4.15, 3, 0.24)
    const carCabinGeo = new RoundedBoxGeometry(1.64, 0.52, 2.0, 3, 0.22)
    const roofGeo = new RoundedBoxGeometry(0.82, 0.22, 0.36, 2, 0.08)
    const wheelGeo = new THREE.CylinderGeometry(0.36, 0.36, 0.26, 12)
    wheelGeo.rotateZ(Math.PI / 2)
    const glassMat = new THREE.MeshStandardMaterial({ color: 0x223a52, roughness: 0.12, metalness: 0.72 })
    const headMat = new THREE.MeshBasicMaterial({ color: 0xfff8de, toneMapped: false })
    const tailMat = new THREE.MeshBasicMaterial({ color: 0xd8323f, toneMapped: false })
    const roofMat = new THREE.MeshBasicMaterial({ color: 0xffd23f, toneMapped: false })
    const wheelMat = new THREE.MeshStandardMaterial({ color: 0x161a20, roughness: 0.82, metalness: 0.1 })
    const lightGeo = new THREE.BoxGeometry(1.44, 0.17, 0.09)
    const bodyMat = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.3, metalness: 0.45 })
    const palette = [0xf2b632, 0xd7374a, 0x3f7fe0, 0xf2b632, 0xf2f3f5, 0x33405a, 0x33b98d, 0x8a5ad8, 0xf2b632, 0xff7a3d, 0x4db7e8, 0xe9d8bb]
    const taxiCount = Math.ceil(CAR_COUNT / 3)
    const bodies = new THREE.InstancedMesh(carBodyGeo, bodyMat, CAR_COUNT)
    const cabins = new THREE.InstancedMesh(carCabinGeo, glassMat, CAR_COUNT)
    const heads = new THREE.InstancedMesh(lightGeo, headMat, CAR_COUNT)
    const tails = new THREE.InstancedMesh(lightGeo, tailMat, CAR_COUNT)
    const roofs = new THREE.InstancedMesh(roofGeo, roofMat, taxiCount)
    const wheels = new THREE.InstancedMesh(wheelGeo, wheelMat, CAR_COUNT * 4)
    for (const im of [bodies, cabins, heads, tails, roofs, wheels]) {
      im.frustumCulled = false
      im.instanceMatrix.setUsage(THREE.DynamicDrawUsage)
      root.add(im)
    }
    bodies.castShadow = true
    bodies.receiveShadow = true
    carMeshes.bodies = bodies
    carMeshes.cabins = cabins
    carMeshes.heads = heads
    carMeshes.tails = tails
    carMeshes.roofs = roofs
    carMeshes.wheels = wheels
    carMeshes.taxis = []
    carMeshes.offsets = [
      [0, 0.64, 0],
      [0, 1.14, -0.16],
      [0, 0.7, 2.09],
      [0, 0.72, -2.09],
      [0, 1.54, -0.16],
    ]
    carMeshes.wheelOffsets = [
      [-0.92, 0.37, 1.34],
      [0.92, 0.37, 1.34],
      [-0.92, 0.37, -1.34],
      [0.92, 0.37, -1.34],
    ]
    const rngC = mulberry32(888)
    const col = new THREE.Color()
    for (let k = 0; k < CAR_COUNT; k++) {
      const axis = k % 2 === 0 ? 'x' : 'z'
      const dir = rngC() > 0.5 ? 1 : -1
      const road = roadCenters[Math.floor(rngC() * roadCenters.length)]
      const lane = dir * 3.1
      const rotY = axis === 'x' ? (dir > 0 ? Math.PI / 2 : -Math.PI / 2) : dir > 0 ? 0 : Math.PI
      const isTaxi = k % 3 === 0
      if (isTaxi) carMeshes.taxis.push(k)
      cars.push({
        axis,
        dir,
        rotY,
        fixed: road + lane,
        s: -CAR_RANGE + rngC() * CAR_RANGE * 2,
        speed: 10 + rngC() * 9,
        taxi: isTaxi,
      })
      bodies.setColorAt(k, col.setHex(isTaxi ? 0xf2b632 : palette[k % palette.length]))
    }
    if (bodies.instanceColor) bodies.instanceColor.needsUpdate = true
  }

  const updateCars = () => {
    const { bodies, cabins, heads, tails, roofs, wheels, taxis, offsets, wheelOffsets } = carMeshes
    if (!bodies) return
    const set = (im, i, m) => im.setMatrixAt(i, m)
    let taxiIdx = 0
    for (let i = 0; i < cars.length; i++) {
      const car = cars[i]
      let x
      let z
      if (car.axis === 'x') {
        x = car.s
        z = car.fixed
      } else {
        x = car.fixed
        z = car.s
      }
      _q.setFromEuler(_e.set(0, car.rotY, 0))
      _p.set(x, 0.02, z)
      _s.set(1, 1, 1)
      _m4a.compose(_p, _q, _s)
      for (let part = 0; part < 4; part++) {
        const o = offsets[part]
        _m4b.makeTranslation(o[0], o[1], o[2])
        _m4b.premultiply(_m4a)
        set(part === 0 ? bodies : part === 1 ? cabins : part === 2 ? heads : tails, i, _m4b)
      }
      if (car.taxi) {
        const o = offsets[4]
        _m4b.makeTranslation(o[0], o[1], o[2])
        _m4b.premultiply(_m4a)
        set(roofs, taxiIdx++, _m4b)
      }
      for (let w = 0; w < 4; w++) {
        const o = wheelOffsets[w]
        _m4b.makeTranslation(o[0], o[1], o[2])
        _m4b.premultiply(_m4a)
        set(wheels, i * 4 + w, _m4b)
      }
    }
    bodies.instanceMatrix.needsUpdate = true
    cabins.instanceMatrix.needsUpdate = true
    heads.instanceMatrix.needsUpdate = true
    tails.instanceMatrix.needsUpdate = true
    roofs.instanceMatrix.needsUpdate = true
    wheels.instanceMatrix.needsUpdate = true
  }
  updateCars()

  /* ---------------- sidewalk trees ---------------- */
  {
    const rngSt = mulberry32(2929)
    const streetTrunkGeo = new THREE.CylinderGeometry(0.16, 0.29, 3.9, 7)
    // A fuller street-tree crown built from overlapping clipped blobs.
    const streetBlobGeos = []
    const blobBase = new THREE.IcosahedronGeometry(1.42, 1)
    const blobs = [
      [0, 0.1, 0, 1.18, 0.96, 1.18],
      [0.92, -0.32, 0.48, 0.8, 0.72, 0.8],
      [-0.88, -0.2, -0.46, 0.78, 0.72, 0.78],
      [0.12, 0.82, -0.3, 0.8, 0.72, 0.8],
      [-0.35, -0.25, 0.86, 0.66, 0.6, 0.66],
    ]
    for (const [ox, oy, oz, sx, sy, sz] of blobs) {
      streetBlobGeos.push(baked(blobBase, makeMat(ox, oy, oz, 0, 0, 0, sx, sy, sz)))
    }
    blobBase.dispose()
    const streetLeafGeo = mergeGeometries(streetBlobGeos)
    for (const g of streetBlobGeos) g.dispose()
    const streetTrunks = []
    const streetLeaves = [[], [], []]
    for (let i = -N; i <= N; i++) {
      for (let j = -N; j <= N; j++) {
        if (i === 0 && j === 0) continue
        const bx = i * B
        const bz = j * B
        // a few trees spaced along each sidewalk; leave sign frontage & corners open
        const spots = []
        for (const s of [-1, 1]) {
          spots.push([s * 18.9, -11.8])
          spots.push([s * 18.9, 12.1])
          spots.push([-12.2, s * 18.9])
          spots.push([12.4, s * 18.9])
        }
        for (const [ox, oz] of spots) {
          if (rngSt() > 0.58) continue
          const jx = (rngSt() - 0.5) * 0.7
          const jz = (rngSt() - 0.5) * 0.7
          const x = bx + ox + jx
          const z = bz + oz + jz
          const scale = 0.9 + rngSt() * 0.32
          streetTrunks.push({ x, y: 1.95 * scale, z, sx: scale, sy: scale, sz: scale })
          const li = Math.floor(rngSt() * 3)
          streetLeaves[li].push({ x, y: 5.15 * scale, z, sx: scale * (0.9 + rngSt() * 0.2), sy: scale * (0.85 + rngSt() * 0.16), sz: scale * (0.9 + rngSt() * 0.2), ry: rngSt() * 6.28 })
        }
      }
    }
    addInstanced(root, streetTrunkGeo, trunkMat, streetTrunks, { castShadow: false, receiveShadow: true })
    const leafCols = [0x4f9943, 0x66b155, 0x7abb5c]
    for (let i = 0; i < 3; i++) {
      addInstanced(root, streetLeafGeo, new THREE.MeshStandardMaterial({ color: leafCols[i], roughness: 0.92 }), streetLeaves[i], { castShadow: true, receiveShadow: true })
    }
  }

  /* ---------------- pedestrians on the sidewalks ---------------- */
  const peds = []
  const pedMeshes = {}
  {
    const rngPed = mulberry32(7741)
    const PED_COUNT = 120
    const torsoParts = []
    const torsoBase = new THREE.CapsuleGeometry(0.2, 0.56, 3, 7)
    torsoParts.push(baked(torsoBase, makeMat(0, 1.17, 0)))
    torsoParts.push(baked(new THREE.CapsuleGeometry(0.075, 0.5, 2, 6), makeMat(-0.265, 1.13, 0, 0, 0, -0.13)))
    torsoParts.push(baked(new THREE.CapsuleGeometry(0.075, 0.5, 2, 6), makeMat(0.265, 1.13, 0, 0, 0, 0.13)))
    const torsoGeo = mergeGeometries(torsoParts)
    for (const g of torsoParts) g.dispose()
    torsoBase.dispose()
    const headGeo = new THREE.SphereGeometry(0.155, 10, 8)
    headGeo.translate(0, 1.67, 0)
    const legGeo = new THREE.CapsuleGeometry(0.078, 0.62, 3, 6)
    legGeo.translate(0, -0.4, 0)
    const torsoMat = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.9 })
    const skinMat = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.85 })
    const legMat = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.9 })
    pedMeshes.torso = new THREE.InstancedMesh(torsoGeo, torsoMat, PED_COUNT)
    pedMeshes.head = new THREE.InstancedMesh(headGeo, skinMat, PED_COUNT)
    pedMeshes.legL = new THREE.InstancedMesh(legGeo, legMat, PED_COUNT)
    pedMeshes.legR = new THREE.InstancedMesh(legGeo, legMat, PED_COUNT)
    for (const im of Object.values(pedMeshes)) {
      im.frustumCulled = false
      im.castShadow = true
      im.instanceMatrix.setUsage(THREE.DynamicDrawUsage)
      root.add(im)
    }
    const shirtCols = [0xe3564f, 0x2e72c9, 0xf0b43c, 0x2fa58e, 0xf2f0e9, 0xdd6fa8, 0x7d5bd0, 0x56a04f, 0xf08a45, 0x69b7dc]
    const pantCols = [0x2b3344, 0x20262f, 0x454b58, 0x4c3c32, 0x2f4160, 0x3d4657]
    const skinCols = [0xf2c9a5, 0xd9a273, 0xb67b51, 0x8b5a3c, 0xf6d7bd, 0xc9936b]
    const col = new THREE.Color()
    const blockSpots = []
    for (let i = -N; i <= N; i++) for (let j = -N; j <= N; j++) if (!(i === 0 && j === 0)) blockSpots.push([i * B, j * B])
    for (let k = 0; k < PED_COUNT; k++) {
      const [bx, bz] = blockSpots[Math.floor(rngPed() * blockSpots.length)]
      peds.push({
        bx,
        bz,
        t: rngPed(),
        dir: rngPed() > 0.5 ? 1 : -1,
        speed: 1.15 + rngPed() * 0.85,
        phase: rngPed() * Math.PI * 2,
        scale: 0.9 + rngPed() * 0.17,
        L: 20.05,
        lane: 0.0,
        bobOff: rngPed() * 6.28,
      })
      pedMeshes.torso.setColorAt(k, col.setHex(shirtCols[Math.floor(rngPed() * shirtCols.length)]))
      pedMeshes.head.setColorAt(k, col.setHex(skinCols[Math.floor(rngPed() * skinCols.length)]))
      pedMeshes.legL.setColorAt(k, col.setHex(pantCols[Math.floor(rngPed() * pantCols.length)]))
      pedMeshes.legR.setColorAt(k, col.setHex(pantCols[Math.floor(rngPed() * pantCols.length)]))
    }
    for (const im of Object.values(pedMeshes)) if (im.instanceColor) im.instanceColor.needsUpdate = true
  }
  const _pedPos = { x: 0, z: 0, yaw: 0 }
  const pedPoint = (p) => {
    const per = p.L * 8
    let d = (((p.t % 1) + 1) % 1) * per
    const L = p.L
    if (d < L * 2) {
      _pedPos.x = -L + d
      _pedPos.z = -L
      _pedPos.yaw = Math.PI / 2
    } else if (d < L * 4) {
      d -= L * 2
      _pedPos.x = L
      _pedPos.z = -L + d
      _pedPos.yaw = 0
    } else if (d < L * 6) {
      d -= L * 4
      _pedPos.x = L - d
      _pedPos.z = L
      _pedPos.yaw = -Math.PI / 2
    } else {
      d -= L * 6
      _pedPos.x = -L
      _pedPos.z = L - d
      _pedPos.yaw = Math.PI
    }
  }
  const updatePeds = (dt) => {
    const { torso, head, legL, legR } = pedMeshes
    if (!torso) return
    const dummy = new THREE.Object3D()
    for (let i = 0; i < peds.length; i++) {
      const p = peds[i]
      p.t += (p.dir * p.speed * dt) / (p.L * 8)
      pedPoint(p)
      const x = p.bx + _pedPos.x
      const z = p.bz + _pedPos.z
      const yaw = _pedPos.yaw + (p.dir < 0 ? Math.PI : 0)
      p.phase += p.speed * dt * 3.8
      const stride = Math.sin(p.phase)
      const bob = Math.abs(Math.cos(p.phase)) * 0.035
      const s = p.scale
      dummy.position.set(x, bob * s, z)
      dummy.rotation.set(0, yaw, 0)
      dummy.scale.set(s, s, s)
      dummy.updateMatrix()
      torso.setMatrixAt(i, dummy.matrix)
      head.setMatrixAt(i, dummy.matrix)
      dummy.position.set(x, (bob + 0.86) * s, z)
      dummy.rotation.set(stride * 0.62, yaw, 0)
      dummy.scale.set(s, s, s)
      dummy.updateMatrix()
      legL.setMatrixAt(i, dummy.matrix)
      dummy.rotation.set(-stride * 0.62, yaw, 0)
      dummy.updateMatrix()
      legR.setMatrixAt(i, dummy.matrix)
    }
    torso.instanceMatrix.needsUpdate = true
    head.instanceMatrix.needsUpdate = true
    legL.instanceMatrix.needsUpdate = true
    legR.instanceMatrix.needsUpdate = true
  }
  updatePeds(0)

  /* ---------------- distant skyline ---------------- */
  const skyline = new THREE.Group()
  root.add(skyline)
  {
    const rngS = mulberry32(5150)
    const beaconPos = []
    const skySideBuckets = facadeMats.map(() => [])
    const skyRoofGeos = []
    for (let k = 0; k < 84; k++) {
      const ang = (k / 84) * Math.PI * 2 + (rngS() - 0.5) * 0.08
      const layer = k % 3 === 0 ? 1 : 0
      const rad = layer ? 425 + rngS() * 85 : 338 + rngS() * 72
      const w = 24 + rngS() * 28
      const d = 24 + rngS() * 28
      const h = (layer ? 46 : 58) + rngS() * 130 + (rngS() > 0.86 ? 85 : 0)
      const matIdx = Math.floor(rngS() * facadeMats.length)
      const x = Math.cos(ang) * rad
      const z = Math.sin(ang) * rad
      const ry = rngS() * Math.PI
      const m = makeMat(x, h / 2, z, 0, ry, 0)
      const { sides, roof } = boxParts(w, h, d)
      sides.applyMatrix4(m)
      roof.applyMatrix4(m)
      skySideBuckets[matIdx].push(sides)
      skyRoofGeos.push(roof)
      if (rngS() > 0.55) {
        beaconPos.push(x, h + 1.2, z)
      }
    }
    for (let i = 0; i < facadeMats.length; i++) {
      addMerged(skyline, skySideBuckets[i], facadeMats[i], { castShadow: false, receiveShadow: false })
    }
    addMerged(skyline, skyRoofGeos, roofMat, { castShadow: false, receiveShadow: false })
    const bg = new THREE.BufferGeometry()
    bg.setAttribute('position', new THREE.Float32BufferAttribute(beaconPos, 3))
    const bp = new THREE.Points(
      bg,
      new THREE.PointsMaterial({
        map: glowTex,
        color: 0xff3b4f,
        size: 4.2,
        sizeAttenuation: true,
        transparent: true,
        opacity: 0.85,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
        toneMapped: false,
      }),
    )
    bp.frustumCulled = false
    skyline.add(bp)
  }

  /* ---------------- daytime sky, sun, clouds, birds ---------------- */
  const skyGroup = new THREE.Group()
  scene.add(skyGroup)
  const sunDir = new THREE.Vector3(0.46, 0.64, 0.62).normalize()
  const skyMat = new THREE.ShaderMaterial({
    side: THREE.BackSide,
    depthWrite: false,
    fog: false,
    uniforms: {
      topColor: { value: new THREE.Color('#1a64c8') },
      midColor: { value: new THREE.Color('#4f9fe8') },
      horizonColor: { value: new THREE.Color('#b9e1fb') },
      lowColor: { value: new THREE.Color('#eef9ff') },
      belowColor: { value: new THREE.Color('#a9c9df') },
      sunDir: { value: sunDir.clone() },
      sunColor: { value: new THREE.Color('#fff6da') },
    },
    vertexShader: /* glsl */ `
      varying vec3 vDir;
      void main() {
        vDir = normalize(position);
        vec4 mv = modelViewMatrix * vec4(position, 1.0);
        gl_Position = projectionMatrix * mv;
      }
    `,
    fragmentShader: /* glsl */ `
      uniform vec3 topColor;
      uniform vec3 midColor;
      uniform vec3 horizonColor;
      uniform vec3 lowColor;
      uniform vec3 belowColor;
      uniform vec3 sunDir;
      uniform vec3 sunColor;
      varying vec3 vDir;
      void main() {
        vec3 d = normalize(vDir);
        float h = d.y;
        // bright horizon haze -> clear azure zenith
        vec3 col = mix(horizonColor, midColor, smoothstep(0.0, 0.34, h));
        col = mix(col, topColor, smoothstep(0.22, 0.86, h));
        float band = pow(1.0 - clamp(abs(h) * 5.2, 0.0, 1.0), 2.4);
        col = mix(col, lowColor, band * 0.62);
        float sd = max(dot(d, normalize(sunDir)), 0.0);
        col += sunColor * (pow(sd, 8.0) * 0.22 + pow(sd, 64.0) * 0.42 + pow(sd, 420.0) * 1.4);
        col = mix(col, belowColor, smoothstep(0.0, -0.22, h));
        gl_FragColor = vec4(col, 1.0);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }
    `,
  })
  skyMat.toneMapped = false
  const skyDome = new THREE.Mesh(new THREE.SphereGeometry(820, 48, 28), skyMat)
  skyDome.frustumCulled = false
  skyDome.renderOrder = -10
  skyGroup.add(skyDome)

  // sun disc + warm halo
  {
    const sun = new THREE.Sprite(
      new THREE.SpriteMaterial({
        map: makeSunTexture(),
        color: 0xffffff,
        transparent: true,
        opacity: 0.98,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
        depthTest: false,
        fog: false,
        toneMapped: false,
      }),
    )
    sun.position.copy(sunDir).multiplyScalar(700)
    sun.scale.setScalar(230)
    sun.renderOrder = -8
    skyGroup.add(sun)
  }

  // fluffy white cumulus clouds
  {
    const cloudTex = makeCloudTexture()
    const rngCl = mulberry32(606)
    const clouds = []
    for (let k = 0; k < 18; k++) {
      const mat = new THREE.SpriteMaterial({
        map: cloudTex,
        transparent: true,
        opacity: 0.86 + rngCl() * 0.12,
        depthWrite: false,
        depthTest: true,
        fog: false,
        toneMapped: false,
      })
      const sp = new THREE.Sprite(mat)
      const ang = (k / 18) * Math.PI * 2 + (rngCl() - 0.5) * 0.28
      const rad = 300 + rngCl() * 330
      sp.position.set(Math.cos(ang) * rad, 115 + rngCl() * 155, Math.sin(ang) * rad)
      const sc = 170 + rngCl() * 190
      sp.scale.set(sc, sc * 0.46, 1)
      sp.material.opacity = 0.8 + rngCl() * 0.16
      sp.material.rotation = (rngCl() - 0.5) * 0.12
      sp.renderOrder = -7
      skyGroup.add(sp)
      clouds.push({ sprite: sp, ang, rad, speed: 0.0012 + rngCl() * 0.0018 })
    }
    skyGroup.userData.clouds = clouds
  }

  // a few high gliding gulls for open-world atmosphere
  const birds = []
  let birdMesh = null
  {
    const wingGeos = [
      baked(new THREE.BoxGeometry(1.05, 0.06, 0.24), makeMat(0.5, 0.05, 0, 0, 0, 0.38)),
      baked(new THREE.BoxGeometry(1.05, 0.06, 0.24), makeMat(-0.5, 0.05, 0, 0, 0, -0.38)),
      baked(new THREE.BoxGeometry(0.32, 0.14, 0.55), makeMat(0, 0, 0)),
    ]
    const birdGeo = mergeGeometries(wingGeos)
    for (const g of wingGeos) g.dispose()
    const birdMat = new THREE.MeshStandardMaterial({ color: 0xf4f6f8, roughness: 0.85, side: THREE.DoubleSide })
    const count = 18
    birdMesh = new THREE.InstancedMesh(birdGeo, birdMat, count)
    birdMesh.instanceMatrix.setUsage(THREE.DynamicDrawUsage)
    birdMesh.frustumCulled = false
    root.add(birdMesh)
    const rngB = mulberry32(4711)
    for (let i = 0; i < count; i++) {
      birds.push({
        cx: (rngB() - 0.5) * 170,
        cz: (rngB() - 0.5) * 170,
        rad: 28 + rngB() * 58,
        h: 52 + rngB() * 42,
        ang: rngB() * Math.PI * 2,
        speed: (0.11 + rngB() * 0.1) * (rngB() > 0.5 ? 1 : -1),
        phase: rngB() * Math.PI * 2,
        scale: 0.72 + rngB() * 0.42,
      })
    }
  }
  const _birdDummy = new THREE.Object3D()
  const updateBirds = (dt, elapsed) => {
    if (!birdMesh) return
    for (let i = 0; i < birds.length; i++) {
      const b = birds[i]
      b.ang += b.speed * dt
      const x = b.cx + Math.cos(b.ang) * b.rad
      const z = b.cz + Math.sin(b.ang) * b.rad
      const y = b.h + Math.sin(elapsed * 0.6 + b.phase) * 3.2
      const s = b.scale
      _birdDummy.position.set(x, y, z)
      _birdDummy.rotation.set(0.12 * Math.sin(elapsed * 1.6 + b.phase), -b.ang + (b.speed > 0 ? -Math.PI / 2 : Math.PI / 2), 0.16 * Math.sin(elapsed * 0.8 + b.phase))
      // wing flap: scale width slightly around the body
      _birdDummy.scale.set(s * (0.82 + 0.18 * Math.sin(elapsed * 7 + b.phase * 2)), s, s)
      _birdDummy.updateMatrix()
      birdMesh.setMatrixAt(i, _birdDummy.matrix)
    }
    birdMesh.instanceMatrix.needsUpdate = true
  }
  updateBirds(0, 0)

  /* ---------------- sweeping searchlight beams ---------------- */
  const beams = []
  {
    const beamGeos = new THREE.CylinderGeometry(10, 0.55, 170, 18, 1, true)
    beamGeos.translate(0, 85, 0)
    // Daytime: no nightclub searchlights across the bright sky.
    const specs = []
    for (const s of specs) {
      const b = buildingByKey.get(s.key)
      if (!b) continue
      const mat = new THREE.MeshBasicMaterial({
        color: s.color,
        transparent: true,
        opacity: 0.085,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
        side: THREE.DoubleSide,
        fog: false,
        toneMapped: false,
      })
      const pivot = new THREE.Group()
      pivot.position.set(b.x, b.height + 20, b.z)
      const mesh = new THREE.Mesh(beamGeos, mat)
      mesh.rotation.z = s.tilt
      mesh.frustumCulled = false
      mesh.renderOrder = 2
      pivot.add(mesh)
      root.add(pivot)
      beams.push({ pivot, mat, speed: s.speed, phase: s.phase, base: 0.085 })
    }
  }

  /* ---------------- advertising blimp ---------------- */
  let blimp = null
  {
    const g = new THREE.Group()
    const hullMat = new THREE.MeshStandardMaterial({
      color: 0xeef1f4,
      roughness: 0.42,
      metalness: 0.25,
    })
    const hull = new THREE.Mesh(new THREE.SphereGeometry(1, 24, 16), hullMat)
    hull.scale.set(25, 7.6, 7.6)
    hull.castShadow = false
    g.add(hull)
    // tail fins + gondola (merged)
    const finMat = new THREE.MeshStandardMaterial({ color: 0xe23a4a, roughness: 0.5, metalness: 0.2 })
    const fins = []
    fins.push(baked(new THREE.BoxGeometry(9, 0.5, 15), makeMat(-23, 0, 0, 0, 0, 0.28)))
    fins.push(baked(new THREE.BoxGeometry(9, 15, 0.5), makeMat(-23, 0, 0, 0.28, 0, 0)))
    const finMesh = addMerged(g, fins, finMat, { castShadow: false, receiveShadow: false })
    finMesh.frustumCulled = false
    const gonMat = new THREE.MeshStandardMaterial({ color: 0x33445a, roughness: 0.45, metalness: 0.35 })
    const gondola = new THREE.Mesh(new RoundedBoxGeometry(6.4, 1.7, 2.6, 2, 0.5), gonMat)
    gondola.position.set(0.5, -7.6, 0)
    gondola.frustumCulled = false
    g.add(gondola)
    // side banners
    const blimpTex = makeBillboardTexture({ title: 'WEB FM 89.9', subtitle: 'THE SOUND OF THE CITY', accent: '#54e6ff', accent2: '#ff2a3d' })
    const blimpMat = new THREE.MeshBasicMaterial({ map: blimpTex, toneMapped: false })
    const signF = new THREE.Mesh(new THREE.PlaneGeometry(17, 8.5), blimpMat)
    signF.position.set(1.5, 0.4, 7.55)
    signF.frustumCulled = false
    g.add(signF)
    const signB = new THREE.Mesh(new THREE.PlaneGeometry(17, 8.5), blimpMat)
    signB.position.set(1.5, 0.4, -7.55)
    signB.rotation.y = Math.PI
    signB.frustumCulled = false
    g.add(signB)
    // tail beacon
    addGlow(g, glowTex, 0xff3b4f, new THREE.Vector3(-26, 0, 0), 3.2, 0.75)
    g.position.set(120, 128, 40)
    root.add(g)
    blimp = { group: g, ang: 0.6, radius: 205, height: 128, speed: 0.026 }
  }

  /* ---------------- daylight lighting ---------------- */
  const hemi = new THREE.HemisphereLight(0xd6ecff, 0x8f8674, 1.22)
  scene.add(hemi)

  const sunLight = new THREE.DirectionalLight(0xfff1d4, 3.15)
  sunLight.position.copy(sunDir).multiplyScalar(320)
  sunLight.target.position.set(0, 0, 0)
  sunLight.castShadow = true
  sunLight.shadow.mapSize.set(1024, 1024)
  sunLight.shadow.camera.left = -250
  sunLight.shadow.camera.right = 250
  sunLight.shadow.camera.top = 250
  sunLight.shadow.camera.bottom = -250
  sunLight.shadow.camera.near = 40
  sunLight.shadow.camera.far = 760
  sunLight.shadow.bias = -0.0005
  sunLight.shadow.normalBias = 0.1
  scene.add(sunLight, sunLight.target)

  // cool sky bounce from the opposite side so shadowed facades keep their form
  const rimLight = new THREE.DirectionalLight(0x9ecfff, 0.62)
  rimLight.position.set(-140, 90, -160)
  scene.add(rimLight)

  const fillLight = new THREE.DirectionalLight(0xffe1bd, 0.32)
  fillLight.position.set(-90, 45, 120)
  scene.add(fillLight)

  scene.fog = new THREE.FogExp2(0xc2e2f6, 0.00105)
  scene.background = new THREE.Color(0xa9d6f3)

  /* ---------------- update ---------------- */
  const update = (dt, elapsed, playerPos, camera) => {
    // cars
    for (const car of cars) {
      car.s += car.dir * car.speed * dt
      if (car.s > CAR_RANGE) car.s = -CAR_RANGE
      else if (car.s < -CAR_RANGE) car.s = CAR_RANGE
    }
    updateCars()
    updatePeds(dt)
    updateBirds(dt, elapsed)
    // sky follows camera
    skyGroup.position.copy(camera.position)
    const clouds = skyGroup.userData.clouds
    if (clouds) {
      for (const c of clouds) {
        c.ang += c.speed * dt
        c.sprite.position.set(Math.cos(c.ang) * c.rad, c.sprite.position.y, Math.sin(c.ang) * c.rad)
      }
    }
    for (const s of spinners) {
      s.mesh.rotation.z += s.speed * dt
    }
    // boss spires glow grows when boss awake
    const glowStrength = 0.18 + 0.55 * (0.5 + 0.5 * Math.sin(elapsed * 2.2))
    for (const g of bossSpireGlows) g.material.opacity = glowStrength
    // sweeping searchlight beams
    for (const beam of beams) {
      beam.pivot.rotation.y = beam.phase + Math.sin(elapsed * beam.speed) * 0.85
      beam.mat.opacity = beam.base * (0.75 + 0.25 * Math.sin(elapsed * 0.9 + beam.phase))
    }
    // blimp orbit
    if (blimp) {
      blimp.ang += blimp.speed * dt
      const x = Math.cos(blimp.ang) * blimp.radius
      const z = Math.sin(blimp.ang) * blimp.radius
      blimp.group.position.set(x, blimp.height + Math.sin(elapsed * 0.35) * 2.2, z)
      blimp.group.rotation.y = -blimp.ang - Math.PI / 2
      blimp.group.rotation.z = Math.sin(elapsed * 0.4) * 0.015
    }
    // pond shimmer + drifting pollen pulse
    pondMat.emissiveIntensity = 0.2 + 0.1 * Math.sin(elapsed * 1.4)
    for (let i = 0; i < pondGlints.length; i++) {
      pondGlints[i].material.opacity = 0.1 + 0.08 * Math.sin(elapsed * 1.1 + i * 2.1)
    }
    if (fireflyMat) fireflyMat.opacity = 0.36 + 0.18 * Math.sin(elapsed * 1.5)
  }

  return {
    root,
    colliders,
    buildings,
    buildingByKey,
    anchors,
    reserved,
    update,
    sunDir,
    skyGroup,
    bossSpireGlows,
    parkCenter: new THREE.Vector3(0, 0, 0),
  }
}
