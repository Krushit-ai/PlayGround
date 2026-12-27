import * as THREE from 'three'
import { makeParticleDotTexture, makeWebSplatTexture } from './textures.js'

export class Particles {
  constructor(scene, max = 420) {
    this.max = max
    this.cursor = 0
    this.positions = new Float32Array(max * 3)
    this.colors = new Float32Array(max * 3)
    for (let i = 0; i < max; i++) this.positions[i * 3 + 1] = -9999
    this.geometry = new THREE.BufferGeometry()
    this.geometry.setAttribute('position', new THREE.BufferAttribute(this.positions, 3))
    this.geometry.setAttribute('color', new THREE.BufferAttribute(this.colors, 3))
    const mat = new THREE.PointsMaterial({
      map: makeParticleDotTexture(),
      size: 0.52,
      sizeAttenuation: true,
      vertexColors: true,
      transparent: true,
      opacity: 1,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
      toneMapped: false,
    })
    this.points = new THREE.Points(this.geometry, mat)
    this.points.frustumCulled = false
    this.points.renderOrder = 4
    scene.add(this.points)
    this.items = []
    for (let i = 0; i < max; i++) {
      this.items.push({
        active: false,
        pos: new THREE.Vector3(),
        vel: new THREE.Vector3(),
        color: new THREE.Color(),
        life: 0,
        maxLife: 1,
        gravity: 8,
        drag: 1.5,
        size: 1,
      })
    }
    this._white = new THREE.Color(0xffffff)
  }

  /**
   * emit(position, color, count, options)
   * options: speed, life, gravity, drag, up, spread, radius, colors (array of hex)
   */
  emit(position, color, count = 14, options = {}) {
    const {
      speed = 8,
      life = 0.6,
      gravity = 8,
      drag = 1.6,
      up = 0.35,
      radius = 0.15,
      colors = null,
    } = options
    const c = new THREE.Color(color)
    for (let n = 0; n < count; n++) {
      const p = this.items[this.cursor]
      this.cursor = (this.cursor + 1) % this.max
      p.active = true
      p.pos.set(
        position.x + (Math.random() - 0.5) * radius * 2,
        position.y + (Math.random() - 0.5) * radius * 2,
        position.z + (Math.random() - 0.5) * radius * 2,
      )
      // random direction on a sphere biased upward
      const th = Math.random() * Math.PI * 2
      const y = Math.random() * 2 - 1
      const rr = Math.sqrt(Math.max(0, 1 - y * y))
      const sp = speed * (0.35 + Math.random() * 0.75)
      p.vel.set(Math.cos(th) * rr * sp, (y * 0.7 + up) * sp, Math.sin(th) * rr * sp)
      if (colors && colors.length) c.set(colors[Math.floor(Math.random() * colors.length)])
      p.color.copy(c)
      p.maxLife = life * (0.6 + Math.random() * 0.6)
      p.life = p.maxLife
      p.gravity = gravity
      p.drag = drag
    }
  }

  update(dt) {
    const pos = this.positions
    const col = this.colors
    for (let i = 0; i < this.max; i++) {
      const p = this.items[i]
      if (!p.active) {
        pos[i * 3 + 1] = -9999
        col[i * 3] = col[i * 3 + 1] = col[i * 3 + 2] = 0
        continue
      }
      p.life -= dt
      if (p.life <= 0) {
        p.active = false
        pos[i * 3 + 1] = -9999
        col[i * 3] = col[i * 3 + 1] = col[i * 3 + 2] = 0
        continue
      }
      p.vel.y -= p.gravity * dt
      const dragK = Math.exp(-p.drag * dt)
      p.vel.multiplyScalar(dragK)
      p.pos.addScaledVector(p.vel, dt)
      if (p.pos.y < 0.05) {
        p.pos.y = 0.05
        p.vel.y = Math.abs(p.vel.y) * 0.32
        p.vel.x *= 0.7
        p.vel.z *= 0.7
      }
      const f = p.life / p.maxLife
      const fade = Math.min(1, f * 1.7)
      pos[i * 3] = p.pos.x
      pos[i * 3 + 1] = p.pos.y
      pos[i * 3 + 2] = p.pos.z
      col[i * 3] = p.color.r * fade
      col[i * 3 + 1] = p.color.g * fade
      col[i * 3 + 2] = p.color.b * fade
    }
    this.geometry.attributes.position.needsUpdate = true
    this.geometry.attributes.color.needsUpdate = true
  }
}

const _up = new THREE.Vector3(0, 1, 0)
const _dir = new THREE.Vector3()

export class WebLine {
  constructor(scene, { radius = 0.028, color = 0xffffff, opacity = 0.95 } = {}) {
    const geo = new THREE.CylinderGeometry(radius, radius * 0.85, 1, 6, 1, true)
    geo.translate(0, 0.5, 0)
    const mat = new THREE.MeshBasicMaterial({
      color,
      transparent: true,
      opacity,
      depthWrite: false,
      toneMapped: false,
      side: THREE.DoubleSide,
    })
    this.mesh = new THREE.Mesh(geo, mat)
    this.mesh.visible = false
    this.mesh.frustumCulled = false
    this.mesh.renderOrder = 6
    scene.add(this.mesh)

    this.splatTex = makeWebSplatTexture()
    this.splat = new THREE.Sprite(
      new THREE.SpriteMaterial({
        map: this.splatTex,
        color,
        transparent: true,
        opacity: 0.95,
        depthWrite: false,
        toneMapped: false,
      }),
    )
    this.splat.visible = false
    this.splat.scale.setScalar(1.15)
    scene.add(this.splat)
  }

  set(from, to, showSplat = true, opacity = 0.95) {
    _dir.subVectors(to, from)
    const len = _dir.length()
    if (len < 0.01) {
      this.hide()
      return
    }
    _dir.divideScalar(len)
    this.mesh.position.copy(from)
    this.mesh.quaternion.setFromUnitVectors(_up, _dir)
    this.mesh.scale.set(1, len, 1)
    this.mesh.material.opacity = opacity
    this.mesh.visible = true
    if (showSplat) {
      this.splat.position.copy(to)
      this.splat.visible = true
      const s = 0.9 + Math.min(1.4, len * 0.03)
      this.splat.scale.setScalar(s)
    } else {
      this.splat.visible = false
    }
  }

  hide() {
    this.mesh.visible = false
    this.splat.visible = false
  }
}
