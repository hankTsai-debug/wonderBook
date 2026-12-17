import { motion, useReducedMotion } from 'motion/react'
import type { SceneProps } from '../types.ts'

// Inside a hive on the left, a meadow on the right. `queen` makes the queen grow and lay eggs in
// the comb, `workers` sends worker bees out to the flowers and back, and `flowers` makes the flowers
// bloom while pollen drifts between them.

const hex = (cx: number, cy: number, r: number) =>
  Array.from({ length: 6 }, (_, i) => {
    const a = (Math.PI / 3) * i
    return `${i ? 'L' : 'M'}${(cx + r * Math.cos(a)).toFixed(1)} ${(cy + r * Math.sin(a)).toFixed(1)}`
  }).join('') + 'z'

const CELLS: [number, number][] = []
for (let col = 0; col < 5; col++) {
  for (let row = 0; row < 6; row++) CELLS.push([62 + col * 42, 104 + row * 48 + (col % 2) * 24])
}
const EGG_CELLS = [6, 8, 13, 19, 21]
const FLOWERS = [
  { x: 400, y: 330, color: '#F06A8A' },
  { x: 490, y: 300, color: '#FFFFFF' },
  { x: 580, y: 335, color: '#B98AF0' },
]

const LABELS: Record<string, string> = { queen: '蜂后 Queen bee', workers: '工蜂 Worker bees', flowers: '傳粉 Pollination' }

function Bee({ queen = false }: { queen?: boolean }) {
  const len = queen ? 26 : 16
  return (
    <g>
      <ellipse cx="-4" cy="-14" rx="12" ry="8" fill="#FFFFFF" opacity="0.8" transform="rotate(-20 -4 -14)" />
      <ellipse cx="6" cy="-14" rx="10" ry="7" fill="#FFFFFF" opacity="0.8" transform="rotate(20 6 -14)" />
      <ellipse cx={-len / 3} cy="0" rx={len} ry="10" fill="#F5C518" />
      <rect x={-len / 3 - 6} y="-10" width="5" height="20" rx="2" fill="#2A1E12" />
      <rect x={-len / 3 - 16} y="-9" width="5" height="18" rx="2" fill="#2A1E12" />
      {queen && <rect x={-len / 3 - 26} y="-7" width="5" height="14" rx="2" fill="#2A1E12" />}
      <circle cx={len * 0.7} cy="0" r="8" fill="#2A1E12" />
    </g>
  )
}

export default function Honeybee({ focus }: SceneProps) {
  const still = useReducedMotion() ?? false
  const label = LABELS[focus]
  return (
    <svg viewBox="0 0 640 420" className="scene" role="img" aria-label="蜂窩裡和花朵上的蜜蜂 Honeybees in the hive and on flowers">
      <rect width="640" height="420" fill="#3B7FB5" />
      <path d="M270 360c60-24 130-10 190-14s120-20 180-8v82H270z" fill="#4E9A45" />
      <rect x="20" y="70" width="250" height="330" rx="24" fill="#6B4416" />
      {CELLS.map(([x, y], i) => (
        <path key={i} d={hex(x, y, 24)} fill="#F2B53A" stroke="#C98A1E" strokeWidth="3" />
      ))}
      {EGG_CELLS.map((i, n) => (
        <motion.ellipse key={i} cx={CELLS[i][0]} cy={CELLS[i][1]} rx="4" ry="8" fill="#FFFFFF" initial={false}
          animate={{ opacity: focus === 'queen' ? 1 : 0, scale: focus === 'queen' ? 1 : 0.2 }}
          transition={{ duration: 0.4, delay: still ? 0 : n * 0.2 }} />
      ))}
      <motion.g initial={false} animate={{ scale: focus === 'queen' ? 1.6 : 1 }}
        transition={{ type: 'spring', stiffness: 160, damping: 14 }} style={{ x: 150, y: 250 }}>
        <motion.g animate={still || focus !== 'queen' ? { x: 0 } : { x: [0, 12, 0] }}
          transition={still ? { duration: 0 } : { duration: 2.4, repeat: Infinity, ease: 'easeInOut' }}>
          <Bee queen />
        </motion.g>
      </motion.g>
      {FLOWERS.map((f, i) => (
        <g key={f.x}>
          <path d={`M${f.x} ${f.y}v60`} stroke="#2F6B2A" strokeWidth="6" />
          <motion.g initial={false} animate={{ scale: focus === 'flowers' ? 1.4 : 1 }}
            transition={{ type: 'spring', stiffness: 160, damping: 12, delay: still ? 0 : i * 0.15 }} style={{ x: f.x, y: f.y }}>
            {[0, 72, 144, 216, 288].map((r) => (
              <ellipse key={r} cx="0" cy="-16" rx="10" ry="16" fill={f.color} transform={`rotate(${r})`} />
            ))}
            <circle r="10" fill="#F5C518" />
          </motion.g>
        </g>
      ))}
      {focus === 'flowers' && [0, 1, 2, 3, 4, 5].map((i) => (
        <motion.circle key={i} r="4" fill="#FFE27A"
          initial={{ cx: 400, cy: 300, opacity: 0 }}
          animate={still
            ? { cx: 420 + i * 30, cy: 290 - (i % 2) * 20, opacity: 1 }
            : { cx: [400, 490, 580], cy: [300, 270, 305], opacity: [0, 1, 0] }}
          transition={still ? { duration: 0 } : { duration: 2.4, repeat: Infinity, delay: i * 0.4, ease: 'easeInOut' }} />
      ))}
      {[0, 1, 2].map((i) => {
        const out = focus === 'workers' || focus === 'flowers'
        const rest = { x: 330 + i * 90, y: 150 + (i % 2) * 40 }
        return (
          <motion.g key={i} initial={false}
            animate={still || !out
              ? { x: rest.x, y: rest.y }
              : { x: [250, 400 + i * 90, 250], y: [200, 290 - i * 10, 200] }}
            transition={still || !out ? { duration: 0.6 } : { duration: 3.2, repeat: Infinity, delay: i * 1, ease: 'easeInOut' }}>
            <motion.g initial={false} animate={{ scale: focus === 'workers' ? 1.4 : 1 }}>
              <Bee />
              {focus === 'workers' && <circle cx="-2" cy="11" r="5" fill="#FFE27A" stroke="#C98A1E" />}
            </motion.g>
          </motion.g>
        )
      })}
      {label && <text x={focus === 'queen' ? 145 : 470} y="44" textAnchor="middle" className="label">{label}</text>}
    </svg>
  )
}
