export class Input {
  constructor(canvas, opts = {}) {
    this.canvas = canvas
    this.isTouch =
      opts.forceTouch ||
      (typeof window !== 'undefined' &&
        (window.matchMedia('(pointer: coarse)').matches ||
          (navigator.maxTouchPoints > 0 && window.innerWidth < 1024)))
    this.keys = new Set()
    this.lookDX = 0
    this.lookDY = 0
    this.mouseSwingHeld = false
    this.spaceHeld = false
    this.touchSwingHeld = false
    this.keyFHeld = false
    this.mouseRightHeld = false
    this.touchStrikeHeld = false
    this.touchMoveX = 0
    this.touchMoveY = 0
    this.jumpQueued = false
    this.strikeQueued = false
    this.dashQueued = false
    this.pauseQueued = false
    this.muteQueued = false
    this.pointerLocked = false
    this.onLockChange = null
    this.onAnyInput = null
    this.lookTouchId = null
    this.lookLastX = 0
    this.lookLastY = 0
    this.joyPointerId = null
    this.enabled = false

    this._bindKeyboard()
    this._bindMouse()
    this._bindPointerLock()
    if (opts.touchElements) this._bindTouch(opts.touchElements)
  }

  _bindKeyboard() {
    window.addEventListener('keydown', (e) => {
      const code = e.code
      if (
        ['Space', 'ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'KeyW', 'KeyA', 'KeyS', 'KeyD'].includes(code)
      ) {
        e.preventDefault()
      }
      if (e.repeat) {
        if (code === 'Space') return
        this.keys.add(code)
        return
      }
      this.keys.add(code)
      if (!this.enabled) {
        if (code === 'Escape' || code === 'KeyP') this.pauseQueued = true
        return
      }
      if (this.onAnyInput) this.onAnyInput()
      if (code === 'Space') {
        this.spaceHeld = true
        this.jumpQueued = true
      } else if (code === 'KeyF' || code === 'KeyJ') {
        this.keyFHeld = true
        this.strikeQueued = true
      } else if (code === 'ShiftLeft' || code === 'ShiftRight') {
        this.dashQueued = true
      } else if (code === 'KeyP' || code === 'Escape') {
        this.pauseQueued = true
      } else if (code === 'KeyM') {
        this.muteQueued = true
      }
    })
    window.addEventListener('keyup', (e) => {
      const code = e.code
      this.keys.delete(code)
      if (code === 'Space') this.spaceHeld = false
      if (code === 'KeyF' || code === 'KeyJ') this.keyFHeld = false
    })
    window.addEventListener('blur', () => this.clearHeld())
    document.addEventListener('visibilitychange', () => {
      if (document.hidden) this.clearHeld()
    })
  }

  _isUiTarget(target) {
    return !!(target && target.closest && target.closest('button, a, input, .overlay, .touch-ui, .hud-btn'))
  }

  _bindMouse() {
    window.addEventListener('mousedown', (e) => {
      if (!this.enabled) return
      if (this._isUiTarget(e.target)) return
      if (this.onAnyInput) this.onAnyInput()
      if (e.button === 0) {
        this.mouseSwingHeld = true
        if (!this.pointerLocked && !this.isTouch && this.onRequestLock) this.onRequestLock()
      } else if (e.button === 2) {
        this.mouseRightHeld = true
        this.strikeQueued = true
      }
    })
    window.addEventListener('mouseup', (e) => {
      if (e.button === 0) this.mouseSwingHeld = false
      if (e.button === 2) this.mouseRightHeld = false
    })
    window.addEventListener('contextmenu', (e) => {
      if (this.enabled) e.preventDefault()
    })
    window.addEventListener('mousemove', (e) => {
      if (!this.enabled || this.isTouch) return
      if (this.pointerLocked) {
        this.lookDX += e.movementX || 0
        this.lookDY += e.movementY || 0
      }
    })
  }

  _bindPointerLock() {
    document.addEventListener('pointerlockchange', () => {
      this.pointerLocked = document.pointerLockElement === this.canvas
      if (this.onLockChange) this.onLockChange(this.pointerLocked)
    })
    document.addEventListener('pointerlockerror', () => {
      this.pointerLocked = false
    })
  }

  requestLock() {
    if (this.isTouch) return
    if (document.pointerLockElement === this.canvas) return
    try {
      const p = this.canvas.requestPointerLock()
      if (p && p.catch) p.catch(() => {})
    } catch (e) {
      /* pointer lock optional */
    }
  }

  exitLock() {
    if (document.pointerLockElement) {
      try {
        document.exitPointerLock()
      } catch (e) {
        /* ignore */
      }
    }
    this.pointerLocked = false
  }

  _bindTouch(els) {
    const { joystick, joystickKnob, lookZone, buttons } = els

    const updateJoy = (e) => {
      const rect = joystick.getBoundingClientRect()
      const cx = rect.left + rect.width / 2
      const cy = rect.top + rect.height / 2
      let dx = e.clientX - cx
      let dy = e.clientY - cy
      const maxR = rect.width * 0.34
      const len = Math.hypot(dx, dy)
      if (len > maxR) {
        dx = (dx / len) * maxR
        dy = (dy / len) * maxR
      }
      this.touchMoveX = dx / maxR
      this.touchMoveY = -dy / maxR
      if (joystickKnob) joystickKnob.style.transform = `translate(${dx}px, ${dy}px)`
    }
    const resetJoy = () => {
      this.joyPointerId = null
      this.touchMoveX = 0
      this.touchMoveY = 0
      if (joystickKnob) joystickKnob.style.transform = 'translate(0px, 0px)'
      joystick.classList.remove('active')
    }
    if (joystick) {
      joystick.addEventListener('pointerdown', (e) => {
        e.preventDefault()
        if (this.joyPointerId !== null) return
        this.joyPointerId = e.pointerId
        try {
          joystick.setPointerCapture(e.pointerId)
        } catch (err) {
          /* ignore */
        }
        joystick.classList.add('active')
        if (this.onAnyInput) this.onAnyInput()
        updateJoy(e)
      })
      joystick.addEventListener('pointermove', (e) => {
        if (e.pointerId !== this.joyPointerId) return
        e.preventDefault()
        updateJoy(e)
      })
      const end = (e) => {
        if (e.pointerId === this.joyPointerId) resetJoy()
      }
      joystick.addEventListener('pointerup', end)
      joystick.addEventListener('pointercancel', end)
      joystick.addEventListener('lostpointercapture', end)
    }

    if (lookZone) {
      lookZone.addEventListener('pointerdown', (e) => {
        if (this.lookTouchId !== null) return
        e.preventDefault()
        this.lookTouchId = e.pointerId
        this.lookLastX = e.clientX
        this.lookLastY = e.clientY
        try {
          lookZone.setPointerCapture(e.pointerId)
        } catch (err) {
          /* ignore */
        }
        if (this.onAnyInput) this.onAnyInput()
      })
      lookZone.addEventListener('pointermove', (e) => {
        if (e.pointerId !== this.lookTouchId) return
        e.preventDefault()
        const dx = e.clientX - this.lookLastX
        const dy = e.clientY - this.lookLastY
        this.lookLastX = e.clientX
        this.lookLastY = e.clientY
        this.lookDX += dx * 1.9
        this.lookDY += dy * 1.9
      })
      const end = (e) => {
        if (e.pointerId === this.lookTouchId) this.lookTouchId = null
      }
      lookZone.addEventListener('pointerup', end)
      lookZone.addEventListener('pointercancel', end)
      lookZone.addEventListener('lostpointercapture', end)
    }

    if (buttons) {
      for (const btn of Object.values(buttons)) {
        if (!btn) continue
        const action = btn.dataset.action
        const down = (e) => {
          e.preventDefault()
          e.stopPropagation()
          try {
            btn.setPointerCapture(e.pointerId)
          } catch (err) {
            /* ignore */
          }
          btn.classList.add('pressed')
          if (this.onAnyInput) this.onAnyInput()
          if (action === 'swing') this.touchSwingHeld = true
          else if (action === 'jump') this.jumpQueued = true
          else if (action === 'strike') {
            this.touchStrikeHeld = true
            this.strikeQueued = true
          } else if (action === 'dash') this.dashQueued = true
        }
        const up = (e) => {
          e.preventDefault()
          btn.classList.remove('pressed')
          if (action === 'swing') this.touchSwingHeld = false
          else if (action === 'strike') this.touchStrikeHeld = false
        }
        btn.addEventListener('pointerdown', down)
        btn.addEventListener('pointerup', up)
        btn.addEventListener('pointercancel', up)
        btn.addEventListener('lostpointercapture', up)
        btn.addEventListener('contextmenu', (e) => e.preventDefault())
      }
    }
  }

  clearHeld() {
    this.keys.clear()
    this.mouseSwingHeld = false
    this.spaceHeld = false
    this.touchSwingHeld = false
    this.keyFHeld = false
    this.mouseRightHeld = false
    this.touchStrikeHeld = false
    this.touchMoveX = 0
    this.touchMoveY = 0
    this.jumpQueued = false
    this.strikeQueued = false
    this.dashQueued = false
  }

  resetAll() {
    this.clearHeld()
    this.lookDX = 0
    this.lookDY = 0
    this.pauseQueued = false
    this.muteQueued = false
  }

  get swingHeld() {
    return this.mouseSwingHeld || this.spaceHeld || this.touchSwingHeld
  }

  get strikeHeld() {
    return this.mouseRightHeld || this.keyFHeld || this.touchStrikeHeld
  }

  get sprintHeld() {
    return this.keys.has('ShiftLeft') || this.keys.has('ShiftRight')
  }

  /** Camera-relative move vector, magnitude clamped to 1. X = right, Y = forward. */
  getMove() {
    let x = 0
    let y = 0
    if (this.keys.has('KeyD') || this.keys.has('ArrowRight')) x += 1
    if (this.keys.has('KeyA') || this.keys.has('ArrowLeft')) x -= 1
    if (this.keys.has('KeyW') || this.keys.has('ArrowUp')) y += 1
    if (this.keys.has('KeyS') || this.keys.has('ArrowDown')) y -= 1
    x += this.touchMoveX
    y += this.touchMoveY
    const len = Math.hypot(x, y)
    if (len > 1) {
      x /= len
      y /= len
    }
    return { x, y, mag: Math.min(1, len) }
  }

  consumeLook() {
    const dx = this.lookDX
    const dy = this.lookDY
    this.lookDX = 0
    this.lookDY = 0
    return { dx, dy }
  }

  consumePause() {
    const v = this.pauseQueued
    this.pauseQueued = false
    return v
  }

  consumeMute() {
    const v = this.muteQueued
    this.muteQueued = false
    return v
  }

  consumeJump() {
    const v = this.jumpQueued
    this.jumpQueued = false
    return v
  }

  consumeStrike() {
    const v = this.strikeQueued
    this.strikeQueued = false
    return v
  }

  consumeDash() {
    const v = this.dashQueued
    this.dashQueued = false
    return v
  }
}
