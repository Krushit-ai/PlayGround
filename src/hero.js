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
    const redTex = makeWebFabricTexture('#d51f2f')
    const blueTex = makeSuitBlueTexture()
    const red = new THREE.MeshStandardMaterial({
      map: redTex,
      color: 0xffffff,
      roughness: 0.36,
      metalness: 0.22,
      emissive: 0x3a0409,
      emissiveIntensity: 0.55,
    })
    const blue = new THREE.MeshStandardMaterial({
      map: blueTex,
      color: 0xffffff,
      roughness: 0.38,
      metalness: 0.34,
      emissive: 0x03102e,
      emissiveIntensity: 0.6,
    })
    const dark = new THREE.MeshStandardMaterial({ color: 0x0b0e1a, roughness: 0.42, metalness: 0.55 })
    const metal = new THREE.MeshStandardMaterial({
      color: 0xc3ccdf,
      roughness: 0.22,
      metalness: 0.95,
      emissive: 0x1a2233,
      emissiveIntensity: 0.35,
    })
    const eyeWhite = new THREE.MeshStandardMaterial({
      color: 0xffffff,
      emissive: 0xffffff,
      emissiveIntensity: 1.55,
      roughness: 0.18,
      metalness: 0.05,
      side: THREE.DoubleSide,
    })
    const eyeBlack = new THREE.MeshBasicMaterial({ color: 0x05060a, side: THREE.DoubleSide, toneMapped: false })
    const emblem = new THREE.MeshStandardMaterial({
      map: makeSpiderEmblemTexture('#100a16'),
      transparent: true,
      alphaTest: 0.22,
      roughness: 0.5,
      metalness: 0.1,
      side: THREE.DoubleSide,
    })
    this.materials = { red, blue, dark, metal, eyeWhite, eyeBlack, emblem }

    /* ---------------- pelvis, abdomen & belt ---------------- */
    {
      const b = new PartBuilder()
      b.add('blue', new RoundedBoxGeometry(0.365, 0.22, 0.255, 3, 0.085), M(0, 0.995, 0))
      b.add('blue', new RoundedBoxGeometry(0.33, 0.18, 0.235, 3, 0.08), M(0, 1.075, 0))
      b.add('red', new RoundedBoxGeometry(0.405, 0.058, 0.275, 2, 0.026), M(0, 1.085, 0))
      b.add('dark', new THREE.BoxGeometry(0.085, 0.05, 0.028), M(0, 1.085, 0.147))
      b.add('metal', new THREE.BoxGeometry(0.04, 0.03, 0.02), M(0, 1.085, 0.16))
      b.build(this.body, this.materials)
    }

    /* ---------------- upper body ---------------- */
    this.upper = new THREE.Group()
    this.upper.position.set(0, 1.12, 0)
    this.body.add(this.upper)
    {
      const b = new PartBuilder()
      // sculpted V-taper torso (red) built from a lathe profile, flattened front-to-back
      const profile = [
        [0.12, 1.09],
        [0.185, 1.12],
        [0.225, 1.2],
        [0.272, 1.3],
        [0.315, 1.42],
        [0.325, 1.5],
        [0.29, 1.575],
        [0.205, 1.635],
        [0.105, 1.675],
      ].map(([r, y]) => new THREE.Vector2(r, y - 1.12))
      b.add('red', new THREE.LatheGeometry(profile, 22), M(0, 0, 0, 0, 0, 0, 1.05, 1, 0.68))

      // pecs & traps
      for (const sx of [-1, 1]) {
        b.add('red', new THREE.SphereGeometry(0.15, 16, 12), M(sx * 0.135, 0.295, 0.135, 0, 0, 0, 1.0, 0.72, 0.52))
        b.add('red', new THREE.SphereGeometry(0.13, 14, 10), M(sx * 0.105, 0.5, -0.02, 0, 0, sx * 0.25, 1.15, 0.55, 0.78))
      }
      // neck
      b.add('red', new THREE.CylinderGeometry(0.085, 0.108, 0.16, 14), M(0, 0.55, 0))

      // blue ribcage / lat panels hugging the sides of the red torso
      for (const sx of [-1, 1]) {
        b.add('blue', new THREE.SphereGeometry(0.1, 14, 12), M(sx * 0.288, 0.22, -0.012, 0, 0, 0, 0.58, 1.78, 1.58))
        b.add('blue', new THREE.SphereGeometry(0.09, 12, 10), M(sx * 0.305, 0.34, 0, 0, 0, 0, 0.56, 0.98, 1.24))
      }

      // spider emblems front & back
      b.add('emblem', new THREE.PlaneGeometry(0.29, 0.29), M(0, 0.34, 0.224))
      b.add('emblem', new THREE.PlaneGeometry(0.34, 0.34), M(0, 0.35, -0.231, 0, Math.PI, 0))
      b.build(this.upper, this.materials)
    }

    /* ---------------- head ---------------- */
    this.head = new THREE.Group()
    this.head.position.set(0, 0.72, 0.008)
    this.upper.add(this.head)
    {
      const b = new PartBuilder()
      b.add('red', new THREE.SphereGeometry(0.198, 26, 20), M(0, 0, 0, 0, 0, 0, 0.93, 1.06, 0.99))
      b.add('red', new THREE.SphereGeometry(0.13, 16, 12), M(0, -0.1, 0.044, 0, 0, 0, 0.92, 0.88, 0.95))
      // subtle cheek/brow definition
      b.add('red', new THREE.SphereGeometry(0.1, 14, 10), M(0, -0.02, 0.096, 0, 0, 0, 1.4, 0.62, 0.55))
      b.build(this.head, this.materials)

      const eyeParams = { rx: 0.198 * 0.93, ry: 0.198 * 1.06, rz: 0.198 * 0.99, yOff: 0.036 }
      const eyeGroup = new THREE.Group()
      this.head.add(eyeGroup)
      const whiteGeos = []
      const blackGeos = []
      for (const sign of [-1, 1]) {
        blackGeos.push(
          makeConformedEye(sign, 0.016, { ...eyeParams, lift: 0.0028 }),
        )
        whiteGeos.push(makeConformedEye(sign, 0, { ...eyeParams, lift: 0.0055 }))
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
      pivot.position.set(sign * 0.335, 0.395, 0)
      this.upper.add(pivot)
      {
        const b = new PartBuilder()
        b.add('red', new THREE.SphereGeometry(0.116, 16, 12), M(0, 0.012, 0, 0, 0, 0, 1.06, 0.98, 1.06))
        b.add('blue', limb(0.085, 0.36), M(0, 0, 0))
        b.add('blue', new THREE.SphereGeometry(0.095, 14, 10), M(0, -0.145, 0.028, 0, 0, 0, 0.95, 1.25, 0.95))
        b.add('blue', new THREE.SphereGeometry(0.085, 14, 10), M(0, -0.16, -0.03, 0, 0, 0, 0.95, 1.3, 0.9))
        b.build(pivot, this.materials)
      }

      const elbow = new THREE.Group()
      elbow.position.y = -0.335
      pivot.add(elbow)
      {
        const b = new PartBuilder()
        b.add('red', new THREE.SphereGeometry(0.086, 14, 12), M(0, 0, 0))
        b.add('red', new THREE.CylinderGeometry(0.088, 0.074, 0.29, 14), M(0, -0.165, 0))
        b.add('red', new THREE.SphereGeometry(0.074, 12, 10), M(0, -0.305, 0))
        b.add('red', new THREE.SphereGeometry(0.082, 14, 10), M(0, -0.1, 0.015, 0, 0, 0, 0.95, 1.15, 0.95))
        // slim web-shooter band + muzzle
        b.add('metal', new THREE.CylinderGeometry(0.095, 0.096, 0.052, 16), M(0, -0.235, 0))
        b.add('dark', new THREE.CylinderGeometry(0.097, 0.097, 0.014, 16), M(0, -0.235, 0))
        b.add('metal', new THREE.CylinderGeometry(0.02, 0.026, 0.07, 8), M(0, -0.235, 0.09, Math.PI / 2, 0, 0))
        b.add('dark', new THREE.CylinderGeometry(0.011, 0.011, 0.078, 8), M(0, -0.235, 0.092, Math.PI / 2, 0, 0))
        // glove fist + thumb
        b.add('red', new THREE.SphereGeometry(0.096, 14, 12), M(0, -0.375, 0.008, 0, 0, 0, 0.9, 1.02, 1.0))
        b.add('red', new THREE.SphereGeometry(0.038, 10, 8), M(-sign * 0.062, -0.355, 0.06, 0, 0, 0, 0.85, 1.45, 0.95))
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
      pivot.position.set(sign * 0.152, 0.95, 0)
      this.body.add(pivot)
      {
        const b = new PartBuilder()
        b.add('blue', new THREE.SphereGeometry(0.128, 16, 12), M(0, 0.005, -0.005, 0, 0, 0, 0.96, 1.0, 1.0))
        b.add('blue', limb(0.112, 0.46), M(0, 0, 0))
        b.add('blue', new THREE.SphereGeometry(0.105, 14, 10), M(0, -0.17, 0.022, 0, 0, 0, 0.95, 1.5, 0.9))
        b.add('blue', new THREE.SphereGeometry(0.095, 14, 10), M(0, -0.18, -0.03, 0, 0, 0, 0.95, 1.45, 0.85))
        b.build(pivot, this.materials)
      }

      const knee = new THREE.Group()
      knee.position.y = -0.45
      pivot.add(knee)
      {
        const b = new PartBuilder()
        b.add('red', new THREE.SphereGeometry(0.098, 14, 12), M(0, 0, 0.018, 0, 0, 0, 0.95, 0.98, 1.05))
        b.add('red', new THREE.CylinderGeometry(0.09, 0.066, 0.36, 14), M(0, -0.195, 0))
        b.add('red', new THREE.SphereGeometry(0.09, 14, 10), M(0, -0.115, -0.028, 0, 0, 0, 0.9, 1.4, 0.95))
        b.add('red', new THREE.CylinderGeometry(0.104, 0.098, 0.07, 14), M(0, -0.035, 0))
        b.build(knee, this.materials)
      }

      const ankle = new THREE.Group()
      ankle.position.y = -0.405
      knee.add(ankle)
      {
        const b = new PartBuilder()
        b.add('red', new RoundedBoxGeometry(0.165, 0.105, 0.3, 3, 0.05), M(0, -0.026, 0.062))
        b.add('red', new THREE.SphereGeometry(0.08, 14, 10), M(0, -0.024, 0.194, 0, 0, 0, 0.98, 0.66, 0.82))
        b.add('dark', new RoundedBoxGeometry(0.174, 0.036, 0.32, 2, 0.016), M(0, -0.076, 0.062))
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

    if (mode === 'idle' || mode === 'menu') {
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
    this.rig.rotation.set(p.rigX, p.rigY, p.rigZ)
    this.rig.position.y = 0.9 + p.rigYPos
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
      m.red.emissive.setRGB(0.23 + f * 0.9, 0.016, 0.035)
      m.red.emissiveIntensity = 0.55 + f * 2.2
      m.blue.emissive.setRGB(0.012 + f * 0.6, 0.04, 0.18)
      m.blue.emissiveIntensity = 0.6 + f * 1.3
    }
  }
}
