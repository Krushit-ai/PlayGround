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
} from './textures.js'

export const CITY = {
  BLOCK: 54,
  COUNT: 3,
  BOUNDS: 196,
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
  '-3,0': { h: 58, sign: 'EMPIRE\nSTATE', sub: '', accent: '#ffd23f', accent2: '#ff8a3d' },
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

/** Split a box into "sides" (4 walls) and "roof" parts, both non-indexed. */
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
    new THREE.PlaneGeometry(1800, 1800),
    new THREE.MeshStandardMaterial({ color: 0x0b0d18, roughness: 1 }),
  )
  underlay.rotation.x = -Math.PI / 2
  underlay.position.y = -0.08
  underlay.receiveShadow = true
  root.add(underlay)

  const ground = new THREE.Mesh(new THREE.PlaneGeometry(groundData.span, groundData.span), groundMat)
  ground.rotation.x = -Math.PI / 2
  ground.receiveShadow = true
  root.add(ground)

  /* ---------------- shared building materials ---------------- */
  const roofTex = makeRoofTexture(11)
  const roofMat = new THREE.MeshStandardMaterial({ map: roofTex, roughness: 0.9, metalness: 0.15, color: 0x9aa0b4 })
  const facadeMats = []
  for (let i = 0; i < 10; i++) {
    const tex = makeFacadeTexture(1000 + i * 37, i)
    facadeMats.push(
      new THREE.MeshStandardMaterial({
        map: tex,
        emissiveMap: tex,
        emissive: 0xffffff,
        emissiveIntensity: 1.0,
        roughness: 0.82,
        metalness: 0.12,
        color: 0xb9bdd0,
      }),
    )
  }
  const AC_MAT = new THREE.MeshStandardMaterial({ color: 0x3a4052, roughness: 0.65, metalness: 0.45 })
  const AC_MAT_2 = new THREE.MeshStandardMaterial({ color: 0x222634, roughness: 0.7, metalness: 0.4 })
  const DARK_METAL = new THREE.MeshStandardMaterial({ color: 0x1b1e2b, roughness: 0.5, metalness: 0.7 })
  const TOWER_WOOD = new THREE.MeshStandardMaterial({ color: 0x3d2c2a, roughness: 0.9 })
  const TOWER_ROOF = new THREE.MeshStandardMaterial({ color: 0x2a1f22, roughness: 0.85 })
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
    // anchors along roof edges
    const inset = 0.35
    const ax = halfX - inset
    const az = halfZ - inset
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
        pos: new THREE.Vector3(b.x + ox, y1 - 0.35, b.z + oz),
        building: b,
        top: y1,
      })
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

    // water tower on some mid-rise roofs
    if (b.height < 62 && rngP() < 0.42) {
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
    if (b.height > 58 && rngP() < 0.72) {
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
    const z = topBox.maxZ + 0.16
    plane.position.set(b.x, y, z)
    root.add(plane)
    // dark backing frame
    const frame = new THREE.Mesh(new THREE.BoxGeometry(w + 0.7, h + 0.7, 0.3), DARK_METAL)
    frame.position.set(b.x, y, z - 0.14)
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
        b.roofHalfX = halfX * factor
        b.roofHalfZ = halfZ * factor
      } else {
        topBox = addBox(b, halfX, halfZ, 0, height, b.palIndex)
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

  /* ---------------- flush batched building geometry ---------------- */
  for (let i = 0; i < facadeMats.length; i++) {
    addMerged(root, sideBuckets[i], facadeMats[i], { castShadow: true, name: `facade-${i}` })
  }
  addMerged(root, roofGeos, roofMat, { castShadow: true, name: 'roofs' })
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

  /* ---------------- central park ---------------- */
  const park = new THREE.Group()
  root.add(park)
  const trunkMat = new THREE.MeshStandardMaterial({ color: 0x3d2a22, roughness: 0.95 })
  const leafMats = [
    new THREE.MeshStandardMaterial({ color: 0x1c5a44, roughness: 0.9 }),
    new THREE.MeshStandardMaterial({ color: 0x236b4c, roughness: 0.9 }),
    new THREE.MeshStandardMaterial({ color: 0x2a4f63, roughness: 0.9 }),
    new THREE.MeshStandardMaterial({ color: 0x5a3a63, roughness: 0.9 }),
  ]
  const trunkGeo = new THREE.CylinderGeometry(0.32, 0.5, 3.4, 7)
  const leafGeo = new THREE.IcosahedronGeometry(2.2, 1)
  const treeSpots = []
  const rngT = mulberry32(77)
  for (let a = 0; a < 26 && treeSpots.length < 15; a++) {
    const ang = (a / 26) * Math.PI * 2 + rngT() * 0.15
    const rad = 13.2 + rngT() * 3.6
    const x = Math.cos(ang) * rad
    const z = Math.sin(ang) * rad
    // keep the north/south path entries and pond clear
    if (Math.abs(x) < 2.6 || Math.abs(z) < 2.4) continue
    if (Math.hypot(x + 9.5, z + 9.5) < 6.5) continue
    if (treeSpots.some((p) => Math.hypot(p.x - x, p.z - z) < 3.8)) continue
    treeSpots.push({ x, z })
  }
  const treeTrunkGeos = []
  const treeLeafGeos = leafMats.map(() => [])
  for (const t of treeSpots) {
    const ry = rngT() * Math.PI * 2
    const rootM = makeMat(t.x, 0, t.z, 0, ry, 0)
    treeTrunkGeos.push(baked(trunkGeo, makeMat(t.x, 1.7, t.z, 0, ry, 0)))
    const li = Math.floor(rngT() * leafMats.length)
    const big = 1 + rngT() * 0.45
    const part = (x, y, z, sx, sy, sz) => {
      const m = new THREE.Matrix4().multiplyMatrices(rootM, makeMat(x, y, z, 0, 0, 0, sx, sy, sz))
      treeLeafGeos[li].push(baked(leafGeo, m))
    }
    part(0, 4.6, 0, 1.25 * big, 1.05 * big, 1.25 * big)
    part(1.1 * big, 3.7, 0.5 * big, 0.72 * big, 0.72 * big, 0.72 * big)
    part(-1.0 * big, 3.9, -0.6 * big, 0.62 * big, 0.62 * big, 0.62 * big)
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

  // corrupted spires around the plaza (boss arena flavour)
  const spireMat = new THREE.MeshStandardMaterial({
    color: 0x15091f,
    roughness: 0.35,
    metalness: 0.3,
    emissive: 0x7722cc,
    emissiveIntensity: 0.5,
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
  const parkBulbMat = new THREE.MeshBasicMaterial({ color: 0xc9a6ff, toneMapped: false })
  const parkPoleItems = []
  const parkBulbItems = []
  for (let k = 0; k < 4; k++) {
    const ang = (k / 4) * Math.PI * 2 + Math.PI / 4
    const x = Math.cos(ang) * 9.4
    const z = Math.sin(ang) * 9.4
    parkPoleItems.push({ x, y: 1.8, z })
    parkBulbItems.push({ x, y: 3.7, z })
    addGlow(park, glowTex, 0xa970ff, new THREE.Vector3(x, 3.7, z), 2.6, 0.7)
  }
  addInstanced(park, parkPoleGeo, DARK_METAL, parkPoleItems)
  addInstanced(park, parkBulbGeo, parkBulbMat, parkBulbItems)

  /* ---------------- street lights ---------------- */
  const lampPositions = []
  {
    const poleGeo = new THREE.CylinderGeometry(0.075, 0.12, 6.0, 6)
    const poleMat = new THREE.MeshStandardMaterial({ color: 0x222534, roughness: 0.5, metalness: 0.65 })
    const bulbGeo = new THREE.SphereGeometry(0.24, 8, 8)
    const bulbMat = new THREE.MeshBasicMaterial({ color: 0xffd28a, toneMapped: false })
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
      color: 0xffbf78,
      size: 1.75,
      sizeAttenuation: true,
      transparent: true,
      opacity: 0.9,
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
  {
    const CAR_COUNT = 14
    const carBodyGeo = new RoundedBoxGeometry(1.85, 0.62, 4.0, 2, 0.25)
    const carCabinGeo = new RoundedBoxGeometry(1.58, 0.52, 1.95, 2, 0.22)
    const glassMat = new THREE.MeshStandardMaterial({ color: 0x0a1020, roughness: 0.15, metalness: 0.7 })
    const headMat = new THREE.MeshBasicMaterial({ color: 0xfff1c4, toneMapped: false })
    const tailMat = new THREE.MeshBasicMaterial({ color: 0xff2d45, toneMapped: false })
    const lightGeo = new THREE.BoxGeometry(1.35, 0.14, 0.08)
    const bodyMat = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.38, metalness: 0.45 })
    const palette = [0xd42a3a, 0xf2b632, 0x3f7de0, 0xe8e8f0, 0x2a2f44, 0x31b58a, 0x9a55e0]
    const bodies = new THREE.InstancedMesh(carBodyGeo, bodyMat, CAR_COUNT)
    const cabins = new THREE.InstancedMesh(carCabinGeo, glassMat, CAR_COUNT)
    const heads = new THREE.InstancedMesh(lightGeo, headMat, CAR_COUNT)
    const tails = new THREE.InstancedMesh(lightGeo, tailMat, CAR_COUNT)
    for (const im of [bodies, cabins, heads, tails]) {
      im.frustumCulled = false
      im.instanceMatrix.setUsage(THREE.DynamicDrawUsage)
      root.add(im)
    }
    bodies.castShadow = true
    carMeshes.bodies = bodies
    carMeshes.cabins = cabins
    carMeshes.heads = heads
    carMeshes.tails = tails
    carMeshes.offsets = [
      [0, 0.62, 0],
      [0, 1.12, -0.18],
      [0, 0.72, 2.02],
      [0, 0.74, -2.02],
    ]
    const roadCenters = [-135, -81, -27, 27, 81, 135]
    const rngC = mulberry32(888)
    const col = new THREE.Color()
    for (let k = 0; k < CAR_COUNT; k++) {
      const axis = k % 2 === 0 ? 'x' : 'z'
      const dir = rngC() > 0.5 ? 1 : -1
      const road = roadCenters[Math.floor(rngC() * roadCenters.length)]
      const lane = dir * 2.75
      const rotY = axis === 'x' ? (dir > 0 ? Math.PI / 2 : -Math.PI / 2) : dir > 0 ? 0 : Math.PI
      cars.push({
        axis,
        dir,
        rotY,
        fixed: road + lane,
        s: -205 + rngC() * 410,
        speed: 9 + rngC() * 7,
      })
      bodies.setColorAt(k, col.setHex(palette[k % palette.length]))
    }
    if (bodies.instanceColor) bodies.instanceColor.needsUpdate = true
  }

  const updateCars = () => {
    const { bodies, cabins, heads, tails, offsets } = carMeshes
    if (!bodies) return
    const set = (im, i, m) => im.setMatrixAt(i, m)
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
    }
    bodies.instanceMatrix.needsUpdate = true
    cabins.instanceMatrix.needsUpdate = true
    heads.instanceMatrix.needsUpdate = true
    tails.instanceMatrix.needsUpdate = true
  }
  updateCars()

  /* ---------------- distant skyline ---------------- */
  const skyline = new THREE.Group()
  root.add(skyline)
  {
    const rngS = mulberry32(5150)
    const beaconPos = []
    const skySideBuckets = facadeMats.map(() => [])
    const skyRoofGeos = []
    for (let k = 0; k < 44; k++) {
      const ang = (k / 44) * Math.PI * 2 + (rngS() - 0.5) * 0.09
      const rad = 228 + rngS() * 85
      const w = 22 + rngS() * 24
      const d = 22 + rngS() * 24
      const h = 44 + rngS() * 118 + (rngS() > 0.86 ? 65 : 0)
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

  /* ---------------- sky, sun, clouds, stars ---------------- */
  const skyGroup = new THREE.Group()
  scene.add(skyGroup)
  const sunDir = new THREE.Vector3(-0.56, 0.14, -0.82).normalize()
  const skyMat = new THREE.ShaderMaterial({
    side: THREE.BackSide,
    depthWrite: false,
    fog: false,
    uniforms: {
      topColor: { value: new THREE.Color('#050826') },
      midColor: { value: new THREE.Color('#2b1c6e') },
      horizonColor: { value: new THREE.Color('#ff6b5e') },
      lowColor: { value: new THREE.Color('#ffc07a') },
      belowColor: { value: new THREE.Color('#120c26') },
      sunDir: { value: sunDir.clone() },
      sunColor: { value: new THREE.Color('#ffb46b') },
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
        vec3 col = mix(horizonColor, midColor, smoothstep(0.0, 0.26, h));
        col = mix(col, topColor, smoothstep(0.2, 0.72, h));
        float band = pow(1.0 - clamp(abs(h) * 6.0, 0.0, 1.0), 2.0);
        col = mix(col, lowColor, band * 0.42);
        float sd = max(dot(d, normalize(sunDir)), 0.0);
        col += sunColor * (pow(sd, 7.0) * 0.35 + pow(sd, 42.0) * 0.55);
        col = mix(col, belowColor, smoothstep(0.0, -0.28, h));
        gl_FragColor = vec4(col, 1.0);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }
    `,
  })
  skyMat.toneMapped = false
  const skyDome = new THREE.Mesh(new THREE.SphereGeometry(820, 40, 24), skyMat)
  skyDome.frustumCulled = false
  skyDome.renderOrder = -10
  skyGroup.add(skyDome)

  // stars
  {
    const starPos = []
    const rngSt = mulberry32(303)
    for (let k = 0; k < 650; k++) {
      const th = rngSt() * Math.PI * 2
      const ph = Math.acos(rngSt() * 0.95 + 0.05)
      const r = 780
      starPos.push(Math.sin(ph) * Math.cos(th) * r, Math.cos(ph) * r, Math.sin(ph) * Math.sin(th) * r)
    }
    const sg = new THREE.BufferGeometry()
    sg.setAttribute('position', new THREE.Float32BufferAttribute(starPos, 3))
    const stars = new THREE.Points(
      sg,
      new THREE.PointsMaterial({
        color: 0xcfe0ff,
        size: 1.7,
        sizeAttenuation: false,
        transparent: true,
        opacity: 0.75,
        depthWrite: false,
        fog: false,
        toneMapped: false,
      }),
    )
    stars.frustumCulled = false
    stars.renderOrder = -9
    skyGroup.add(stars)
  }

  // sun
  {
    const sun = new THREE.Sprite(
      new THREE.SpriteMaterial({
        map: makeSunTexture(),
        color: 0xffffff,
        transparent: true,
        opacity: 0.95,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
        depthTest: false,
        fog: false,
        toneMapped: false,
      }),
    )
    sun.position.copy(sunDir).multiplyScalar(690)
    sun.scale.setScalar(330)
    sun.renderOrder = -8
    skyGroup.add(sun)
  }

  // clouds
  {
    const cloudTex = makeCloudTexture()
    const cloudMat = new THREE.SpriteMaterial({
      map: cloudTex,
      transparent: true,
      opacity: 0.85,
      depthWrite: false,
      depthTest: false,
      fog: false,
      toneMapped: false,
    })
    const rngCl = mulberry32(606)
    const clouds = []
    for (let k = 0; k < 12; k++) {
      const sp = new THREE.Sprite(cloudMat.clone())
      const ang = rngCl() * Math.PI * 2
      const rad = 420 + rngCl() * 180
      sp.position.set(Math.cos(ang) * rad, 95 + rngCl() * 170, Math.sin(ang) * rad)
      const sc = 150 + rngCl() * 180
      sp.scale.set(sc, sc * 0.4, 1)
      sp.material.opacity = 0.45 + rngCl() * 0.35
      sp.material.rotation = (rngCl() - 0.5) * 0.25
      sp.renderOrder = -7
      skyGroup.add(sp)
      clouds.push({ sprite: sp, ang, rad, speed: 0.0015 + rngCl() * 0.002 })
    }
    skyGroup.userData.clouds = clouds
  }

  /* ---------------- lights ---------------- */
  const hemi = new THREE.HemisphereLight(0x8f86ff, 0x281a33, 1.15)
  scene.add(hemi)

  const sunLight = new THREE.DirectionalLight(0xffb37a, 2.55)
  sunLight.position.copy(sunDir).multiplyScalar(210)
  sunLight.target.position.set(0, 0, 0)
  sunLight.castShadow = true
  sunLight.shadow.mapSize.set(1024, 1024)
  sunLight.shadow.camera.left = -205
  sunLight.shadow.camera.right = 205
  sunLight.shadow.camera.top = 205
  sunLight.shadow.camera.bottom = -205
  sunLight.shadow.camera.near = 20
  sunLight.shadow.camera.far = 520
  sunLight.shadow.bias = -0.0008
  sunLight.shadow.normalBias = 0.08
  scene.add(sunLight, sunLight.target)

  const rimLight = new THREE.DirectionalLight(0x4cc8ff, 0.95)
  rimLight.position.set(90, 70, 140)
  scene.add(rimLight)

  const fillLight = new THREE.DirectionalLight(0xc77dff, 0.45)
  fillLight.position.set(-80, 40, 110)
  scene.add(fillLight)

  scene.fog = new THREE.FogExp2(0x3d2866, 0.00165)
  scene.background = new THREE.Color(0x120b2c)

  /* ---------------- update ---------------- */
  const update = (dt, elapsed, playerPos, camera) => {
    // cars
    for (const car of cars) {
      car.s += car.dir * car.speed * dt
      if (car.s > 208) car.s = -208
      else if (car.s < -208) car.s = 208
    }
    updateCars()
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
