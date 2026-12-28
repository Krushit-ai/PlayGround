import * as THREE from 'three'
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js'
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js'
import { makeWebFabricTexture, makeSuitBlueTexture, makeSpiderEmblemTexture } from './textures.js'

const POSE_KEYS = [
  'rigX', 'rigY', 'rigZ', 'rigYPos',
  'upperX', 'upperY', 'headX', 'headY', 'headZ',
  'armLx', 'armLy', 'armLz', 'elbL',
  'armRx', 'armRy', 'armRz', 'elbR',
  'legLx', 'legLy', 'legLz', 'kneeL', 'footL',
  'legRx', 'legRy', 'legRz', 'kneeR', 'footR',
]

const _q = new THREE.Quaternion()
const _e = new THREE.Euler()
const _p = new THREE.Vector3()
const _s = new THREE.Vector3()

function M(x = 0, y = 0, z = 0, rx = 0, ry = 0, rz = 0, sx = 1, sy = 1, sz = 1) {
  _p.set(x, y, z)
  _q.setFromEuler(_e.set(rx, ry, rz))
  _s.set(sx, sy, sz)
  return new THREE.Matrix4().compose(_p, _q, _s)
}

/** Collects geometry per material for one rigid body part and merges it into a few draw calls. */
class PartBuilder {
  constructor() {
    this.buckets = new Map()
  }

  add(key, geo, matrix = null) {
    let g = geo.index ? geo.toNonIndexed() : geo.clone()
    if (matrix) g.applyMatrix4(matrix)
    // Drop non-essential attributes so every geometry shares the same layout for merging.
    for (const name of Object.keys(g.attributes)) {
      if (name !== 'position' && name !== 'normal' && name !== 'uv') g.deleteAttribute(name)
    }
    if (!g.attributes.normal) g.computeVertexNormals()
    if (!g.attributes.uv) {
      const n = g.attributes.position.count
      g.setAttribute('uv', new THREE.BufferAttribute(new Float32Array(n * 2), 2))
    }
    if (!this.buckets.has(key)) this.buckets.set(key, [])
    this.buckets.get(key).push(g)
  }

  build(parent, materials) {
    for (const [key, geos] of this.buckets) {
      const merged = mergeGeometries(geos)
      for (const g of geos) g.dispose()
      if (!merged) continue
      const mesh = new THREE.Mesh(merged, materials[key])
      mesh.castShadow = key !== 'emblem' && key !== 'eyeWhite' && key !== 'eyeBlack'
      mesh.receiveShadow = false
      mesh.frustumCulled = false
      parent.add(mesh)
    }
  }
}

function makeEyeShape(sign, grow = 0) {
  const s = new THREE.Shape()
  const k = 1.16
  const sx = sign
  const g = grow
  // local eye coords, +X is the outer corner for sign=+1
  s.moveTo((0.021 * k - g * 0.7) * sx, -0.032 * k)
  s.quadraticCurveTo(0.072 * k * sx, (-0.074 * k - g), (0.137 * k + g * 0.7) * sx, -0.022 * k)
  s.quadraticCurveTo((0.174 * k + g) * sx, 0.03 * k, (0.15 * k + g * 0.6) * sx, (0.104 * k + g) * sx * sx)
  s.quadraticCurveTo(0.078 * k * sx, (0.108 * k + g * 0.8) * sx * sx, (0.021 * k - g * 0.7) * sx, -0.032 * k)
  return s
}

/**
 * Tessellate a 2D eye shape and wrap it onto the head ellipsoid so the mask
 * lenses hug the skull instead of floating in front of it.
 */
function makeConformedEye(sign, grow, { rx, ry, rz, lift, yOff }) {
  const geo = new THREE.ShapeGeometry(makeEyeShape(sign, grow), 10)
  const pos = geo.attributes.position
  const index = geo.index
  // Collect the triangulated lens as a flat list of 2D triangle corners.
  let tris
  if (index) {
    tris = new Float32Array(index.count * 2)
    for (let i = 0; i < index.count; i++) {
      const vi = index.getX(i)
      tris[i * 2] = pos.getX(vi)
      tris[i * 2 + 1] = pos.getY(vi)
    }
    geo.dispose()
  } else {
    tris = new Float32Array(pos.count * 2)
    for (let i = 0; i < pos.count; i++) {
      tris[i * 2] = pos.getX(i)
      tris[i * 2 + 1] = pos.getY(i)
    }
  }
  // midpoint-subdivide in 2D so every triangle is small enough to curve
  for (let level = 0; level < 2; level++) {
    const next = new Float32Array((tris.length / 2) * 4 * 2)
    let o = 0
    for (let i = 0; i < tris.length; i += 6) {
      const ax = tris[i], ay = tris[i + 1]
      const bx = tris[i + 2], by = tris[i + 3]
      const cx = tris[i + 4], cy = tris[i + 5]
      const abx = (ax + bx) / 2, aby = (ay + by) / 2
      const bcx = (bx + cx) / 2, bcy = (by + cy) / 2
      const cax = (cx + ax) / 2, cay = (cy + ay) / 2
      const put = (x, y) => {
        next[o++] = x
        next[o++] = y
      }
      put(ax, ay); put(abx, aby); put(cax, cay)
      put(abx, aby); put(bx, by); put(bcx, bcy)
      put(cax, cay); put(bcx, bcy); put(cx, cy)
      put(abx, aby); put(bcx, bcy); put(cax, cay)
    }
    tris = next
  }
  const out = new Float32Array(tris.length / 2 * 3)
  for (let i = 0, j = 0; i < tris.length; i += 2, j += 3) {
    const theta = tris[i] / rx
    const phi = (tris[i + 1] + yOff) / ry
    const cp = Math.cos(phi)
    out[j] = (rx + lift) * Math.sin(theta) * cp
    out[j + 1] = (ry + lift) * Math.sin(phi)
    out[j + 2] = (rz + lift) * Math.cos(theta) * cp
  }
  const wrapped = new THREE.BufferGeometry()
  wrapped.setAttribute('position', new THREE.BufferAttribute(out, 3))
  wrapped.computeVertexNormals()
  return wrapped
}

function limb(radius, total, radial = 12) {
  const geo = new THREE.CapsuleGeometry(radius, Math.max(0.01, total - radius * 2), 5, radial)
  geo.translate(0, -total / 2, 0)
  return geo
}

export class HeroModel {
  constructor() {
    this.root = new THREE.Group()
    this.root.name = 'hero'
    this.rig = new THREE.Group()
    this.rig.position.y = 0.9
    this.root.add(this.rig)
    this.body = new THREE.Group()
    this.body.position.y = -0.9
    this.rig.add(this.body)

    this.time = 0
    this.damageFlash = 0
    this.prevMode = 'menu'
    this.wasAir = false
    this.landT = 0
    this.pose = {}
    this.target = {}
    for (const k of POSE_KEYS) {
      this.pose[k] = 0
      this.target[k] = 0
    }

    this.materials = {}
    this._build()
    this.root.traverse((o) => {
      if (o.isMesh) {
        o.frustumCulled = false
      }
    })
  }

  _build() {
    const redTex = makeWebFabricTexture('#e01f33')
    const blueTex = makeSuitBlueTexture()
    redTex.repeat.set(1.4, 1.4)
    blueTex.repeat.set(2, 2)
    const red = new THREE.MeshStandardMaterial({
      map: redTex,
      color: 0xffffff,
      roughness: 0.32,
      metalness: 0.16,
      emissive: 0x240207,
      emissiveIntensity: 0.35,
    })
    const blue = new THREE.MeshStandardMaterial({
      map: blueTex,
      color: 0xffffff,
      roughness: 0.34,
      metalness: 0.2,
      emissive: 0x020b24,
      emissiveIntensity: 0.35,
    })
    const dark = new THREE.MeshStandardMaterial({ color: 0x111827, roughness: 0.4, metalness: 0.5 })
    const metal = new THREE.MeshStandardMaterial({
      color: 0xd5deea,
      roughness: 0.2,
      metalness: 0.92,
      emissive: 0x1a2233,
      emissiveIntensity: 0.25,
    })
    const eyeWhite = new THREE.MeshStandardMaterial({
      color: 0xffffff,
      emissive: 0xffffff,
      emissiveIntensity: 0.72,
      roughness: 0.16,
      metalness: 0.05,
      side: THREE.DoubleSide,
    })
    const eyeBlack = new THREE.MeshBasicMaterial({ color: 0x080a10, side: THREE.DoubleSide, toneMapped: false })
    const emblem = new THREE.MeshStandardMaterial({
      map: makeSpiderEmblemTexture('#0d0814'),
      transparent: true,
      alphaTest: 0.22,
      roughness: 0.45,
      metalness: 0.1,
      side: THREE.DoubleSide,
    })
    this.materials = { red, blue, dark, metal, eyeWhite, eyeBlack, emblem }

    /* ---------------- pelvis, abdomen & belt ---------------- */
    {
      const b = new PartBuilder()
      b.add('blue', new RoundedBoxGeometry(0.35, 0.22, 0.245, 3, 0.085), M(0, 0.985, 0))
      b.add('blue', new RoundedBoxGeometry(0.315, 0.18, 0.225, 3, 0.08), M(0, 1.075, 0))
      // red web-patterned belt wrapping the hips
      b.add('red', new RoundedBoxGeometry(0.378, 0.062, 0.262, 2, 0.028), M(0, 1.082, 0))
      for (const sx of [-1, 0, 1]) b.add('red', new THREE.BoxGeometry(0.075, 0.034, 0.02), M(sx * 0.105, 1.082, sx === 0 ? 0.134 : 0.13, 0, 0, sx * (sx === 0 ? 0 : -0.08)))
      b.add('dark', new THREE.BoxGeometry(0.09, 0.052, 0.028), M(0, 1.082, 0.139))
      b.add('metal', new THREE.BoxGeometry(0.04, 0.03, 0.02), M(0, 1.082, 0.154))
      // hip caps blend the legs into the pelvis
      for (const sx of [-1, 1]) {
        b.add('blue', new THREE.SphereGeometry(0.118, 14, 10), M(sx * 0.138, 0.96, 0, 0, 0, 0, 0.95, 1.0, 1.02))
      }
      b.build(this.body, this.materials)
    }

    /* ---------------- upper body ---------------- */
    this.upper = new THREE.Group()
    this.upper.position.set(0, 1.12, 0)
    this.body.add(this.upper)
    {
      const b = new PartBuilder()
      // Athletic V-taper torso built from a lathe profile, flattened front-to-back.
      const profile = [
        [0.105, 1.115],
        [0.168, 1.145],
        [0.192, 1.21],
        [0.225, 1.3],
        [0.278, 1.4],
        [0.305, 1.48],
        [0.292, 1.545],
        [0.225, 1.612],
        [0.13, 1.655],
        [0.085, 1.67],
      ].map(([r, y]) => new THREE.Vector2(r, y - 1.12))
      b.add('red', new THREE.LatheGeometry(profile, 28), M(0, 0, 0, 0, 0, 0, 0.99, 1.03, 0.67))

      // Sculpted pectorals + trapezius shelf.
      for (const sx of [-1, 1]) {
        b.add('red', new THREE.SphereGeometry(0.148, 18, 14), M(sx * 0.126, 0.335, 0.128, 0.08, sx * 0.1, 0, 1.03, 0.72, 0.52))
        b.add('red', new THREE.SphereGeometry(0.122, 16, 12), M(sx * 0.108, 0.515, -0.018, 0, 0, sx * 0.3, 1.16, 0.5, 0.8))
        // abdominal ridge hints under the web pattern
        b.add('red', new THREE.SphereGeometry(0.07, 12, 10), M(sx * 0.065, 0.12, 0.112, 0, 0, 0, 1.0, 0.78, 0.4))
        b.add('red', new THREE.SphereGeometry(0.072, 12, 10), M(sx * 0.065, 0.01, 0.108, 0, 0, 0, 1.0, 0.78, 0.4))
      }
      // Neck with a subtle sternomastoid taper.
      b.add('red', new THREE.CylinderGeometry(0.076, 0.102, 0.17, 16), M(0, 0.558, 0.008))
      b.add('red', new THREE.SphereGeometry(0.09, 14, 10), M(0, 0.53, -0.02, 0, 0, 0, 1.25, 0.5, 0.9))

      // Blue ribcage / lat panels hugging both flanks.
      for (const sx of [-1, 1]) {
        b.add('blue', new THREE.SphereGeometry(0.1, 16, 14), M(sx * 0.268, 0.225, -0.006, 0, 0, sx * 0.04, 0.6, 1.86, 1.42))
        b.add('blue', new THREE.SphereGeometry(0.09, 14, 12), M(sx * 0.281, 0.37, 0.004, 0, 0, sx * 0.05, 0.56, 0.98, 1.14))
        b.add('blue', new THREE.SphereGeometry(0.07, 12, 10), M(sx * 0.225, 0.47, 0.012, 0, 0, sx * 0.2, 0.6, 1.05, 1.12))
      }

      // Spider emblems front & back, large and clean.
      b.add('emblem', new THREE.PlaneGeometry(0.29, 0.29), M(0, 0.335, 0.2185))
      b.add('emblem', new THREE.PlaneGeometry(0.36, 0.36), M(0, 0.35, -0.224, 0, Math.PI, 0))
      b.build(this.upper, this.materials)
    }

    /* ---------------- head ---------------- */
    this.head = new THREE.Group()
    this.head.position.set(0, 0.725, 0.01)
    this.upper.add(this.head)
    {
      const b = new PartBuilder()
      const HX = 0.92
      const HY = 1.075
      const HZ = 0.985
      const R = 0.19
      b.add('red', new THREE.SphereGeometry(R, 32, 24), M(0, 0, 0, 0, 0, 0, HX, HY, HZ))
      // Jaw and cheek planes for a sculpted mask instead of a plain ball.
      b.add('red', new THREE.SphereGeometry(0.128, 18, 14), M(0, -0.096, 0.042, 0.12, 0, 0, 0.86, 0.86, 0.94))
      b.add('red', new THREE.SphereGeometry(0.095, 16, 12), M(0, -0.026, 0.094, -0.05, 0, 0, 1.38, 0.6, 0.55))
      for (const sx of [-1, 1]) {
        b.add('red', new THREE.SphereGeometry(0.06, 12, 10), M(sx * 0.092, -0.06, 0.085, 0, sx * 0.4, 0, 0.85, 1.0, 0.7))
        // temple planes
        b.add('red', new THREE.SphereGeometry(0.055, 12, 10), M(sx * 0.135, 0.03, 0.03, 0, 0, 0, 0.62, 1.12, 0.9))
      }
      b.build(this.head, this.materials)

      const eyeParams = { rx: R * HX, ry: R * HY, rz: R * HZ, yOff: 0.034 }
      const eyeGroup = new THREE.Group()
      this.head.add(eyeGroup)
      const whiteGeos = []
      const blackGeos = []
      for (const sign of [-1, 1]) {
        blackGeos.push(makeConformedEye(sign, 0.017, { ...eyeParams, lift: 0.0026 }))
        whiteGeos.push(makeConformedEye(sign, 0, { ...eyeParams, lift: 0.0054 }))
      }
      const rim = new THREE.Mesh(mergeGeometries(blackGeos), eyeBlack)
      rim.castShadow = false
      rim.frustumCulled = false
      eyeGroup.add(rim)
      const whites = new THREE.Mesh(mergeGeometries(whiteGeos), eyeWhite)
      whites.castShadow = false
      whites.frustumCulled = false
      eyeGroup.add(whites)
    }

    /* ---------------- arms ---------------- */
    const makeArm = (sign) => {
      const pivot = new THREE.Group()
      pivot.position.set(sign * 0.305, 0.39, 0)
      this.upper.add(pivot)
      {
        const b = new PartBuilder()
        // red deltoid cap over a blue upper arm
        b.add('red', new THREE.SphereGeometry(0.107, 18, 14), M(sign * 0.012, 0.012, 0, 0, 0, 0, 1.04, 1.0, 1.04))
        b.add('red', new THREE.SphereGeometry(0.072, 14, 10), M(sign * 0.05, 0.0, 0, 0, 0, sign * -0.2, 0.72, 1.1, 0.98))
        b.add('blue', limb(0.078, 0.345), M(0, 0, 0))
        b.add('blue', new THREE.SphereGeometry(0.088, 16, 12), M(0, -0.145, 0.026, 0, 0, 0, 0.94, 1.3, 0.95))
        b.add('blue', new THREE.SphereGeometry(0.078, 14, 10), M(0, -0.16, -0.028, 0, 0, 0, 0.94, 1.32, 0.9))
        // blue armband seam near the elbow
        b.add('blue', new THREE.CylinderGeometry(0.079, 0.074, 0.04, 14), M(0, -0.29, 0))
        b.build(pivot, this.materials)
      }

      const elbow = new THREE.Group()
      elbow.position.y = -0.335
      pivot.add(elbow)
      {
        const b = new PartBuilder()
        b.add('red', new THREE.SphereGeometry(0.081, 16, 12), M(0, 0, 0))
        // Tapered red forearm with extensor bulge.
        b.add('red', new THREE.CylinderGeometry(0.082, 0.066, 0.285, 16), M(0, -0.162, 0))
        b.add('red', new THREE.SphereGeometry(0.071, 14, 10), M(0, -0.3, 0))
        b.add('red', new THREE.SphereGeometry(0.076, 14, 10), M(0, -0.1, 0.014, 0, 0, 0, 0.94, 1.18, 0.96))
        // Slim web-shooter band + muzzle.
        b.add('metal', new THREE.CylinderGeometry(0.083, 0.085, 0.055, 18), M(0, -0.238, 0))
        b.add('dark', new THREE.CylinderGeometry(0.086, 0.086, 0.016, 18), M(0, -0.238, 0))
        b.add('metal', new THREE.CylinderGeometry(0.019, 0.025, 0.072, 10), M(0, -0.238, 0.086, Math.PI / 2, 0, 0))
        b.add('dark', new THREE.CylinderGeometry(0.011, 0.011, 0.08, 10), M(0, -0.238, 0.088, Math.PI / 2, 0, 0))
        // Glove cuff + fist with knuckle and finger shapes.
        b.add('red', new THREE.CylinderGeometry(0.072, 0.078, 0.06, 14), M(0, -0.325, 0))
        b.add('red', new THREE.SphereGeometry(0.09, 16, 12), M(0, -0.375, 0.008, 0.06, 0, 0, 0.86, 1.0, 0.98))
        // curled fingers on the front of the fist
        for (let f = 0; f < 4; f++) {
          const fx = (-0.054 + f * 0.036) * 1.0
          b.add('red', new THREE.SphereGeometry(0.027, 10, 8), M(fx, -0.418 - (f === 0 || f === 3 ? 0.008 : 0), 0.062, 0.2, 0, 0, 0.86, 1.0, 1.0))
          b.add('red', new THREE.SphereGeometry(0.023, 10, 8), M(fx, -0.448, 0.036, 0.3, 0, 0, 0.86, 0.95, 0.9))
        }
        // thumb tucked across the fingers
        b.add('red', new THREE.SphereGeometry(0.037, 12, 9), M(-sign * 0.068, -0.36, 0.058, 0, 0, 0, 0.8, 1.42, 0.92))
        b.add('red', new THREE.SphereGeometry(0.028, 10, 8), M(-sign * 0.045, -0.405, 0.078, 0.3, 0, 0, 0.9, 1.0, 0.9))
        b.build(elbow, this.materials)
      }

      const hand = new THREE.Object3D()
      hand.position.set(0, -0.375, 0.008)
      elbow.add(hand)
      return { pivot, elbow, hand }
    }
    const armL = makeArm(-1)
    const armR = makeArm(1)
    this.armL = armL.pivot
    this.armR = armR.pivot
    this.elbL = armL.elbow
    this.elbR = armR.elbow
    this.rightHand = armR.hand
    this.leftHand = armL.hand

    /* ---------------- legs ---------------- */
    const makeLeg = (sign) => {
      const pivot = new THREE.Group()
      pivot.position.set(sign * 0.146, 0.95, 0)
      this.body.add(pivot)
      {
        const b = new PartBuilder()
        b.add('blue', new THREE.SphereGeometry(0.118, 16, 12), M(0, 0.005, -0.005, 0, 0, 0, 0.95, 1.0, 1.0))
        b.add('blue', limb(0.104, 0.465), M(0, 0, 0))
        // quad & hamstring forms
        b.add('blue', new THREE.SphereGeometry(0.098, 16, 12), M(0, -0.17, 0.022, 0, 0, 0, 0.95, 1.55, 0.9))
        b.add('blue', new THREE.SphereGeometry(0.088, 14, 10), M(0, -0.18, -0.03, 0, 0, 0, 0.94, 1.46, 0.86))
        // angled blue-to-red seam just above the knee
        b.add('blue', new THREE.CylinderGeometry(0.1, 0.094, 0.045, 16), M(0, -0.375, 0))
        b.build(pivot, this.materials)
      }

      const knee = new THREE.Group()
      knee.position.y = -0.45
      pivot.add(knee)
      {
        const b = new PartBuilder()
        b.add('red', new THREE.SphereGeometry(0.092, 16, 12), M(0, 0, 0.018, 0, 0, 0, 0.94, 0.98, 1.04))
        b.add('red', new THREE.CylinderGeometry(0.086, 0.062, 0.36, 16), M(0, -0.195, 0))
        // calf muscle
        b.add('red', new THREE.SphereGeometry(0.088, 16, 12), M(0, -0.115, -0.028, 0, 0, 0, 0.9, 1.44, 0.94))
        // ribbed ankle cuff
        b.add('red', new THREE.CylinderGeometry(0.101, 0.094, 0.072, 16), M(0, -0.042, 0))
        b.add('red', new THREE.CylinderGeometry(0.071, 0.066, 0.055, 14), M(0, -0.345, 0))
        b.build(knee, this.materials)
      }

      const ankle = new THREE.Group()
      ankle.position.y = -0.405
      knee.add(ankle)
      {
        const b = new PartBuilder()
        b.add('red', new RoundedBoxGeometry(0.16, 0.105, 0.295, 3, 0.05), M(0, -0.024, 0.062))
        b.add('red', new THREE.SphereGeometry(0.08, 16, 12), M(0, -0.024, 0.194, 0, 0, 0, 0.96, 0.64, 0.86))
        // toe cap seam
        b.add('red', new THREE.BoxGeometry(0.14, 0.022, 0.03), M(0, 0.02, 0.15, -0.25, 0, 0))
        // dark rubber sole with tread lip
        b.add('dark', new RoundedBoxGeometry(0.17, 0.034, 0.315, 2, 0.015), M(0, -0.078, 0.062))
        b.add('dark', new THREE.BoxGeometry(0.155, 0.018, 0.045), M(0, -0.082, 0.202))
        b.build(ankle, this.materials)
      }
      return { pivot, knee, ankle, foot: ankle }
    }
    const legL = makeLeg(-1)
    const legR = makeLeg(1)
    this.legL = legL.pivot
    this.legR = legR.pivot
    this.kneeL = legL.knee
    this.kneeR = legR.knee
    this.ankleL = legL.ankle
    this.ankleR = legR.ankle
  }

  getHandWorldPosition(target = new THREE.Vector3()) {
    this.root.updateMatrixWorld(true)
    this.rightHand.getWorldPosition(target)
    return target
  }

  flashDamage() {
    this.damageFlash = 1
  }

  resetPose() {
    for (const k of POSE_KEYS) {
      this.pose[k] = 0
      this.target[k] = 0
    }
  }

  /**
   * state: {
   *   mode, elapsed, speed, vy, runPhase, attackT, bank, climbing, climbPhase,
   *   swingArmX, strikeArmX, dashing, victoryT
   * }
   */
  update(dt, state) {
    this.time += dt
    const t = this.time
    const T = this.target
    for (const k of POSE_KEYS) T[k] = 0
    const mode = state.mode || 'idle'
    const speed = state.speed || 0
    const vy = state.vy || 0
    const runPhase = state.runPhase || 0
    const bank = state.bank || 0
    const clamp = THREE.MathUtils.clamp

    // Landing anticipation / squash: trigger once when coming back to the ground.
    const grounded = state.grounded !== false
    if (!grounded) {
      this.wasAir = true
    } else {
      if (this.wasAir && (this.prevMode === 'air' || this.prevMode === 'swing')) this.landT = 1
      this.wasAir = false
    }
    this.landT = Math.max(0, this.landT - dt * 4.4)
    const land = this.landT > 0 ? Math.sin(this.landT * Math.PI) * this.landT : 0

    if (mode === 'menu') {
      // Title-screen hero pose: weight on the back foot, web-shooter fist raised
      // and ready, free hand relaxed; breathing and a slow confident sway.
      const breathe = Math.sin(t * 1.75)
      const sway = Math.sin(t * 0.52)
      const flex = Math.sin(t * 1.75 + 0.6)
      T.rigX = 0.018
      T.rigY = 0.14 + sway * 0.035
      T.rigZ = -0.022 + sway * 0.018
      T.rigYPos = breathe * 0.013 - 0.024
      T.upperX = 0.026 + breathe * 0.014
      T.upperY = -0.08 - sway * 0.03
      T.headX = -0.035 + Math.sin(t * 0.7) * 0.02
      T.headY = 0.1 + Math.sin(t * 0.45) * 0.085 - T.rigY * 0.7
      T.headZ = 0.025
      // relaxed left arm with a little elbow sway
      T.armLx = 0.12 + breathe * 0.025
      T.armLy = 0.06
      T.armLz = -0.27
      T.elbL = -0.5 + sway * 0.045
      // right arm cocked at chest height, web-shooter aimed forward
      T.armRx = -0.7 + breathe * 0.02
      T.armRy = -0.12
      T.armRz = 0.36
      T.elbR = -1.62 + flex * 0.055
      // wide heroic stance; heel of the back foot slightly lifted
      T.legLx = -0.075 + sway * 0.012
      T.legLy = -0.05
      T.legLz = -0.165 - sway * 0.012
      T.kneeL = 0.17
      T.footL = -0.03 + Math.max(0, sway) * 0.03
      T.legRx = 0.11 - sway * 0.012
      T.legRy = 0.04
      T.legRz = 0.155 - sway * 0.012
      T.kneeR = 0.25 + Math.max(0, -sway) * 0.03
      T.footR = 0.06
    } else if (mode === 'idle') {
      const breathe = Math.sin(t * 1.9)
      const sway = Math.sin(t * 0.55)
      // relaxed heroic stance with a slow weight shift and scanning head
      T.rigX = 0.03
      T.rigY = sway * 0.05
      T.rigZ = sway * 0.028
      T.rigYPos = breathe * 0.012 - 0.015
      T.upperX = 0.03 + breathe * 0.015
      T.upperY = 0.05 - sway * 0.05
      T.headX = -0.03 + Math.sin(t * 0.8) * 0.035
      T.headY = Math.sin(t * 0.42) * 0.34
      T.headZ = -sway * 0.035
      T.armLx = 0.14 + breathe * 0.03
      T.armLz = -0.23
      T.elbL = -0.44
      T.armRx = 0.08 - breathe * 0.03
      T.armRz = 0.25
      T.armRy = -0.18
      T.elbR = -0.56
      T.legLx = -0.04 + sway * 0.02
      T.legLz = -0.105 - sway * 0.02
      T.kneeL = 0.11 + Math.max(0, -sway) * 0.06
      T.footL = 0.03
      T.legRx = 0.05 - sway * 0.02
      T.legRz = 0.115 - sway * 0.02
      T.kneeR = 0.11 + Math.max(0, sway) * 0.06
      T.footR = 0.03
    } else if (mode === 'run') {
      const sprint = speed > 10.5
      const amp = clamp(speed / 8.5, 0.6, sprint ? 1.42 : 1.3)
      const s = Math.sin(runPhase)
      const c = Math.cos(runPhase)
      T.rigX = 0.14 + Math.min(0.16, speed * 0.011) + (sprint ? 0.06 : 0)
      T.rigY = -s * 0.1
      T.rigYPos = Math.abs(s) * 0.065 - 0.03
      T.rigZ = c * 0.045
      T.upperX = 0.05
      T.upperY = s * 0.22
      T.headX = -0.14 - (sprint ? 0.05 : 0)
      T.headY = -s * 0.09 - 0.02
      T.headZ = c * 0.022
      // legs: contralateral stride with heel-strike / toe-off foot roll
      const legLx = -s * 0.98 * amp - 0.08
      const legRx = s * 0.98 * amp - 0.08
      T.legLx = legLx
      T.legRx = legRx
      T.kneeL = 0.18 + Math.pow(Math.max(0, Math.sin(runPhase + 0.9)), 1.15) * 1.35 * amp
      T.kneeR = 0.18 + Math.pow(Math.max(0, Math.sin(runPhase + Math.PI + 0.9)), 1.15) * 1.35 * amp
      T.legLz = -0.035
      T.legRz = 0.035
      T.footL = clamp(legLx * 0.55, -0.34, 0.52)
      T.footR = clamp(legRx * 0.55, -0.34, 0.52)
      // arms pump opposite to the legs
      T.armLx = s * 0.95 * amp + 0.06
      T.armRx = -s * 0.95 * amp + 0.06
      T.armLz = -0.16
      T.armRz = 0.16
      T.armLy = -0.06
      T.armRy = 0.06
      T.elbL = -(1.02 + Math.max(0, s) * 0.48)
      T.elbR = -(1.02 + Math.max(0, -s) * 0.48)
    } else if (mode === 'air') {
      const rising = vy > 2
      const fallingFast = vy < -9
      if (state.dashing) {
        // streamlined dash / dive
        T.rigX = 0.85
        T.rigZ = bank * 1.1
        T.upperX = -0.08
        T.headX = -0.55
        T.armLx = 0.75
        T.armRx = 0.75
        T.armLz = -0.5
        T.armRz = 0.5
        T.elbL = -0.2
        T.elbR = -0.2
        T.legLx = 0.1
        T.legRx = 0.16
        T.kneeL = 0.12
        T.kneeR = 0.22
        T.legLz = -0.05
        T.legRz = 0.05
        T.footL = 0.45
        T.footR = 0.45
      } else if (fallingFast) {
        // angled dive: chest pitched forward, arms swept back, one knee tucked
        const wob = Math.sin(t * 6.2) * 0.045
        T.rigX = 0.52
        T.rigZ = bank * 0.9
        T.rigYPos = 0.04
        T.upperX = -0.12
        T.headX = -0.5
        T.armLx = 0.68 + wob
        T.armRx = 0.68 - wob
        T.armLz = -0.34 + wob * 0.6
        T.armRz = 0.34 + wob * 0.6
        T.armLy = -0.24
        T.armRy = 0.24
        T.elbL = -0.3
        T.elbR = -0.3
        T.legLx = 0.34
        T.legRx = -0.08
        T.legLz = -0.12
        T.legRz = 0.14
        T.kneeL = 1.05
        T.kneeR = 0.36
        T.footL = 0.5
        T.footR = 0.45
      } else {
        // tucked knees on the way up, legs reaching for the landing on the way down
        const reach = clamp(-vy / 10, 0, 1)
        const flail = Math.sin(t * 5.5) * 0.06
        T.rigX = 0.04 + reach * 0.08
        T.rigZ = bank * 0.7
        T.upperY = flail * 0.6
        T.headX = rising ? -0.18 : -0.28
        T.armLx = (rising ? 0.35 : -0.15) + flail
        T.armRx = (rising ? 0.35 : -0.15) - flail
        T.armLz = -1.05 + flail * 0.5
        T.armRz = 1.0 + flail * 0.5
        T.elbL = -0.75
        T.elbR = -0.7
        T.legLx = rising ? -0.75 : -0.5 * (1 - reach * 0.5)
        T.kneeL = rising ? 1.5 : 0.8
        T.legRx = rising ? 0.25 : 0.34
        T.kneeR = rising ? 1.15 : 0.95
        T.legLz = -0.14
        T.legRz = 0.16
        T.footL = 0.35
        T.footR = 0.35
      }
    } else if (mode === 'swing') {
      // pump: +1 on the upswing (tuck), -1 diving forward low (legs extend)
      const pump = clamp(vy / 13, -1, 1)
      const tuck = clamp((pump + 1) / 2, 0, 1)
      const sway = Math.sin(t * 2.6) * 0.05
      T.rigX = 0.24 + (0.5 - pump) * 0.16
      T.rigY = -bank * 0.25
      T.rigZ = bank * 0.95
      T.rigYPos = 0
      T.upperX = 0.04 - pump * 0.08
      T.upperY = -0.1 + bank * 0.4
      T.headX = -0.2 - pump * 0.08
      T.headY = 0.1 - bank * 0.5
      T.headZ = -bank * 0.25
      // right arm tracks the actual web line direction
      T.armRx = state.swingArmX ?? -2.55
      T.armRy = 0.05
      T.armRz = state.swingArmZ ?? 0.12
      T.elbR = -0.08
      // left arm counterbalances the bank
      T.armLx = 0.55 - bank * 0.6 + sway
      T.armLy = 0.1
      T.armLz = -1.12 - bank * 0.5
      T.elbL = -0.55
      // legs tuck high on the rise and sweep forward when diving
      T.legLx = 0.62 - tuck * 1.05 + sway * 0.5
      T.kneeL = 0.42 + tuck * 0.95
      T.legLz = -0.16
      T.footL = 0.25 + tuck * 0.2
      T.legRx = 0.12 - tuck * 0.65 - sway * 0.4
      T.kneeR = 1.05 + tuck * 0.35
      T.legRz = 0.18
      T.footR = 0.35
    } else if (mode === 'wall') {
      const cp = state.climbPhase || t * 4
      const moving = state.climbing ? 1 : 0.25
      const a = Math.sin(cp) * moving
      const b = -a
      // diagonal climbing gait: left arm + right leg, right arm + left leg
      T.rigX = 0.05
      T.rigYPos = Math.sin(t * 2.5) * 0.02
      T.upperY = a * 0.22
      T.headX = -0.32
      T.headY = Math.sin(t * 0.7) * 0.2
      T.armLx = -2.42 + a * 0.75
      T.armRx = -2.42 + b * 0.75
      T.armLz = -0.58
      T.armRz = 0.58
      T.elbL = -0.55 + a * 0.35
      T.elbR = -0.55 + b * 0.35
      T.legLx = -0.5 + b * 0.55
      T.legRx = -0.5 + a * 0.55
      T.legLz = -0.55
      T.legRz = 0.55
      T.kneeL = 1.2 + a * 0.25
      T.kneeR = 1.2 + b * 0.25
      T.footL = 0.35
      T.footR = 0.35
    } else if (mode === 'strike') {
      const u = clamp(state.attackT || 0, 0, 1)
      const thrust = Math.sin(u * Math.PI)
      T.rigX = 0.3 + thrust * 0.15
      T.rigY = -0.15 - thrust * 0.15
      T.rigYPos = 0.05 + thrust * 0.04
      T.upperX = -0.05
      T.upperY = -0.5 - thrust * 0.35
      T.headX = -0.15
      T.headY = 0.34 + thrust * 0.08
      T.armRx = state.strikeArmX ?? -2.0 - thrust * 0.35
      T.armRy = -0.05
      T.armRz = state.strikeArmZ ?? 0.05
      T.elbR = -0.06
      T.armLx = 0.9 + thrust * 0.2
      T.armLy = 0.1
      T.armLz = -0.8
      T.elbL = -0.85
      T.legLx = -0.3 - thrust * 0.15
      T.kneeL = 0.55 + thrust * 0.35
      T.legLz = -0.12
      T.footL = 0.3
      T.legRx = 0.55 + thrust * 0.25
      T.kneeR = 0.7
      T.legRz = 0.12
      T.footR = 0.45
    } else if (mode === 'down') {
      // knocked flat on his back, limbs sprawled
      const settle = Math.sin(t * 1.4) * 0.015
      T.rigX = -1.42
      T.rigYPos = -0.66
      T.rigZ = 0.1
      T.upperX = -0.08
      T.headX = 0.22
      T.headY = 0.35
      T.armLx = 0.25 + settle
      T.armLz = -1.28
      T.elbL = -0.5
      T.armRx = 0.1 - settle
      T.armRz = 1.15
      T.elbR = -0.34
      T.legLx = -0.12
      T.legLz = -0.32
      T.kneeL = 0.38
      T.footL = 0.3
      T.legRx = 0.2
      T.legRz = 0.26
      T.kneeR = 0.16
      T.footR = 0.2
    } else if (mode === 'hurt') {
      T.rigX = -0.16
      T.rigY = -0.2
      T.rigZ = bank * 0.6
      T.upperX = -0.24
      T.upperY = 0.25
      T.headX = 0.28
      T.headY = -0.2
      T.headZ = 0.12
      T.armLx = 0.3
      T.armLz = -1.05
      T.elbL = -0.7
      T.armRx = 0.15
      T.armRz = 1.0
      T.elbR = -0.8
      T.legLx = -0.35
      T.kneeL = 0.55
      T.legLz = -0.14
      T.footL = -0.15
      T.legRx = 0.32
      T.kneeR = 0.5
      T.legRz = 0.16
      T.footR = 0.2
    } else if (mode === 'victory') {
      const vt = state.victoryT ?? 0
      const lift = clamp((vt - 1.05) / 0.55, 0, 1)
      const crouch = 1 - lift
      const breathe = Math.sin(t * 2.2)
      // superhero landing crouch that rises into a raised-fist victory stance
      T.rigX = 0.12 + crouch * 0.4
      T.rigYPos = -0.3 * crouch + breathe * 0.01 * lift
      T.upperX = 0.05 + crouch * 0.3
      T.upperY = 0.15 - crouch * 0.3 + Math.sin(t * 0.8) * 0.06 * lift
      T.headX = -0.15 + crouch * 0.25
      T.headY = -0.12 + Math.sin(t * 0.6) * 0.1
      T.armRx = -2.78 * lift - 0.25 * crouch
      T.armRz = 0.3 * lift + 0.15 * crouch
      T.armRy = 0.1
      T.elbR = -0.2 * lift - 0.5 * crouch
      T.armLx = 0.12 + crouch * 0.5
      T.armLz = -0.36 - crouch * 0.55
      T.elbL = -0.55 - crouch * 0.2
      T.legLx = -0.04 - crouch * 0.9
      T.kneeL = 0.06 + crouch * 1.45
      T.legLz = -0.11 - crouch * 0.12
      T.footL = 0.02 + crouch * 0.25
      T.legRx = 0.06 + crouch * 0.15
      T.kneeR = 0.08 + crouch * 1.15
      T.legRz = 0.12 + crouch * 0.15
      T.footR = 0.02 + crouch * 0.2
    }

    // Landing squash overlay (applied to the target pose only).
    if (land > 0 && mode !== 'down' && mode !== 'wall') {
      T.rigYPos -= land * 0.17
      T.rigX += land * 0.2
      T.upperX += land * 0.16
      T.headX -= land * 0.16
      T.kneeL += land * 0.65
      T.kneeR += land * 0.55
      T.legLx -= land * 0.42
      T.legRx -= land * 0.3
      T.legLz -= land * 0.06
      T.legRz += land * 0.06
      T.footL += land * 0.22
      T.footR += land * 0.22
      T.armLx -= land * 0.25
      T.armRx -= land * 0.25
      T.armLz -= land * 0.28
      T.armRz += land * 0.28
      T.elbL -= land * 0.2
      T.elbR -= land * 0.2
    }

    let rate = 13
    if (mode === 'strike') rate = 26
    else if (mode === 'run') rate = 17
    else if (mode === 'swing' || mode === 'air') rate = 11.5
    else if (mode === 'wall') rate = 14
    else if (mode === 'hurt') rate = 18
    else if (mode === 'victory') rate = 9
    const k = 1 - Math.exp(-rate * dt)
    for (const key of POSE_KEYS) {
      this.pose[key] += (T[key] - this.pose[key]) * k
    }
    const p = this.pose
    // Subtle squash-and-stretch on landing (keeps the feet planted).
    const sy = 1 - land * 0.075
    const sxz = 1 + land * 0.035
    this.rig.scale.set(sxz, sy, sxz)
    this.rig.rotation.set(p.rigX, p.rigY, p.rigZ)
    this.rig.position.y = 0.9 * sy + p.rigYPos
    this.upper.rotation.set(p.upperX, p.upperY, 0)
    this.head.rotation.set(p.headX, p.headY, p.headZ)
    this.armL.rotation.set(p.armLx, p.armLy, p.armLz)
    this.armR.rotation.set(p.armRx, p.armRy, p.armRz)
    this.elbL.rotation.x = p.elbL
    this.elbR.rotation.x = p.elbR
    this.legL.rotation.set(p.legLx, p.legLy, p.legLz)
    this.legR.rotation.set(p.legRx, p.legRy, p.legRz)
    this.kneeL.rotation.x = p.kneeL
    this.kneeR.rotation.x = p.kneeR
    this.ankleL.rotation.x = p.footL
    this.ankleR.rotation.x = p.footR

    // damage flash
    if (this.damageFlash > 0) {
      this.damageFlash = Math.max(0, this.damageFlash - dt * 3.5)
      const f = this.damageFlash
      const m = this.materials
      m.red.emissive.setRGB(0.14 + f * 0.95, 0.008, 0.027)
      m.red.emissiveIntensity = 0.35 + f * 2.2
      m.blue.emissive.setRGB(0.008 + f * 0.6, 0.043, 0.14)
      m.blue.emissiveIntensity = 0.35 + f * 1.3
    }
    this.prevMode = mode
  }
}
