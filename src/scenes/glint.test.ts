import { beforeEach, describe, expect, it } from 'vitest'
import { Group, Mesh, MeshStandardMaterial, SphereGeometry } from 'three'
import { GLINT_GLOW, GLINT_TIMES, SLOT, glintClock, glow, glowChanged } from './world3d.tsx'

// The glint: a soft gold spotlight that shows a child which things in a 3D world can be tapped.

const store = new Map<string, string>()
Object.assign(globalThis, {
  sessionStorage: {
    getItem: (k: string) => store.get(k) ?? null,
    setItem: (k: string, v: string) => { store.set(k, v) },
  },
})

/** Ten things spread across the screen, from the left (-0.9) to the right (0.9). */
const THINGS = [...Array(10)].map((_, i) => [`t${i}`, -0.9 + i * 0.2] as const)
type Clock = ReturnType<typeof glintClock>

/** Steps the clock frame by frame (1/50 s) from from to to; every thing asks for its glow each frame.
 * Gives the brightest glow of each thing, and the most things lit at the same moment. */
function run(g: Clock, clock: { t: number }, from: number, to: number) {
  const top: Record<string, number> = {}
  let together = 0
  for (clock.t = from; clock.t <= to; clock.t += 0.02) {
    let n = 0
    for (const [id, x] of THINGS) {
      const a = g.shine(id, x)
      top[id] = Math.max(top[id] ?? 0, a)
      if (a > 0.05) n++
    }
    together = Math.max(together, n)
  }
  const lit = Object.keys(top).filter((id) => top[id] > GLINT_GLOW * 0.9)
  return { peak: Math.max(0, ...Object.values(top)), lit, together }
}
/** One glint lasts this long: a short start, then three things one after another. */
const ONE = 0.2 + 3 * SLOT + 0.1

describe('glint', () => {
  let clock: { t: number }
  beforeEach(() => { store.clear(); clock = { t: 0 } })
  const make = (still = false) => glintClock('test', still, () => clock.t)

  it('waits for the world to settle, then lights three things one at a time, from left to right', () => {
    const g = make()
    expect(run(g, clock, 0, GLINT_TIMES.first - 0.05).peak).toBe(0)
    // When each thing first glows brightly in this glint.
    const when: Record<string, number> = {}
    for (clock.t = GLINT_TIMES.first; clock.t < GLINT_TIMES.first + ONE; clock.t += 0.02) {
      let n = 0
      for (const [id, x] of THINGS) {
        const a = g.shine(id, x)
        if (a > 0.05) n++
        if (a > GLINT_GLOW * 0.9) when[id] ??= clock.t
      }
      // Never more than one thing at a time: a calm spotlight, not a flash of everything.
      expect(n).toBeLessThanOrEqual(1)
    }
    const lit = Object.keys(when)
    expect(lit).toHaveLength(3)
    expect(g.lit()).toEqual([])
    // Spread over the screen: one at the left, one in the middle, one at the right, in that order.
    const xs = lit.map((id) => THINGS.find(([t]) => t === id)![1])
    expect(xs[0]).toBeLessThan(-0.3)
    expect(xs[2]).toBeGreaterThan(0.3)
    const times = lit.map((id) => when[id])
    expect(times).toEqual(times.toSorted((p, q) => p - q))
  })

  it('repeats every few seconds until a thing is tapped, each time with other things, until all had a turn', () => {
    const g = make()
    const had = new Set<string>()
    // The things ask from the first frame on, before the first glint.
    run(g, clock, 0, GLINT_TIMES.first - 0.05)
    // Ten things in three runs (4, 4 and 2 long): four glints light every thing once.
    for (let n = 0; n < 4; n++) {
      const start = GLINT_TIMES.first + n * GLINT_TIMES.every
      const { lit, together } = run(g, clock, start, start + ONE)
      expect(lit.length).toBeGreaterThanOrEqual(2)
      expect(lit.length).toBeLessThanOrEqual(3)
      expect(together).toBe(1)
      for (const id of lit) { expect(had.has(id), `${id} lit twice`).toBe(false); had.add(id) }
      // Quiet between glints.
      expect(run(g, clock, start + ONE + 0.1, start + GLINT_TIMES.every - 0.1).peak).toBe(0)
    }
    expect(had.size).toBe(10)
  })

  it('lights only things on the screen', () => {
    const g = make()
    // A thing at x 3 is off the screen to the right; NaN is behind the camera.
    let off = 0
    for (clock.t = 0; clock.t < GLINT_TIMES.first + ONE; clock.t += 0.02) {
      for (const [id, x] of THINGS.slice(0, 2)) g.shine(id, x)
      off = Math.max(off, g.shine('far', 3), g.shine('behind', NaN))
    }
    expect(off).toBe(0)
  })

  it('in a zone a child picked, lights only that zone\'s things', () => {
    const zone = new Set(['t1', 't5', 't8'])
    const g = glintClock('test-zone', false, () => clock.t, () => zone)
    run(g, clock, 0, GLINT_TIMES.first - 0.05)
    const { lit } = run(g, clock, GLINT_TIMES.first, GLINT_TIMES.first + ONE)
    expect(lit.toSorted()).toEqual(['t1', 't5', 't8'])
  })

  it('after a tap, comes back only when the world is left alone', () => {
    const g = make()
    run(g, clock, 0, GLINT_TIMES.first - 0.1)
    clock.t = 3
    g.tapped()
    expect(run(g, clock, 3, 3 + GLINT_TIMES.idle - 0.1).peak).toBe(0)
    expect(run(g, clock, 3 + GLINT_TIMES.idle, 3 + GLINT_TIMES.idle + ONE).peak).toBeGreaterThan(GLINT_GLOW * 0.9)
    // A tap is kept for the visit: a world opened again does not glint at once.
    const again = make()
    expect(run(again, clock, clock.t, clock.t + GLINT_TIMES.idle - 1).peak).toBe(0)
  })

  it('stops while a finger is on the world', () => {
    const g = make()
    run(g, clock, 0, GLINT_TIMES.first + 0.6)
    g.touch(true)
    expect(run(g, clock, clock.t, 40).peak).toBe(0)
  })

  it('with reduced motion, the three things glow together and slowly', () => {
    const g = make(true)
    // Frames come every 1/50 s; the glint starts on the first frame after it is due.
    run(g, clock, 0, GLINT_TIMES.first + 1.2)
    const [a, b, c] = g.lit()
    const x = (id: string) => THINGS.find(([t]) => t === id)![1]
    const one = g.shine(a, x(a))
    expect(one).toBeGreaterThan(0)
    expect(g.shine(b, x(b))).toBe(one)
    expect(g.shine(c, x(c))).toBe(one)
    // Less than a third of the full glow change in a tenth of a second: no flash.
    clock.t += 0.1
    expect(Math.abs(g.shine(a, x(a)) - one)).toBeLessThan(GLINT_GLOW / 3)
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
    // A whole glint, frame by frame, ends with the glow written back to 0.
    const c = { t: 0 }, gl = glintClock('test-end', false, () => c.t)
    let was = 0
    for (c.t = 0; c.t < GLINT_TIMES.first + ONE + 0.5; c.t += 1 / 60) {
      gl.shine('left', -0.5)
      gl.shine('right', 0.5)
      const a = gl.shine('mid', 0)
      if (glowChanged(was, a)) was = a
    }
    expect(was).toBe(0)
  })
})
