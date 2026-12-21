import { motion, useReducedMotion } from 'motion/react'
import type { SceneProps } from '../types.ts'

// A tall thunderstorm cloud cut open on the left, hail falling onto a car on the right, and a row of
// hailstones by size. `updraft` shows the rising wind inside the cloud carrying a stone up as it
// grows, `falls` drops the hail onto the car and opens one stone to show its layers of clear and
// cloudy ice, and `size` lines up hail from a pea to a softball. With reduced motion nothing falls.

const UP = [70, 120, 170]
const HAIL = [0, 1, 2, 3, 4, 5, 6]
// Hail sizes: x, radius (about 8 units per centimetre), name: pea, golf ball, softball.
const SIZES: [number, number, string, string][] = [[405, 5, '豆子', 'Pea'], [490, 18, '高爾夫球', 'Golf ball'], [578, 40, '壘球', 'Softball']]

export default function Hail({ focus }: SceneProps) {
  const still = useReducedMotion() ?? false
  const up = focus === 'updraft'
  const falls = focus === 'falls'
  const size = focus === 'size'
  return (
    <svg viewBox="0 0 640 420" className="scene" role="img" aria-label="雷雨雲裡長大的冰雹，掉到車子上 Hail growing inside a thunderstorm and falling onto a car">
      <rect width="640" height="420" fill="#8E9AA6" />
      <path d="M0 360h640v60H0z" fill="#5E8A4A" />
      {/* The thunderstorm, cut open: its anvil top and its tall body. */}
      <g fill="#4A5162">
        <path d="M20 70c60-40 260-40 330 0l-20 20H40z" />
        <rect x="60" y="80" width="230" height="170" rx="40" />
        <circle cx="90" cy="250" r="40" />
        <circle cx="175" cy="262" r="46" />
        <circle cx="260" cy="250" r="40" />
      </g>
      <motion.rect x="80" y="96" width="190" height="150" rx="24" fill="#5F6B82"
        stroke="#FFD76A" animate={{ strokeWidth: up ? 5 : 0 }} transition={{ duration: 0.4 }} />
      {/* The updraft: wind rising through the cloud. */}
      {UP.map((x, i) => (
        <motion.g key={x} animate={still ? { y: 0, opacity: up ? 1 : 0.4 } : { y: [60, -40], opacity: [0, up ? 1 : 0.4, 0] }}
          transition={still ? { duration: 0 } : { duration: 1.8, delay: i * 0.5, repeat: Infinity, ease: 'linear' }}>
          <path d={`M${x + 55} 220v-70`} stroke="#CFE8FA" strokeWidth="6" strokeLinecap="round" />
          <path d={`M${x + 55} 140l-12 16h24z`} fill="#CFE8FA" />
        </motion.g>
      ))}
      {/* A hailstone carried up while it grows. */}
      <motion.circle cx={175} fill="#F4FAFF" stroke="#BFD6E6" strokeWidth="2"
        animate={still || !up ? { cy: 150, r: 8 } : { cy: [230, 120, 230], r: [4, 10, 12] }}
        transition={still || !up ? { duration: 0.4 } : { duration: 3, repeat: Infinity, ease: 'easeInOut' }} />
      {/* The car under the storm. */}
      <path d="M180 330h90l-14-22h-50z" fill="#E8503A" />
      <rect x="170" y="328" width="110" height="26" rx="8" fill="#E8503A" />
      <circle cx="196" cy="356" r="10" fill="#222222" />
      <circle cx="256" cy="356" r="10" fill="#222222" />
      {/* Hail falling from the cloud and bouncing off the car and the ground. */}
      {HAIL.map((i) => {
        const x = 70 + i * 38
        const land = x > 175 && x < 275 ? 304 : 356
        return (
          <motion.circle key={i} cx={x} r={5 + (i % 3)} fill="#F4FAFF"
            animate={still ? { cy: 300 + (i % 3) * 10 } : { cy: [290, land, land - 18, land], opacity: [1, 1, 1, 0] }}
            transition={still ? { duration: 0 } : { duration: falls ? 1 : 1.6, delay: i * 0.27, times: [0, 0.6, 0.8, 1], repeat: Infinity, ease: 'easeIn' }} />
        )
      })}
      {/* One hailstone cut open: layers of clear and cloudy ice. */}
      <motion.g animate={{ opacity: falls ? 1 : 0, scale: falls ? 1 : 0.6 }} style={{ originX: 0.5, originY: 0.5 }} transition={{ duration: 0.4 }}>
        <circle cx="540" cy="150" r="56" fill="#FFFFFF" stroke="#3F5873" strokeWidth="4" />
        <circle cx="540" cy="150" r="44" fill="#DDEFFA" />
        <circle cx="540" cy="150" r="32" fill="#FFFFFF" />
        <circle cx="540" cy="150" r="20" fill="#DDEFFA" />
        <circle cx="540" cy="150" r="9" fill="#FFFFFF" />
      </motion.g>
      {/* Hail sizes, from a pea to a softball. */}
      <motion.g animate={{ opacity: size ? 1 : 0 }} transition={{ duration: 0.4 }}>
        <rect x="370" y="96" width="256" height="160" rx="16" fill="#FFFFFF" opacity="0.94" />
        {SIZES.map(([x, r, zh, en]) => (
          <g key={x}>
            <circle cx={x} cy={196 - r} r={r} fill="#F4FAFF" stroke="#8FB6D0" strokeWidth="3" />
            <text x={x} y={222} textAnchor="middle" fontSize="15" fontWeight="700" fill="#3F5873">{zh}</text>
            <text x={x} y={242} textAnchor="middle" fontSize="13" fontWeight="700" fill="#3F5873">{en}</text>
          </g>
        ))}
      </motion.g>
      {up && <text x={175} y={30} textAnchor="middle" className="label">上升氣流 Updraft</text>}
      {falls && <text x={480} y={250} textAnchor="middle" className="label">太重就掉下來 Too heavy, it falls</text>}
      {size && <text x={480} y={290} textAnchor="middle" className="label">冰雹有大有小 Small and big hail</text>}
    </svg>
  )
}
