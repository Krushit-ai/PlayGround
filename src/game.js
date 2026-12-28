import * as THREE from 'three'
import { buildCity, CITY } from './city.js'
import { HeroModel } from './hero.js'
import { Particles, WebLine } from './effects.js'
import { Hive, Drone, Boss, ProjectileManager } from './entities.js'
import { Input } from './input.js'
import { AudioEngine } from './audio.js'

const clamp = THREE.MathUtils.clamp
const _v1 = new THREE.Vector3()
const _v2 = new THREE.Vector3()
const _v3 = new THREE.Vector3()
const _v4 = new THREE.Vector3()
const _ray = new THREE.Ray()
const _hit = new THREE.Vector3()
const _UP = new THREE.Vector3(0, 1, 0)

function dampAngle(current, target, lambda, dt) {
  const d = Math.atan2(Math.sin(target - current), Math.cos(target - current))
  return current + d * (1 - Math.exp(-lambda * dt))
}
function damp(current, target, lambda, dt) {
  return current + (target - current) * (1 - Math.exp(-lambda * dt))
}
function fmtTime(t) {
  const m = Math.floor(t / 60)
  const s = Math.floor(t % 60)
  return `${m}:${s.toString().padStart(2, '0')}`
}

export class Game {
  constructor({ canvas, ui, touchElements }) {
    this.canvas = canvas
    this.ui = ui
    const touchQuery =
      window.matchMedia('(pointer: coarse)').matches ||
      (navigator.maxTouchPoints > 0 && window.innerWidth < 1024)
    this.isTouch = touchQuery

    /* renderer */
    this.renderer = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: 'high-performance' })
    this.baseDpr = Math.min(window.devicePixelRatio || 1, this.isTouch ? 1.35 : 1.6)
    this.qualityTier = 0
    this._quality = { accum: 0, frames: 0 }
    this.renderer.setPixelRatio(this.baseDpr)
    this.renderer.outputColorSpace = THREE.SRGBColorSpace
    this.renderer.toneMapping = THREE.ACESFilmicToneMapping
    this.renderer.toneMappingExposure = 1.04
    this.renderer.shadowMap.enabled = true
    this.renderer.shadowMap.type = THREE.PCFShadowMap

    this.scene = new THREE.Scene()
    this.camera = new THREE.PerspectiveCamera(67, 1, 0.1, 1700)
    this.camera.position.set(0, 48, 120)

    this.city = buildCity(this.scene)
    this.particles = new Particles(this.scene)
    this.webRope = new WebLine(this.scene, { radius: 0.028 })
    this.strikeWeb = new WebLine(this.scene, { radius: 0.036 })
    this.heroModel = new HeroModel()
    this.scene.add(this.heroModel.root)
    // soft warm key light so the hero reads against shaded facades
    this.heroLight = new THREE.PointLight(0xfff0dc, 5.5, 8, 1.8)
    this.scene.add(this.heroLight)
    this.projectiles = new ProjectileManager(this)
    this.audio = new AudioEngine()

    this.stats = this._newStats()
    this.combo = 0
    this.comboTimer = 0
    this.elapsed = 0
    this.menuTime = 0
    this.winTime = 0
    this.safeTimer = 0
    this.hiveEmitCd = 0
    this.bossPending = false
    this.bossDelay = 0
    this.winPending = false
    this.winDelay = 0
    this.speedFactor = 0
    this.state = 'menu'
    this.hintText = ''
    this.debugGod = false

    this.cam = {
      yaw: 0,
      elev: 0.27,
      look: new THREE.Vector3(),
      pos: new THREE.Vector3(),
      shake: 0,
      kick: 0,
      lastLook: -10,
    }

    this.input = new Input(canvas, { touchElements })
    this.input.onAnyInput = () => {
      if (this.audio) this.audio.resume()
    }
    this.input.onRequestLock = () => {
      if (this.state === 'playing') this.input.requestLock()
    }
    this.input.onLockChange = (locked) => {
      if (!locked && this.state === 'playing' && !this.isTouch) this.pauseGame()
    }

    this.player = this._newPlayer()
    this._spawnEntities()
    this._placeAtSpawn()
    this._snapCamera()

    window.addEventListener('resize', () => this.resize())
    this.resize()

    // expose for automated checks / tinkering in the console
    window.__spiderGame = this
    this._last = performance.now()
    this._loop = this._loop.bind(this)
    requestAnimationFrame(this._loop)
  }

  /* ================================================================ */
  /* setup helpers                                                     */
  /* ================================================================ */

  _newStats() {
    return { score: 0, time: 0, takedowns: 0, maxCombo: 0, deaths: 0, hives: 0, bossDefeated: false, timeBonus: 0 }
  }

  _newPlayer() {
    const spawn = this.city.reserved.spawn
    return {
      pos: new THREE.Vector3(spawn.x, spawn.y, spawn.z),
      vel: new THREE.Vector3(),
      chestPos: new THREE.Vector3(spawn.x, spawn.y + 1.25, spawn.z),
      handPos: new THREE.Vector3(),
      yaw: Math.PI,
      health: 100,
      maxHealth: 100,
      grounded: true,
      coyote: 0.12,
      wall: null,
      swing: null,
      swingCooldown: 0,
      strike: null,
      strikeCd: 0,
      attackAnim: 0,
      dead: false,
      deadTimer: 0,
      iframes: 0,
      airTime: 0,
      airDashUsed: false,
      dashCd: 0,
      dashVisual: 0,
      sprintBurst: 0,
      runPhase: 0,
      climbPhase: 0,
      jumpTime: -10,
      moveDir: new THREE.Vector3(0, 0, -1),
      moveMag: 0,
      safePos: new THREE.Vector3(spawn.x, spawn.y, spawn.z),
      safeYaw: 0,
    }
  }

  _clearEntities() {
    if (this.hives) {
      for (const h of this.hives) {
        this.scene.remove(h.group)
        this.scene.remove(h.base)
      }
    }
    if (this.drones) for (const d of this.drones) this.scene.remove(d.group)
    if (this.boss) this.scene.remove(this.boss.group)
    if (this.projectiles) this.projectiles.clear(false)
  }

  _spawnEntities() {
    this.hives = []
    this.drones = []
    const list = [...this.city.reserved.hives].sort((a, b) => a.id - b.id)
    for (let i = 0; i < list.length; i++) {
      const hive = new Hive(this, list[i], i)
      hive.type = 'hive'
      this.hives.push(hive)
      for (let k = 0; k < 3; k++) {
        const d = new Drone(this, hive, k)
        d.type = 'drone'
        hive.guards.push(d)
        this.drones.push(d)
      }
    }
    this.boss = new Boss(this)
    this.boss.type = 'boss'
    this.bossPending = false
    this.bossDelay = 0
    this.winPending = false
    this.winDelay = 0
  }

  _placeAtSpawn() {
    const p = this.player
    const sp = this.city.reserved.spawn
    p.pos.set(sp.x, sp.y + 0.02, sp.z)
    p.vel.set(0, 0, 0)
    p.yaw = Math.PI
    p.grounded = true
    p.wall = null
    p.swing = null
    p.strike = null
    p.dead = false
    p.health = p.maxHealth
    p.iframes = 0
    p.airDashUsed = false
    p.safePos.set(sp.x, sp.y + 0.02, sp.z)
    p.safeYaw = 0
    p.chestPos.set(sp.x, sp.y + 1.25, sp.z)
    this.heroModel.root.position.copy(p.pos)
    this.heroModel.root.rotation.set(0, p.yaw, 0)
    this.webRope.hide()
    this.strikeWeb.hide()
  }

  /* ================================================================ */
  /* mission / state flow                                              */
  /* ================================================================ */

  resetMission() {
    this._clearEntities()
    this._spawnEntities()
    this.player = this._newPlayer()
    this._placeAtSpawn()
    this.stats = this._newStats()
    this.combo = 0
    this.comboTimer = 0
    this.safeTimer = 0
    this.hiveEmitCd = 0
    this.speedFactor = 0
    this.cam.yaw = 0
    this.cam.elev = 0.27
    this.cam.shake = 0
    this.cam.kick = 0
    this.cam.lastLook = -10
    this.cam.look.set(0, 0, 0)
    this.cam.pos.set(0, 0, 0)
    this._snapCamera()
    this.particles.update(0.016)
    this.ui.setSpeedFx(0)
  }

  startGame() {
    this.audio.init()
    this.audio.resume()
    this.audio.ui()
    this.resetMission()
    this.state = 'playing'
    this.input.resetAll()
    this.input.enabled = true
    this.ui.setState('playing')
    this.ui.showToast('CITY UNDER SIEGE', 'Destroy all 5 symbiote hives across the skyline', 'danger', 3.8)
    if (!this.isTouch) this.input.requestLock()
  }

  restartMission() {
    this.audio.ui()
    this.resetMission()
    this.state = 'playing'
    this.input.resetAll()
    this.input.enabled = true
    this.ui.setState('playing')
    this.ui.showToast('CITY UNDER SIEGE', 'Destroy all 5 symbiote hives across the skyline', 'danger', 3.2)
    if (!this.isTouch) this.input.requestLock()
  }

  pauseGame() {
    if (this.state !== 'playing') return
    this.state = 'paused'
    this.input.enabled = false
    this.input.clearHeld()
    this.input.exitLock()
    this.ui.setState('paused')
    this.ui.setSpeedFx(0)
    this.setMarkerHidden()
  }

  resumeGame() {
    if (this.state !== 'paused') return
    this.audio.resume()
    this.audio.ui()
    this.state = 'playing'
    this.input.resetAll()
    this.input.enabled = true
    this.ui.setState('playing')
    if (!this.isTouch) this.input.requestLock()
  }

  quitToTitle() {
    this.audio.ui()
    this.input.enabled = false
    this.input.clearHeld()
    this.input.exitLock()
    this._clearEntities()
    this._spawnEntities()
    this.player = this._newPlayer()
    this._placeAtSpawn()
    this.stats = this._newStats()
    this.combo = 0
    this.comboTimer = 0
    this.projectiles.clear(false)
    this.menuTime = 0
    this.winTime = 0
    this.speedFactor = 0
    this.cam.yaw = 0.36
    this.cam.elev = 0.24
    this.cam.shake = 0
    this.cam.kick = 0
    this.state = 'menu'
    this.ui.setSpeedFx(0)
    this.setMarkerHidden()
    this.ui.setState('menu')
    this._showcaseCamera(0.016, true)
  }

  toggleMute() {
    this.audio.init()
    const muted = this.audio.toggleMute()
    this.ui.setMuted(muted)
  }

  _loop(now) {
    requestAnimationFrame(this._loop)
    const rawDt = (now - this._last) / 1000
    this._last = now
    let dt = rawDt
    if (!(dt > 0)) dt = 0.016
    dt = Math.min(dt, 0.1)
    this.elapsed += dt
    this._adaptQuality(rawDt)

    if (this.input.consumeMute()) this.toggleMute()

    if (this.state === 'playing') {
      if (this.input.consumePause()) {
        this.pauseGame()
      } else {
        this._updatePlaying(dt)
      }
    } else if (this.state === 'paused') {
      if (this.input.consumePause()) this.resumeGame()
    } else if (this.state === 'menu') {
      this._updateMenu(dt)
    } else if (this.state === 'win') {
      this._updateWin(dt)
    }

    this.audio.setSpeed(this.state === 'playing' ? this.speedFactor : 0)
    this.renderer.render(this.scene, this.camera)
  }

  _updateMenu(dt) {
    this.menuTime += dt
    const p = this.player
    p.chestPos.set(p.pos.x, p.pos.y + 1.25, p.pos.z)
    // hero turns toward camera for the title shot, with a slow idle sway
    const showYaw = 0.42 + Math.sin(this.menuTime * 0.11) * 0.16
    p.yaw = damp(p.yaw, showYaw, 2.5, dt)
    this.heroModel.root.position.copy(p.pos)
    this.heroModel.root.rotation.set(0, p.yaw, 0)
    this.heroLight.position.set(p.pos.x, p.pos.y + 2.3, p.pos.z)
    this.heroModel.update(dt, { mode: 'menu', elapsed: this.elapsed, speed: 0 })
    for (const h of this.hives) h.update(dt, this.elapsed)
    for (const d of this.drones) d.update(dt, this.elapsed, p)
    this.particles.update(dt)
    this._showcaseCamera(dt, false)
    this.city.update(dt, this.elapsed, p.pos, this.camera)
    this.audio.setSpeed(0)
  }

  _showcaseCamera(dt, snap) {
    const cam = this.cam
    const p = this.player
    const t = this.menuTime
    cam.yaw = 0.38 + Math.sin(t * 0.1) * 0.24
    cam.elev = 0.23 + Math.sin(t * 0.07) * 0.035
    const dist = 5.9
    const target = _v1.set(p.pos.x, p.pos.y + 1.2, p.pos.z)
    // push hero toward the right of the frame on wide screens (title copy sits left)
    const shift = this.isTouch || window.innerWidth < 820 ? 0.22 : 1.38
    target.x -= Math.cos(cam.yaw) * shift
    target.z += Math.sin(cam.yaw) * shift
    target.y += 0.1
    const hd = Math.cos(cam.elev) * dist
    _v2.set(
      target.x + Math.sin(cam.yaw) * hd,
      target.y + Math.sin(cam.elev) * dist + 0.5,
      target.z + Math.cos(cam.yaw) * hd,
    )
    if (snap) cam.pos.copy(_v2)
    else cam.pos.lerp(_v2, 1 - Math.exp(-4 * dt))
    if (cam.pos.y < p.pos.y + 0.9) cam.pos.y = p.pos.y + 0.9
    cam.look.copy(target)
    this.camera.position.copy(cam.pos)
    this.camera.up.set(0, 1, 0)
    this.camera.lookAt(target)
    this.camera.fov = damp(this.camera.fov, 54, 4, dt)
    if (snap) this.camera.fov = 54
    this.camera.updateProjectionMatrix()
  }

  _updateWin(dt) {
    this.winTime += dt
    const p = this.player
    const cam = this.cam
    // let the boss finish its death throes
    if (this.boss && this.boss.spawned) this.boss.update(dt, this.elapsed, p)
    this.particles.update(dt)
    this.city.update(dt, this.elapsed, p.pos, this.camera)

    p.chestPos.set(p.pos.x, p.pos.y + 1.25, p.pos.z)
    const yaw = p.yaw + this.winTime * 0.28
    const dist = 7.4
    const elev = 0.17
    const tx = p.pos.x
    const ty = p.pos.y + 1.3
    const tz = p.pos.z
    _v1.set(tx + Math.sin(yaw) * Math.cos(elev) * dist, ty + Math.sin(elev) * dist + 0.5, tz + Math.cos(yaw) * Math.cos(elev) * dist)
    cam.pos.lerp(_v1, 1 - Math.exp(-3.5 * dt))
    _v2.set(tx, ty + 0.1, tz)
    cam.look.lerp(_v2, 1 - Math.exp(-5 * dt))
    this.camera.position.copy(cam.pos)
    this.camera.lookAt(cam.look)
    this.camera.fov = damp(this.camera.fov, 56, 3, dt)
    this.camera.updateProjectionMatrix()
    // face toward the camera while celebrating
    const faceYaw = Math.atan2(cam.pos.x - p.pos.x, cam.pos.z - p.pos.z)
    p.yaw = dampAngle(p.yaw, faceYaw, 3, dt)
    this.heroModel.root.position.copy(p.pos)
    this.heroModel.root.rotation.set(0, p.yaw, 0)
    this.heroLight.position.set(p.pos.x, p.pos.y + 2.3, p.pos.z)
    this.heroModel.update(dt, { mode: 'victory', elapsed: this.elapsed, speed: 0, victoryT: this.winTime })
    this.audio.setSpeed(0)
  }

  /* ================================================================ */
  /* main playing update                                               */
  /* ================================================================ */

  _updatePlaying(dt) {
    this.stats.time += dt
    if (this.comboTimer > 0) {
      this.comboTimer -= dt
      if (this.comboTimer <= 0) this.combo = 0
    }
    this._updatePlayer(dt)
    this._updateHeroVisual(dt)
    this._updateWorld(dt)
    this._updateMarker()
    this._pushHud()
    if (this.winPending) {
      this.winDelay -= dt
      if (this.winDelay <= 0) this._endGame()
    }
  }

  _updateWorld(dt) {
    const p = this.player
    for (const h of this.hives) h.update(dt, this.elapsed)
    for (const d of this.drones) {
      if (d.alive) d.update(dt, this.elapsed, p)
    }
    if (this.boss.spawned) this.boss.update(dt, this.elapsed, p)
    this.projectiles.update(dt)

    // ambient hive motes
    this.hiveEmitCd -= dt
    if (this.hiveEmitCd <= 0) {
      this.hiveEmitCd = 0.11
      const alive = this.hives.filter((h) => h.alive)
      if (alive.length) {
        const h = alive[Math.floor(Math.random() * alive.length)]
        _v1.set(h.x + (Math.random() - 0.5) * 4, h.roofY + 1 + Math.random() * 5, h.z + (Math.random() - 0.5) * 4)
        this.particles.emit(_v1, Math.random() > 0.5 ? 0xb14dff : 0xf0d0ff, 1, {
          speed: 1.8,
          life: 1.1,
          gravity: -2.2,
          drag: 0.5,
          radius: 0.4,
        })
      }
    }

    // boss spawn countdown
    if (this.bossPending && !this.boss.spawned) {
      this.bossDelay -= dt
      if (this.bossDelay <= 0) this._spawnBoss()
    }

    // safe respawn point
    this.safeTimer -= dt
    if (p.grounded && !p.dead && this.safeTimer <= 0) {
      this.safeTimer = 0.35
      let ok = true
      if (this.boss.alive && this.boss.spawned) {
        const dx = p.pos.x - this.boss.center.x
        const dz = p.pos.z - this.boss.center.z
        if (Math.hypot(dx, dz) < 22) ok = false
      }
      if (ok) {
        p.safePos.copy(p.pos)
        p.safeYaw = this.cam.yaw
      }
    }

    this.particles.update(dt)
    this.city.update(dt, this.elapsed, p.pos, this.camera)
  }

  _spawnBoss() {
    this.bossPending = false
    this.boss.spawn()
    this.audio.bossRoar()
    this.cam.shake = Math.max(this.cam.shake, 0.65)
    this.ui.showToast('CARNAGE TITAN EMERGES', 'Get to Central Park and take it down', 'boss', 3.4)
    const p = this.player
    const dx = p.pos.x
    const dz = p.pos.z
    const d = Math.hypot(dx, dz)
    if (d < 11 && p.pos.y < 10) {
      if (d > 0.1) {
        p.vel.x += (dx / d) * 20
        p.vel.z += (dz / d) * 20
      }
      p.vel.y = Math.max(p.vel.y, 10)
      p.grounded = false
    }
  }

  _endGame() {
    if (this.state !== 'playing') return
    this.stats.timeBonus = Math.max(0, 1500 - Math.floor(this.stats.time) * 3)
    this.stats.score += this.stats.timeBonus
    const s = this.stats
    let rank = 'C'
    if (s.deaths === 0 && s.time <= 360) rank = 'S'
    else if (s.deaths <= 1 && s.time <= 480) rank = 'A'
    else if (s.deaths <= 3) rank = 'B'
    this.state = 'win'
    this.winTime = 0
    this.input.enabled = false
    this.input.clearHeld()
    this.input.exitLock()
    this.webRope.hide()
    this.strikeWeb.hide()
    this.setMarkerHidden()
    this.ui.setSpeedFx(0)
    this.ui.setState('win')
    this.ui.showWin(
      {
        score: s.score,
        time: fmtTime(s.time),
        takedowns: s.takedowns,
        maxCombo: s.maxCombo,
        deaths: s.deaths,
        timeBonus: s.timeBonus,
      },
      rank,
    )
    this.audio.victory()
    // celebratory burst around the hero
    for (let i = 0; i < 5; i++) {
      _v1.set(this.player.pos.x + (Math.random() - 0.5) * 5, this.player.pos.y + 1 + Math.random() * 3, this.player.pos.z + (Math.random() - 0.5) * 5)
      this.particles.emit(_v1, i % 2 ? 0xff3b4f : 0x54e6ff, 18, { speed: 12, life: 1.6, gravity: 4, radius: 0.5, up: 0.8 })
    }
  }

  /* ================================================================ */
  /* camera                                                            */
  /* ================================================================ */

  _snapCamera() {
    this.cam.pos.set(0, 0, 0)
    this._updateCamera(0.016, true)
  }

  _updateCamera(dt, snap = false) {
    const cam = this.cam
    const p = this.player
    const camera = this.camera
    const hs = Math.hypot(p.vel.x, p.vel.z)
    const speed = Math.hypot(hs, p.vel.y)
    const sf = clamp((speed - 8) / 32, 0, 1)
    this.speedFactor = snap ? sf : damp(this.speedFactor, sf, 4, dt)

    if (!snap && this.elapsed - cam.lastLook > 1.15 && hs > 6 && (p.swing || !p.grounded)) {
      const targetYaw = Math.atan2(-p.vel.x, -p.vel.z)
      cam.yaw = dampAngle(cam.yaw, targetYaw, p.swing ? 1.35 : 0.75, dt)
    }

    _v1.set(p.pos.x, p.pos.y + 1.55, p.pos.z)
    if (p.swing && hs > 5) {
      _v1.x += p.vel.x * 0.06
      _v1.z += p.vel.z * 0.06
    }
    if (snap) cam.look.copy(_v1)
    else cam.look.lerp(_v1, 1 - Math.exp(-13 * dt))

    const dist = 8.3 + this.speedFactor * 1.5 + (p.swing ? 0.3 : 0)
    const elev = cam.elev
    const hd = Math.cos(elev) * dist
    _v2.set(
      cam.look.x + Math.sin(cam.yaw) * hd,
      cam.look.y + Math.sin(elev) * dist + 0.55,
      cam.look.z + Math.cos(cam.yaw) * hd,
    )

    // camera occlusion against buildings
    _v3.copy(_v2).sub(cam.look)
    const full = _v3.length()
    _v3.divideScalar(full || 1)
    _ray.origin.copy(cam.look)
    _ray.direction.copy(_v3)
    let bestT = full
    const ox = cam.look.x
    const oy = cam.look.y
    const oz = cam.look.z
    const dx = _v3.x
    const dy = _v3.y
    const dz = _v3.z
    for (const b of this.city.colliders) {
      // slab test: ray origin (cam.look) + t * dir against the collider AABB
      let tmin = 0
      let tmax = bestT
      let miss = false
      // X
      if (Math.abs(dx) < 1e-8) {
        if (ox < b.minX || ox > b.maxX) miss = true
      } else {
        let t1 = (b.minX - ox) / dx
        let t2 = (b.maxX - ox) / dx
        if (t1 > t2) { const s = t1; t1 = t2; t2 = s }
        if (t1 > tmin) tmin = t1
        if (t2 < tmax) tmax = t2
        if (tmin > tmax) miss = true
      }
      // Y
      if (!miss) {
        if (Math.abs(dy) < 1e-8) {
          if (oy < b.minY || oy > b.maxY) miss = true
        } else {
          let t1 = (b.minY - oy) / dy
          let t2 = (b.maxY - oy) / dy
          if (t1 > t2) { const s = t1; t1 = t2; t2 = s }
          if (t1 > tmin) tmin = t1
          if (t2 < tmax) tmax = t2
          if (tmin > tmax) miss = true
        }
      }
      // Z
      if (!miss) {
        if (Math.abs(dz) < 1e-8) {
          if (oz < b.minZ || oz > b.maxZ) miss = true
        } else {
          let t1 = (b.minZ - oz) / dz
          let t2 = (b.maxZ - oz) / dz
          if (t1 > t2) { const s = t1; t1 = t2; t2 = s }
          if (t1 > tmin) tmin = t1
          if (t2 < tmax) tmax = t2
          if (tmin > tmax) miss = true
        }
      }
      if (!miss && tmin > 0.35 && tmin < bestT) bestT = tmin
    }
    let occluded = false
    if (bestT < full) {
      _v2.copy(cam.look).addScaledVector(_v3, Math.max(1.15, bestT - 0.38))
      occluded = true
    }
    if (_v2.y < 0.5) _v2.y = 0.5

    if (snap) cam.pos.copy(_v2)
    else cam.pos.lerp(_v2, 1 - Math.exp(-(occluded ? 20 : 9.5) * dt))

    cam.shake *= Math.exp(-6 * dt)
    if (cam.shake < 0.002) cam.shake = 0
    const sh = cam.shake
    const t = this.elapsed * 43
    camera.position.set(
      cam.pos.x + Math.sin(t * 1.3) * sh * 0.42,
      cam.pos.y + Math.sin(t * 1.7 + 1) * sh * 0.42,
      cam.pos.z + Math.cos(t * 1.1) * sh * 0.42,
    )
    _v4.copy(cam.look)
    _v4.x += Math.sin(t * 1.5 + 2) * sh * 0.25
    _v4.y += Math.cos(t * 1.2) * sh * 0.25
    camera.up.set(0, 1, 0)
    camera.lookAt(_v4)

    cam.kick = damp(cam.kick, 0, 5, dt)
    const targetFov = 67 + this.speedFactor * 15 + (p.swing ? 2 : 0) + cam.kick
    camera.fov = snap ? targetFov : damp(camera.fov, targetFov, 6, dt)
    camera.updateProjectionMatrix()
    camera.updateMatrixWorld()
  }

  /* ================================================================ */
  /* player movement & physics                                         */
  /* ================================================================ */

  _updatePlayer(dt) {
    const p = this.player
    const cam = this.cam
    const input = this.input

    // look
    const look = input.consumeLook()
    if (look.dx !== 0 || look.dy !== 0) {
      const sens = this.isTouch ? 0.00205 : 0.00225
      cam.yaw -= look.dx * sens
      cam.elev = clamp(cam.elev + look.dy * sens * 0.92, -0.38, 1.03)
      cam.lastLook = this.elapsed
    }

    if (p.dead) {
      p.deadTimer -= dt
      if (p.deadTimer <= 0) this._respawnPlayer()
      this._updateCamera(dt)
      return
    }

    if (p.strike) {
      this._updateStrikeTween(dt)
      this._updateCamera(dt)
      return
    }

    p.iframes = Math.max(0, p.iframes - dt)
    p.strikeCd = Math.max(0, p.strikeCd - dt)
    p.swingCooldown = Math.max(0, p.swingCooldown - dt)
    p.dashCd = Math.max(0, p.dashCd - dt)
    p.dashVisual = Math.max(0, p.dashVisual - dt)
    p.attackAnim = Math.max(0, p.attackAnim - dt)
    p.sprintBurst = Math.max(0, p.sprintBurst - dt)
    if (p.grounded) p.coyote = 0.12
    else p.coyote = Math.max(0, p.coyote - dt)

    // camera-relative input
    const mv = input.getMove()
    const sy = Math.sin(cam.yaw)
    const cy = Math.cos(cam.yaw)
    let dx = -sy * mv.y + cy * mv.x
    let dz = -cy * mv.y - sy * mv.x
    let dlen = Math.hypot(dx, dz)
    const moveMag = Math.min(1, dlen)
    if (dlen > 0.0001) {
      dx /= dlen
      dz /= dlen
      p.moveDir.set(dx, 0, dz)
    }
    p.moveMag = moveMag
    if (moveMag < 0.05) {
      dx = 0
      dz = 0
    }

    // jump / leap
    const jumpReq = input.consumeJump()
    if (jumpReq) {
      if (p.wall) {
        this._wallJump()
        p.jumpTime = this.elapsed
      } else if (p.grounded || p.coyote > 0) {
        this._doJump()
        p.jumpTime = this.elapsed
      } else if (p.swing) {
        this._releaseSwing(true)
        p.vel.y += 3.0
        p.jumpTime = this.elapsed
      }
    }

    // dash
    if (input.consumeDash()) this._tryDash(dx, dz, moveMag)

    // attack
    const strikeReq = input.consumeStrike()
    if ((strikeReq || input.strikeHeld) && p.strikeCd <= 0) this._attemptStrike()

    // swing attach / release
    if (!p.strike) {
      const swingHeld = input.swingHeld
      if (p.swing) {
        if (!swingHeld) this._releaseSwing(true)
      } else if (swingHeld && p.swingCooldown <= 0 && !p.wall) {
        const onlySpace = input.spaceHeld && !input.mouseSwingHeld && !input.touchSwingHeld
        const justJumped = onlySpace && this.elapsed - p.jumpTime < 0.17
        if (!justJumped) this._startSwing(dx, dz, moveMag)
      }
    }

    if (p.dead || p.strike) {
      this._updateCamera(dt)
      return
    }

    // integrate
    const steps = Math.max(1, Math.min(6, Math.ceil(dt / 0.014)))
    const h = dt / steps
    if (p.wall) {
      this._stepWall(dt, mv)
    } else if (p.swing) {
      for (let i = 0; i < steps && p.swing && !p.dead; i++) {
        const ev = this._stepSwing(h, dx, dz, moveMag)
        if (ev && ev.autoRelease && p.swing) {
          this._releaseSwing(true)
          break
        }
        if (ev && ev.wall) {
          this._releaseSwing(false)
          this._attachWall(ev.wall.box, ev.wall.normal, p.vel)
          break
        }
        if (p.grounded) {
          this._releaseSwing(false)
          break
        }
      }
    } else {
      for (let i = 0; i < steps && !p.wall && !p.dead; i++) {
        const ev = this._stepFree(h, dx, dz, moveMag)
        if (ev && ev.wall && !p.grounded) {
          this._attachWall(ev.wall.box, ev.wall.normal, p.vel)
          break
        }
      }
    }

    // city bounds
    const B = CITY.BOUNDS
    if (p.pos.x > B) {
      p.pos.x = B
      if (p.vel.x > 0) p.vel.x *= -0.15
    } else if (p.pos.x < -B) {
      p.pos.x = -B
      if (p.vel.x < 0) p.vel.x *= -0.15
    }
    if (p.pos.z > B) {
      p.pos.z = B
      if (p.vel.z > 0) p.vel.z *= -0.15
    } else if (p.pos.z < -B) {
      p.pos.z = -B
      if (p.vel.z < 0) p.vel.z *= -0.15
    }
    if (p.pos.y < -10) {
      p.pos.copy(p.safePos)
      p.vel.set(0, 0, 0)
      p.swing = null
      p.wall = null
      this._damagePlayer(20, null, 'void')
    }

    p.chestPos.set(p.pos.x, p.pos.y + 1.25, p.pos.z)
    this._updateCamera(dt)
  }

  _doJump() {
    const p = this.player
    p.grounded = false
    p.coyote = 0
    p.vel.y = 13.6
    p.jumpTime = this.elapsed
    this.audio.jump()
    _v1.set(p.pos.x, p.pos.y + 0.08, p.pos.z)
    this.particles.emit(_v1, 0xbfd4ff, 6, { speed: 3, life: 0.35, gravity: 3, up: 0.5, radius: 0.25 })
  }

  _wallJump() {
    const p = this.player
    const w = p.wall
    if (!w) return
    p.wall = null
    p.grounded = false
    p.vel.set(w.normalX * 8.0 + p.moveDir.x * 4.5, 11.6, w.normalZ * 8.0 + p.moveDir.z * 4.5)
    p.airDashUsed = false
    p.jumpTime = this.elapsed
    this.audio.jump()
    _v1.set(p.pos.x - w.normalX * 0.3, p.pos.y + 0.8, p.pos.z - w.normalZ * 0.3)
    this.particles.emit(_v1, 0xbfd4ff, 7, { speed: 4, life: 0.35, gravity: 2, radius: 0.25 })
  }

  _tryDash(dx, dz, moveMag) {
    const p = this.player
    if (p.dashCd > 0) return
    const cam = this.cam
    let ax = dx
    let az = dz
    if (moveMag < 0.15) {
      ax = -Math.sin(cam.yaw)
      az = -Math.cos(cam.yaw)
    } else {
      const l = Math.hypot(ax, az) || 1
      ax /= l
      az /= l
    }
    p.dashVisual = 0.34
    _v1.set(p.pos.x, p.pos.y + 1.0, p.pos.z)
    if (p.wall) {
      const w = p.wall
      p.wall = null
      p.grounded = false
      p.vel.set(ax * 15 + w.normalX * 5, 8.5, az * 15 + w.normalZ * 5)
      p.dashCd = 0.7
      p.airDashUsed = true
    } else if (p.grounded) {
      p.vel.x = ax * 20
      p.vel.z = az * 20
      p.vel.y = Math.max(p.vel.y, 2.4)
      p.grounded = false
      p.sprintBurst = 0.26
      p.dashCd = 0.8
    } else {
      if (p.airDashUsed) return
      p.airDashUsed = true
      p.dashCd = 0.45
      p.vel.x = p.vel.x * 0.55 + ax * 19
      p.vel.z = p.vel.z * 0.55 + az * 19
      if (p.vel.y < -3) p.vel.y = -3
      p.vel.y += 2.8
      p.iframes = Math.max(p.iframes, 0.22)
      if (p.swing) {
        // cut the line and dash forward
        this._releaseSwing(false)
      }
    }
    this.audio.dash()
    this.cam.shake = Math.max(this.cam.shake, 0.14)
    this.cam.kick = Math.max(this.cam.kick, 0.8)
    this.particles.emit(_v1, 0x54e6ff, 14, { speed: 8, life: 0.45, gravity: 2, radius: 0.35, colors: [0x54e6ff, 0xffffff, 0x2f6bff] })
  }

  /**
   * Advance free-flight physics by h. Returns { wall, impact }.
   */
  _stepFree(h, dx, dz, moveMag) {
    const p = this.player
    if (p.grounded && p.sprintBurst <= 0) {
      const sprint = this.input.sprintHeld && moveMag > 0.1
      const maxSpeed = sprint ? 12.4 : 8.9
      const tx = dx * moveMag * maxSpeed
      const tz = dz * moveMag * maxSpeed
      const k = 1 - Math.exp(-(moveMag > 0.05 ? 15 : 18) * h)
      p.vel.x += (tx - p.vel.x) * k
      p.vel.z += (tz - p.vel.z) * k
    } else if (p.grounded && p.sprintBurst > 0) {
      const k = Math.exp(-2.2 * h)
      p.vel.x *= k
      p.vel.z *= k
    } else if (moveMag > 0.05) {
      // gentle air steering so swing momentum is preserved
      const tvx = dx * moveMag * 9.2
      const tvz = dz * moveMag * 9.2
      const k = 1 - Math.exp(-1.5 * h)
      p.vel.x += (tvx - p.vel.x) * k
      p.vel.z += (tvz - p.vel.z) * k
      p.vel.x += dx * moveMag * 1.4 * h
      p.vel.z += dz * moveMag * 1.4 * h
    } else {
      const k = Math.exp(-0.05 * h)
      p.vel.x *= k
      p.vel.z *= k
    }
    const hs = Math.hypot(p.vel.x, p.vel.z)
    if (hs > 50) {
      p.vel.x *= 50 / hs
      p.vel.z *= 50 / hs
    }
    if (p.vel.y < -58) p.vel.y = -58

    const wasGrounded = p.grounded
    const ev = this._integrate(h, 32)
    if (p.grounded) {
      p.airDashUsed = false
      p.airTime = 0
      if (!wasGrounded) {
        const hsp = Math.hypot(p.vel.x, p.vel.z)
        if (hsp > 12) p.sprintBurst = Math.max(p.sprintBurst, 0.22)
        if (ev.impact < -11) {
          this.audio.land()
          this.cam.shake = Math.max(this.cam.shake, Math.min(0.34, -ev.impact * 0.011))
          _v1.set(p.pos.x, p.pos.y + 0.05, p.pos.z)
          this.particles.emit(_v1, 0xc9d4ff, Math.min(16, 5 + Math.floor(-ev.impact * 0.35)), {
            speed: 4.5,
            life: 0.4,
            gravity: 2,
            radius: 0.35,
            up: 0.15,
          })
        }
      }
    } else {
      p.airTime += h
    }
    return ev
  }

  _centerWorld(out) {
    const p = this.player
    return out.set(p.pos.x, p.pos.y + 1.25, p.pos.z)
  }

  _startSwing(dx, dz, moveMag) {
    const p = this.player
    const cam = this.cam
    let ax
    let az
    if (moveMag > 0.15) {
      ax = dx
      az = dz
    } else {
      const hs = Math.hypot(p.vel.x, p.vel.z)
      if (hs > 10 && !p.grounded) {
        ax = p.vel.x / hs
        az = p.vel.z / hs
      } else {
        ax = -Math.sin(cam.yaw)
        az = -Math.cos(cam.yaw)
      }
    }
    let anchor = this._findAnchor(p.pos, ax, az)
    if (!anchor) {
      const fx = -Math.sin(cam.yaw)
      const fz = -Math.cos(cam.yaw)
      if (fx !== ax || fz !== az) anchor = this._findAnchor(p.pos, fx, fz)
    }
    if (!anchor) {
      p.swingCooldown = 0.16
      return false
    }
    if (p.grounded) {
      p.grounded = false
      p.coyote = 0
      p.vel.y = Math.max(p.vel.y, 9.2)
      p.vel.x += ax * 3.8
      p.vel.z += az * 3.8
      p.pos.y += 0.08
    }
    p.wall = null
    _v1.set(p.pos.x, p.pos.y + 1.25, p.pos.z)
    const dist = _v1.distanceTo(anchor.pos)
    // Rope length: short enough that the bottom of the arc clears the street,
    // which also produces a satisfying web-yank up onto the swing arc.
    const clearLen = Math.max(8.5, anchor.pos.y - 3.6)
    let length = Math.min(dist, 40, clearLen)
    length = clamp(length, 8.5, 58)
    p.swing = {
      anchor: anchor.pos.clone(),
      length,
      time: 0,
      reach: dist <= length + 0.05,
    }
    p.swingCooldown = 0
    p.airDashUsed = false
    p.airTime = 0
    p.attackAnim = 0
    const sp = p.vel.length()
    if (sp > 58) p.vel.multiplyScalar(58 / sp)
    this.audio.thwip()
    this.audio.swingWhoosh()
    this.cam.shake = Math.max(this.cam.shake, 0.07)
    _v2.copy(anchor.pos)
    this.particles.emit(_v2, 0xffffff, 6, { speed: 3.5, life: 0.3, gravity: 3, radius: 0.3 })
    return true
  }

  _findAnchor(pos, ax, az) {
    const chestY = pos.y + 1.25
    const top = []
    let best = null
    let bestScore = -Infinity
    for (let pass = 0; pass < 2 && !best; pass++) {
      const minDot = pass === 0 ? 0.22 : -0.15
      top.length = 0
      best = null
      bestScore = -Infinity
      for (const a of this.city.anchors) {
        const dx = a.pos.x - pos.x
        const dz = a.pos.z - pos.z
        const dy = a.pos.y - chestY
        if (dy < 4.5 || dy > 66) continue
        const hd = Math.hypot(dx, dz)
        if (hd < 6 || hd > 72) continue
        const dist = Math.hypot(hd, dy)
        if (dist < 9 || dist > 82) continue
        const dot = (dx * ax + dz * az) / hd
        if (dot < minDot) continue
        // ideal line: roughly 28-34m ahead and 12-28m overhead, so the arc
        // begins with a run-up and bottoms out above the street.
        const idealH = Math.min(32, Math.max(12, hd * 0.72))
        const score =
          dot * 2.3 +
          (1 - Math.abs(hd - 30) / 36) * 1.05 +
          clamp(1 - Math.abs(dy - idealH) / 26, -1, 1) * 0.85 +
          (a.facade ? 0.04 : 0.1) -
          (dist > 70 ? (dist - 70) * 0.03 : 0)
        if (score > bestScore) {
          bestScore = score
          best = a
        }
        if (top.length < 6) {
          top.push({ a, score })
          top.sort((p, q) => q.score - p.score)
        } else if (score > top[5].score) {
          top[5] = { a, score }
          top.sort((p, q) => q.score - p.score)
        }
      }
      // Prefer the best-scoring anchor with a clear line of sight so webs
      // don't shoot through buildings.
      for (const c of top) {
        if (this._losClear(pos.x, chestY, pos.z, c.a.pos.x, c.a.pos.y, c.a.pos.z)) {
          return c.a
        }
      }
    }
    return best
  }

  _losClear(x0, y0, z0, x1, y1, z1) {
    const cols = this.city.colliders
    for (let i = 1; i < 9; i++) {
      const t = (i / 10) * 0.88
      const px = x0 + (x1 - x0) * t
      const py = y0 + (y1 - y0) * t
      const pz = z0 + (z1 - z0) * t
      for (let j = 0; j < cols.length; j++) {
        const b = cols[j]
        if (px > b.minX - 0.25 && px < b.maxX + 0.25 && py > b.minY && py < b.maxY && pz > b.minZ - 0.25 && pz < b.maxZ + 0.25) {
          return false
        }
      }
    }
    return true
  }

  _releaseSwing(boost) {
    const p = this.player
    if (!p.swing) return
    p.swing = null
    p.swingCooldown = 0.12
    this.webRope.hide()
    if (boost) {
      const hs = Math.hypot(p.vel.x, p.vel.z)
      // convert downward speed + timing into a clean upward launch
      const lift = 4.2 + Math.min(6.8, hs * 0.12) + clamp(p.vel.y, 0, 12) * 0.22
      p.vel.y = Math.min(23, Math.max(p.vel.y, 0) + lift)
      if (hs > 2) {
        p.vel.x *= 1.05
        p.vel.z *= 1.05
      }
      const hs2 = Math.hypot(p.vel.x, p.vel.z)
      if (hs2 > 50) {
        p.vel.x *= 50 / hs2
        p.vel.z *= 50 / hs2
      }
      this.audio.release()
      this.cam.kick = Math.max(this.cam.kick, 1.4)
      _v1.set(p.pos.x, p.pos.y + 1.2, p.pos.z)
      this.particles.emit(_v1, 0xffffff, 7, { speed: 5, life: 0.35, gravity: 1, radius: 0.4 })
    }
  }

  _stepSwing(h, dx, dz, moveMag) {
    const p = this.player
    const s = p.swing
    if (!s) return null
    s.time += h
    const cam = this.cam
    const hs0 = Math.hypot(p.vel.x, p.vel.z)
    // swing-assist direction: camera forward blended with current momentum
    // so chained swings keep their flow even without steer input
    let ax = -Math.sin(cam.yaw)
    let az = -Math.cos(cam.yaw)
    if (hs0 > 6) {
      ax = ax * 0.45 + (p.vel.x / hs0) * 0.55
      az = az * 0.45 + (p.vel.z / hs0) * 0.55
      const bl = Math.hypot(ax, az) || 1
      ax /= bl
      az /= bl
    }
    let steering = false
    if (moveMag > 0.15) {
      ax = ax * 0.35 + dx * 0.65
      az = az * 0.35 + dz * 0.65
      const l = Math.hypot(ax, az) || 1
      ax /= l
      az /= l
      steering = true
    }
    _v1.set(p.pos.x, p.pos.y + 1.25, p.pos.z)
    _v2.copy(s.anchor).sub(_v1)
    const dist = _v2.length() || 1
    _v2.divideScalar(dist)
    // project aim onto the tangent plane of the pendulum
    const dotA = ax * _v2.x + az * _v2.z
    let tx = ax - dotA * _v2.x
    let ty = -dotA * _v2.y
    let tz = az - dotA * _v2.z
    let tl = Math.hypot(tx, ty, tz)
    if (tl < 0.16) {
      // aim points (nearly) through the anchor: fall back to current tangential velocity
      const vdot = p.vel.x * _v2.x + p.vel.y * _v2.y + p.vel.z * _v2.z
      tx = p.vel.x - vdot * _v2.x
      ty = p.vel.y - vdot * _v2.y
      tz = p.vel.z - vdot * _v2.z
      tl = Math.hypot(tx, ty, tz)
    }
    if (tl > 0.001) {
      const accel = (steering ? 25 : 19) * (0.72 + 0.28 * clamp(1 - hs0 / 46, 0, 1))
      p.vel.x += (tx / tl) * accel * h
      p.vel.y += (ty / tl) * accel * h
      p.vel.z += (tz / tl) * accel * h
    }
    p.vel.multiplyScalar(1 - 0.025 * h)

    // Rope length: keep the bottom of the arc clear of the street, and reel
    // in gently on the descent for extra speed (ease out on the climb).
    const clearLen = Math.max(8.5, s.anchor.y - 3.6)
    if (s.length > clearLen) {
      s.length = Math.max(clearLen, s.length - 26 * h)
    } else if (p.vel.y < 0) {
      s.length = Math.max(8.5, s.length - 1.35 * h)
    } else {
      s.length = Math.min(clearLen, s.length + 0.3 * h)
    }

    const ev = this._integrate(h, 30)
    if (p.grounded) return ev
    let contact = null
    if (ev.wall) {
      contact = ev.wall
      ev.wall = null
    }

    _v1.set(p.pos.x, p.pos.y + 1.25, p.pos.z)
    _v2.copy(_v1).sub(s.anchor)
    const d2 = _v2.length() || 1
    _v2.divideScalar(d2)
    if (d2 > s.length) {
      // Outside the arc: reel the hero in along the line at a capped speed so
      // the entry into the swing reads as a fast web-yank rather than a snap.
      const excess = d2 - s.length
      const pull = Math.min(excess, (16 + Math.min(20, excess * 1.8)) * h)
      p.pos.addScaledVector(_v2, -pull)
      const vn = p.vel.dot(_v2)
      if (vn > 0) p.vel.addScaledVector(_v2, -vn)
      s.reach = excess - pull <= 0.05
      if (s.reach) {
        const vn2 = p.vel.dot(_v2)
        if (vn2 < 0) p.vel.addScaledVector(_v2, -vn2)
      }
    } else if (s.time > 0.1) {
      // Riding the arc: take up slack and keep the velocity tangential so the
      // hero follows a clean pendulum path instead of drifting inward.
      if (d2 < s.length - 0.06) {
        s.length = Math.max(8.5, s.length - Math.min(s.length - d2, 14 * h))
      }
      _v1.set(p.pos.x, p.pos.y + 1.25, p.pos.z)
      _v2.copy(_v1).sub(s.anchor)
      const dd = _v2.length() || 1
      _v2.divideScalar(dd)
      if (Math.abs(dd - s.length) < 0.35) {
        const vn = p.vel.dot(_v2)
        p.vel.addScaledVector(_v2, -vn)
      }
    }
    // A facade clipping the arc makes the hero slide along it while the swing
    // continues; only cling to the wall if genuinely pinned against it.
    const wallHit = this._collideSwingRope(p)
    if (wallHit) contact = contact || wallHit
    if (contact) {
      const n = contact.normal
      const vn = p.vel.x * n.x + p.vel.z * n.z
      if (vn < 0) {
        p.vel.x -= n.x * vn
        p.vel.z -= n.z * vn
      }
      p.vel.x *= 0.992
      p.vel.z *= 0.992
      s.grazes = (s.grazes || 0) + h
      if (s.grazes > 0.55) {
        ev.wall = contact
        return ev
      }
    } else if (s.grazes) {
      s.grazes = Math.max(0, s.grazes - h * 2.2)
    }
    // natural release near the anchor's height on the upswing
    if (s.time > 0.45 && p.pos.y + 1.25 > s.anchor.y - 0.8 && p.vel.y < 2.6) {
      ev.autoRelease = true
    }
    const hs = Math.hypot(p.vel.x, p.vel.z)
    if (hs > 50) {
      p.vel.x *= 50 / hs
      p.vel.z *= 50 / hs
    }
    if (p.vel.y < -58) p.vel.y = -58
    if (p.vel.y > 42) p.vel.y = 42
    return ev
  }

  _collideSwingRope(p) {
    const r = 0.45
    const cols = this.city.colliders
    for (let i = 0; i < cols.length; i++) {
      const b = cols[i]
      if (p.pos.x <= b.minX - r || p.pos.x >= b.maxX + r) continue
      if (p.pos.z <= b.minZ - r || p.pos.z >= b.maxZ + r) continue
      if (p.pos.y >= b.maxY - 0.12 || p.pos.y + 1.8 <= b.minY + 0.02) continue
      const dl = p.pos.x - (b.minX - r)
      const dr = b.maxX + r - p.pos.x
      const db = p.pos.z - (b.minZ - r)
      const df = b.maxZ + r - p.pos.z
      const m = Math.min(dl, dr, db, df)
      if (m === dl) {
        p.pos.x -= dl + 0.02
        return { box: b, normal: new THREE.Vector3(-1, 0, 0) }
      }
      if (m === dr) {
        p.pos.x += dr + 0.02
        return { box: b, normal: new THREE.Vector3(1, 0, 0) }
      }
      if (m === db) {
        p.pos.z -= db + 0.02
        return { box: b, normal: new THREE.Vector3(0, 0, -1) }
      }
      p.pos.z += df + 0.02
      return { box: b, normal: new THREE.Vector3(0, 0, 1) }
    }
    return null
  }

  _attachWall(box, normal, carry = null) {
    const p = this.player
    if (p.pos.y < 0.12) return
    p.wall = { box, normalX: normal.x, normalZ: normal.z, carryUp: 0, carrySide: 0 }
    if (carry) {
      // High-speed slams become a momentum wall-run instead of a dead stop.
      const tx = normal.z
      const tz = -normal.x
      const sideV = carry.x * tx + carry.z * tz
      p.wall.carrySide = clamp(sideV * 0.55, -22, 22)
      p.wall.carryUp = clamp(Math.max(0, carry.y) * 0.5, 0, 18)
    }
    p.swing = null
    p.grounded = false
    p.vel.set(0, 0, 0)
    p.airDashUsed = false
    p.airTime = 0
    p.climbPhase = 0
    const r = 0.45
    if (normal.x > 0) p.pos.x = box.maxX + r + 0.03
    else if (normal.x < 0) p.pos.x = box.minX - r - 0.03
    if (normal.z > 0) p.pos.z = box.maxZ + r + 0.03
    else if (normal.z < 0) p.pos.z = box.minZ - r - 0.03
    this.webRope.hide()
    this.audio.land()
    this.cam.shake = Math.max(this.cam.shake, 0.1)
    _v1.set(
      p.pos.x - normal.x * 0.3,
      p.pos.y + 1.2,
      p.pos.z - normal.z * 0.3,
    )
    this.particles.emit(_v1, 0xd9e2ff, 8, { speed: 3.5, life: 0.35, gravity: 2, radius: 0.3 })
  }

  _stepWall(dt, mv) {
    const p = this.player
    const w = p.wall
    if (!w) return
    const b = w.box
    const r = 0.45
    const climb = mv.y * 7.4 + w.carryUp
    const side = mv.x * 5.4 + w.carrySide
    w.carryUp = Math.max(0, w.carryUp - 30 * dt)
    w.carrySide *= Math.exp(-3.4 * dt)
    // tangent to the right while facing the wall
    const tx = w.normalZ
    const tz = -w.normalX
    p.vel.set(tx * side, climb, tz * side)
    let nx = p.pos.x + p.vel.x * dt
    let ny = p.pos.y + p.vel.y * dt
    let nz = p.pos.z + p.vel.z * dt
    if (w.normalX !== 0) nx = (w.normalX > 0 ? b.maxX : b.minX) + w.normalX * (r + 0.03)
    else nz = (w.normalZ > 0 ? b.maxZ : b.minZ) + w.normalZ * (r + 0.03)
    if (Math.abs(p.vel.x) + Math.abs(p.vel.y) + Math.abs(p.vel.z) > 0.4) {
      p.climbPhase += dt * 8.5
    }

    // reaching the roof: climb on top
    if (ny >= b.maxY - 0.06) {
      p.pos.set(clamp(nx, b.minX + 0.6, b.maxX - 0.6), b.maxY, clamp(nz, b.minZ + 0.6, b.maxZ - 0.6))
      p.wall = null
      p.grounded = true
      p.vel.set(0, 0, 0)
      p.airDashUsed = false
      p.coyote = 0.12
      p.sprintBurst = 0
      this.audio.land()
      return
    }
    // sliding off a corner or reaching the street (compare hero centre to the
    // expanded box faces, since the body hangs r + 0.03 off the wall)
    const offX = nx < b.minX - r - 0.08 || nx > b.maxX + r + 0.08
    const offZ = nz < b.minZ - r - 0.08 || nz > b.maxZ + r + 0.08
    if (offX || offZ) {
      p.wall = null
      p.pos.set(nx, Math.max(0.05, ny), nz)
      p.vel.set(tx * side, climb, tz * side)
      return
    }
    if (ny <= 0.02) {
      p.pos.set(nx, 0, nz)
      p.wall = null
      p.grounded = true
      p.vel.set(0, 0, 0)
      p.airDashUsed = false
      return
    }
    p.pos.set(nx, ny, nz)
    p.grounded = false
    p.airDashUsed = false
  }

  /**
   * Gravity + collision against the ground plane and all building boxes.
   * Uses axis separation and returns landing/wall contact events.
   */
  _integrate(h, gravity) {
    const p = this.player
    const r = 0.45
    const cols = this.city.colliders
    const ev = { wall: null, impact: 0 }

    p.vel.y -= gravity * h
    let py = p.pos.y + p.vel.y * h
    let grounded = false
    if (py <= 0) {
      if (p.vel.y < 0) ev.impact = Math.min(ev.impact, p.vel.y)
      py = 0
      p.vel.y = 0
      grounded = true
    }
    for (let i = 0; i < cols.length; i++) {
      const b = cols[i]
      if (p.pos.x > b.minX - r && p.pos.x < b.maxX + r && p.pos.z > b.minZ - r && p.pos.z < b.maxZ + r) {
        if (p.pos.y >= b.maxY - 0.03 && py <= b.maxY && p.vel.y <= 0) {
          ev.impact = Math.min(ev.impact, p.vel.y)
          py = b.maxY
          p.vel.y = 0
          grounded = true
        }
      }
    }
    p.pos.y = py
    p.grounded = grounded

    // X axis
    let px = p.pos.x + p.vel.x * h
    for (let i = 0; i < cols.length; i++) {
      const b = cols[i]
      if (p.pos.y < b.maxY - 0.12 && p.pos.y + 1.8 > b.minY + 0.02) {
        if (px > b.minX - r && px < b.maxX + r && p.pos.z > b.minZ - r && p.pos.z < b.maxZ + r) {
          if (p.pos.x <= b.minX - r) {
            px = b.minX - r
            if (p.vel.x > 0) p.vel.x = 0
            if (!ev.wall) ev.wall = { box: b, normal: new THREE.Vector3(-1, 0, 0) }
          } else if (p.pos.x >= b.maxX + r) {
            px = b.maxX + r
            if (p.vel.x < 0) p.vel.x = 0
            if (!ev.wall) ev.wall = { box: b, normal: new THREE.Vector3(1, 0, 0) }
          }
        }
      }
    }
    p.pos.x = px

    // Z axis
    let pz = p.pos.z + p.vel.z * h
    for (let i = 0; i < cols.length; i++) {
      const b = cols[i]
      if (p.pos.y < b.maxY - 0.12 && p.pos.y + 1.8 > b.minY + 0.02) {
        if (p.pos.x > b.minX - r && p.pos.x < b.maxX + r && pz > b.minZ - r && pz < b.maxZ + r) {
          if (p.pos.z <= b.minZ - r) {
            pz = b.minZ - r
            if (p.vel.z > 0) p.vel.z = 0
            if (!ev.wall) ev.wall = { box: b, normal: new THREE.Vector3(0, 0, -1) }
          } else if (p.pos.z >= b.maxZ + r) {
            pz = b.maxZ + r
            if (p.vel.z < 0) p.vel.z = 0
            if (!ev.wall) ev.wall = { box: b, normal: new THREE.Vector3(0, 0, 1) }
          }
        }
      }
    }
    p.pos.z = pz
    // if we were grounded before but walked off an edge, gravity resumes next substep
    if (p.grounded && p.vel.y > 0) p.grounded = false
    return ev
  }

  hitWorldPoint(pos, margin = 0) {
    for (const b of this.city.colliders) {
      if (
        pos.x > b.minX - margin &&
        pos.x < b.maxX + margin &&
        pos.y > b.minY - margin &&
        pos.y < b.maxY + margin &&
        pos.z > b.minZ - margin &&
        pos.z < b.maxZ + margin
      ) {
        return b
      }
    }
    return null
  }

  /* ================================================================ */
  /* hero visuals & web lines                                          */
  /* ================================================================ */

  /** Convert a world-space target into right-arm pitch/roll (hero faces +Z locally). */
  _aimArmAt(target, p, out) {
    const dx = target.x - p.pos.x
    const dy = target.y - (p.pos.y + 1.52)
    const dz = target.z - p.pos.z
    const cy = Math.cos(p.yaw)
    const sy = Math.sin(p.yaw)
    const lx = dx * cy - dz * sy
    const lz = dx * sy + dz * cy
    const len = Math.hypot(lx, dy, lz) || 1
    const nx = lx / len
    const ny = dy / len
    const nz = lz / len
    out[0] = Math.atan2(-nz, -ny)
    out[1] = clamp(nx * 1.25, -1.25, 1.25)
  }

  _updateHeroVisual(dt) {
    const p = this.player
    const cam = this.cam
    const h = this.heroModel
    h.root.position.copy(p.pos)
    this.heroLight.position.set(p.pos.x, p.pos.y + 2.3, p.pos.z)

    const hs = Math.hypot(p.vel.x, p.vel.z)
    let targetYaw = p.yaw
    if (p.strike) targetYaw = p.strike.yaw
    else if (p.wall) targetYaw = Math.atan2(-p.wall.normalX, -p.wall.normalZ)
    else if (p.swing || !p.grounded) {
      if (hs > 1.8) targetYaw = Math.atan2(p.vel.x, p.vel.z)
      else if (p.swing) targetYaw = Math.atan2(-Math.sin(cam.yaw), -Math.cos(cam.yaw))
    } else if (hs > 1.0) targetYaw = Math.atan2(p.vel.x, p.vel.z)
    p.yaw = dampAngle(p.yaw, targetYaw, p.strike ? 28 : 14, dt)
    h.root.rotation.set(0, p.yaw, 0)

    let mode = 'idle'
    const state = {
      mode,
      elapsed: this.elapsed,
      speed: hs,
      runPhase: p.runPhase,
      grounded: p.grounded && !p.wall,
      attackT: 0,
      bank: 0,
      climbing: false,
      climbPhase: p.climbPhase,
      vy: p.vel.y,
      dashing: p.dashVisual > 0,
    }
    const rx = Math.cos(p.yaw)
    const rz = -Math.sin(p.yaw)
    let bank = 0
    if (p.dead) {
      mode = 'down'
    } else if (p.strike) {
      mode = 'strike'
      state.attackT = Math.min(1, p.strike.t / p.strike.dur)
      const aimed = this._armAngles || (this._armAngles = [0, 0])
      this._aimArmAt(p.strike.aim, p, aimed)
      state.strikeArmX = aimed[0]
      state.strikeArmZ = aimed[1]
    } else if (p.wall) {
      mode = 'wall'
      state.climbing = Math.abs(p.vel.x) + Math.abs(p.vel.y) + Math.abs(p.vel.z) > 0.5
      state.climbPhase = p.climbPhase
    } else if (p.swing) {
      mode = 'swing'
      bank = clamp(((p.swing.anchor.x - p.pos.x) * rx + (p.swing.anchor.z - p.pos.z) * rz) * 0.028, -0.42, 0.42)
      state.bank = bank
      const aimed = this._armAngles || (this._armAngles = [0, 0])
      this._aimArmAt(p.swing.anchor, p, aimed)
      state.swingArmX = aimed[0]
      state.swingArmZ = aimed[1]
    } else if (p.attackAnim > 0) {
      mode = 'strike'
      state.attackT = 1 - p.attackAnim / 0.3
      const aimed = this._armAngles || (this._armAngles = [0, 0])
      this._aimArmAt(
        _v1.set(
          p.pos.x - Math.sin(cam.yaw) * 30,
          p.pos.y + 1.52 + Math.sin(cam.elev) * 10,
          p.pos.z - Math.cos(cam.yaw) * 30,
        ),
        p,
        aimed,
      )
      state.strikeArmX = aimed[0]
      state.strikeArmZ = aimed[1]
    } else if (!p.grounded) {
      mode = 'air'
      bank = clamp(-(p.vel.x * rx + p.vel.z * rz) * 0.016, -0.4, 0.4)
      state.bank = bank
    } else if (hs > 1.0) {
      mode = 'run'
      p.runPhase += dt * (4.2 + hs * 0.85)
      state.runPhase = p.runPhase
    }
    state.mode = mode
    h.update(dt, state)

    if (p.swing) {
      h.getHandWorldPosition(p.handPos)
      this.webRope.set(p.handPos, p.swing.anchor, true)
    } else {
      this.webRope.hide()
    }
    if (p.strike) {
      if (p.strike.target && p.strike.target.alive) p.strike.target.getTargetPos(p.strike.aim)
      _v1.set(p.pos.x + Math.cos(p.yaw) * 0.2, p.pos.y + 1.35, p.pos.z - Math.sin(p.yaw) * 0.2)
      this.strikeWeb.set(_v1, p.strike.aim, true)
    } else {
      this.strikeWeb.hide()
    }
  }

  /* ================================================================ */
  /* web-strike combat                                                 */
  /* ================================================================ */

  _findStrikeTarget() {
    const p = this.player
    const chest = p.chestPos
    const fx = -Math.sin(this.cam.yaw)
    const fz = -Math.cos(this.cam.yaw)
    let best = null
    let bestScore = Infinity
    const evalTarget = (t, range, bonus = 0, minDist = 1.2) => {
      _v4.copy(t.center)
      if (t.type === 'hive') t.getTargetPos(_v4)
      else if (t.type === 'boss') t.getTargetPos(_v4)
      else _v4.copy(t.center)
      const dx = _v4.x - chest.x
      const dy = _v4.y - chest.y
      const dz = _v4.z - chest.z
      const dist = Math.hypot(dx, dy, dz)
      if (dist > range || dist < minDist) return
      const hd = Math.hypot(dx, dz) || 1
      const dot = (dx * fx + dz * fz) / hd
      const score = dist - Math.max(0, dot) * 6.5 + (dot < 0 ? 6 : 0) - bonus
      if (score < bestScore) {
        bestScore = score
        best = t
      }
    }
    for (const d of this.drones) {
      if (d.alive) evalTarget(d, 36, 0, 0.8)
    }
    for (const h of this.hives) {
      if (h.alive && !h.guardsAlive) evalTarget(h, 36, 3)
    }
    if (this.boss && this.boss.alive && this.boss.spawned) evalTarget(this.boss, 46, 5, 2)
    return best
  }

  _attemptStrike() {
    const p = this.player
    if (p.strike) return
    const target = this._findStrikeTarget()
    if (!target) {
      p.attackAnim = 0.3
      p.strikeCd = 0.3
      this.audio.thwip()
      this.cam.kick = Math.max(this.cam.kick, 0.6)
      return
    }
    this._startStrike(target)
  }

  _startStrike(target) {
    const p = this.player
    const aim = target.getTargetPos(new THREE.Vector3())
    let dx = aim.x - p.pos.x
    let dz = aim.z - p.pos.z
    const hd = Math.hypot(dx, dz) || 1
    dx /= hd
    dz /= hd
    const to = new THREE.Vector3()
    const recoil = new THREE.Vector3()
    let arc = 0.4
    let dur = 0.15
    if (target.type === 'boss') {
      to.set(aim.x - dx * 7.2, 0.18, aim.z - dz * 7.2)
      recoil.set(-dx * 11, 7.6, -dz * 11)
      arc = 0.9
      dur = 0.2
    } else if (target.type === 'hive') {
      to.set(aim.x - dx * 5.2, Math.max(target.roofY + 0.8, aim.y - 2.25), aim.z - dz * 5.2)
      recoil.set(-dx * 7.5, 5.6, -dz * 7.5)
      arc = 0.3
    } else {
      to.set(aim.x - dx * 3.9, Math.max(0.35, aim.y - 1.25), aim.z - dz * 3.9)
      recoil.set(-dx * 6.5, 5.2, -dz * 6.5)
      arc = 0.25
      dur = 0.13
    }
    // never end a strike inside a wall: pop on top of the roof instead
    _v1.set(to.x, to.y + 0.9, to.z)
    if (this.hitWorldPoint(_v1, 0.38)) {
      const b = this.hitWorldPoint(_v1, 0.38)
      if (b) to.y = Math.max(to.y, b.maxY + 0.08)
    }
    if (p.swing) this._releaseSwing(false)
    p.wall = null
    p.grounded = false
    p.vel.set(0, 0, 0)
    p.airDashUsed = false
    p.strikeCd = 0.27
    p.iframes = Math.max(p.iframes, 0.28)
    p.attackAnim = 0
    const yaw = Math.atan2(dx, dz)
    p.yaw = yaw
    p.strike = {
      target,
      t: 0,
      dur,
      from: p.pos.clone(),
      to,
      recoil,
      arc,
      hitDone: false,
      aim,
      yaw,
    }
    this.audio.thwip()
    this.audio.swingWhoosh()
    this.cam.kick = Math.max(this.cam.kick, 1.6)
  }

  _updateStrikeTween(dt) {
    const p = this.player
    const s = p.strike
    if (!s) return
    s.t += dt
    const u = Math.min(1, s.t / s.dur)
    const e = 1 - Math.pow(1 - u, 2.2)
    p.pos.lerpVectors(s.from, s.to, e)
    p.pos.y += Math.sin(Math.PI * u) * s.arc
    if (s.target && s.target.alive) s.target.getTargetPos(s.aim)
    if (u >= 0.58 && !s.hitDone) {
      s.hitDone = true
      this._resolveStrikeHit(s)
    }
    if (u >= 1) {
      p.pos.copy(s.to)
      p.vel.copy(s.recoil)
      p.strike = null
      p.grounded = false
      p.strikeCd = Math.max(p.strikeCd, 0.24)
      p.iframes = Math.max(p.iframes, 0.16)
      p.airDashUsed = false
      this.strikeWeb.hide()
      this.cam.kick = Math.min(4, this.cam.kick + 1.3)
      this.cam.shake = Math.max(this.cam.shake, 0.12)
    }
  }

  _resolveStrikeHit(s) {
    const t = s.target
    if (!t) return
    if (t.alive) t.getTargetPos(s.aim)
    _v1.copy(s.aim)
    this._hitTarget(t, _v1)
  }

  _addCombo(base) {
    this.combo = Math.min(99, this.combo + 1)
    this.comboTimer = 3.2
    this.stats.maxCombo = Math.max(this.stats.maxCombo, this.combo)
    const mult = 1 + Math.min(this.combo - 1, 9) * 0.25
    const pts = Math.round(base * mult)
    this.stats.score += pts
    this.audio.combo(this.combo)
    this.ui.comboPop(this.combo, pts, mult)
    return pts
  }

  _hitTarget(target, hitPos = null) {
    const type = target.type
    if (type === 'drone') {
      if (!target.alive) return
      const pos = hitPos ? hitPos.clone() : target.getTargetPos(new THREE.Vector3())
      const res = target.takeDamage(1)
      this.particles.emit(pos, 0xffffff, 12, { speed: 9, life: 0.4, gravity: 2, radius: 0.3, colors: [0xffffff, 0xffd4fb, 0xff5be0] })
      this.audio.hit()
      if (res === 'destroyed') {
        const hive = target.hive
        this._addCombo(150)
        this.stats.takedowns++
        this.particles.emit(target.center, 0xc77dff, 28, {
          speed: 13,
          life: 0.85,
          gravity: 5,
          radius: 0.5,
          colors: [0xc77dff, 0xff5be0, 0x2b0a3d, 0xffffff],
        })
        this.cam.shake = Math.max(this.cam.shake, 0.2)
        if (hive && hive.alive && !hive.guardsAlive && !hive.exposedNotified) {
          hive.exposedNotified = true
          this.ui.showToast('CORE EXPOSED', 'Web-strike the symbiote core', 'info', 1.8)
        }
      }
    } else if (type === 'hive') {
      if (!target.alive) return
      const pos = hitPos ? hitPos.clone() : target.getTargetPos(new THREE.Vector3())
      if (target.guardsAlive) {
        this.audio.shield()
        this.particles.emit(pos, 0xb86bff, 14, { speed: 9, life: 0.4, gravity: 2, radius: 0.5 })
        return
      }
      const res = target.takeDamage(1)
      this.particles.emit(pos, 0xe8ccff, 18, { speed: 10, life: 0.5, gravity: 3, radius: 0.6, colors: [0xffffff, 0xe8ccff, 0xc77dff] })
      if (res === 'destroyed') {
        this._destroyHive(target)
      } else {
        this._addCombo(60)
        this.audio.hit()
        this.cam.shake = Math.max(this.cam.shake, 0.26)
      }
    } else if (type === 'boss') {
      if (!target.alive) return
      const pos = new THREE.Vector3(target.center.x, target.center.y + 0.4, target.center.z)
      const res = target.takeDamage(1)
      this.particles.emit(pos, 0xffffff, 24, { speed: 14, life: 0.55, gravity: 4, radius: 1.0, colors: [0xffffff, 0xff3b55, 0xffb0bf, 0x6a0f2a] })
      this.audio.hit()
      this.cam.shake = Math.max(this.cam.shake, 0.38)
      if (res === 'destroyed') {
        this._addCombo(3000)
        this.stats.takedowns++
        this.stats.bossDefeated = true
        this.audio.explosion(true)
        this.projectiles.clear(true)
        const gp = new THREE.Vector3(target.group.position.x, target.group.position.y + 3, target.group.position.z)
        this.particles.emit(gp, 0xff2a4d, 110, { speed: 22, life: 1.4, gravity: 7, radius: 2.2, colors: [0xff2a4d, 0xff7a8f, 0x180612, 0xffffff, 0x7a1030] })
        this.particles.emit(gp, 0xffd0d8, 50, { speed: 30, life: 0.9, gravity: 4, radius: 1.2 })
        this.cam.shake = 1.05
        this.cam.kick = 5
        this.player.iframes = 99
        this.winPending = true
        this.winDelay = 1.9
        this.ui.showToast('CARNAGE TITAN DEFEATED', 'The city is safe — for now', 'boss', 2.1)
      } else if (res === 'enrage') {
        this._addCombo(80)
        this.audio.bossRoar()
        this.cam.shake = Math.max(this.cam.shake, 0.55)
        this.ui.showToast('PHASE TWO', 'Carnage Titan is enraged!', 'danger', 2.0)
        this.particles.emit(pos, 0xff2a4d, 36, { speed: 16, life: 0.9, gravity: 3, radius: 1.5 })
      } else {
        this._addCombo(80)
      }
    }
  }

  _destroyHive(hive, silent = false) {
    // NOTE: Hive.takeDamage() already flags the hive as not alive once hp <= 0,
    // so guard against double-destroying with a dedicated flag instead.
    if (!hive || hive.destroyed) return
    hive.destroyed = true
    hive.hp = 0
    hive.alive = false
    hive.hide()
    const center = hive.center.clone()
    const pts = this._addCombo(600)
    this.stats.hives++
    this.stats.takedowns++
    let extra = 0
    for (const d of hive.guards) {
      if (d.alive) {
        d.alive = false
        d.group.visible = false
        this.stats.takedowns++
        extra += 100
        this.particles.emit(d.center, 0xff5be0, 18, { speed: 11, life: 0.7, gravity: 4, radius: 0.4, colors: [0xff5be0, 0xc77dff, 0xffffff] })
      }
    }
    this.stats.score += extra
    const total = pts + extra
    this.projectiles.clear(true)
    this.particles.emit(center, 0xd58bff, 64, {
      speed: 18,
      life: 1.1,
      gravity: 5,
      radius: 1.3,
      colors: [0xd58bff, 0xffffff, 0x8f3dff, 0xff7af0, 0x2b0a3d],
    })
    this.particles.emit(center, 0xffffff, 26, { speed: 26, life: 0.65, gravity: 2, radius: 0.6 })
    this.cam.shake = Math.max(this.cam.shake, 0.65)
    this.audio.hiveBreak()
    this.player.health = Math.min(this.player.maxHealth, this.player.health + 25)
    this.player.safePos.set(hive.x, hive.roofY, hive.z)
    this.player.safeYaw = this.cam.yaw
    const left = this.hives.length - this.stats.hives
    if (!silent) {
      this.ui.showToast(
        'HIVE PURGED',
        left > 0 ? `${left} hive${left === 1 ? '' : 's'} remaining · +${total} pts · +25 HP` : `All hives destroyed · +${total} pts`,
        'hive',
        left > 0 ? 2.2 : 1.6,
      )
    }
    if (left <= 0 && !this.boss.spawned && !this.bossPending) {
      this.bossPending = true
      this.bossDelay = 2.2
    }
  }

  /* ================================================================ */
  /* player damage / respawn                                           */
  /* ================================================================ */

  /** Public alias used by enemy projectiles and attacks. */
  damagePlayer(amount, sourcePos, kind = 'projectile', knockDir = null) {
    return this._damagePlayer(amount, sourcePos, kind, knockDir)
  }

  _damagePlayer(amount, sourcePos, kind = 'projectile', knockDir = null) {
    const p = this.player
    if (this.state !== 'playing' || p.dead || p.iframes > 0 || p.strike || this.debugGod) return false
    p.health = Math.max(0, p.health - amount)
    p.iframes = kind === 'swipe' ? 1.05 : 0.8
    this.combo = 0
    this.comboTimer = 0
    this.heroModel.flashDamage()
    this.ui.flashDamage(kind === 'swipe' || amount >= 12)
    this.audio.hurt()
    this.cam.shake = Math.max(this.cam.shake, kind === 'swipe' ? 0.7 : 0.38)
    _v1.set(0, 0, 0)
    if (knockDir) _v1.copy(knockDir)
    else if (sourcePos) {
      _v1.set(p.pos.x - sourcePos.x, 0, p.pos.z - sourcePos.z)
      if (_v1.lengthSq() < 0.001) _v1.set(1, 0, 0)
      _v1.normalize()
    }
    if (kind === 'swipe') {
      if (p.swing) this._releaseSwing(false)
      p.wall = null
      p.grounded = false
      p.vel.addScaledVector(_v1, 12)
      p.vel.y = Math.max(p.vel.y, 6.5)
    } else if (kind === 'projectile') {
      p.vel.addScaledVector(_v1, 2.6)
      p.vel.y += 1.2
    }
    if (p.health <= 0) this._playerDown()
    return true
  }

  _playerDown() {
    const p = this.player
    if (p.dead) return
    p.dead = true
    p.deadTimer = 1.9
    p.iframes = 0
    this.stats.deaths++
    this.combo = 0
    this.comboTimer = 0
    if (p.swing) this._releaseSwing(false)
    p.wall = null
    p.strike = null
    p.strikeWeb?.hide?.()
    p.vel.set(0, 0, 0)
    this.strikeWeb.hide()
    this.webRope.hide()
    this.projectiles.clear(true)
    this.input.clearHeld()
    this.cam.shake = 0.75
    this.audio.hurt()
    this.ui.flashDamage(true)
    this.ui.showToast('TAKEN DOWN', 'Reconnecting to the web…', 'danger', 1.8)
  }

  _respawnPlayer() {
    const p = this.player
    p.dead = false
    p.health = p.maxHealth
    p.iframes = 2.2
    p.pos.copy(p.safePos)
    if (p.pos.y < 0.02) p.pos.y = 0.02
    p.pos.y += 0.03
    p.vel.set(0, 0, 0)
    p.swing = null
    p.wall = null
    p.strike = null
    p.grounded = true
    p.airDashUsed = false
    p.coyote = 0.12
    p.sprintBurst = 0
    p.dashCd = 0
    p.swingCooldown = 0
    p.attackAnim = 0
    this.cam.yaw = p.safeYaw
    this.cam.elev = 0.27
    this.cam.shake = 0
    this.cam.kick = 0
    this.cam.lastLook = this.elapsed
    p.yaw = this.cam.yaw + Math.PI
    this._snapCamera()
    this.heroModel.root.position.copy(p.pos)
    this.audio.respawn()
    _v1.set(p.pos.x, p.pos.y + 1.2, p.pos.z)
    this.particles.emit(_v1, 0x54e6ff, 26, { speed: 9, life: 0.7, gravity: -1, radius: 0.6, colors: [0x54e6ff, 0xffffff, 0x4d7dff] })
    this.ui.showToast('BACK IN THE FIGHT', 'Spider-sense recharged', 'info', 1.7)
  }

  /* ================================================================ */
  /* HUD / objective marker                                            */
  /* ================================================================ */

  _pushHud() {
    const p = this.player
    let hint = ''
    if (p.dead) hint = ''
    else if (p.wall) {
      hint = this.isTouch ? 'WALL CLING · push stick up to climb · JUMP to leap' : 'WALL CLING · W/S climb · A/D shuffle · SPACE leap · F strike'
    } else if (p.swing) {
      hint = this.isTouch ? 'SWINGING · release SWING to launch' : 'SWINGING · release LMB / SPACE to launch'
    } else {
      const t = this._findStrikeTarget()
      if (t) hint = this.isTouch ? 'TARGET IN RANGE · tap STRIKE' : 'TARGET IN RANGE · F / RMB to web-strike'
      else if (p.grounded) hint = this.isTouch ? 'Hold SWING to launch a web' : 'Hold LMB / SPACE near a building to swing'
      else hint = this.isTouch ? 'Hold SWING to shoot a web' : 'Hold LMB / SPACE to shoot a web'
    }
    this.ui.updateHUD({
      health: Math.ceil(p.health),
      maxHealth: p.maxHealth,
      score: this.stats.score,
      time: this.stats.time,
      timeText: fmtTime(this.stats.time),
      combo: this.combo,
      comboTimer: this.comboTimer,
      hives: this.stats.hives,
      hivesTotal: this.hives.length,
      bossActive: this.boss.alive && this.boss.spawned,
      bossHp: Math.max(0, this.boss.hp),
      bossMax: this.boss.maxHp,
      bossPhase2: this.boss.phase2,
      bossPending: this.bossPending,
      bossSpawning: this.boss.spawned,
      hint,
    })
  }

  setMarkerHidden() {
    if (this.ui && this.ui.setMarker) this.ui.setMarker({ visible: false })
  }

  _updateMarker() {
    const p = this.player
    const camera = this.camera
    camera.updateMatrixWorld()
    let found = false
    let label = ''
    let sub = ''
    let tone = 'hive'
    const tp = _v1
    if (this.boss && this.boss.alive && this.boss.spawned) {
      tp.copy(this.boss.center)
      tp.y += 2.8
      label = 'CARNAGE TITAN'
      sub = `${this.boss.hp}/${this.boss.maxHp} HITS`
      tone = 'boss'
      found = true
    } else if (this.bossPending) {
      tp.set(0, 11, 0)
      label = 'CARNAGE TITAN'
      sub = 'INCOMING'
      tone = 'boss'
      found = true
    } else {
      let best = null
      let bd = Infinity
      for (const h of this.hives) {
        if (!h.alive) continue
        const d = p.pos.distanceToSquared(h.center)
        if (d < bd) {
          bd = d
          best = h
        }
      }
      if (best) {
        tp.copy(best.center)
        tp.y += 4.4
        label = 'SYMBIOTE HIVE'
        const guards = best.guards.filter((d) => d.alive).length
        sub = guards > 0 ? `SHIELDED · ${guards} GUARD${guards === 1 ? '' : 'S'} · ${best.hp} CORE` : `CORE EXPOSED · ${best.hp} HIT${best.hp === 1 ? '' : 'S'}`
        tone = 'hive'
        found = true
      }
    }
    if (!found) {
      this.ui.setMarker({ visible: false })
      return
    }
    const dist = p.pos.distanceTo(tp)
    const view = _v2.copy(tp).applyMatrix4(camera.matrixWorldInverse)
    const behind = view.z > 0
    const proj = _v3.copy(tp).project(camera)
    let nx = proj.x
    let ny = proj.y
    if (behind) {
      nx = -nx
      ny = -ny
    }
    const offscreen = behind || Math.abs(nx) > 0.84 || Math.abs(ny) > 0.64
    const cx = clamp(nx, -0.84, 0.84)
    const cy = clamp(ny, -0.64, 0.66)
    const w = window.innerWidth
    const h = window.innerHeight
    this.ui.setMarker({
      visible: true,
      x: (cx * 0.5 + 0.5) * w,
      y: (-cy * 0.5 + 0.5) * h,
      label,
      sub,
      dist: Math.round(dist),
      tone,
      offscreen,
    })
  }

  /* ================================================================ */
  /* adaptive quality — keeps low-end GPUs / software renderers playable */
  /* ================================================================ */

  _qualityScale() {
    return [1, 0.88, 0.74, 0.62, 0.52][this.qualityTier] ?? 0.52
  }

  _adaptQuality(rawDt) {
    // ignition grace period after state changes, and ignore tab-switch spikes
    if (this.elapsed < 2.5) return
    if (this.state !== 'playing' && this.state !== 'menu') return
    if (!(rawDt > 0) || rawDt > 0.5) return
    const q = this._quality
    q.accum += rawDt
    q.frames++
    if (q.accum < 1.8) return
    const fps = q.frames / q.accum
    q.accum = 0
    q.frames = 0
    if (fps < 26 && this.qualityTier < 4) this._setQualityTier(this.qualityTier + 1)
  }

  _setQualityTier(tier) {
    if (tier === this.qualityTier) return
    this.qualityTier = tier
    const scale = this._qualityScale()
    this.renderer.setPixelRatio(Math.max(0.45, this.baseDpr * scale))
    this.resize()
    if (tier >= 3) {
      // shadows become static (rendered once) to save a full extra scene pass
      this.heroModel.root.traverse((o) => {
        if (o.isMesh) o.castShadow = false
      })
      this.renderer.shadowMap.autoUpdate = false
      this.renderer.shadowMap.needsUpdate = true
    }
    if (tier >= 4) {
      this.renderer.shadowMap.enabled = false
      this.heroLight.visible = false
    }
    if (window.__spiderGame === this) this.debugQualityTier = tier
  }

  resize() {
    const w = window.innerWidth
    const h = window.innerHeight
    const dpr = Math.max(0.45, this.baseDpr * this._qualityScale())
    this.renderer.setPixelRatio(dpr)
    this.renderer.setSize(w, h, false)
    this.camera.aspect = w / h
    this.camera.updateProjectionMatrix()
  }

  /* ================================================================ */
  /* debug helpers (used by automated tests and the console)           */
  /* ================================================================ */

  /**
   * Advance the simulation deterministically without waiting for real-time frames.
   * Renders are coalesced to one per JS task so bulk soak loops (thousands of
   * calls inside one evaluate) never flood the GPU process and trigger a
   * context loss; pass render=false for pure-simulation loops.
   */
  debugStep(seconds, step = 1 / 60, render = true) {
    let remaining = seconds
    let guard = 0
    while (remaining > 1e-6 && guard++ < 4000) {
      const dt = Math.min(step, remaining)
      remaining -= dt
      this.elapsed += dt
      if (this.state === 'playing') {
        this._updatePlaying(dt)
      } else if (this.state === 'win') {
        this._updateWin(dt)
      } else if (this.state === 'menu') {
        this._updateMenu(dt)
      }
    }
    this.audio.setSpeed(this.state === 'playing' ? this.speedFactor : 0)
    if (render && !this._debugRenderQueued) {
      this._debugRenderQueued = true
      queueMicrotask(() => {
        this._debugRenderQueued = false
        this.renderer.render(this.scene, this.camera)
      })
    }
  }

  debugTeleport(x, y, z, yaw = null) {
    const p = this.player
    p.pos.set(x, y, z)
    p.vel.set(0, 0, 0)
    p.grounded = false
    p.wall = null
    p.swing = null
    p.strike = null
    p.dead = false
    p.health = p.maxHealth
    p.iframes = 1.5
    this.webRope.hide()
    this.strikeWeb.hide()
    if (yaw !== null) {
      this.cam.yaw = yaw
      p.yaw = yaw + Math.PI
    }
    this.cam.elev = 0.25
    this.cam.lastLook = this.elapsed
    this.cam.shake = 0
    p.chestPos.set(x, y + 1.25, z)
    this._snapCamera()
  }

  debugKillGuards(id) {
    const h = this.hives[id]
    if (!h) return
    for (const d of h.guards) {
      if (d.alive) {
        d.alive = false
        d.group.visible = false
      }
    }
  }

  debugClearHive(id) {
    const h = this.hives[id]
    if (!h || !h.alive) return
    for (const d of h.guards) {
      if (d.alive) {
        d.alive = false
        d.group.visible = false
      }
    }
    this._destroyHive(h, true)
  }

  debugSpawnBoss() {
    if (this.boss.spawned) return
    for (const h of this.hives) {
      if (h.alive) {
        for (const d of h.guards) {
          if (d.alive) {
            d.alive = false
            d.group.visible = false
          }
        }
        h.hp = 0
        h.alive = false
        h.hide()
        this.stats.hives++
      }
    }
    this.bossPending = false
    this._spawnBoss()
  }

  debugKillBoss() {
    if (!this.boss.spawned) return
    let guard = 30
    while (this.boss.alive && guard-- > 0) this._hitTarget(this.boss, null)
  }

  debugState() {
    const p = this.player
    return {
      state: this.state,
      pos: [p.pos.x, p.pos.y, p.pos.z],
      vel: [p.vel.x, p.vel.y, p.vel.z],
      grounded: p.grounded,
      swinging: !!p.swing,
      swingAnchor: p.swing ? p.swing.anchor.toArray() : null,
      onWall: !!p.wall,
      striking: !!p.strike,
      health: p.health,
      score: this.stats.score,
      time: this.stats.time,
      hives: this.stats.hives,
      hivesAlive: this.hives.filter((h) => h.alive).length,
      bossSpawned: this.boss.spawned,
      bossAlive: this.boss.alive,
      bossHp: this.boss.hp,
      combo: this.combo,
      takedowns: this.stats.takedowns,
      deaths: this.stats.deaths,
      maxCombo: this.stats.maxCombo,
      camera: this.camera.position.toArray(),
    }
  }
}
