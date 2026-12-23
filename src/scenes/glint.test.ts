import { beforeEach, describe, expect, it } from 'vitest'
import { Group, Mesh, MeshStandardMaterial, SphereGeometry } from 'three'
import { GLINT_GLOW, GLINT_TIMES, glintClock, glow, glowChanged } from './world3d.tsx'

// The glint: a soft gold wave that shows a child which things in a 3D world can be tapped.

const store = new Map<string, string>()
Object.assign(globalThis, {
  sessionStorage: {
    getItem: (k: string) => store.get(k) ?? null,
    setItem: (k: string, v: string) => { store.set(k, v) },
  },
})

/** The brightest any thing at screen position x glows between from and to seconds. */
function peak(shine: (x: number) => number, clock: { t: number }, from: number, to: number, x = 0) {
  let top = 0
  for (clock.t = from; clock.t <= to; clock.t += 0.02) top = Math.max(top, shine(x))
  return top
}

describe('glint', () => {
  let clock: { t: number }
  beforeEach(() => { store.clear(); clock = { t: 0 } })
  const make = (still = false) => glintClock('test', still, () => clock.t)

  it('waits for the world to settle, then sweeps from left to right', () => {
    const g = make()
    expect(peak(g.shine, clock, 0, GLINT_TIMES.first - 0.05)).toBe(0)
    // Within one wave, a thing at the left glows before a thing at the right.
    const when = (x: number) => {
      const c = { t: 0 }, h = glintClock('test-x', false, () => c.t)
      for (c.t = GLINT_TIMES.first; c.t < GLINT_TIMES.first + 3; c.t += 0.01) if (h.shine(x) > GLINT_GLOW / 2) return c.t
      return Infinity
    }
    expect(when(-1)).toBeLessThan(when(0))
    expect(when(0)).toBeLessThan(when(1))
    expect(peak(g.shine, clock, GLINT_TIMES.first, GLINT_TIMES.first + 2)).toBeGreaterThan(GLINT_GLOW * 0.9)
  })

  it('repeats every few seconds until a thing is tapped, and each thing glows once a wave', () => {
    const g = make()
    for (let n = 0; n < 3; n++) {
      const start = GLINT_TIMES.first + n * GLINT_TIMES.every
      expect(peak(g.shine, clock, start, start + 2)).toBeGreaterThan(GLINT_GLOW * 0.9)
      // Quiet between waves: it never flashes more than once a wave.
      expect(peak(g.shine, clock, start + 2.2, start + GLINT_TIMES.every - 0.1)).toBe(0)
    }
  })

  it('after a tap, comes back only when the world is left alone', () => {
    const g = make()
    clock.t = 3
    g.tapped()
    expect(peak(g.shine, clock, 3, 3 + GLINT_TIMES.idle - 0.1)).toBe(0)
    expect(peak(g.shine, clock, 3 + GLINT_TIMES.idle, 3 + GLINT_TIMES.idle + 2)).toBeGreaterThan(GLINT_GLOW * 0.9)
    // A tap is kept for the visit: a world opened again does not glint at once.
    const again = make()
    expect(peak(again.shine, clock, clock.t, clock.t + GLINT_TIMES.idle - 1)).toBe(0)
  })

  it('stops while a finger is on the world', () => {
    const g = make()
    clock.t = GLINT_TIMES.first + 0.6
    g.touch(true)
    expect(peak(g.shine, clock, clock.t, 40)).toBe(0)
  })

  it('with reduced motion, every thing glows together and slowly', () => {
    const g = make(true)
    // Frames come every 1/50 s; the wave starts on the first frame after it is due.
    peak(g.shine, clock, 0, GLINT_TIMES.first + 1.2)
    const left = g.shine(-1), right = g.shine(1)
    expect(left).toBeGreaterThan(0)
    expect(right).toBe(left)
    // Less than a third of the full glow change in a tenth of a second: no flash.
    clock.t += 0.1
    expect(Math.abs(g.shine(0) - left)).toBeLessThan(GLINT_GLOW / 3)
  })
})

describe('glow', () => {
  it('gives a lamp back its own colour and brightness exactly, after any glow', () => {
    // A traffic light's red lamp, off: red glow at strength 0. The street only changes its strength.
    const lamp = new MeshStandardMaterial({ emissive: '#E6261F', emissiveIntensity: 0 })
    const g = new Group()
    g.add(new Mesh(new SphereGeometry(), lamp))
    for (const a of [0.1, GLINT_GLOW, 0.2, 0.003]) glow(g, a)
    expect(lamp.emissive.getHexString()).not.toBe('e6261f')
    glow(g, 0)
    expect(lamp.emissive.getHexString()).toBe('e6261f')
    expect(lamp.emissiveIntensity).toBe(0)
    expect(lamp.userData.own).toBeUndefined()
  })

  it('always ends a glow, even when the last step of a wave is tiny', () => {
    expect(glowChanged(0.003, 0)).toBe(true)
    expect(glowChanged(0, 0)).toBe(false)
    // Tiny steps in the middle of a glow are skipped, to save work.
    expect(glowChanged(0.2, 0.202)).toBe(false)
    expect(glowChanged(0, 0.003)).toBe(false)
    // A whole wave, frame by frame, ends with the glow written back to 0.
    const c = { t: 0 }, gl = glintClock('test-end', false, () => c.t)
    let was = 0
    for (c.t = 0; c.t < GLINT_TIMES.first + 4; c.t += 1 / 60) {
      const a = gl.shine(0.3)
      if (glowChanged(was, a)) was = a
    }
    expect(was).toBe(0)
  })
})
