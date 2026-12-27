/* Lightweight procedural sound engine — no external audio files required. */
export class AudioEngine {
  constructor() {
    this.ctx = null
    this.master = null
    this.windGain = null
    this.windFilter = null
    this.noiseBuffer = null
    this.muted = false
    this.ready = false
  }

  init() {
    if (this.ready) return
    const AC = window.AudioContext || window.webkitAudioContext
    if (!AC) return
    try {
      this.ctx = new AC()
      this.master = this.ctx.createGain()
      this.master.gain.value = this.muted ? 0 : 0.55
      this.master.connect(this.ctx.destination)

      // shared noise buffer (2 seconds)
      const sr = this.ctx.sampleRate
      const len = sr * 2
      const buf = this.ctx.createBuffer(1, len, sr)
      const data = buf.getChannelData(0)
      let last = 0
      for (let i = 0; i < len; i++) {
        const white = Math.random() * 2 - 1
        last = last * 0.62 + white * 0.38
        data[i] = last * 0.85
      }
      this.noiseBuffer = buf
      this.ready = true

      // wind bed
      const windSrc = this.ctx.createBufferSource()
      windSrc.buffer = buf
      windSrc.loop = true
      this.windFilter = this.ctx.createBiquadFilter()
      this.windFilter.type = 'bandpass'
      this.windFilter.frequency.value = 420
      this.windFilter.Q.value = 0.55
      this.windGain = this.ctx.createGain()
      this.windGain.gain.value = 0.0
      windSrc.connect(this.windFilter).connect(this.windGain).connect(this.master)
      windSrc.start()

      // low city hum
      const humSrc = this.ctx.createBufferSource()
      humSrc.buffer = buf
      humSrc.loop = true
      const humFilter = this.ctx.createBiquadFilter()
      humFilter.type = 'lowpass'
      humFilter.frequency.value = 140
      const humGain = this.ctx.createGain()
      humGain.gain.value = 0.12
      humSrc.connect(humFilter).connect(humGain).connect(this.master)
      humSrc.start(0, 0.8)

      // soft pad drone, gives the dusk city a mood
      const padGain = this.ctx.createGain()
      padGain.gain.value = 0.022
      padGain.connect(this.master)
      for (const f of [55, 82.4, 110.2]) {
        const osc = this.ctx.createOscillator()
        osc.type = 'triangle'
        osc.frequency.value = f
        osc.connect(padGain)
        osc.start()
      }
    } catch (e) {
      this.ready = false
    }
  }

  resume() {
    if (!this.ready) this.init()
    if (this.ctx && this.ctx.state === 'suspended') this.ctx.resume().catch(() => {})
  }

  toggleMute() {
    this.muted = !this.muted
    if (this.master && this.ctx) {
      this.master.gain.setTargetAtTime(this.muted ? 0 : 0.55, this.ctx.currentTime, 0.03)
    }
    return this.muted
  }

  setSpeed(speed) {
    if (!this.ready || !this.windGain) return
    const t = this.ctx.currentTime
    const f = Math.min(1, Math.max(0, (speed - 5) / 38))
    this.windGain.gain.setTargetAtTime(f * f * 0.36, t, 0.12)
    this.windFilter.frequency.setTargetAtTime(380 + f * 950, t, 0.15)
  }

  _tone({ freq = 440, endFreq = null, dur = 0.2, type = 'sine', vol = 0.15, delay = 0, filter = null }) {
    if (!this.ready || this.muted) return
    try {
      const ctx = this.ctx
      const t0 = ctx.currentTime + delay
      const osc = ctx.createOscillator()
      const g = ctx.createGain()
      osc.type = type
      osc.frequency.setValueAtTime(Math.max(20, freq), t0)
      if (endFreq != null) osc.frequency.exponentialRampToValueAtTime(Math.max(20, endFreq), t0 + dur)
      g.gain.setValueAtTime(0.0001, t0)
      g.gain.exponentialRampToValueAtTime(Math.max(0.0002, vol), t0 + 0.012)
      g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur)
      let node = osc
      if (filter) {
        const bq = ctx.createBiquadFilter()
        bq.type = filter.type || 'lowpass'
        bq.frequency.value = filter.freq || 800
        bq.Q.value = filter.q || 0.7
        node.connect(bq)
        node = bq
      }
      node.connect(g).connect(this.master)
      osc.start(t0)
      osc.stop(t0 + dur + 0.03)
    } catch (e) {
      /* audio is non-critical */
    }
  }

  _noise({ dur = 0.2, vol = 0.2, delay = 0, type = 'bandpass', freq = 1200, endFreq = null, q = 0.8, attack = 0.01 }) {
    if (!this.ready || this.muted) return
    try {
      const ctx = this.ctx
      const t0 = ctx.currentTime + delay
      const src = ctx.createBufferSource()
      src.buffer = this.noiseBuffer
      src.loop = true
      const flt = ctx.createBiquadFilter()
      flt.type = type
      flt.Q.value = q
      flt.frequency.setValueAtTime(Math.max(30, freq), t0)
      if (endFreq != null) flt.frequency.exponentialRampToValueAtTime(Math.max(30, endFreq), t0 + dur)
      const g = ctx.createGain()
      g.gain.setValueAtTime(0.0001, t0)
      g.gain.exponentialRampToValueAtTime(Math.max(0.0002, vol), t0 + attack)
      g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur)
      src.connect(flt).connect(g).connect(this.master)
      src.start(t0, Math.random() * 1.2)
      src.stop(t0 + dur + 0.04)
    } catch (e) {
      /* ignore */
    }
  }

  thwip() {
    this._noise({ dur: 0.16, vol: 0.3, type: 'bandpass', freq: 3600, endFreq: 900, q: 2.2, attack: 0.004 })
    this._tone({ freq: 760, endFreq: 1700, dur: 0.11, type: 'triangle', vol: 0.07 })
  }

  swingWhoosh() {
    this._noise({ dur: 0.42, vol: 0.16, type: 'lowpass', freq: 420, endFreq: 1500, q: 0.9, attack: 0.08 })
  }

  release() {
    this._noise({ dur: 0.34, vol: 0.2, type: 'bandpass', freq: 650, endFreq: 2600, q: 0.9, attack: 0.02 })
    this._tone({ freq: 190, endFreq: 82, dur: 0.22, type: 'sine', vol: 0.13 })
  }

  jump() {
    this._tone({ freq: 170, endFreq: 390, dur: 0.16, type: 'sine', vol: 0.12 })
    this._noise({ dur: 0.1, vol: 0.1, type: 'highpass', freq: 1400 })
  }

  land() {
    this._noise({ dur: 0.14, vol: 0.18, type: 'lowpass', freq: 220, endFreq: 90, q: 0.7 })
  }

  dash() {
    this._noise({ dur: 0.24, vol: 0.25, type: 'bandpass', freq: 1900, endFreq: 420, q: 1.2, attack: 0.008 })
    this._tone({ freq: 300, endFreq: 620, dur: 0.16, type: 'sawtooth', vol: 0.05, filter: { freq: 900 } })
  }

  hit() {
    this._noise({ dur: 0.1, vol: 0.34, type: 'bandpass', freq: 1800, endFreq: 500, q: 1.2, attack: 0.003 })
    this._tone({ freq: 150, endFreq: 48, dur: 0.14, type: 'square', vol: 0.16, filter: { freq: 520 } })
    this._tone({ freq: 1300, endFreq: 820, dur: 0.07, type: 'triangle', vol: 0.06 })
  }

  shield() {
    this._tone({ freq: 520, endFreq: 880, dur: 0.15, type: 'triangle', vol: 0.1 })
    this._tone({ freq: 1040, endFreq: 760, dur: 0.12, type: 'sine', vol: 0.06, delay: 0.02 })
  }

  hurt() {
    this._tone({ freq: 230, endFreq: 76, dur: 0.3, type: 'sawtooth', vol: 0.18, filter: { freq: 780 } })
    this._noise({ dur: 0.2, vol: 0.22, type: 'lowpass', freq: 900, endFreq: 240 })
  }

  explosion(big = false) {
    const d = big ? 1.25 : 0.6
    this._noise({ dur: d, vol: big ? 0.5 : 0.34, type: 'lowpass', freq: 900, endFreq: 70, q: 0.8, attack: 0.01 })
    this._tone({ freq: big ? 88 : 120, endFreq: 28, dur: d * 0.85, type: 'sine', vol: big ? 0.42 : 0.3 })
    if (big) {
      this._noise({ dur: 1.4, vol: 0.2, type: 'lowpass', freq: 180, endFreq: 50, q: 0.6, delay: 0.15 })
    }
  }

  hiveBreak() {
    this.explosion(false)
    this._tone({ freq: 880, endFreq: 260, dur: 0.4, type: 'triangle', vol: 0.11, delay: 0.05 })
    ;[660, 880, 1320, 1760].forEach((f, i) =>
      this._tone({ freq: f, dur: 0.16, type: 'sine', vol: 0.08, delay: 0.12 + i * 0.06 }),
    )
  }

  combo(level = 2) {
    const f = 620 + Math.min(level, 12) * 55
    this._tone({ freq: f, endFreq: f * 1.25, dur: 0.09, type: 'triangle', vol: 0.055 })
  }

  droneShot() {
    this._tone({ freq: 420, endFreq: 170, dur: 0.16, type: 'square', vol: 0.045, filter: { freq: 900 } })
  }

  bossShot() {
    this._tone({ freq: 280, endFreq: 95, dur: 0.22, type: 'sawtooth', vol: 0.1, filter: { freq: 700 } })
    this._noise({ dur: 0.14, vol: 0.1, type: 'bandpass', freq: 700, endFreq: 300 })
  }

  bossRoar() {
    this._tone({ freq: 96, endFreq: 42, dur: 1.35, type: 'sawtooth', vol: 0.3, filter: { type: 'lowpass', freq: 480, q: 2 } })
    this._tone({ freq: 143, endFreq: 61, dur: 1.2, type: 'sawtooth', vol: 0.16, filter: { type: 'lowpass', freq: 560, q: 2 } })
    this._noise({ dur: 1.2, vol: 0.22, type: 'lowpass', freq: 620, endFreq: 130, q: 1.2, attack: 0.06 })
  }

  denied() {
    this._tone({ freq: 170, endFreq: 120, dur: 0.14, type: 'square', vol: 0.06, filter: { freq: 500 } })
  }

  respawn() {
    this._tone({ freq: 180, endFreq: 720, dur: 0.5, type: 'triangle', vol: 0.1 })
    this._tone({ freq: 360, endFreq: 1440, dur: 0.45, type: 'sine', vol: 0.05, delay: 0.08 })
  }

  ui() {
    this._tone({ freq: 520, endFreq: 760, dur: 0.07, type: 'triangle', vol: 0.08 })
  }

  victory() {
    const notes = [523.25, 659.25, 783.99, 1046.5, 1318.5]
    notes.forEach((f, i) => {
      this._tone({ freq: f, dur: 0.5, type: 'triangle', vol: 0.11, delay: 0.12 + i * 0.12 })
      this._tone({ freq: f / 2, dur: 0.5, type: 'sine', vol: 0.07, delay: 0.12 + i * 0.12 })
    })
    this._noise({ dur: 0.8, vol: 0.06, type: 'highpass', freq: 2400, delay: 0.1 })
  }
}
