// Short sounds for topics that have a real sound in daily life (Hank's choice, 2026-12-18): the
// garbage truck's 給愛麗絲, the walk signal's 布穀 call and the EasyCard 嗶. We play the notes
// ourselves with the Web Audio API, so there are no recordings and no rights to check: Für Elise
// (Beethoven, 1810) is long out of copyright, and the other two are simple tones. The sound starts
// softly when the page opens, stops for the voice or a video, and a child can turn it off.

type Note = [midi: number | null, units: number]
type Tune = { unit: number; repeat: number; gap: number; tone: 'box' | 'soft' | 'beep'; notes: Note[] }

const ELISE_A: Note[] = [[76, 1], [75, 1], [76, 1], [75, 1], [76, 1], [71, 1], [74, 1], [72, 1], [69, 3]]
const ELISE_B: Note[] = [[60, 1], [64, 1], [69, 1], [71, 3]]

export const TUNES: Record<string, Tune> = {
  // The opening of Für Elise, as Taiwan's garbage trucks play it, in a music-box sound.
  'garbage-truck': {
    unit: 0.17, repeat: 2, gap: 1, tone: 'box',
    notes: [...ELISE_A, ...ELISE_B, [64, 1], [68, 1], [71, 1], [72, 3], [64, 1], ...ELISE_A, ...ELISE_B, [64, 1], [72, 1], [71, 1], [69, 4]],
  },
  // 布穀: the call the accessible walk signal uses for north–south (道路交通標誌標線號誌設置規則 §194).
  'traffic-light': { unit: 0.22, repeat: 4, gap: 0.8, tone: 'soft', notes: [[79, 1], [75, 2]] },
  // One 嗶, like a card reader.
  easycard: { unit: 0.16, repeat: 1, gap: 0, tone: 'beep', notes: [[95, 1]] },
}

const KEY = 'wonder-book.music'
const VOLUME = 0.07

export function musicOn(): boolean {
  try {
    return localStorage.getItem(KEY) !== 'off'
  } catch {
    return true // Storage can be blocked (private browsing); the sound then stays on for this visit.
  }
}

export function setMusicOn(on: boolean) {
  try {
    localStorage.setItem(KEY, on ? 'on' : 'off')
  } catch {
    // See musicOn: without storage the choice lasts for this visit only.
  }
}

let ctx: AudioContext | null = null
let out: GainNode | null = null
let waiting: (() => void) | null = null

const hz = (midi: number) => 440 * 2 ** ((midi - 69) / 12)

/** Seconds a tune lasts, all repeats included. */
export const tuneLength = (tune: Tune) =>
  tune.repeat * tune.notes.reduce((s, [, u]) => s + u * tune.unit, 0) + (tune.repeat - 1) * tune.gap

function schedule(tune: Tune, c: AudioContext, gain: GainNode) {
  let at = c.currentTime + 0.05
  for (let r = 0; r < tune.repeat; r++) {
    for (const [midi, units] of tune.notes) {
      const len = units * tune.unit
      if (midi !== null) {
        // A music box rings on after the note; a soft call fades in and out; a beep is flat.
        const ring = tune.tone === 'box' ? Math.max(len, 0.6) : len
        const env = c.createGain()
        env.connect(gain)
        env.gain.setValueAtTime(0.0001, at)
        env.gain.exponentialRampToValueAtTime(1, at + (tune.tone === 'soft' ? 0.05 : 0.008))
        env.gain.exponentialRampToValueAtTime(0.0001, at + ring)
        const partials = tune.tone === 'box' ? [[1, 1], [2, 0.3], [3, 0.1]] : [[1, 1]]
        for (const [k, level] of partials) {
          const osc = c.createOscillator()
          const g = c.createGain()
          osc.type = tune.tone === 'beep' ? 'square' : 'sine'
          osc.frequency.value = hz(midi) * k
          g.gain.value = level * (tune.tone === 'beep' ? 0.35 : 1)
          osc.connect(g).connect(env)
          osc.start(at)
          osc.stop(at + ring + 0.05)
        }
      }
      at += len
    }
    at += tune.gap
  }
}

/** Plays a topic's sound once, if it has one and sound is on. Safe to call when the page opens. */
export function startMusic(id: string) {
  stopMusic()
  const tune = TUNES[id]
  if (!tune || !musicOn() || typeof AudioContext === 'undefined') return
  ctx ??= new AudioContext()
  const c = ctx
  const gain = c.createGain()
  gain.gain.value = VOLUME
  gain.connect(c.destination)
  out = gain
  let started = false
  const go = () => {
    if (waiting) window.removeEventListener('pointerdown', waiting)
    waiting = null
    if (out !== gain || started) return
    started = true
    schedule(tune, c, gain)
  }
  if (c.state === 'running') return go()
  // A page opened from a link has had no tap yet, so the browser keeps sound paused until one comes.
  c.resume().then(() => { if (c.state === 'running') go() }).catch(() => {})
  waiting = () => { void c.resume().then(go) }
  window.addEventListener('pointerdown', waiting, { once: true })
}

export function stopMusic() {
  if (waiting) window.removeEventListener('pointerdown', waiting)
  waiting = null
  if (out) {
    out.gain.value = 0
    out.disconnect()
    out = null
  }
}
