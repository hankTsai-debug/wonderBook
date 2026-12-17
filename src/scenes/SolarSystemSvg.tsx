import { motion, useReducedMotion } from 'motion/react'
import type { SceneProps } from './types.ts'

// A flat drawing of the Sun, Mercury and Earth. `focus` makes the part a fact is about grow and
// show its name. Orbits keep turning unless the device asks for reduced motion.

const C = { x: 320, y: 210 }
const PLANETS = [
  { id: 'mercury', name: '水星 Mercury', r: 95, size: 8, color: '#C9B8A8', seconds: 6 },
  { id: 'earth', name: '地球 Earth', r: 160, size: 14, color: '#3FA0FF', seconds: 14 },
]
const STARS = [[40, 40], [580, 60], [120, 370], [520, 380], [300, 24], [610, 240], [70, 220], [460, 30]]

export default function SolarSystemSvg({ focus }: SceneProps) {
  const still = useReducedMotion() ?? false
  const named = PLANETS.find((p) => p.id === focus)
  return (
    <svg viewBox="0 0 640 420" className="scene" role="img" aria-label="太陽、水星和地球 The Sun, Mercury and Earth">
      <rect width="640" height="420" fill="#14204A" />
      {STARS.map(([x, y]) => <circle key={`${x}-${y}`} cx={x} cy={y} r={2} fill="#FFFFFF" opacity={0.7} />)}
      {PLANETS.map((p) => (
        <circle key={p.id} cx={C.x} cy={C.y} r={p.r} fill="none" stroke="#FFFFFF"
          strokeOpacity={focus === p.id ? 0.7 : 0.2} strokeWidth={focus === p.id ? 3 : 1.5} strokeDasharray="4 8" />
      ))}
      <motion.circle cx={C.x} cy={C.y} r={52} fill="#FFB020"
        animate={{ scale: focus === 'sun' && !still ? [1, 1.25, 1.15] : focus === 'sun' ? 1.15 : 1 }}
        transition={{ duration: 1.2 }} />
      <text x={C.x} y={C.y + 6} textAnchor="middle" className="label dark">太陽 Sun</text>
      {PLANETS.map((p) => {
        const on = focus === p.id
        return (
          // The clear circle makes the group's box centre on the Sun, so it turns around the Sun.
          <motion.g key={p.id}
            animate={still ? { rotate: 0 } : { rotate: 360 }}
            transition={{ repeat: Infinity, ease: 'linear', duration: p.seconds }}>
            <circle cx={C.x} cy={C.y} r={p.r + p.size * 2} fill="none" />
            <motion.circle cx={C.x + p.r} cy={C.y} r={p.size} fill={p.color}
              animate={{ scale: on ? 1.8 : 1 }} transition={{ type: 'spring', stiffness: 200, damping: 12 }} />
          </motion.g>
        )
      })}
      {named && <text x={C.x} y={40} textAnchor="middle" className="label">{named.name}</text>}
    </svg>
  )
}
