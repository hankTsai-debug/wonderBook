import { motion, useReducedMotion } from 'motion/react'
import type { SceneProps } from '../types.ts'

// A flat world map with only the seven continents: no countries and no borders. `ocean` makes the
// sea shimmer, `five-oceans` puts a pulsing dot in each of the five named parts of the one ocean, and
// `continents` lights the seven continents one after another.

// Longitude and latitude to a point on the map, which fills x 20–620 and y 60–400.
const pt = ([lon, lat]: number[]) => `${(((lon + 180) / 360) * 600 + 20).toFixed(0)} ${(((90 - lat) / 180) * 340 + 60).toFixed(0)}`
const shape = (points: number[][]) => `M${points.map(pt).join('L')}z`

const CONTINENTS: { name: string; d: string }[] = [
  {
    name: 'north-america',
    d: shape([[-165, 65], [-160, 71], [-140, 70], [-110, 75], [-85, 72], [-65, 60], [-55, 50], [-70, 43], [-80, 30], [-82, 25], [-97, 20], [-90, 15], [-80, 8], [-95, 16], [-105, 20], [-115, 30], [-125, 40], [-125, 50], [-140, 60], [-165, 55]])
      + shape([[-55, 60], [-45, 60], [-20, 70], [-25, 82], [-60, 82], [-70, 77]]),
  },
  { name: 'south-america', d: shape([[-80, 8], [-60, 10], [-50, 0], [-35, -7], [-40, -22], [-55, -35], [-65, -45], [-70, -55], [-75, -45], [-72, -20], [-80, -5]]) },
  { name: 'europe', d: shape([[-10, 36], [-9, 43], [-2, 44], [-5, 48], [5, 52], [9, 56], [5, 62], [15, 70], [30, 71], [40, 67], [50, 66], [60, 62], [58, 48], [45, 43], [40, 42], [28, 41], [24, 37], [15, 38], [10, 44], [3, 42]]) },
  {
    name: 'asia',
    d: shape([[60, 62], [62, 70], [80, 73], [100, 78], [140, 72], [180, 68], [175, 62], [160, 60], [140, 55], [135, 45], [128, 35], [122, 30], [120, 22], [108, 20], [105, 10], [100, 2], [98, 15], [90, 22], [80, 10], [72, 20], [60, 25], [50, 28], [43, 13], [35, 30], [28, 41], [40, 42], [45, 43], [58, 48]]),
  },
  { name: 'africa', d: shape([[-17, 21], [-10, 30], [-5, 35], [10, 37], [30, 31], [33, 28], [43, 12], [51, 12], [40, -5], [40, -15], [35, -25], [20, -35], [15, -25], [12, -5], [8, 5], [-8, 5], [-17, 14]]) },
  { name: 'australia', d: shape([[114, -22], [122, -18], [130, -12], [137, -12], [142, -10], [146, -18], [153, -25], [150, -37], [140, -38], [130, -32], [115, -34]]) },
  {
    name: 'antarctica',
    d: shape([[-180, -72], [-140, -74], [-100, -72], [-60, -64], [-40, -76], [0, -70], [40, -68], [80, -66], [120, -66], [160, -70], [180, -72], [180, -85], [-180, -85]]),
  },
]

// One dot in each named part of the ocean: Pacific, Atlantic, Indian, Arctic and Southern.
const OCEAN_DOTS = [[-140, 5], [-35, 25], [75, -20], [-10, 82], [20, -54]].map(pt).map((p) => p.split(' ').map(Number))
const WAVES = [110, 190, 270, 350]

export default function OceansContinents({ focus }: SceneProps) {
  const still = useReducedMotion() ?? false
  const ocean = focus === 'ocean'
  const five = focus === 'five-oceans'
  const continents = focus === 'continents'
  return (
    <svg viewBox="0 0 640 420" className="scene" role="img" aria-label="世界地圖：七大洲和五大洋 A world map: seven continents and five oceans">
      <rect width="640" height="420" fill="#1B4F7A" />
      <motion.rect x="20" y="60" width="600" height="340" rx="10" initial={false}
        animate={{ fill: ocean ? '#3C9AD8' : '#2E7DBA' }} transition={{ duration: still ? 0 : 0.6 }} />
      {ocean && WAVES.map((y, i) => (
        <motion.path key={y} d={`M40 ${y}c20-8 40 8 60 0s40 8 60 0s40 8 60 0`} stroke="#BFE6F2" strokeWidth="3" fill="none"
          strokeLinecap="round"
          initial={{ x: 0, opacity: 0.7 }}
          animate={still ? { x: i * 110, opacity: 0.7 } : { x: [0, 400], opacity: [0, 0.8, 0] }}
          transition={still ? { duration: 0 } : { duration: 6, delay: i * 1.2, repeat: Infinity, ease: 'linear' }} />
      ))}
      {CONTINENTS.map((c, i) => (
        <motion.path key={c.name} d={c.d} strokeLinejoin="round" initial={false}
          animate={{ fill: continents ? '#9BD06A' : '#7DB34F', stroke: continents ? '#FFD76A' : '#5E8C4A', strokeWidth: continents ? 4 : 2 }}
          transition={{ duration: still ? 0 : 0.4, delay: continents && !still ? i * 0.3 : 0 }} />
      ))}
      {five && OCEAN_DOTS.map(([x, y], i) => (
        <motion.circle key={x} cx={x} cy={y} fill="#FFFFFF" stroke="#FFD76A" strokeWidth="4"
          initial={{ r: 10 }}
          animate={still ? { r: 10 } : { r: [10, 16, 10] }}
          transition={still ? { duration: 0 } : { duration: 2, delay: i * 0.4, repeat: Infinity, ease: 'easeInOut' }} />
      ))}
      {ocean && <text x={320} y={40} textAnchor="middle" className="label">海洋 Ocean</text>}
      {five && <text x={320} y={40} textAnchor="middle" className="label">五大洋連在一起 Five oceans, all connected</text>}
      {continents && <text x={320} y={40} textAnchor="middle" className="label">七大洲 Seven continents</text>}
    </svg>
  )
}
