import { motion, useReducedMotion } from 'motion/react'
import Label from '../physics/Label.tsx'
import type { SceneProps } from '../types.ts'

// The toilet on the space station, in its small stall: a small seat, a funnel on a hose, and a water
// machine on the wall beside it. `air` sends air rushing into the seat and the funnel (a fan spins),
// `water` sends drops from the toilet through the water machine into a drink bag, and `stall` lights
// the stall's walls, the handles and the foot holds that keep an astronaut from floating away. The
// air and the drops move unless the device asks for reduced motion.

const LABELS: Record<string, string> = {
  air: '空氣把它吸走 Air pulls it away',
  water: '尿變成乾淨的水 Pee becomes clean water',
  stall: '抓好，才不會飄走 Hold on, so you do not float away',
}
// The pipe from the toilet, through the water machine, to the drink bag.
const PIPE = 'M300,300 L300,330 L420,330 L420,250 M500,200 L560,200 L560,150'

export default function SpaceToilet({ focus }: SceneProps) {
  const still = useReducedMotion() ?? false
  const label = LABELS[focus]
  const air = focus === 'air'
  const water = focus === 'water'
  const stall = focus === 'stall'
  return (
    <svg viewBox="0 0 640 420" className="scene" role="img" aria-label="太空站裡的廁所和淨水機 The toilet and the water machine on the space station">
      <rect width="640" height="420" fill="#AEB8C8" />
      <rect x="16" y="16" width="608" height="352" rx="40" fill="#DDE3EC" />

      {/* The stall: two walls and a curtain, like a public toilet. */}
      <rect x="120" y="40" width="250" height="316" rx="12" fill="#E9EDF3" stroke={stall ? '#FFB020' : '#9AA4B5'} strokeWidth={stall ? 7 : 4} />
      <path d="M120,52 Q140,200 120,346" stroke="#7FA3D8" strokeWidth="10" fill="none" />

      {/* Handles on the wall and foot holds on the floor. */}
      {[[170, 120], [320, 120]].map(([x, y]) => (
        <motion.rect key={x} x={x - 22} y={y} width="44" height="12" rx="6"
          animate={{ fill: stall ? '#FFB020' : '#8A93A8' }} transition={{ duration: 0.4 }} />
      ))}
      {[200, 290].map((x) => (
        <motion.path key={x} d={`M${x - 24},346 q24,-26 48,0`} strokeWidth="8" fill="none" strokeLinecap="round"
          animate={{ stroke: stall ? '#FFB020' : '#8A93A8' }} transition={{ duration: 0.4 }} />
      ))}
      {stall && (
        <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
          <text x="245" y="104" textAnchor="middle" fill="#3F4A5E" fontSize="15">把手 Handles</text>
          <text x="200" y="326" textAnchor="middle" fill="#3F4A5E" fontSize="15">腳套 Foot holds</text>
        </motion.g>
      )}

      {/* The toilet: a small, narrow seat on a box, and a yellow funnel on a hose. */}
      <rect x="250" y="240" width="100" height="70" rx="10" fill="#C9CED8" />
      <ellipse cx="300" cy="238" rx="40" ry="14" fill="#F2F5F8" stroke="#8A93A8" strokeWidth="4" />
      <ellipse cx="300" cy="238" rx="16" ry="6" fill="#3F4A5E" />
      <path d="M260,250 C200,250 190,200 210,180" stroke="#5F6B80" strokeWidth="8" fill="none" />
      <path d="M196,160 L224,160 L216,184 L204,184 Z" fill="#FFB020" />
      {/* A fan in the toilet box. */}
      <g transform="translate(330 280)">
        <motion.g animate={air && !still ? { rotate: 360 } : { rotate: 0 }}
          transition={air && !still ? { duration: 0.6, repeat: Infinity, ease: 'linear' } : { duration: 0 }}>
          {[0, 120, 240].map((a) => <ellipse key={a} cx="0" cy="-8" rx="4" ry="8" fill="#5F6B80" transform={`rotate(${a})`} />)}
        </motion.g>
      </g>
      {air && (
        <g>
          {/* Air rushes in, like a vacuum cleaner. */}
          {[-26, 0, 26].map((dx, i) => (
            <motion.path key={dx} d={`M${300 + dx * 2},170 L${300 + dx * 0.6},222`} stroke="#2F7FD8" strokeWidth="5" strokeLinecap="round" fill="none"
              strokeDasharray="10 10"
              animate={still ? { strokeDashoffset: 0 } : { strokeDashoffset: [40, 0] }}
              transition={still ? { duration: 0 } : { duration: 0.6, repeat: Infinity, ease: 'linear', delay: i * 0.1 }} />
          ))}
          {[0, 1].map((i) => (
            <motion.path key={i} d={`M${170 + i * 14},128 L${200 + i * 6},156`} stroke="#2F7FD8" strokeWidth="5" strokeLinecap="round" fill="none"
              strokeDasharray="8 8"
              animate={still ? { strokeDashoffset: 0 } : { strokeDashoffset: [32, 0] }}
              transition={still ? { duration: 0 } : { duration: 0.6, repeat: Infinity, ease: 'linear', delay: i * 0.2 }} />
          ))}
        </g>
      )}

      {/* The water machine on the wall, and a drink bag. */}
      <rect x="400" y="170" width="120" height="90" rx="12" fill={water ? '#2F7FD8' : '#8A93A8'} />
      <text x="460" y="210" textAnchor="middle" fill="#FFFFFF" fontSize="16" fontWeight="900">淨水機</text>
      <text x="460" y="232" textAnchor="middle" fill="#FFFFFF" fontSize="13">Water machine</text>
      <path d={PIPE} stroke={water ? '#5F6B80' : '#AEB8C8'} strokeWidth="8" fill="none" />
      <rect x="540" y="96" width="40" height="56" rx="8" fill="#E8EBF0" stroke="#9AA4B5" strokeWidth="3" />
      <motion.rect x="544" width="32" rx="5" fill="#7FC8FF"
        initial={{ y: 148, height: 0 }} animate={water ? { y: 108, height: 40 } : { y: 148, height: 0 }}
        transition={{ duration: still ? 0 : 2 }} />
      {water && (
        <g>
          {/* Yellow drops go in; clear drops come out. */}
          {[0, 1, 2].map((i) => (
            <motion.circle key={`in${i}`} r="7" fill="#F2C94C"
              initial={{ cx: 300, cy: 330 }}
              animate={still ? { cx: 360, cy: 330 } : { cx: [300, 420, 420], cy: [330, 330, 260] }}
              transition={still ? { duration: 0 } : { duration: 2.4, repeat: Infinity, delay: i * 0.8, ease: 'linear' }} />
          ))}
          {[0, 1, 2].map((i) => (
            <motion.circle key={`out${i}`} r="7" fill="#7FC8FF"
              initial={{ cx: 520, cy: 200 }}
              animate={still ? { cx: 560, cy: 180 } : { cx: [520, 560, 560], cy: [200, 200, 150] }}
              transition={still ? { duration: 0 } : { duration: 1.6, repeat: Infinity, delay: i * 0.55, ease: 'linear' }} />
          ))}
          <text x="460" y="290" textAnchor="middle" fill="#3F4A5E" fontSize="22" fontWeight="900">98%</text>
        </g>
      )}

      {label && <Label text={label} />}
    </svg>
  )
}
