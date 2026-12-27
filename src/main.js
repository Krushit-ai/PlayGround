import './styles.css'
import { Game } from './game.js'
import { UI } from './ui.js'

function boot() {
  const canvas = document.getElementById('game-canvas')
  const touchQuery =
    window.matchMedia('(pointer: coarse)').matches ||
    (navigator.maxTouchPoints > 0 && window.innerWidth < 1024)

  const touchElements = touchQuery
    ? {
        joystick: document.getElementById('joystick'),
        joystickKnob: document.getElementById('joystick-knob'),
        lookZone: document.getElementById('look-zone'),
        buttons: {
          swing: document.querySelector('[data-action="swing"]'),
          jump: document.querySelector('[data-action="jump"]'),
          strike: document.querySelector('[data-action="strike"]'),
          dash: document.querySelector('[data-action="dash"]'),
        },
      }
    : null

  // Game needs ui in its constructor; construct with a temporary placeholder then bind.
  let uiRef = null
  const game = new Game({
    canvas,
    ui: new Proxy(
      {},
      {
        get(_t, prop) {
          const target = uiRef
          if (!target) return () => {}
          const v = target[prop]
          return typeof v === 'function' ? v.bind(target) : v
        },
      },
    ),
    touchElements,
  })
  const ui = new UI(game, { isTouch: game.isTouch })
  uiRef = ui
  game.ui = ui

  // first-run defaults
  game.cam.yaw = 0.38
  game.cam.elev = 0.23
  ui.setState('menu')

  // pointer-lock hint + crosshair toggling
  let hintTimer = 0
  const lockCheck = () => {
    requestAnimationFrame(lockCheck)
    if (game.state === 'playing' && !game.isTouch && !game.input.pointerLocked) {
      hintTimer += 1
      if (hintTimer > 45) ui.setLockHint(true)
    } else {
      hintTimer = 0
      ui.setLockHint(false)
    }
  }
  requestAnimationFrame(lockCheck)

  // Dismiss the loading veil as soon as the first frame has been painted
  let hidden = false
  const hideLoading = () => {
    if (hidden) return
    hidden = true
    ui.hideLoading()
  }
  requestAnimationFrame(() => requestAnimationFrame(hideLoading))
  setTimeout(hideLoading, 1200)

  // Pause when the tab loses focus mid-game
  document.addEventListener('visibilitychange', () => {
    if (document.hidden && game.state === 'playing') game.pauseGame()
  })

  window.__spiderGame = game
  window.__spiderUI = ui
}

if (document.readyState === 'loading') {
  window.addEventListener('DOMContentLoaded', boot, { once: true })
} else {
  boot()
}
