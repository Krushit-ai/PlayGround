import * as THREE from 'three'
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js'
import { makeGlowTexture, makeSpiderEmblemTexture } from './textures.js'

const _v1 = new THREE.Vector3()
const _v2 = new THREE.Vector3()
const _v3 = new THREE.Vector3()
const _q1 = new THREE.Quaternion()
const UP = new THREE.Vector3(0, 1, 0)

/** Bake a local transform into a cloned geometry (for merging repeated parts). */
function bakeGeo(geo, px, py, pz, rx, ry, rz, sx, sy, sz) {
  const g = geo.index ? geo.toNonIndexed() : geo.clone()
  const m = new THREE.Matrix4().compose(
    new THREE.Vector3(px, py, pz),
    new THREE.Quaternion().setFromEuler(new THREE.Euler(rx, ry, rz)),
    new THREE.Vector3(sx, sy, sz),
  )
  g.applyMatrix4(m)
  return g
}

function dampAngle(current, target, lambda, dt) {
  const delta = Math.atan2(Math.sin(target - current), Math.cos(target - current))
  return current + delta * (1 - Math.exp(-lambda * dt))
}

function makeGlowSprite(glowTex, color, scale, opacity = 0.7) {
  const mat = new THREE.SpriteMaterial({
    map: glowTex,
    color,
    transparent: true,
    opacity,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
    toneMapped: false,
  })
  const sp = new THREE.Sprite(mat)
  sp.scale.setScalar(scale)
  return sp
}

/* ================================================================== */
/* HIVE                                                                */
/* ================================================================== */

export class Hive {
  constructor(game, data, index) {
    this.game = game
    this.id = index
    this.data = data
    this.roofY = data.y
    this.x = data.x
    this.z = data.z
    this.maxHp = 2
    this.hp = 2
    this.alive = true
    this.destroyed = false
    this.guards = []
    this.hurtFlash = 0
    this.center = new THREE.Vector3(this.x, this.roofY + 3.5, this.z)

    this.glowTex = makeGlowTexture()
    this.group = new THREE.Group()
    this.group.position.copy(this.center)
    game.scene.add(this.group)

    const crystalMat = new THREE.MeshStandardMaterial({
      color: 0x4a2388,
      roughness: 0.16,
      metalness: 0.45,
      emissive: 0xa64bff,
      emissiveIntensity: 2.2,
      flatShading: true,
    })
    const crystalCoreMat = new THREE.MeshBasicMaterial({ color: 0xf1d8ff, toneMapped: false })
    const ringMat = new THREE.MeshStandardMaterial({
      color: 0x34314a,
      roughness: 0.28,
      metalness: 0.8,
      emissive: 0x8c42ff,
      emissiveIntensity: 1.0,
    })
    const shardMat = new THREE.MeshStandardMaterial({
      color: 0x5a239c,
      roughness: 0.18,
      metalness: 0.4,
      emissive: 0xc36bff,
      emissiveIntensity: 2.3,
      flatShading: true,
    })
    this.crystalMat = crystalMat
    this.shardMat = shardMat

    this.corePivot = new THREE.Group()
    this.group.add(this.corePivot)

    this.core = new THREE.Mesh(new THREE.OctahedronGeometry(1.25, 0), crystalMat)
    this.core.scale.set(0.95, 1.5, 0.95)
    this.core.rotation.z = 0.18
    this.core.castShadow = true
    this.corePivot.add(this.core)

    this.inner = new THREE.Mesh(new THREE.OctahedronGeometry(0.52, 0), crystalCoreMat)
    this.inner.scale.set(0.8, 1.5, 0.8)
    this.corePivot.add(this.inner)

    // orbiting shards (baked into a single mesh to keep draw calls low)
    this.shardPivot = new THREE.Group()
    this.group.add(this.shardPivot)
    const shardGeos = []
    const shardBase = new THREE.OctahedronGeometry(0.38, 0)
    for (let k = 0; k < 4; k++) {
      const a = (k / 4) * Math.PI * 2
      shardGeos.push(
        bakeGeo(
          shardBase,
          Math.cos(a) * 2.75,
          Math.sin(a * 2) * 0.75,
          Math.sin(a) * 2.75,
          0,
          0,
          0.3,
          0.65,
          1.35,
          0.65,
        ),
      )
    }
    shardBase.dispose()
    this.shardMesh = new THREE.Mesh(mergeGeometries(shardGeos), shardMat)
    this.shardMesh.castShadow = true
    this.shardPivot.add(this.shardMesh)

    // crystalline crown: faceted obelisks orbiting the heart crystal
    this.crownPivot = new THREE.Group()
    this.group.add(this.crownPivot)
    {
      const darkCrown = []
      const brightCrown = []
      const spikeGeo = new THREE.ConeGeometry(0.3, 1.95, 5)
      for (let k = 0; k < 6; k++) {
        const a = (k / 6) * Math.PI * 2 + 0.25
        const r = 1.18 + (k % 2) * 0.3
        const isBright = k % 2 === 0
        const target = isBright ? brightCrown : darkCrown
        // base crystal (pointing up) and an inverted anchor crystal below
        target.push(
          bakeGeo(spikeGeo, Math.cos(a) * r, 0.25 + (k % 3) * 0.22, Math.sin(a) * r, Math.sin(a) * -0.55, a, Math.cos(a) * 0.55, 0.95 + (k % 2) * 0.25, 0.9 + (k % 3) * 0.18, 0.95),
        )
        target.push(
          bakeGeo(spikeGeo, Math.cos(a) * r * 0.92, -0.95, Math.sin(a) * r * 0.92, Math.PI + Math.sin(a) * -0.35, a, Math.cos(a) * 0.35, 0.72, 0.72, 0.72),
        )
      }
      const crownMesh = new THREE.Mesh(mergeGeometries(darkCrown), crystalMat)
      crownMesh.castShadow = true
      this.crownPivot.add(crownMesh)
      const crownBright = new THREE.Mesh(mergeGeometries(brightCrown), shardMat)
      crownBright.castShadow = true
      this.crownPivot.add(crownBright)
      for (const g of darkCrown) g.dispose()
      for (const g of brightCrown) g.dispose()
      spikeGeo.dispose()
    }

    // rotating ring assembly
    this.ringPivotA = new THREE.Group()
    this.ringPivotA.rotation.z = 0.35
    this.group.add(this.ringPivotA)
    this.ringA = new THREE.Mesh(new THREE.TorusGeometry(2.15, 0.075, 8, 48), ringMat)
    this.ringA.rotation.x = Math.PI / 2
    this.ringPivotA.add(this.ringA)

    this.ringPivotB = new THREE.Group()
    this.ringPivotB.rotation.x = 0.55
    this.ringPivotB.rotation.z = -0.4
    this.group.add(this.ringPivotB)
    this.ringB = new THREE.Mesh(new THREE.TorusGeometry(2.55, 0.05, 8, 48), ringMat)
    this.ringB.rotation.x = Math.PI / 2
    this.ringPivotB.add(this.ringB)

    // shield while guards live
    this.shield = new THREE.Mesh(
      new THREE.IcosahedronGeometry(3.55, 2),
      new THREE.MeshBasicMaterial({
        color: 0xb86bff,
        wireframe: true,
        transparent: true,
        opacity: 0.17,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
        toneMapped: false,
      }),
    )
    this.group.add(this.shield)

    this.glow = makeGlowSprite(this.glowTex, 0xb14dff, 11.5, 0.6)
    this.group.add(this.glow)

    // beacon beam, visible from across the city
    const beamMatOuter = new THREE.MeshBasicMaterial({
      color: 0xa74dff,
      transparent: true,
      opacity: 0.17,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
      side: THREE.DoubleSide,
      toneMapped: false,
    })
    const beamMatInner = new THREE.MeshBasicMaterial({
      color: 0xe8c7ff,
      transparent: true,
      opacity: 0.32,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
      side: THREE.DoubleSide,
      toneMapped: false,
    })
    this.beamOuter = new THREE.Mesh(new THREE.CylinderGeometry(0.42, 1.55, 125, 14, 1, true), beamMatOuter)
    this.beamOuter.position.y = 125 / 2 + 0.6
    this.beamOuter.renderOrder = 2
    this.group.add(this.beamOuter)
    this.beamInner = new THREE.Mesh(new THREE.CylinderGeometry(0.13, 0.5, 125, 10, 1, true), beamMatInner)
    this.beamInner.position.y = 125 / 2 + 0.6
    this.beamInner.renderOrder = 2
    this.group.add(this.beamInner)

    // base on rooftop (kept separately at roof height)
    this.base = new THREE.Group()
    this.base.position.set(this.x, this.roofY, this.z)
    game.scene.add(this.base)
    const pedestal = new THREE.Mesh(
      new THREE.CylinderGeometry(2.7, 3.2, 0.5, 8),
      new THREE.MeshStandardMaterial({ color: 0x171122, roughness: 0.4, metalness: 0.6, emissive: 0x2a0c55, emissiveIntensity: 0.6 }),
    )
    pedestal.position.y = 0.25
    pedestal.castShadow = true
    pedestal.receiveShadow = true
    this.base.add(pedestal)
    const pedestalTop = new THREE.Mesh(
      new THREE.CylinderGeometry(1.6, 2.1, 0.35, 8),
      new THREE.MeshStandardMaterial({ color: 0x2b1648, roughness: 0.35, metalness: 0.5, emissive: 0x6a2cff, emissiveIntensity: 0.8 }),
    )
    pedestalTop.position.y = 0.65
    this.base.add(pedestalTop)
    const rune = new THREE.Mesh(
      new THREE.RingGeometry(3.4, 3.62, 48),
      new THREE.MeshBasicMaterial({
        color: 0xc77dff,
        transparent: true,
        opacity: 0.75,
        side: THREE.DoubleSide,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
        toneMapped: false,
      }),
    )
    rune.rotation.x = -Math.PI / 2
    rune.position.y = 0.06
    this.base.add(rune)
    this.rune = rune
    this.baseGlow = makeGlowSprite(this.glowTex, 0xb14dff, 9, 0.45)
    this.baseGlow.position.y = 1.2
    this.base.add(this.baseGlow)

    this._tmp = new THREE.Vector3()
  }

  get guardsAlive() {
    return this.guards.some((d) => d.alive)
  }

  getTargetPos(out = new THREE.Vector3()) {
    return out.copy(this.center)
  }

  takeDamage(amount = 1) {
    if (!this.alive) return 'dead'
    this.hp -= amount
    this.hurtFlash = 1
    if (this.hp <= 0) {
      this.alive = false
      return 'destroyed'
    }
    return 'hit'
  }

  hide() {
    this.group.visible = false
    this.base.visible = false
  }

  update(dt, elapsed) {
    this.hurtFlash = Math.max(0, this.hurtFlash - dt * 3.2)
    this.center.y = this.roofY + 3.5 + Math.sin(elapsed * 1.7 + this.id) * 0.22
    this.group.position.copy(this.center)
    const zap = this.hurtFlash
    this.crystalMat.emissiveIntensity = 2.0 + zap * 4.5 + Math.sin(elapsed * 5 + this.id) * 0.25
    this.crystalMat.emissive.setHex(zap > 0.25 ? 0xff8cf0 : 0x9a3cff)
    this.shardMat.emissiveIntensity = 2.2 + zap * 3
    this.corePivot.rotation.y += dt * (0.8 + zap * 5)
    this.inner.rotation.y -= dt * 1.8
    this.shardPivot.rotation.y -= dt * 0.75
    this.crownPivot.rotation.y -= dt * (0.34 + zap * 2.2)
    this.crownPivot.position.y = Math.sin(elapsed * 1.3 + this.id) * 0.12
    this.ringPivotA.rotation.y += dt * 0.85
    this.ringPivotB.rotation.y -= dt * 0.6
    if (this.shardMesh) this.shardMesh.position.y = Math.sin(elapsed * 2.2) * 0.35
    const guards = this.guardsAlive
    this.shield.visible = guards
    if (guards) {
      this.shield.rotation.y += dt * 0.35
      this.shield.rotation.x += dt * 0.12
      this.shield.material.opacity = 0.13 + Math.sin(elapsed * 4 + this.id) * 0.045
    }
    const pulse = 0.5 + 0.5 * Math.sin(elapsed * 3 + this.id)
    this.glow.scale.setScalar(11 + pulse * 2.5 + zap * 4)
    this.glow.material.opacity = 0.5 + pulse * 0.15
    this.beamOuter.material.opacity = 0.14 + pulse * 0.06 + zap * 0.15
    this.beamInner.material.opacity = 0.26 + pulse * 0.1 + zap * 0.2
    this.rune.rotation.z += dt * 0.3
    this.baseGlow.material.opacity = 0.35 + pulse * 0.2
  }
}

/* ================================================================== */
/* DRONE                                                               */
/* ================================================================== */

export class Drone {
  constructor(game, hive, index) {
    this.game = game
    this.hive = hive
    this.index = index
    this.alive = true
    this.maxHp = 1
    this.hp = 1
    this.aggro = false
    this.angle = (index / 3) * Math.PI * 2 + hive.id
    this.orbitRadius = 8.5 + index * 1.2
    this.orbitHeight = 1.8 + index * 0.8
    this.dir = index % 2 === 0 ? 1 : -1
    this.shootCd = 1.3 + index * 0.75
    this.charging = 0
    this.flash = 0
    this.bob = index * 2.1
    this.aggroRadius = 9.5 + (index % 2) * 1.5
    this.home = hive.center.clone()
    this.pos = new THREE.Vector3(
      hive.center.x + Math.cos(this.angle) * this.orbitRadius,
      hive.roofY + 3.5 + this.orbitHeight,
      hive.center.z + Math.sin(this.angle) * this.orbitRadius,
    )
    this.center = this.pos.clone()

    this.glowTex = makeGlowTexture()
    this.group = new THREE.Group()
    this.group.position.copy(this.pos)
    game.scene.add(this.group)

    this.bodyMat = new THREE.MeshStandardMaterial({
      color: 0x2c164e,
      roughness: 0.3,
      metalness: 0.5,
      emissive: 0x6c25d8,
      emissiveIntensity: 1.0,
      flatShading: true,
    })
    this.finMat = new THREE.MeshStandardMaterial({
      color: 0x1a0c2c,
      roughness: 0.36,
      metalness: 0.5,
      emissive: 0x531699,
      emissiveIntensity: 0.85,
      flatShading: true,
    })
    const armorMat = new THREE.MeshStandardMaterial({
      color: 0xa595d2,
      roughness: 0.24,
      metalness: 0.78,
      emissive: 0x3e1e82,
      emissiveIntensity: 0.65,
      flatShading: true,
    })
    const frameMat = new THREE.MeshStandardMaterial({ color: 0x1b122c, roughness: 0.36, metalness: 0.72 })
    const body = new THREE.Mesh(new THREE.IcosahedronGeometry(0.82, 1), this.bodyMat)
    body.scale.set(1.0, 0.82, 1.05)
    body.castShadow = true
    this.group.add(body)

    // Layered beetle-like carapace, dorsal crest, side pods and stinger.
    const shell = new THREE.Mesh(new THREE.SphereGeometry(0.9, 16, 10, 0, Math.PI * 2, 0, Math.PI * 0.6), armorMat)
    shell.rotation.x = -0.5
    shell.scale.set(1.02, 0.86, 1.06)
    shell.position.set(0, 0.08, -0.1)
    shell.castShadow = true
    this.group.add(shell)
    const brow = new THREE.Mesh(new THREE.TorusGeometry(0.5, 0.075, 6, 18, Math.PI * 1.15), armorMat)
    brow.rotation.set(Math.PI / 2, 0, -Math.PI * 0.575)
    brow.position.set(0, 0.22, 0.6)
    brow.scale.set(1.25, 0.9, 1)
    this.group.add(brow)
    const dorsalGeos = []
    for (let k = 0; k < 4; k++) {
      dorsalGeos.push(
        bakeGeo(new THREE.ConeGeometry(0.17, 0.86 - k * 0.08, 5), 0, 0.64 - k * 0.03, -0.02 - k * 0.26, -0.75 - k * 0.1, 0, 0, 0.9, 1, 1),
      )
    }
    const dorsal = new THREE.Mesh(mergeGeometries(dorsalGeos), armorMat)
    dorsal.castShadow = true
    this.group.add(dorsal)
    for (const sd of [-1, 1]) {
      const pod = new THREE.Mesh(new THREE.SphereGeometry(0.34, 10, 8), frameMat)
      pod.position.set(sd * 0.86, -0.02, -0.08)
      pod.scale.set(0.62, 0.9, 1.55)
      pod.rotation.y = sd * 0.3
      this.group.add(pod)
      const podGlow = new THREE.Mesh(new THREE.SphereGeometry(0.11, 8, 6), new THREE.MeshBasicMaterial({ color: 0xff6be6, toneMapped: false }))
      podGlow.position.set(sd * 0.84, 0.03, 0.4)
      this.group.add(podGlow)
      // swept antenna fins
      const ant = new THREE.Mesh(new THREE.CylinderGeometry(0.025, 0.045, 0.75, 5), armorMat)
      ant.position.set(sd * 0.34, 0.7, 0.1)
      ant.rotation.set(0.35, 0, sd * -0.55)
      this.group.add(ant)
    }
    const stinger = new THREE.Mesh(new THREE.ConeGeometry(0.2, 0.95, 6), armorMat)
    stinger.position.set(0, -0.06, -1.12)
    stinger.rotation.x = -Math.PI / 2 - 0.16
    this.group.add(stinger)
    // orbital rotor ring
    this.rotor = new THREE.Group()
    const rotorRing = new THREE.Mesh(new THREE.TorusGeometry(1.28, 0.045, 6, 32), frameMat)
    rotorRing.rotation.x = Math.PI / 2
    this.rotor.add(rotorRing)
    for (let k = 0; k < 3; k++) {
      const blade = new THREE.Mesh(new THREE.BoxGeometry(2.52, 0.035, 0.13), armorMat)
      blade.rotation.y = (k / 3) * Math.PI
      this.rotor.add(blade)
    }
    this.rotor.position.z = -0.05
    this.group.add(this.rotor)

    this.finRing = new THREE.Group()
    this.finRing.position.z = -0.15
    this.group.add(this.finRing)
    const finGeos = []
    const finBase = new THREE.OctahedronGeometry(0.52, 0)
    for (let k = 0; k < 4; k++) {
      const a = (k / 4) * Math.PI * 2
      finGeos.push(
        bakeGeo(
          finBase,
          Math.cos(a) * 1.05,
          Math.sin(a) * 1.05,
          0,
          0,
          0,
          a - Math.PI / 2,
          0.38,
          1.25,
          0.22,
        ),
      )
    }
    finBase.dispose()
    const finMesh = new THREE.Mesh(mergeGeometries(finGeos), this.finMat)
    finMesh.castShadow = true
    this.finRing.add(finMesh)

    const eye = new THREE.Mesh(
      new THREE.SphereGeometry(0.27, 14, 12),
      new THREE.MeshBasicMaterial({ color: 0xffd4fb, toneMapped: false }),
    )
    eye.scale.set(1.25, 0.62, 0.5)
    eye.position.set(0, 0.08, 0.74)
    this.group.add(eye)
    this.eye = eye
    // dark faceted eye socket + slit pupil
    const socket = new THREE.Mesh(new THREE.SphereGeometry(0.36, 12, 8), frameMat)
    socket.scale.set(1.32, 0.72, 0.55)
    socket.position.set(0, 0.08, 0.64)
    this.group.add(socket)
    this.pupil = new THREE.Mesh(new THREE.SphereGeometry(0.2, 10, 8), new THREE.MeshBasicMaterial({ color: 0x220a30, toneMapped: false }))
    this.pupil.scale.set(0.3, 1.05, 0.35)
    this.pupil.position.set(0, 0.08, 0.9)
    this.group.add(this.pupil)

    const eyeGlow = makeGlowSprite(this.glowTex, 0xff4fe0, 2.6, 0.8)
    eyeGlow.position.set(0, 0.08, 0.95)
    this.group.add(eyeGlow)
    this.eyeGlow = eyeGlow

    this.glow = makeGlowSprite(this.glowTex, 0xa23bff, 3.6, 0.38)
    this.group.add(this.glow)

    this.vel = new THREE.Vector3()
    this._prevPos = this.pos.clone()
    this._tmp = new THREE.Vector3()
    this._des = new THREE.Vector3()
  }

  getTargetPos(out = new THREE.Vector3()) {
    return out.copy(this.center)
  }

  takeDamage(amount = 1) {
    if (!this.alive) return 'dead'
    this.hp -= amount
    this.flash = 1
    if (this.hp <= 0) {
      this.alive = false
      this.group.visible = false
      return 'destroyed'
    }
    return 'hit'
  }

  fire() {
    const g = this.game
    const player = g.player
    _v1.copy(this.center)
    _v2.copy(player.chestPos).addScaledVector(player.vel, 0.1)
    _v2.sub(_v1).normalize()
    // slight inaccuracy
    _v2.x += (Math.random() - 0.5) * 0.045
    _v2.y += (Math.random() - 0.5) * 0.03
    _v2.z += (Math.random() - 0.5) * 0.045
    _v2.normalize()
    g.projectiles.spawn({
      pos: _v1,
      dir: _v2,
      speed: 20.5,
      damage: 9,
      color: 'drone',
      radius: 0.42,
      life: 4.0,
    })
    this.flash = 1
    if (_v1.distanceToSquared(player.chestPos) < 55 * 55) g.audio.droneShot()
  }

  update(dt, elapsed, player) {
    if (!this.alive) return
    this._prevPos.copy(this.center)
    const hive = this.hive
    const playerChest = player.chestPos
    const distHive = playerChest.distanceTo(hive.center)
    this.aggro = hive.alive && distHive < 50 && !player.dead
    this._des.set(0, 0, 0)

    if (this.aggro) {
      this.angle += dt * 0.62 * this.dir
      const distP = playerChest.distanceTo(this.center)
      const r = this.aggroRadius
      const heightOff = 2.4 + Math.sin(elapsed * 1.7 + this.bob) * 0.8
      this._des.set(
        playerChest.x + Math.cos(this.angle) * r,
        Math.max(player.pos.y + 2.0, playerChest.y + heightOff, 3.5),
        playerChest.z + Math.sin(this.angle) * r,
      )
      // keep the fight anchored around the hive
      const hx = this._des.x - hive.x
      const hz = this._des.z - hive.z
      const hd = Math.hypot(hx, hz)
      if (hd > 44) {
        this._des.x = hive.x + (hx / hd) * 44
        this._des.z = hive.z + (hz / hd) * 44
      }
      const k = 1 - Math.exp(-2.6 * dt)
      this.pos.lerp(this._des, k)

      if (this.charging > 0) {
        this.charging -= dt
        this.eyeGlow.scale.setScalar(3.2 + (0.6 - Math.max(0, this.charging)) * 7)
        if (this.charging <= 0) {
          if (distP < 46) this.fire()
          this.shootCd = 2.5 + Math.random() * 0.9
        }
      } else {
        this.shootCd -= dt
        if (this.shootCd <= 0 && distP < 42) {
          this.charging = 0.48
          this.shootCd = 99
        }
      }
    } else {
      this.charging = 0
      this.angle += dt * 0.45 * this.dir
      const r = this.orbitRadius
      this._des.set(
        hive.center.x + Math.cos(this.angle) * r,
        hive.center.y + this.orbitHeight,
        hive.center.z + Math.sin(this.angle) * r,
      )
      const k = 1 - Math.exp(-1.5 * dt)
      this.pos.lerp(this._des, k)
      if (this.shootCd < 1.0) this.shootCd = 1.0 + Math.random() * 0.8
    }

    this.vel.copy(this.pos).sub(this._prevPos).divideScalar(Math.max(dt, 0.0001))
    const bobY = Math.sin(elapsed * 2.6 + this.bob) * 0.28
    this.group.position.set(this.pos.x, this.pos.y + bobY, this.pos.z)
    this.center.copy(this.group.position)

    // face the player (or travel direction)
    const lookX = this._des.x - this.pos.x
    const lookZ = this._des.z - this.pos.z
    if (this.aggro && playerChest.distanceToSquared(this.pos) < 48 * 48) {
      const dx = playerChest.x - this.pos.x
      const dz = playerChest.z - this.pos.z
      const targetRot = Math.atan2(dx, dz)
      this.group.rotation.y = dampAngle(this.group.rotation.y, targetRot, 5, dt)
      const tiltTarget = THREE.MathUtils.clamp(-dx * 0.008, -0.3, 0.3)
      this.group.rotation.x += (tiltTarget - this.group.rotation.x) * (1 - Math.exp(-4 * dt))
    } else {
      const targetRot = Math.atan2(lookX, lookZ)
      this.group.rotation.y = dampAngle(this.group.rotation.y, targetRot, 2.2, dt)
      this.group.rotation.x += (0 - this.group.rotation.x) * (1 - Math.exp(-3 * dt))
    }

    this.finRing.rotation.z += dt * (1.4 + Math.abs(this.vel.x) * 0.05)
    this.rotor.rotation.y += dt * (3.6 + Math.abs(this.vel.x) * 0.12)
    this.flash = Math.max(0, this.flash - dt * 4)
    this.bodyMat.emissiveIntensity = 1.0 + this.flash * 3
    if (this.charging > 0) {
      this.eyeGlow.material.opacity = 0.9
      this.eye.scale.set(1.25 + (0.48 - this.charging) * 1.3, 0.62 + (0.48 - this.charging) * 0.7, 0.5)
      this.pupil.scale.set(0.3 + (0.48 - this.charging) * 0.5, 1.05, 0.35)
    } else {
      this.eyeGlow.scale.setScalar(2.5 + Math.sin(elapsed * 6 + this.bob) * 0.3)
      this.eyeGlow.material.opacity = 0.75
      this.eye.scale.set(1.25, 0.62, 0.5)
      this.pupil.scale.set(0.3, 1.05, 0.35)
    }
    this.glow.material.opacity = 0.32 + Math.sin(elapsed * 4 + this.bob) * 0.06 + this.flash * 0.3
  }
}

/* ================================================================== */
/* PROJECTILES                                                         */
/* ================================================================== */

export class ProjectileManager {
  constructor(game) {
    this.game = game
    this.list = []
    this.geo = new THREE.OctahedronGeometry(0.4, 0)
    this.glowTex = makeGlowTexture()
    this.mats = {
      drone: new THREE.MeshBasicMaterial({ color: 0xffd2fb, toneMapped: false }),
      boss: new THREE.MeshBasicMaterial({ color: 0xffd9de, toneMapped: false }),
    }
    this.glowMats = {
      drone: { color: 0xff3bd4 },
      boss: { color: 0xff2244 },
    }
  }

  spawn({ pos, dir, speed = 20, damage = 10, color = 'drone', radius = 0.42, life = 4 }) {
    if (this.list.length > 60) return
    const group = new THREE.Group()
    const core = new THREE.Mesh(this.geo, this.mats[color] || this.mats.drone)
    core.scale.set(0.8, 1.15, 0.8)
    group.add(core)
    const ring = new THREE.Mesh(
      new THREE.TorusGeometry(0.58, 0.05, 6, 18),
      this.mats[color] || this.mats.drone,
    )
    ring.rotation.x = Math.PI / 2
    group.add(ring)
    const glow = makeGlowSprite(this.glowTex, this.glowMats[color]?.color || 0xff3bd4, 2.8, 0.85)
    group.add(glow)
    group.position.copy(pos)
    const p = {
      group,
      core,
      ring,
      glow,
      vel: dir.clone().multiplyScalar(speed),
      damage,
      color,
      radius,
      life,
      age: 0,
      trailCd: 0,
    }
    this.list.push(p)
    this.game.scene.add(group)
  }

  clear(explode = false) {
    for (const p of this.list) {
      if (explode) this.game.particles.emit(p.group.position, p.color === 'boss' ? 0xff3355 : 0xff5be0, 6, { speed: 5, life: 0.35, gravity: 2 })
      this.game.scene.remove(p.group)
    }
    this.list.length = 0
  }

  update(dt) {
    const g = this.game
    const player = g.player
    const chest = player.chestPos
    for (let i = this.list.length - 1; i >= 0; i--) {
      const p = this.list[i]
      p.life -= dt
      p.age += dt
      p.group.position.addScaledVector(p.vel, dt)
      p.core.rotation.y += dt * 7
      p.core.rotation.x += dt * 5
      p.ring.rotation.z += dt * 4
      const pul = 2.6 + Math.sin(p.age * 24) * 0.4
      p.glow.scale.setScalar(pul)
      p.trailCd -= dt
      if (p.trailCd <= 0) {
        p.trailCd = 0.035
        g.particles.emit(p.group.position, p.color === 'boss' ? 0xff3b55 : 0xe95bff, 1, {
          speed: 1.2,
          life: 0.32,
          gravity: 0,
          drag: 0.6,
          radius: 0.18,
        })
      }

      let remove = false
      let hitPlayer = false
      const pos = p.group.position
      if (p.life <= 0) remove = true
      // ground / world
      if (!remove) {
        if (pos.y < 0.15) {
          remove = true
        } else {
          const b = g.hitWorldPoint(pos, 0.15)
          if (b) remove = true
        }
      }
      // player
      if (!remove) {
        const dx = pos.x - chest.x
        const dy = pos.y - chest.y
        const dz = pos.z - chest.z
        const rr = 0.82 + p.radius
        if (dx * dx + dy * dy + dz * dz < rr * rr) {
          remove = true
          hitPlayer = true
        }
      }

      if (remove) {
        const color = p.color === 'boss' ? 0xff3b55 : 0xe95bff
        g.particles.emit(pos, color, 7, { speed: 4.5, life: 0.35, gravity: 4, radius: 0.25 })
        if (hitPlayer) g.damagePlayer(p.damage, pos, 'projectile')
        g.scene.remove(p.group)
        this.list.splice(i, 1)
      }
    }
  }
}

/* ================================================================== */
/* BOSS — CARNAGE TITAN                                                */
/* ================================================================== */

export class Boss {
  constructor(game) {
    this.game = game
    this.maxHp = 12
    this.hp = 12
    this.alive = false
    this.dying = false
    this.deathT = 0
    this.spawned = false
    this.spawnT = 0
    this.attackCd = 2.2
    this.charging = 0
    this.swipeCd = 2.0
    this.hurtFlash = 0
    this.yaw = Math.PI
    this.particlesCd = 0
    this.phase2 = false
    this.center = new THREE.Vector3(0, 3.9, 0)
    this.glowTex = makeGlowTexture()

    this.group = new THREE.Group()
    this.group.position.set(0, 0, 0)
    this.group.visible = false
    game.scene.add(this.group)
    this._build()
    this.rig.position.y = -8
  }

  _build() {
    const symbiote = new THREE.MeshStandardMaterial({
      color: 0x180b15,
      roughness: 0.3,
      metalness: 0.34,
      emissive: 0x460816,
      emissiveIntensity: 0.6,
      flatShading: true,
    })
    const symbioteRed = new THREE.MeshStandardMaterial({
      color: 0x5c0c22,
      roughness: 0.26,
      metalness: 0.28,
      emissive: 0xc91436,
      emissiveIntensity: 0.95,
      flatShading: true,
    })
    const tendrilMat = new THREE.MeshStandardMaterial({
      color: 0x2a0714,
      roughness: 0.28,
      metalness: 0.3,
      emissive: 0x8e0b27,
      emissiveIntensity: 0.8,
      flatShading: true,
    })
    const crystalMat = new THREE.MeshStandardMaterial({
      color: 0xff4666,
      roughness: 0.14,
      metalness: 0.22,
      emissive: 0xff2148,
      emissiveIntensity: 2.5,
      flatShading: true,
    })
    const eyeMat = new THREE.MeshBasicMaterial({ color: 0xffeef2, toneMapped: false })
    const mouthMat = new THREE.MeshBasicMaterial({ color: 0x3a020c, toneMapped: false })
    const teethMat = new THREE.MeshStandardMaterial({
      color: 0xffe9df,
      roughness: 0.3,
      metalness: 0.1,
      emissive: 0xff8f9f,
      emissiveIntensity: 0.55,
      flatShading: true,
    })
    this.mats = { symbiote, symbioteRed, tendrilMat, crystalMat, eyeMat, mouthMat }

    this.rig = new THREE.Group()
    this.group.add(this.rig)

    const add = (mesh, parent = this.rig) => {
      mesh.castShadow = true
      parent.add(mesh)
      return mesh
    }

    /* legs */
    for (const s of [-1, 1]) {
      const thigh = new THREE.Mesh(new THREE.CapsuleGeometry(0.58, 1.55, 5, 10), symbiote)
      thigh.position.set(s * 0.98, 1.55, 0)
      thigh.rotation.z = s * 0.08
      add(thigh)
      const shin = new THREE.Mesh(new THREE.CapsuleGeometry(0.48, 1.05, 5, 10), symbioteRed)
      shin.position.set(s * 1.15, 0.55, 0.18)
      shin.rotation.x = -0.12
      add(shin)
      const foot = new THREE.Mesh(new THREE.SphereGeometry(0.66, 12, 10), symbiote)
      foot.scale.set(1.05, 0.55, 1.45)
      foot.position.set(s * 1.15, 0.25, 0.62)
      add(foot)
      for (let t = -1; t <= 1; t++) {
        const toe = new THREE.Mesh(new THREE.ConeGeometry(0.17, 0.82, 6), teethMat)
        toe.position.set(s * 1.15 + t * 0.38, 0.18, 1.45 + (t === 0 ? 0.16 : 0))
        toe.rotation.x = Math.PI / 2 + 0.15
        add(toe)
      }
    }

    /* hips & torso */
    const hips = new THREE.Mesh(new THREE.SphereGeometry(1.3, 16, 12), symbiote)
    hips.scale.set(1.15, 0.72, 0.95)
    hips.position.y = 2.45
    add(hips)

    const torso = new THREE.Mesh(new THREE.IcosahedronGeometry(1.68, 1), symbiote)
    torso.scale.set(1.22, 1.16, 0.95)
    torso.position.set(0, 4.0, 0)
    add(torso)

    // jagged chest plates
    for (const s of [-1, 1]) {
      const plate = new THREE.Mesh(new THREE.OctahedronGeometry(0.78, 0), symbioteRed)
      plate.position.set(s * 0.82, 4.28, 1.25)
      plate.scale.set(0.85, 1.15, 0.35)
      plate.rotation.z = s * 0.45
      add(plate)
    }

    const emblemTex = makeSpiderEmblemTexture('#ff4d6d')
    const emblem = new THREE.Mesh(
      new THREE.PlaneGeometry(1.45, 1.45),
      new THREE.MeshBasicMaterial({
        map: emblemTex,
        transparent: true,
        alphaTest: 0.18,
        toneMapped: false,
        side: THREE.DoubleSide,
        depthWrite: false,
      }),
    )
    emblem.position.set(0, 4.2, 1.68)
    emblem.castShadow = false
    this.rig.add(emblem)

    // Exposed burning core in the sternum + jagged crystal growths.
    this.chestCore = new THREE.Mesh(new THREE.OctahedronGeometry(0.36, 0), crystalMat)
    this.chestCore.position.set(0, 4.18, 1.88)
    this.chestCore.scale.set(0.86, 1.45, 0.55)
    this.rig.add(this.chestCore)
    const growthGeos = []
    const growthGeo = new THREE.OctahedronGeometry(0.34, 0)
    const growAt = (x, y, z, rx, ry, rz, sx, sy, sz) => growthGeos.push(bakeGeo(growthGeo, x, y, z, rx, ry, rz, sx, sy, sz))
    // spine ridge running down the back
    for (let k = 0; k < 6; k++) {
      const y = 5.25 - k * 0.46
      growAt((k % 2 === 0 ? 1 : -1) * 0.16, y, -1.42 + Math.abs(k - 2.5) * 0.13, -0.65 - k * 0.05, 0, (k - 2.5) * -0.24, 0.7, 1.5, 0.7)
    }
    // flank ribs / shards
    for (const sd of [-1, 1]) {
      growAt(sd * 1.68, 4.55, 0.5, 0, 0, sd * 0.95, 0.5, 1.15, 0.6)
      growAt(sd * 1.74, 4.06, 0.42, 0, 0, sd * 1.1, 0.55, 1.1, 0.6)
      growAt(sd * 1.2, 5.3, 0.05, -0.2, 0, sd * 0.62, 0.72, 1.35, 0.72)
      growAt(sd * 2.28, 5.34, -0.1, 0, 0, sd * 0.75, 0.62, 1.4, 0.62)
      growAt(sd * 1.6, 2.55, 0.36, 0, 0, sd * 1.15, 0.5, 1.0, 0.5)
    }
    growthGeo.dispose()
    const growthMesh = new THREE.Mesh(mergeGeometries(growthGeos), crystalMat)
    for (const g of growthGeos) g.dispose()
    growthMesh.castShadow = true
    this.rig.add(growthMesh)

    /* shoulders and arms */
    this.armPivots = []
    for (const s of [-1, 1]) {
      const shoulder = new THREE.Mesh(new THREE.IcosahedronGeometry(0.95, 1), symbiote)
      shoulder.position.set(s * 2.05, 4.72, 0)
      shoulder.scale.set(1.05, 0.95, 0.95)
      add(shoulder)
      // shoulder spikes
      for (let k = 0; k < 3; k++) {
        const sp = new THREE.Mesh(new THREE.ConeGeometry(0.24, 1.05, 6), symbioteRed)
        sp.position.set(s * (2.25 + k * 0.2), 5.45 - k * 0.1, -0.25 + k * 0.35)
        sp.rotation.z = -s * (0.5 + k * 0.28)
        sp.rotation.x = -0.15
        add(sp)
      }
      const pivot = new THREE.Group()
      pivot.position.set(s * 2.15, 4.65, 0)
      this.rig.add(pivot)
      this.armPivots.push(pivot)

      const upper = new THREE.Mesh(new THREE.CapsuleGeometry(0.54, 1.65, 5, 10), symbiote)
      upper.position.set(s * 0.28, -0.98, 0.1)
      upper.rotation.z = s * 0.18
      upper.rotation.x = -0.14
      upper.castShadow = true
      pivot.add(upper)

      const elbow = new THREE.Mesh(new THREE.SphereGeometry(0.58, 12, 10), symbioteRed)
      elbow.position.set(s * 0.55, -2.02, 0.3)
      elbow.castShadow = true
      pivot.add(elbow)

      const fore = new THREE.Mesh(new THREE.CapsuleGeometry(0.46, 1.65, 5, 10), symbiote)
      fore.position.set(s * 0.38, -2.98, 0.66)
      fore.rotation.x = -0.24
      fore.rotation.z = -s * 0.08
      fore.castShadow = true
      pivot.add(fore)

      const hand = new THREE.Mesh(new THREE.SphereGeometry(0.68, 12, 10), symbioteRed)
      hand.position.set(s * 0.3, -4.02, 1.06)
      hand.scale.set(1.05, 0.8, 1.25)
      hand.castShadow = true
      pivot.add(hand)

      for (let c = 0; c < 4; c++) {
        const claw = new THREE.Mesh(new THREE.ConeGeometry(0.17, 1.05, 6), teethMat)
        claw.position.set(s * 0.3 + (c - 1.5) * 0.3, -4.18, 1.65 + (c % 2) * 0.12)
        claw.rotation.x = Math.PI / 2 + 0.25
        claw.rotation.z = (c - 1.5) * -0.1
        claw.castShadow = true
        pivot.add(claw)
      }
    }

    /* neck & head */
    const neck = new THREE.Mesh(new THREE.CylinderGeometry(0.62, 0.82, 0.7, 12), symbiote)
    neck.position.set(0, 5.35, 0.18)
    add(neck)

    this.head = new THREE.Group()
    this.head.position.set(0, 6.05, 0.38)
    this.rig.add(this.head)
    const skull = new THREE.Mesh(new THREE.IcosahedronGeometry(0.86, 1), symbiote)
    skull.scale.set(1.0, 0.92, 1.18)
    skull.castShadow = true
    this.head.add(skull)
    // brow
    const brow = new THREE.Mesh(new THREE.BoxGeometry(1.55, 0.26, 0.5), symbiote)
    brow.position.set(0, 0.36, 0.62)
    brow.rotation.x = -0.25
    this.head.add(brow)
    this.eyeGlows = []
    for (const s of [-1, 1]) {
      const eye = new THREE.Mesh(new THREE.SphereGeometry(0.25, 12, 10), eyeMat)
      eye.position.set(s * 0.38, 0.12, 0.86)
      eye.scale.set(1.55, 0.52, 0.35)
      eye.rotation.z = -s * 0.42
      eye.rotation.y = s * 0.2
      this.head.add(eye)
      const gl = makeGlowSprite(this.glowTex, 0xff3355, 2.8, 0.75)
      gl.position.set(s * 0.42, 0.12, 1.0)
      this.head.add(gl)
      this.eyeGlows.push(gl)
    }
    // mouth & teeth
    const mouth = new THREE.Mesh(new THREE.SphereGeometry(0.58, 14, 10), mouthMat)
    mouth.scale.set(1.35, 0.46, 0.36)
    mouth.position.set(0, -0.38, 0.84)
    this.head.add(mouth)
    for (let k = 0; k < 7; k++) {
      const x = (k - 3) * 0.2
      const top = new THREE.Mesh(new THREE.ConeGeometry(0.075, 0.26 + (k % 2) * 0.08, 4), teethMat)
      top.position.set(x, -0.28, 1.08)
      top.rotation.x = Math.PI
      this.head.add(top)
      const bottom = new THREE.Mesh(new THREE.ConeGeometry(0.065, 0.24 + ((k + 1) % 2) * 0.07, 4), teethMat)
      bottom.position.set(x + 0.08, -0.5, 1.08)
      this.head.add(bottom)
    }
    for (const s of [-1, 1]) {
      const fang = new THREE.Mesh(new THREE.ConeGeometry(0.11, 0.52, 5), teethMat)
      fang.position.set(s * 0.6, -0.42, 1.0)
      fang.rotation.x = Math.PI
      fang.rotation.z = s * 0.15
      this.head.add(fang)
    }
    // head crest spikes
    for (let k = 0; k < 4; k++) {
      const crest = new THREE.Mesh(new THREE.ConeGeometry(0.16, 0.8 + k * 0.1, 5), symbioteRed)
      crest.position.set((k - 1.5) * 0.32, 0.72, -0.25 - k * 0.12)
      crest.rotation.x = -0.75
      this.head.add(crest)
    }

    /* back tendrils */
    this.tendrils = []
    for (let i = 0; i < 5; i++) {
      const base = new THREE.Group()
      base.position.set(-1.35 + i * 0.68, 4.55 + Math.sin(i * 1.4) * 0.35, -1.25)
      this.rig.add(base)
      const chain = []
      let parent = base
      let radius = 0.34 - Math.abs(i - 2) * 0.035
      let segLen = 1.55
      for (let j = 0; j < 5; j++) {
        const joint = j === 0 ? parent : new THREE.Group()
        if (j > 0) {
          joint.position.y = segLen
          parent.add(joint)
        }
        const geo = new THREE.CapsuleGeometry(radius, segLen - radius * 2, 4, 7)
        const mesh = new THREE.Mesh(geo, tendrilMat)
        mesh.position.y = segLen / 2
        mesh.castShadow = true
        joint.add(mesh)
        chain.push(joint)
        parent = joint
        radius *= 0.8
        segLen *= 0.88
      }
      base.rotation.order = 'YXZ'
      this.tendrils.push({ base, chain, index: i, baseZ: (i - 2) * 0.24 })
      base.rotation.x = -1.05
      base.rotation.z = (i - 2) * 0.24
    }

    this.chestGlow = makeGlowSprite(this.glowTex, 0xff2a4d, 6.5, 0.38)
    this.chestGlow.position.set(0, 4.25, 1.85)
    this.rig.add(this.chestGlow)

    this.light = new THREE.PointLight(0xff2f55, 65, 34, 2)
    this.light.position.set(0, 4.4, 2.2)
    this.rig.add(this.light)

    this._tmp = new THREE.Vector3()
    this._origin = new THREE.Vector3()
    this._dir = new THREE.Vector3()
  }

  spawn() {
    this.alive = true
    this.dying = false
    this.spawned = true
    this.spawnT = 0
    this.hp = this.maxHp
    this.attackCd = 2.6
    this.swipeCd = 2.4
    this.charging = 0
    this.phase2 = false
    this.rig.position.y = -8
    this.group.visible = true
    this.group.scale.setScalar(1)
    this.group.rotation.set(0, Math.PI, 0)
    this.yaw = Math.PI
    this.group.position.set(0, 0, 0)
    this.center.set(0, 3.9, 0)
  }

  getTargetPos(out = new THREE.Vector3()) {
    return out.copy(this.center)
  }

  takeDamage(amount = 1) {
    if (!this.alive) return 'dead'
    this.hp -= amount
    this.hurtFlash = 1
    if (this.hp <= 0) {
      this.alive = false
      this.dying = true
      this.deathT = 0
      return 'destroyed'
    }
    if (!this.phase2 && this.hp <= this.maxHp / 2) {
      this.phase2 = true
      this.attackCd = Math.min(this.attackCd, 0.9)
      return 'enrage'
    }
    return 'hit'
  }

  fireVolley(player) {
    const g = this.game
    const count = this.phase2 ? 5 : 3
    const spread = this.phase2 ? 0.52 : 0.38
    // muzzle world position
    _v1.set(0, 5.75, 1.0).applyAxisAngle(UP, this.yaw).add(this.group.position)
    _v2.copy(player.vel).multiplyScalar(0.08)
    _v2.add(player.chestPos).sub(_v1)
    const baseAngle = Math.atan2(_v2.x, _v2.z)
    const yDist = Math.hypot(_v2.x, _v2.z)
    const aimY = _v2.y
    for (let i = 0; i < count; i++) {
      const off = count === 1 ? 0 : (i / (count - 1) - 0.5) * 2 * spread
      const ang = baseAngle + off
      const speed = 20 + (this.phase2 ? 3.5 : 0)
      // Fan the volley horizontally; the centre shot flies straight at the
      // predicted chest position, outer shots keep a small vertical stagger.
      _v3.set(Math.sin(ang) * yDist, aimY + (i - (count - 1) / 2) * 0.32, Math.cos(ang) * yDist).normalize()
      g.projectiles.spawn({
        pos: _v1,
        dir: _v3,
        speed,
        damage: 12,
        color: 'boss',
        radius: 0.55,
        life: 5.0,
      })
    }
    this.hurtFlash = Math.max(this.hurtFlash, 0.5)
    this.charging = 0
    this.attackCd = this.phase2 ? 1.5 : 2.05
    g.audio.bossShot()
    g.particles.emit(_v1, 0xff3b55, 10, { speed: 7, life: 0.4, gravity: 2, radius: 0.4 })
  }

  update(dt, elapsed, player) {
    if (this.dying) {
      this.deathT += dt
      const d = this.deathT
      this.rig.rotation.z = Math.sin(d * 22) * 0.13 * Math.max(0, 1 - d * 0.5)
      this.rig.rotation.x = -0.35 * Math.min(1, d * 0.8)
      this.rig.position.y = -Math.pow(Math.min(1, d / 1.2), 2) * 4.5
      this.group.scale.setScalar(Math.max(0.2, 1 - d * 0.3))
      const c = 0xff2a4d
      this.particlesCd -= dt
      if (this.particlesCd <= 0 && d < 1.25) {
        this.particlesCd = 0.05
        _v1.set((Math.random() - 0.5) * 4, 1 + Math.random() * 5, (Math.random() - 0.5) * 4).add(this.group.position)
        this.game.particles.emit(_v1, Math.random() > 0.5 ? c : 0x13060f, 10, { speed: 11, life: 0.8, gravity: 6, radius: 0.5 })
      }
      if (d > 1.6) this.group.visible = false
      return
    }
    if (!this.alive) return

    this.spawnT += dt
    const rising = THREE.MathUtils.clamp(this.spawnT / 1.25, 0, 1)
    const riseEase = 1 - Math.pow(1 - rising, 3)
    this.rig.position.y = -8 * (1 - riseEase) + Math.sin(elapsed * 2.1) * 0.1
    this.rig.rotation.x = -0.05 + Math.sin(elapsed * 1.4) * 0.02
    this.rig.rotation.z = Math.sin(elapsed * 1.1) * 0.025

    // face the player
    const dx = player.pos.x - this.group.position.x
    const dz = player.pos.z - this.group.position.z
    const distH = Math.hypot(dx, dz)
    const targetYaw = Math.atan2(dx, dz)
    this.yaw = dampAngle(this.yaw, targetYaw, 2.6, dt)
    this.group.rotation.y = this.yaw

    if (rising >= 1) {
      // shuffle toward player while near the ground, otherwise guard the plaza center
      const speed = this.phase2 ? 5.0 : 3.9
      if (player.pos.y < 14 && distH > 5.6) {
        const nx = this.group.position.x + (dx / Math.max(distH, 0.001)) * speed * dt
        const nz = this.group.position.z + (dz / Math.max(distH, 0.001)) * speed * dt
        if (Math.hypot(nx, nz) < 11.5) {
          this.group.position.x = nx
          this.group.position.z = nz
        }
      } else if (distH > 5) {
        this.group.position.x -= (dx / distH) * speed * 0.5 * dt
        this.group.position.z -= (dz / distH) * speed * 0.5 * dt
        const r = Math.hypot(this.group.position.x, this.group.position.z)
        if (r > 10) {
          this.group.position.x *= 10 / r
          this.group.position.z *= 10 / r
        }
      }

      // ranged attack
      if (this.charging > 0) {
        this.charging -= dt
        const c = 1 - Math.max(0, this.charging) / 0.7
        for (const g of this.eyeGlows) g.scale.setScalar(2.6 + c * 3.2 + Math.sin(elapsed * 30) * 0.3)
        this.chestGlow.scale.setScalar(6.5 + c * 4)
        this.chestCore.scale.set(0.86 + c * 0.26, 1.45 + c * 0.4, 0.55 + c * 0.18)
        if (this.charging <= 0) this.fireVolley(player)
      } else {
        this.attackCd -= dt
        if (this.attackCd <= 0) {
          this.charging = this.phase2 ? 0.58 : 0.72
        }
      }

      // close-range claw swipe
      this.swipeCd -= dt
      const verticalReach = player.pos.y < this.group.position.y + 6.5
      if (this.swipeCd <= 0 && distH < 6.6 && verticalReach) {
        this.swipeCd = this.phase2 ? 1.6 : 2.2
        this.swipeAnim = 1
        const away = _v1.set(player.pos.x - this.group.position.x, 0, player.pos.z - this.group.position.z).normalize()
        this.game.damagePlayer(14, this.center, 'swipe', away)
      }
    }

    // swipe animation
    if (this.swipeAnim > 0) this.swipeAnim = Math.max(0, this.swipeAnim - dt * 3.2)
    const sw = Math.sin(this.swipeAnim * Math.PI)
    const sway = Math.sin(elapsed * 1.8)
    if (this.armPivots[0]) {
      this.armPivots[0].rotation.x = -0.25 + sway * 0.08 - sw * 1.7
      this.armPivots[0].rotation.z = 0.08 + sw * 0.35
      this.armPivots[1].rotation.x = -0.25 - sway * 0.08 - sw * 0.4
      this.armPivots[1].rotation.z = -0.08
    }

    // tendrils undulate
    for (const t of this.tendrils) {
      const i = t.index
      t.base.rotation.x = -1.05 + Math.sin(elapsed * 1.6 + i * 1.1) * 0.28
      t.base.rotation.z = t.baseZ + Math.sin(elapsed * 1.9 + i * 0.7) * 0.3
      for (let j = 1; j < t.chain.length; j++) {
        t.chain[j].rotation.x = Math.sin(elapsed * 2.7 + i * 1.2 + j * 0.9) * 0.42 + 0.22
        t.chain[j].rotation.z = Math.sin(elapsed * 2.1 + i * 0.8 + j * 0.6) * 0.28
      }
    }

    this.hurtFlash = Math.max(0, this.hurtFlash - dt * 3.4)
    const f = this.hurtFlash
    symbioteEmissive(this, f)
    this.eyeGlows.forEach((g) => {
      if (this.charging <= 0) g.scale.setScalar(2.7 + Math.sin(elapsed * 7) * 0.25 + f * 1.5)
      g.material.opacity = 0.72
    })
    if (this.charging <= 0) {
      this.chestGlow.scale.setScalar(6.5 + Math.sin(elapsed * 3) * 0.6 + f * 2)
      this.chestCore.scale.set(0.86 + Math.sin(elapsed * 3) * 0.05, 1.45 + Math.sin(elapsed * 3) * 0.08, 0.55)
    }
    this.chestGlow.material.opacity = 0.32 + f * 0.35
    this.chestGlow.material.color.setHex(this.phase2 ? 0xff1f3f : 0xff2a4d)
    this.mats.crystalMat.emissiveIntensity = 2.3 + (this.phase2 ? 0.9 : 0) + Math.sin(elapsed * 5) * 0.35 + f * 3.5

    this.center.set(this.group.position.x, this.group.position.y + 3.9, this.group.position.z)

    // ambient aura particles
    this.particlesCd -= dt
    if (this.particlesCd <= 0) {
      this.particlesCd = 0.09
      _v1.set(this.group.position.x + (Math.random() - 0.5) * 4.4, 0.3 + Math.random() * 1.5, this.group.position.z + (Math.random() - 0.5) * 4.4)
      this.game.particles.emit(_v1, Math.random() > 0.45 ? 0xa8102d : 0x451060, 2, {
        speed: 2.6,
        life: 0.9,
        gravity: -2.5,
        drag: 0.6,
        radius: 0.6,
      })
    }
  }
}

function symbioteEmissive(boss, f) {
  boss.mats.symbiote.emissive.setRGB(0.28 + f * 0.5, 0.03, 0.09)
  boss.mats.symbiote.emissiveIntensity = 0.6 + f * 2.3
  boss.mats.symbioteRed.emissiveIntensity = 0.95 + f * 3.2
  boss.mats.tendrilMat.emissiveIntensity = 0.8 + f * 2.0
}
