// Background music. If `src` is given it loops that file; otherwise it plays a
// generated, upbeat little tune (Web Audio), so the site has sound with no audio assets.

const midi = (n) => 440 * 2 ** ((n - 69) / 12)

const BPM = 112
const STEP = 60 / BPM / 2 // one eighth note

// One chord per bar: C – Am – F – G, each as [bass root, chord tones].
const BARS = [
  { root: 36, tones: [60, 64, 67] },
  { root: 33, tones: [57, 60, 64] },
  { root: 41, tones: [57, 60, 65] },
  { root: 43, tones: [59, 62, 67] },
]
const SCALE = [72, 74, 76, 79, 81, 84, 86, 88] // C major pentatonic, bright register

// Eighth-note rhythms for the melody (1 = play). Mostly syncopated and bouncy.
const RHYTHMS = [
  [1, 0, 1, 1, 0, 1, 0, 0],
  [1, 1, 0, 1, 0, 1, 1, 0],
  [1, 0, 0, 1, 1, 0, 1, 0],
  [0, 1, 1, 0, 1, 0, 1, 1],
]
const BASS = [1, 0, 0, 1, 1, 0, 1, 0]

const pick = (arr) => arr[Math.floor(Math.random() * arr.length)]

// A 4-bar melody that walks the pentatonic scale, landing on chord tones on the downbeat.
function makePhrase() {
  let idx = 2
  return BARS.map((bar) => {
    const rhythm = pick(RHYTHMS)
    return rhythm.map((hit, i) => {
      if (!hit) return null
      if (i === 0) {
        const chordTones = SCALE.filter((n) => bar.tones.some((t) => (n - t) % 12 === 0))
        const target = pick(chordTones)
        idx = SCALE.indexOf(target)
      } else {
        idx = Math.max(0, Math.min(SCALE.length - 1, idx + pick([-2, -1, 1, 1, 2])))
      }
      return SCALE[idx]
    })
  })
}

function createSynth() {
  const ctx = new AudioContext()
  const master = ctx.createGain()
  master.gain.value = 0
  const comp = ctx.createDynamicsCompressor()
  master.connect(comp).connect(ctx.destination)

  // Short, light slapback echo — just enough sparkle.
  const echo = ctx.createDelay(1)
  echo.delayTime.value = STEP * 1.5
  const echoFb = ctx.createGain()
  echoFb.gain.value = 0.2
  const echoWet = ctx.createGain()
  echoWet.gain.value = 0.18
  echo.connect(echoFb).connect(echo)
  echo.connect(echoWet).connect(master)

  const noise = ctx.createBuffer(1, ctx.sampleRate * 0.2, ctx.sampleRate)
  const data = noise.getChannelData(0)
  for (let i = 0; i < data.length; i++) data[i] = Math.random() * 2 - 1

  const env = (t, peak, decay, attack = 0.004) => {
    const g = ctx.createGain()
    g.gain.setValueAtTime(0.0001, t)
    g.gain.exponentialRampToValueAtTime(peak, t + attack)
    g.gain.exponentialRampToValueAtTime(0.0001, t + decay)
    return g
  }

  const osc = (type, freq, t, dur, out) => {
    const o = ctx.createOscillator()
    o.type = type
    o.frequency.value = freq
    o.connect(out)
    o.start(t)
    o.stop(t + dur + 0.05)
    return o
  }

  // Marimba-ish: sine body plus a quiet, quickly decaying 4th harmonic for the "tok".
  const marimba = (note, t, vel = 1) => {
    const f = midi(note)
    const body = env(t, 0.16 * vel, 0.55)
    const click = env(t, 0.05 * vel, 0.08)
    body.connect(master)
    body.connect(echo)
    click.connect(master)
    osc('sine', f, t, 0.6, body)
    osc('sine', f * 4, t, 0.1, click)
  }

  const bass = (note, t) => {
    const g = env(t, 0.22, 0.28, 0.006)
    const lp = ctx.createBiquadFilter()
    lp.type = 'lowpass'
    lp.frequency.value = 700
    lp.connect(g).connect(master)
    osc('triangle', midi(note), t, 0.3, lp)
  }

  // Ukulele-style off-beat strum: chord tones staggered by a few ms.
  const strum = (tones, t) => {
    tones.forEach((n, i) => {
      const s = t + i * 0.012
      const g = env(s, 0.035, 0.18)
      const lp = ctx.createBiquadFilter()
      lp.type = 'lowpass'
      lp.frequency.value = 2400
      lp.connect(g).connect(master)
      osc('square', midi(n), s, 0.2, lp)
    })
  }

  const shaker = (t, accent) => {
    const src = ctx.createBufferSource()
    src.buffer = noise
    const hp = ctx.createBiquadFilter()
    hp.type = 'highpass'
    hp.frequency.value = 7000
    const g = env(t, accent ? 0.06 : 0.03, 0.05, 0.002)
    src.connect(hp).connect(g).connect(master)
    src.start(t)
    src.stop(t + 0.06)
  }

  const kick = (t) => {
    const o = ctx.createOscillator()
    const g = env(t, 0.35, 0.22, 0.002)
    o.frequency.setValueAtTime(140, t)
    o.frequency.exponentialRampToValueAtTime(45, t + 0.12)
    o.connect(g).connect(master)
    o.start(t)
    o.stop(t + 0.25)
  }

  let phrase = makePhrase()
  let phraseRepeats = 0
  let step = 0
  let nextTime = ctx.currentTime + 0.1

  const playStep = (t) => {
    const barIndex = Math.floor(step / 8) % BARS.length
    const i = step % 8
    const bar = BARS[barIndex]

    if (i % 4 === 0) kick(t)
    if (BASS[i]) bass(i === 0 ? bar.root : bar.root + (i === 4 ? 7 : 12), t)
    if (i % 4 === 2) strum(bar.tones, t)
    shaker(t, i % 2 === 1)
    const note = phrase[barIndex][i]
    if (note) marimba(note, t, i === 0 ? 1 : 0.8)

    step++
    // Repeat each phrase a few times so it sounds like a tune, then vary it.
    if (step % 32 === 0 && ++phraseRepeats >= 3) {
      phrase = makePhrase()
      phraseRepeats = 0
    }
  }

  const timer = setInterval(() => {
    while (nextTime < ctx.currentTime + 0.15) {
      // Light swing on the off-beats keeps it bouncy.
      playStep(nextTime + (step % 2 ? STEP * 0.12 : 0))
      nextTime += STEP
    }
  }, 25)

  let suspendTimer
  return {
    play() {
      clearTimeout(suspendTimer)
      ctx.resume()
      nextTime = Math.max(nextTime, ctx.currentTime + 0.05)
      master.gain.cancelScheduledValues(ctx.currentTime)
      master.gain.setTargetAtTime(0.8, ctx.currentTime, 0.4)
    },
    pause() {
      master.gain.cancelScheduledValues(ctx.currentTime)
      master.gain.setTargetAtTime(0, ctx.currentTime, 0.15)
      suspendTimer = setTimeout(() => ctx.suspend(), 600)
    },
    destroy() {
      clearInterval(timer)
      ctx.close()
    },
  }
}

function createFilePlayer(src) {
  const audio = new Audio(src)
  audio.loop = true
  audio.volume = 0.5
  return {
    play: () => audio.play().catch(() => {}),
    pause: () => audio.pause(),
    destroy: () => audio.pause(),
  }
}

let player = null

export function getPlayer(src) {
  if (!player) player = src ? createFilePlayer(src) : createSynth()
  return player
}
