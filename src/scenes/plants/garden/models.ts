// Low-poly models for the 植物 garden, in My Little Places units (a model stands on y = 0 and faces +z).
// Ported from myLittlePlaces/src/garden/models.ts: `tree` (its big shade tree; also in autumn colours
// for 葉子變色), `sunflowers` (its sunflower, five in a bed), `bush`, `tulips`, and `stump` (the stump
// under its little bird, with its rings); `can` is its watering can (myLittlePlaces/src/garden/scene.ts).
// The rest are ours, made the same way and in the same palette.

import type { BufferGeometry } from 'three'
import { box, cone, cyl, ico, maker, merged, sph, torus, xf, type Vec } from './parts.ts'

const BARK = '#8b5a3c'

/** A big, broad shade tree: thick trunk with root flares and a layered round crown, in the given colours. */
export function tree(crownColours = ['#4e9a45', '#5aa84d', '#4a9142', '#62b354', '#458a3e', '#6cbf5a', '#5fb050']): BufferGeometry {
  const { part } = maker(18)
  const P = [
    part(cyl(0.26, 0.42, 1.9, 9), BARK, [0, 0.95, 0]),
    part(cyl(0.08, 0.13, 1.1, 6), BARK, [0.5, 1.9, 0.1], [0, 0, -0.85]),
    part(cyl(0.08, 0.13, 1.0, 6), BARK, [-0.45, 2.0, -0.05], [0.1, 0, 0.8]),
    part(cyl(0.07, 0.11, 0.9, 6), BARK, [0.05, 2.1, -0.45], [-0.8, 0, 0]),
    part(sph(0.1, 6, 4), '#5a3a22', [0, 1.1, 0.36], undefined, [1, 1.4, 0.6]),
  ]
  for (let i = 0; i < 5; i++) {
    const a = (i / 5) * Math.PI * 2 + 0.3
    P.push(part(cone(0.16, 0.6, 5), '#7f5236', [Math.cos(a) * 0.38, 0.12, Math.sin(a) * 0.38], [Math.sin(a) * 1.25, 0, -Math.cos(a) * 1.25]))
  }
  const crown: [Vec, number][] = [[[0, 2.85, 0], 1.25], [[1.05, 2.45, 0.2], 0.9], [[-1.0, 2.5, 0.05], 0.88], [[0.2, 2.4, 0.95], 0.8], [[-0.25, 2.5, -0.95], 0.82], [[0.35, 3.65, 0.25], 0.72], [[-0.55, 3.45, 0.3], 0.6]]
  crown.forEach(([p, r], i) => P.push(part(ico(r, 1), crownColours[i % crownColours.length], p)))
  return merged(P)
}
/** 楓香 in autumn: the same tree, its crown red, orange and yellow. */
export const AUTUMN = ['#e8552e', '#f39a2b', '#d8402a', '#f6c23b', '#e4702f', '#f2b134', '#d9502c']
/** The falling leaves' colours. */
export const LEAVES = ['#e8552e', '#f39a2b', '#f6c23b', '#d8402a', '#f2b134']

/** One sunflower of My Little Places: stem, two leaves, and a head turned to the front. */
function flower(part: ReturnType<typeof maker>['part'], h: number, tilt: number): BufferGeometry[] {
  const head = [part(cyl(0.24, 0.22, 0.1, 14), '#6b4423', [0, 0, 0], [Math.PI / 2, 0, 0]), part(cyl(0.16, 0.16, 0.11, 10), '#4a2c14', [0, 0, 0.01], [Math.PI / 2, 0, 0])]
  for (let i = 0; i < 14; i++) {
    const a = (i / 14) * Math.PI * 2
    head.push(part(sph(1, 6, 4), i % 2 ? '#ffc61a' : '#ffd84a', [Math.cos(a) * 0.36, Math.sin(a) * 0.36, -0.01], [0, 0, a + Math.PI / 2], [0.07, 0.17, 0.025]))
  }
  return [
    part(cyl(0.035, 0.05, h, 6), '#5c9a3c', [0, h / 2, 0]),
    part(sph(1, 8, 5), '#6aaa48', [0.16, h * 0.4, 0], [0, 0, -0.7], [0.08, 0.22, 0.04]),
    part(sph(1, 8, 5), '#6aaa48', [-0.15, h * 0.62, 0], [0, 0, 0.7], [0.07, 0.19, 0.04]),
    ...xf(head, [0, h + 0.05, 0.05], [tilt, 0, 0]),
  ]
}

/** A raised bed of five sunflowers with a wooden edge. */
export function sunflowers(): BufferGeometry {
  const { part } = maker(13)
  const P = [part(box(2.8, 0.22, 1.1), '#7a5236', [0, 0.11, 0], undefined, undefined, 0.15), part(box(2.95, 0.16, 0.1), '#c4936a', [0, 0.12, 0.58]), part(box(2.95, 0.16, 0.1), '#c4936a', [0, 0.12, -0.58])]
  const at: [number, number, number, number][] = [[-1.05, 0, 1.4, 0.2], [-0.5, -0.25, 1.75, 0.25], [0, 0.15, 1.5, 0.15], [0.55, -0.2, 1.85, 0.25], [1.05, 0.1, 1.45, 0.2]]
  at.forEach(([x, z, h, tilt], i) => P.push(...xf(flower(part, h, tilt), [x, 0.2, z], [0, (i - 2) * 0.12, 0])))
  return merged(P)
}

/** A round bush with little flowers. */
export function bush(): BufferGeometry {
  const { part } = maker(17)
  const P = [part(ico(0.45, 1), '#5fa84e', [0, 0.35, 0]), part(ico(0.35, 1), '#6fbf5a', [0.38, 0.27, 0.12]), part(ico(0.32, 1), '#58a048', [-0.35, 0.25, 0.1]), part(ico(0.26, 1), '#67b453', [0.05, 0.22, -0.32])]
  const dots: Vec[] = [[0.1, 0.78, 0.2], [-0.3, 0.55, 0.3], [0.45, 0.5, 0.3], [-0.05, 0.6, 0.4], [0.3, 0.68, -0.1]]
  dots.forEach((p, i) => P.push(part(ico(0.06, 0), i % 2 ? '#ffffff' : '#ff9fbf', p)))
  return merged(P)
}

/** A little patch of tulips. */
export function tulips(): BufferGeometry {
  const { part } = maker(14)
  const P = [part(cyl(0.62, 0.7, 0.1, 12), '#7a5236', [0, 0.04, 0], undefined, undefined, 0.15)]
  const COLS = ['#ff5d8f', '#ff8fab', '#ff4d6d', '#ffb3c6', '#ff6f91']
  const spots: Vec[] = [[0, 0, 0.75], [0.32, 0.2, 0.62], [-0.3, 0.18, 0.68], [0.15, -0.3, 0.58], [-0.22, -0.28, 0.66]]
  spots.forEach(([x, z, h], i) => {
    const cup = [0, 1, 2].map((k) => {
      const a = (k / 3) * Math.PI * 2
      return part(sph(1, 8, 6), COLS[i], [Math.cos(a) * 0.04, 0, Math.sin(a) * 0.04], [Math.sin(a) * 0.25, 0, -Math.cos(a) * 0.25], [0.085, 0.15, 0.07])
    })
    P.push(part(cyl(0.02, 0.025, h, 5), '#5c9a3c', [x, h / 2 + 0.05, z]), part(sph(1, 6, 5), '#6aaa48', [x + 0.05, 0.25, z], [0.2, i, -0.4], [0.05, 0.24, 0.09]), ...xf(cup, [x, h + 0.12, z]))
  })
  return merged(P)
}

/** 年輪: a cut stump with its rings on top, and a log lying with its cut end to the front. */
export function stump(): BufferGeometry {
  const { part } = maker(20)
  const rings = (r: number, y: number, rot: Vec = [Math.PI / 2, 0, 0]) => [0.78, 0.56, 0.36, 0.18].map((k) => part(torus(r * k, 0.018, 3, 18), '#b98a5e', [0, y, 0], rot))
  const P = [
    part(cyl(0.48, 0.56, 0.6, 10), '#9a6a44', [0, 0.3, 0]),
    part(cyl(0.47, 0.47, 0.03, 14), '#e3c193', [0, 0.61, 0], undefined, undefined, 0.02),
    ...rings(0.47, 0.625),
    part(ico(0.09, 0), '#6aa84e', [0.45, 0.05, 0.38]),
  ]
  // the log: bark round it, a light cut end with darker rings, facing the child
  const log = [part(cyl(0.3, 0.3, 1.2, 10), '#9a6a44', [0, 0, 0], [Math.PI / 2, 0, 0]), part(cyl(0.29, 0.29, 0.03, 14), '#e3c193', [0, 0, 0.6], [Math.PI / 2, 0, 0], undefined, 0.02), ...rings(0.29, 0, [0, 0, 0]).map((g) => g.translate(0, 0, 0.62))]
  P.push(...xf(log, [-0.75, 0.3, 0.55], [0, -0.35, 0]))
  return merged(P)
}

/** The watering can of My Little Places. */
export function can(): BufferGeometry {
  const { part } = maker(70)
  return merged([
    part(cyl(0.28, 0.32, 0.45, 12), '#6fb7e8', [0, 0.225, 0]),
    part(cyl(0.04, 0.06, 0.6, 6), '#5aa2d6', [0.35, 0.325, 0], [0, 0, -1.0]),
    part(cyl(0.09, 0.05, 0.08, 8), '#5aa2d6', [0.6, 0.525, 0], [0, 0, -1.0]),
    part(torus(0.17, 0.035, 5, 12, Math.PI), '#5aa2d6', [-0.05, 0.475, 0], [0, 0, 0.3]),
  ])
}
