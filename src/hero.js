import * as THREE from 'three'
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js'
import { makeWebFabricTexture, makeSuitBlueTexture, makeSpiderEmblemTexture } from './textures.js'

const POSE_KEYS = [
  'rigX', 'rigY', 'rigZ', 'rigYPos',
  'upperX', 'upperY', 'headX', 'headY',
  'armLx', 'armLy', 'armLz', 'elbL',
  'armRx', 'armRy', 'armRz', 'elbR',
  'legLx', 'legLy', 'legLz', 'kneeL',
  'legRx', 'legRy', 'legRz', 'kneeR',
]

function makeEyeShape(sign, grow = 0) {
  const s = new THREE.Shape()
  const sx = sign
  const g = grow
  // local eye coords, +X is the outer corner for sign=+1
  s.moveTo((0.021 - g * 0.6) * sx, -0.032)
  s.quadraticCurveTo(0.072 * sx, -0.074 - g, (0.137 + g * 0.7) * sx, -0.022)
  s.quadraticCurveTo((0.174 + g) * sx, 0.03, (0.15 + g * 0.6) * sx, (0.104 + g) * sx * sx)
  s.quadraticCurveTo(0.078 * sx, (0.108 + g * 0.8) * sx * sx, (0.021 - g * 0.6) * sx, -0.032)
  return s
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
        o.castShadow = true
        o.receiveShadow = false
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
      roughness: 0.44,
      metalness: 0.16,
      emissive: 0x43040c,
      emissiveIntensity: 0.5,
    })
    const blue = new THREE.MeshStandardMaterial({
      map: blueTex,
      color: 0xffffff,
      roughness: 0.46,
      metalness: 0.3,
      emissive: 0x061033,
      emissiveIntensity: 0.5,
    })
    const dark = new THREE.MeshStandardMaterial({ color: 0x0b0d16, roughness: 0.5, metalness: 0.35 })
    const metal = new THREE.MeshStandardMaterial({ color: 0x9aa4bf, roughness: 0.3, metalness: 0.85 })
    const eyeWhite = new THREE.MeshStandardMaterial({
      color: 0xffffff,
      emissive: 0xffffff,
      emissiveIntensity: 1.25,
      roughness: 0.22,
      metalness: 0.05,
      side: THREE.DoubleSide,
    })
    const eyeBlack = new THREE.MeshBasicMaterial({ color: 0x05060a, side: THREE.DoubleSide, toneMapped: false })
    this.materials = { red, blue, dark, metal }

    const seg = (radius, total, mat, radial = 12) => {
      const geo = new THREE.CapsuleGeometry(radius, Math.max(0.01, total - radius * 2), 5, radial)
      const m = new THREE.Mesh(geo, mat)
      m.position.y = -total / 2
      return m
    }

    /* pelvis & belt */
    const pelvis = new THREE.Mesh(new RoundedBoxGeometry(0.4, 0.26, 0.27, 3, 0.09), blue)
    pelvis.position.set(0, 0.97, 0)
    this.body.add(pelvis)

    const belt = new THREE.Mesh(new RoundedBoxGeometry(0.455, 0.075, 0.3, 2, 0.03), red)
    belt.position.set(0, 1.085, 0)
    this.body.add(belt)
    const buckle = new THREE.Mesh(new THREE.BoxGeometry(0.1, 0.06, 0.03), dark)
    buckle.position.set(0, 1.085, 0.152)
    this.body.add(buckle)

    /* upper body */
    this.upper = new THREE.Group()
    this.upper.position.set(0, 1.15, 0)
    this.body.add(this.upper)

    const abdomen = new THREE.Mesh(new RoundedBoxGeometry(0.41, 0.24, 0.275, 3, 0.085), blue)
    abdomen.position.set(0, -0.01, 0)
    this.upper.add(abdomen)

    const chest = new THREE.Mesh(new RoundedBoxGeometry(0.58, 0.43, 0.335, 4, 0.105), red)
    chest.position.set(0, 0.275, 0)
    this.upper.add(chest)

    // blue side panels on the ribcage
    for (const sx of [-1, 1]) {
      const panel = new THREE.Mesh(new RoundedBoxGeometry(0.1, 0.38, 0.31, 2, 0.035), blue)
      panel.position.set(sx * 0.255, 0.245, -0.005)
      this.upper.add(panel)
    }

    // emblem front & back
    const emblemTex = makeSpiderEmblemTexture('#0e0a10')
    const emblemMat = new THREE.MeshBasicMaterial({
      map: emblemTex,
      transparent: true,
      alphaTest: 0.18,
      toneMapped: false,
      side: THREE.DoubleSide,
    })
    const emblem = new THREE.Mesh(new THREE.PlaneGeometry(0.29, 0.29), emblemMat)
    emblem.position.set(0, 0.3, 0.171)
    emblem.castShadow = false
    this.upper.add(emblem)
    const emblemBack = new THREE.Mesh(new THREE.PlaneGeometry(0.34, 0.34), emblemMat)
    emblemBack.position.set(0, 0.3, -0.171)
    emblemBack.rotation.y = Math.PI
    emblemBack.castShadow = false
    this.upper.add(emblemBack)

    // neck
    const neck = new THREE.Mesh(new THREE.CylinderGeometry(0.095, 0.12, 0.14, 12), red)
    neck.position.set(0, 0.54, 0)
    this.upper.add(neck)

    /* head */
    this.head = new THREE.Group()
    this.head.position.set(0, 0.69, 0.005)
    this.upper.add(this.head)

    const headGeo = new THREE.SphereGeometry(0.2, 24, 18)
    const head = new THREE.Mesh(headGeo, red)
    head.scale.set(0.93, 1.06, 0.98)
    this.head.add(head)

    // jaw/chin shaping (subtle)
    const jaw = new THREE.Mesh(new THREE.SphereGeometry(0.13, 16, 12), red)
    jaw.position.set(0, -0.105, 0.05)
    jaw.scale.set(0.92, 0.88, 0.95)
    this.head.add(jaw)

    const eyeGroup = new THREE.Group()
    eyeGroup.position.set(0, 0.02, 0.179)
    this.head.add(eyeGroup)
    for (const sign of [-1, 1]) {
      const rimGeo = new THREE.ShapeGeometry(makeEyeShape(sign, 0.013), 10)
      const rim = new THREE.Mesh(rimGeo, eyeBlack)
      rim.position.z = 0.001
      rim.rotation.y = sign * 0.34
      rim.castShadow = false
      eyeGroup.add(rim)
      const whiteGeo = new THREE.ShapeGeometry(makeEyeShape(sign, 0), 10)
      const white = new THREE.Mesh(whiteGeo, eyeWhite)
      white.position.set(0, 0, 0.006)
      white.rotation.y = sign * 0.34
      white.castShadow = false
      eyeGroup.add(white)
    }

    /* arms */
    const makeArm = (sign) => {
      const pivot = new THREE.Group()
      pivot.position.set(sign * 0.345, 0.385, 0)
      this.upper.add(pivot)

      const cap = new THREE.Mesh(new THREE.SphereGeometry(0.118, 14, 12), red)
      cap.scale.set(1.05, 0.95, 1.05)
      pivot.add(cap)

      const upper = seg(0.083, 0.33, blue)
      pivot.add(upper)

      const elbow = new THREE.Group()
      elbow.position.y = -0.33
      pivot.add(elbow)

      const fore = seg(0.08, 0.31, red)
      elbow.add(fore)

      // web shooter band
      const band = new THREE.Mesh(new THREE.CylinderGeometry(0.089, 0.089, 0.055, 12), dark)
      band.position.y = -0.255
      elbow.add(band)
      const bandTrim = new THREE.Mesh(new THREE.CylinderGeometry(0.093, 0.093, 0.016, 12), metal)
      bandTrim.position.y = -0.255
      elbow.add(bandTrim)

      const hand = new THREE.Mesh(new THREE.SphereGeometry(0.096, 14, 12), red)
      hand.position.y = -0.36
      hand.scale.set(0.9, 1.05, 0.98)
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

    /* legs */
    const makeLeg = (sign) => {
      const pivot = new THREE.Group()
      pivot.position.set(sign * 0.16, 0.95, 0)
      this.body.add(pivot)

      const hipCap = new THREE.Mesh(new THREE.SphereGeometry(0.125, 14, 12), blue)
      hipCap.scale.set(0.95, 1.02, 1)
      pivot.add(hipCap)

      const thigh = seg(0.108, 0.45, blue)
      pivot.add(thigh)

      const knee = new THREE.Group()
      knee.position.y = -0.44
      pivot.add(knee)

      const shin = seg(0.086, 0.4, red)
      knee.add(shin)

      const foot = new THREE.Mesh(new RoundedBoxGeometry(0.185, 0.135, 0.37, 3, 0.06), red)
      foot.position.set(0, -0.425, 0.075)
      knee.add(foot)
      const sole = new THREE.Mesh(new RoundedBoxGeometry(0.19, 0.045, 0.38, 2, 0.02), dark)
      sole.position.set(0, -0.482, 0.075)
      knee.add(sole)

      // red boot cuff at top of shin
      const cuff = new THREE.Mesh(new THREE.CylinderGeometry(0.1, 0.095, 0.07, 12), red)
      cuff.position.y = -0.035
      knee.add(cuff)

      return { pivot, knee }
    }
    const legL = makeLeg(-1)
    const legR = makeLeg(1)
    this.legL = legL.pivot
    this.legR = legR.pivot
    this.kneeL = legL.knee
    this.kneeR = legR.knee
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
   * state: { mode, elapsed, speed, runPhase, attackT, bank, climbPhase, lookYaw }
   */
  update(dt, state) {
    this.time += dt
    const t = this.time
    const T = this.target
    for (const k of POSE_KEYS) T[k] = 0
    const mode = state.mode || 'idle'
    const speed = state.speed || 0
    const runPhase = state.runPhase || 0
    const bank = state.bank || 0

    if (mode === 'idle' || mode === 'menu') {
      const breathe = Math.sin(t * 2.1)
      T.rigYPos = breathe * 0.012
      T.upperX = 0.025 + breathe * 0.012
      T.rigX = 0.02
      T.headY = Math.sin(t * 0.55) * 0.28
      T.headX = -0.04 + Math.sin(t * 0.8) * 0.03
      T.armLx = 0.12 + breathe * 0.03
      T.armLz = -0.2
      T.elbL = -0.32
      T.armRx = 0.06 - breathe * 0.03
      T.armRz = 0.24
      T.elbR = -0.48
      T.armRy = -0.15
      T.legLx = -0.03
      T.legLz = -0.07
      T.kneeL = 0.07
      T.legRx = 0.05
      T.legRz = 0.08
      T.kneeR = 0.1
      T.upperY = 0.05
    } else if (mode === 'run') {
      const amp = THREE.MathUtils.clamp(speed / 8.5, 0.55, 1.32)
      const s = Math.sin(runPhase)
      const c = Math.cos(runPhase)
      T.rigX = 0.15 + Math.min(0.15, speed * 0.009)
      T.rigYPos = Math.abs(s) * 0.06
      T.rigZ = c * 0.045
      T.upperY = s * 0.16
      T.upperX = 0.03
      T.headX = -0.12
      T.headY = -s * 0.07
      T.legLx = -s * 0.92 * amp - 0.06
      T.legRx = s * 0.92 * amp - 0.06
      T.kneeL = 0.14 + Math.pow(Math.max(0, Math.sin(runPhase + 0.85)), 1.2) * 1.28 * amp
      T.kneeR = 0.14 + Math.pow(Math.max(0, Math.sin(runPhase + Math.PI + 0.85)), 1.2) * 1.28 * amp
      T.legLz = -0.03
      T.legRz = 0.03
      T.armLx = s * 0.9 * amp + 0.08
      T.armRx = -s * 0.9 * amp + 0.08
      T.armLz = -0.14
      T.armRz = 0.14
      T.elbL = -1.0 - Math.max(0, s) * 0.28
      T.elbR = -1.0 - Math.max(0, -s) * 0.28
      T.armLy = -0.05
      T.armRy = 0.05
    } else if (mode === 'air') {
      const fall = state.vy < -5
      const flail = Math.sin(t * 5.5) * 0.07
      T.rigX = fall ? 0.03 : 0.14
      T.rigZ = bank * 0.6
      T.upperY = flail * 0.7
      T.headX = fall ? -0.26 : -0.12
      T.armLx = -0.28 + flail
      T.armRx = -0.22 - flail
      T.armLz = -1.05 + flail * 0.5
      T.armRz = 1.0 + flail * 0.5
      T.elbL = -0.45
      T.elbR = -0.4
      T.legLx = -0.42
      T.legLz = -0.22
      T.kneeL = 0.95
      T.legRx = 0.22
      T.legRz = 0.3
      T.kneeR = fall ? 0.5 : 0.85
    } else if (mode === 'swing') {
      const sway = Math.sin(t * 3.1) * 0.04
      T.rigX = 0.3
      T.rigZ = bank
      T.rigYPos = 0
      T.upperY = -0.14 + sway
      T.upperX = 0.05
      T.headX = -0.22
      T.headY = 0.16
      T.armRx = -2.72
      T.armRy = 0.05
      T.armRz = 0.13
      T.elbR = -0.06
      T.armLx = 0.62 + sway
      T.armLy = 0
      T.armLz = -1.0
      T.elbL = -0.55
      T.legLx = 0.42 + sway
      T.legLz = -0.13
      T.kneeL = 0.5
      T.legRx = 0.08
      T.legRz = 0.17
      T.kneeR = 1.15
    } else if (mode === 'wall') {
      const climb = Math.sin(state.climbPhase || t * 4) * 0.22
      const moving = state.climbing ? 1 : 0.25
      T.rigX = 0.06
      T.rigYPos = Math.sin(t * 2.5) * 0.02
      T.upperY = climb * 0.3
      T.headX = -0.35
      T.armLx = -2.48 + climb * 0.8 * moving
      T.armRx = -2.48 - climb * 0.8 * moving
      T.armLz = -0.6
      T.armRz = 0.6
      T.elbL = -0.55 + climb * 0.4 * moving
      T.elbR = -0.55 - climb * 0.4 * moving
      T.legLx = -0.52 - climb * 0.6 * moving
      T.legRx = -0.52 + climb * 0.6 * moving
      T.legLz = -0.58
      T.legRz = 0.58
      T.kneeL = 1.25
      T.kneeR = 1.25
    } else if (mode === 'strike') {
      const a = state.attackT || 0
      const thrust = Math.sin(Math.min(1, a) * Math.PI)
      T.rigX = 0.32
      T.rigYPos = 0.03
      T.upperY = -0.55 - thrust * 0.15
      T.headX = -0.15
      T.headY = 0.35
      T.armRx = -1.75 - thrust * 0.55
      T.armRy = 0.15
      T.armRz = 0.1
      T.elbR = -0.08
      T.armLx = 0.85
      T.armLz = -0.72
      T.elbL = -0.8
      T.legLx = -0.25
      T.kneeL = 0.55
      T.legRx = 0.55
      T.kneeR = 0.85
    } else if (mode === 'hurt') {
      T.rigX = -0.22
      T.rigZ = bank
      T.upperX = -0.18
      T.headX = 0.25
      T.armLx = 0.2
      T.armRx = 0.2
      T.armLz = -0.9
      T.armRz = 0.9
      T.elbL = -0.6
      T.elbR = -0.6
      T.legLx = -0.3
      T.legRx = 0.35
      T.kneeL = 0.5
      T.kneeR = 0.6
    } else if (mode === 'victory') {
      T.rigX = -0.06
      T.rigYPos = Math.abs(Math.sin(t * 3.2)) * 0.025
      T.upperX = -0.05
      T.upperY = 0.18
      T.headX = -0.22
      T.headY = -0.15
      T.armRx = -2.85
      T.armRx = -2.85
      T.armRz = 0.28
      T.armRy = 0.1
      T.elbR = -0.25
      T.armLx = 0.1
      T.armLz = -0.32
      T.elbL = -0.55
      T.legLx = -0.05
      T.legLz = -0.09
      T.legRx = 0.05
      T.legRz = 0.1
      T.kneeL = 0.06
      T.kneeR = 0.08
    }

    const rate = mode === 'strike' ? 24 : mode === 'swing' || mode === 'air' ? 11 : 13
    const k = 1 - Math.exp(-rate * dt)
    for (const key of POSE_KEYS) {
      this.pose[key] += (T[key] - this.pose[key]) * k
    }
    const p = this.pose
    this.rig.rotation.set(p.rigX, p.rigY, p.rigZ)
    this.rig.position.y = 0.9 + p.rigYPos
    this.upper.rotation.set(p.upperX, p.upperY, 0)
    this.head.rotation.set(p.headX, p.headY, 0)
    this.armL.rotation.set(p.armLx, p.armLy, p.armLz)
    this.armR.rotation.set(p.armRx, p.armRy, p.armRz)
    this.elbL.rotation.x = p.elbL
    this.elbR.rotation.x = p.elbR
    this.legL.rotation.set(p.legLx, p.legLy, p.legLz)
    this.legR.rotation.set(p.legRx, p.legRy, p.legRz)
    this.kneeL.rotation.x = p.kneeL
    this.kneeR.rotation.x = p.kneeR

    // damage flash
    if (this.damageFlash > 0) {
      this.damageFlash = Math.max(0, this.damageFlash - dt * 3.5)
      const f = this.damageFlash
      this.materials.red.emissive.setRGB(0.26 + f * 0.9, 0.016, 0.05)
      this.materials.red.emissiveIntensity = 0.5 + f * 2.2
      this.materials.blue.emissive.setRGB(0.02 + f * 0.6, 0.06, 0.2)
      this.materials.blue.emissiveIntensity = 0.5 + f * 1.3
    }
  }
}
