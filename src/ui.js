const $ = (id) => document.getElementById(id)

function fmt(n) {
  return Math.round(n).toLocaleString('en-US')
}

export class UI {
  constructor(game, { isTouch = false } = {}) {
    this.game = game
    this.isTouch = isTouch
    this.state = 'menu'

    this.el = {
      loading: $('loading'),
      hud: $('hud'),
      menu: $('menu'),
      pause: $('pause'),
      win: $('win'),
      touch: $('touch-ui'),
      lockHint: $('lock-hint'),
      speedFx: $('speed-fx'),
      damageFx: $('damage-fx'),
      hpFill: $('hp-fill'),
      hpText: $('hp-text'),
      hivePips: $('hive-pips'),
      score: $('score-value'),
      time: $('time-value'),
      hint: $('hint'),
      bossBar: $('boss-bar'),
      bossFill: $('boss-fill'),
      bossHpText: $('boss-hp-text'),
      combo: $('combo'),
      comboNum: $('combo-num'),
      comboMult: $('combo-mult'),
      comboPts: $('combo-pts'),
      comboFill: $('combo-fill'),
      marker: $('marker'),
      markerLabel: $('marker-label'),
      markerSub: $('marker-sub'),
      markerDist: $('marker-dist'),
      toasts: $('toasts'),
      startBtn: $('start-btn'),
      resumeBtn: $('resume-btn'),
      restartBtn: $('restart-btn'),
      quitBtn: $('quit-btn'),
      playAgainBtn: $('play-again-btn'),
      winQuitBtn: $('win-quit-btn'),
      muteBtn: $('mute-btn'),
      pauseBtn: $('pause-btn'),
      iconSound: $('icon-sound'),
      iconMute: $('icon-mute'),
      rankLetter: $('rank-letter'),
      winScore: $('win-score'),
      winTime: $('win-time'),
      winTakedowns: $('win-takedowns'),
      winCombo: $('win-combo'),
      winBonus: $('win-bonus'),
      winDeaths: $('win-deaths'),
    }

    this._cache = {}
    this._comboTimer = 0
    this._comboHideT = null
    this._damageTimer = null
    this._markerOffscreen = null
    this._pipsCount = -1

    this._bind()
  }

  _bind() {
    const g = this.game
    const click = (el, fn) => {
      if (!el) return
      el.addEventListener('click', (e) => {
        e.preventDefault()
        e.stopPropagation()
        g.audio.resume()
        fn()
      })
    }
    click(this.el.startBtn, () => g.startGame())
    click(this.el.resumeBtn, () => g.resumeGame())
    click(this.el.restartBtn, () => g.restartMission())
    click(this.el.quitBtn, () => g.quitToTitle())
    click(this.el.playAgainBtn, () => g.restartMission())
    click(this.el.winQuitBtn, () => g.quitToTitle())
    click(this.el.muteBtn, () => g.toggleMute())
    click(this.el.pauseBtn, () => g.pauseGame())
  }

  hideLoading() {
    if (this.el.loading) this.el.loading.classList.add('done')
  }

  setState(state) {
    this.state = state
    const e = this.el
    e.menu.classList.toggle('hidden', state !== 'menu')
    e.pause.classList.toggle('hidden', state !== 'paused')
    e.win.classList.toggle('hidden', state !== 'win')
    e.hud.classList.toggle('hidden', state !== 'playing' && state !== 'paused')
    const showTouch = this.isTouch && state === 'playing'
    e.touch.classList.toggle('hidden', !showTouch)
    e.lockHint.classList.add('hidden')
    if (state !== 'playing') {
      if (e.damageFx) e.damageFx.className = 'fx-damage'
    }
    if (state === 'menu') {
      e.hud.classList.add('hidden')
      this.setMarker({ visible: false })
    }
    if (state === 'win') {
      this.setMarker({ visible: false })
      if (e.speedFx) e.speedFx.style.opacity = '0'
    }
  }

  setLockHint(visible) {
    if (!this.el.lockHint) return
    this.el.lockHint.classList.toggle('hidden', !visible)
  }

  setMuted(muted) {
    this.el.iconSound.classList.toggle('hidden', muted)
    this.el.iconMute.classList.toggle('hidden', !muted)
  }

  setSpeedFx(v) {
    const el = this.el.speedFx
    if (!el) return
    el.style.opacity = String(Math.min(1, Math.max(0, v)) * 0.85)
  }

  flashDamage(big = false) {
    const el = this.el.damageFx
    if (!el) return
    el.className = 'fx-damage hit' + (big ? ' big' : '')
    clearTimeout(this._damageTimer)
    this._damageTimer = setTimeout(() => {
      el.className = 'fx-damage'
    }, 90)
  }

  showToast(title, sub = '', tone = 'info', duration = 2.4) {
    const root = this.el.toasts
    if (!root) return
    // avoid stacking identical back-to-back titles
    if (root.lastElementChild && root.lastElementChild.dataset.title === title) {
      root.lastElementChild.remove()
    }
    const div = document.createElement('div')
    div.className = `toast toast-${tone}`
    div.dataset.title = title
    const t = document.createElement('div')
    t.className = 'toast-title'
    t.textContent = title
    div.appendChild(t)
    if (sub) {
      const s = document.createElement('div')
      s.className = 'toast-sub'
      s.textContent = sub
      div.appendChild(s)
    }
    root.appendChild(div)
    while (root.childElementCount > 3) root.firstElementChild.remove()
    const life = Math.max(600, duration * 1000)
    setTimeout(() => {
      div.classList.add('out')
      setTimeout(() => div.remove(), 380)
    }, life)
  }

  comboPop(combo, pts, mult) {
    const e = this.el
    if (!e.combo) return
    if (combo < 2) {
      e.combo.classList.add('hidden')
      return
    }
    e.combo.classList.remove('hidden')
    e.comboNum.textContent = String(combo)
    e.comboMult.textContent = `x${mult.toFixed(2).replace(/0$/, '')}`
    e.comboPts.textContent = `+${fmt(pts)}`
    // restart the pop animation
    e.combo.style.animation = 'none'
    void e.combo.offsetWidth
    e.combo.style.animation = ''
    this._comboTimer = 3.2
  }

  updateHUD(d) {
    const e = this.el
    const c = this._cache

    const hp = Math.max(0, Math.ceil(d.health))
    if (c.hp !== hp) {
      c.hp = hp
      e.hpText.textContent = String(hp)
      const pct = Math.max(0, Math.min(100, (d.health / d.maxHealth) * 100))
      e.hpFill.style.width = `${pct}%`
      e.hpFill.classList.toggle('low', pct <= 30)
    }
    if (c.score !== d.score) {
      c.score = d.score
      e.score.textContent = fmt(d.score)
    }
    if (c.timeText !== d.timeText) {
      c.timeText = d.timeText
      e.time.textContent = d.timeText
    }
    if (c.hives !== d.hives || this._pipsCount !== d.hivesTotal) {
      c.hives = d.hives
      this._pipsCount = d.hivesTotal
      let html = ''
      for (let i = 0; i < d.hivesTotal; i++) {
        html += `<span class="hive-pip${i < d.hives ? ' destroyed' : ''}"><i></i></span>`
      }
      e.hivePips.innerHTML = html
    }
    if (c.hint !== d.hint) {
      c.hint = d.hint
      e.hint.textContent = d.hint
    }

    // combo timer bar
    if (d.combo >= 2) {
      e.combo.classList.remove('hidden')
      const f = Math.max(0, Math.min(1, d.comboTimer / 3.2))
      e.comboFill.style.transform = `scaleX(${f})`
    } else if (!e.combo.classList.contains('hidden')) {
      e.combo.classList.add('hidden')
    }

    // boss bar
    const showBoss = d.bossActive || d.bossPending
    if (c.showBoss !== showBoss) {
      c.showBoss = showBoss
      e.bossBar.classList.toggle('hidden', !showBoss)
    }
    if (showBoss) {
      const hpKey = `${d.bossActive}|${d.bossHp}|${d.bossMax}|${d.bossPhase2}`
      if (c.bossKey !== hpKey) {
        c.bossKey = hpKey
        const pct = d.bossActive ? Math.max(0, Math.min(100, (d.bossHp / d.bossMax) * 100)) : 100
        e.bossFill.style.width = `${pct}%`
        e.bossFill.classList.toggle('enraged', !!d.bossPhase2)
        e.bossHpText.textContent = d.bossActive ? `${Math.max(0, d.bossHp)} / ${d.bossMax} HITS` : 'INCOMING'
      }
    }
  }

  setMarker(m) {
    const e = this.el
    if (!e.marker) return
    if (!m || !m.visible) {
      if (!e.marker.classList.contains('hidden')) e.marker.classList.add('hidden')
      return
    }
    e.marker.classList.remove('hidden')
    e.marker.style.transform = `translate3d(${m.x.toFixed(1)}px, ${m.y.toFixed(1)}px, 0)`
    if (e.marker.dataset.tone !== m.tone) {
      e.marker.dataset.tone = m.tone
      e.markerLabel.textContent = m.label
    }
    if (this._cache.msub !== m.sub) {
      this._cache.msub = m.sub
      e.markerSub.textContent = m.sub
    }
    if (this._cache.mdist !== m.dist) {
      this._cache.mdist = m.dist
      e.markerDist.textContent = `${m.dist}m`
    }
    const off = !!m.offscreen
    if (this._markerOffscreen !== off) {
      this._markerOffscreen = off
      e.marker.classList.toggle('offscreen', off)
    }
    if (off) {
      const cx = window.innerWidth / 2
      const cy = window.innerHeight / 2
      const ang = Math.atan2(m.y - cy, m.x - cx)
      const arrow = e.marker.querySelector('.marker-arrow')
      if (arrow) arrow.style.transform = `rotate(${ang + Math.PI / 4}rad)`
    } else {
      const arrow = e.marker.querySelector('.marker-arrow')
      if (arrow) arrow.style.transform = ''
    }
  }

  showWin(stats, rank) {
    const e = this.el
    e.rankLetter.textContent = rank
    e.rankLetter.className = `rank-letter rank-${rank}`
    e.winScore.textContent = fmt(stats.score)
    e.winTime.textContent = stats.time
    e.winTakedowns.textContent = fmt(stats.takedowns)
    e.winCombo.textContent = `${stats.maxCombo} HITS`
    e.winBonus.textContent = `+${fmt(stats.timeBonus)}`
    e.winDeaths.textContent = String(stats.deaths)
  }
}
