/** Kleine Soundeffekte per WebAudio – keine Audiodateien nötig. */
let ctx: AudioContext | null = null
let muted = localStorage.getItem('gp-muted') === '1'

export function isMuted() {
  return muted
}
export function setMuted(m: boolean) {
  muted = m
  localStorage.setItem('gp-muted', m ? '1' : '0')
}

function tone(freq: number, start: number, dur: number, type: OscillatorType = 'sine', gain = 0.15) {
  if (!ctx) return
  const o = ctx.createOscillator()
  const g = ctx.createGain()
  o.type = type
  o.frequency.value = freq
  g.gain.setValueAtTime(0, ctx.currentTime + start)
  g.gain.linearRampToValueAtTime(gain, ctx.currentTime + start + 0.01)
  g.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + start + dur)
  o.connect(g).connect(ctx.destination)
  o.start(ctx.currentTime + start)
  o.stop(ctx.currentTime + start + dur + 0.05)
}

const SOUNDS = {
  pick: () => tone(660, 0, 0.12, 'triangle'),
  buzz: () => {
    tone(220, 0, 0.25, 'square', 0.1)
    tone(330, 0.05, 0.25, 'square', 0.08)
  },
  correct: () => {
    tone(523, 0, 0.15, 'triangle')
    tone(659, 0.12, 0.15, 'triangle')
    tone(784, 0.24, 0.3, 'triangle')
  },
  wrong: () => {
    tone(200, 0, 0.3, 'sawtooth', 0.08)
    tone(150, 0.2, 0.4, 'sawtooth', 0.08)
  },
  daily: () => [392, 523, 659, 784, 1047].forEach((f, i) => tone(f, i * 0.09, 0.25, 'triangle')),
  tick: () => tone(1000, 0, 0.04, 'square', 0.04),
  win: () => [523, 659, 784, 1047, 784, 1047].forEach((f, i) => tone(f, i * 0.14, 0.3, 'triangle')),
}

export type Sound = keyof typeof SOUNDS

export function play(s: Sound) {
  if (muted) return
  try {
    ctx ??= new AudioContext()
    if (ctx.state === 'suspended') void ctx.resume()
    SOUNDS[s]()
  } catch {
    /* kein Audio verfügbar */
  }
}

export function vibrate(ms: number | number[]) {
  if (!muted) navigator.vibrate?.(ms)
}
