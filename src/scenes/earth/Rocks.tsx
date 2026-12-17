import { motion, useReducedMotion } from 'motion/react'
import type { SceneProps } from '../types.ts'

// Three kinds of rock around a circle of arrows. `igneous` shows a drop of orange lava cooling into
// grey rock, `sedimentary` drops sand grains onto a layered rock, and `cycle` lights the arrows that
// turn each kind of rock into another, with dashes that march along them.

const IGNEOUS = { x: 320, y: 110 }
const SEDIMENTARY = { x: 170, y: 310 }
const ARROWS = [
  'M372 140Q450 180 462 252',
  'M410 334Q320 372 230 334',
  'M178 252Q190 180 268 140',
]
const GRAINS = [-30, -10, 10, 30]

export default function Rocks({ focus }: SceneProps) {
  const still = useReducedMotion() ?? false
  const igneous = focus === 'igneous'
  const sedimentary = focus === 'sedimentary'
  const cycle = focus === 'cycle'
  const grow = (on: boolean) => ({ scale: on ? 1.15 : 1 })
  const spring = still ? { duration: 0 } : { type: 'spring' as const, stiffness: 140, damping: 14 }
  return (
    <svg viewBox="0 0 640 420" className="scene" role="img" aria-label="火成岩、沉積岩和變質岩的岩石循環 The rock cycle: igneous, sedimentary and metamorphic rock">
      <rect width="640" height="420" fill="#EFE3D6" />
      {/* Arrows: any kind of rock can become another. */}
      {ARROWS.map((d) => (
        <motion.path key={d} d={d} stroke="#6D4C2F" strokeLinecap="round" fill="none" strokeDasharray="16 10"
          initial={false}
          animate={cycle && !still
            ? { strokeWidth: 8, opacity: 1, strokeDashoffset: [0, -52] }
            : { strokeWidth: cycle ? 8 : 4, opacity: cycle ? 1 : 0.35, strokeDashoffset: 0 }}
          transition={cycle && !still ? { duration: 1.6, repeat: Infinity, ease: 'linear' } : { duration: still ? 0 : 0.5 }} />
      ))}
      {ARROWS.map((d) => {
        const end = d.split(' ').slice(-2)
        return <circle key={`h${d}`} cx={Number(end[0])} cy={Number(end[1])} r={cycle ? 9 : 6} fill="#6D4C2F" opacity={cycle ? 1 : 0.35} />
      })}
      {/* Igneous rock: lava that cooled. */}
      <motion.g animate={grow(igneous)} transition={spring}>
        {igneous && <circle cx={IGNEOUS.x} cy={IGNEOUS.y} r="62" fill="#FFE08A" opacity="0.6" />}
        <path d="M274 130c-6-30 14-54 44-58c30-4 54 14 50 44c-2 18-16 30-48 32c-24 2-42-4-46-18z" fill="#6E6A6A" />
        <circle cx="300" cy="104" r="4" fill="#3E3B3B" />
        <circle cx="330" cy="120" r="3" fill="#3E3B3B" />
        <circle cx="344" cy="98" r="4" fill="#3E3B3B" />
      </motion.g>
      {igneous && (
        <motion.path d="M320 20c-10 14-16 22-16 30a16 16 0 0 0 32 0c0-8-6-16-16-30z"
          initial={{ fill: '#FF7A2F', y: still ? 22 : 0 }}
          animate={still ? { fill: '#6E6A6A', y: 22 } : { fill: ['#FF7A2F', '#FF7A2F', '#6E6A6A'], y: [0, 22, 22] }}
          transition={still ? { duration: 0 } : { duration: 3, repeat: Infinity, repeatDelay: 0.6 }} />
      )}
      {/* Sedimentary rock: layers of sand and mud pressed together. */}
      <motion.g animate={grow(sedimentary)} transition={spring}>
        {sedimentary && <circle cx={SEDIMENTARY.x} cy={SEDIMENTARY.y} r="72" fill="#FFE08A" opacity="0.6" />}
        <rect x="110" y="282" width="120" height="18" rx="6" fill="#E0B97A" />
        <rect x="110" y="300" width="120" height="18" fill="#C4935A" />
        <rect x="110" y="318" width="120" height="18" rx="6" fill="#D9A766" />
      </motion.g>
      {sedimentary && GRAINS.map((dx, i) => (
        <motion.circle key={dx} cx={SEDIMENTARY.x + dx} r="5" fill="#C4935A"
          initial={{ cy: still ? 274 : 210, opacity: 1 }}
          animate={still ? { cy: 274 } : { cy: [210, 276], opacity: [1, 1, 0] }}
          transition={still ? { duration: 0 } : { duration: 1.6, delay: i * 0.4, repeat: Infinity, ease: 'easeIn' }} />
      ))}
      {/* Metamorphic rock: squeezed into wavy bands. */}
      <motion.g animate={grow(cycle)} transition={spring}>
        <path d="M410 330c-4-30 20-50 60-52s66 16 62 46c-4 22-30 30-62 30s-56-6-60-24z" fill="#8C7BA6" />
        <path d="M420 300c14-10 26 10 40 0s26 10 40 0s20 8 26 4M416 322c14-10 26 10 40 0s26 10 40 0s22 8 30 4"
          stroke="#E6E1FA" strokeWidth="5" strokeLinecap="round" fill="none" />
      </motion.g>
      {igneous && <text x={470} y={100} textAnchor="middle" className="label dark">火成岩 Igneous rock</text>}
      {sedimentary && <text x={170} y={400} textAnchor="middle" className="label dark">沉積岩 Sedimentary rock</text>}
      {cycle && <text x={320} y={250} textAnchor="middle" className="label dark">岩石循環 Rock cycle</text>}
    </svg>
  )
}
