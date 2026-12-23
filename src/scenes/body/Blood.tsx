import { motion, useReducedMotion } from 'motion/react'
import type { SceneProps } from '../types.ts'

// A close look inside a blood vessel. Red cells float past all the time. `red` gives each red cell a
// blue oxygen bubble, `white` sends a white cell after a green germ until the germ is gone, and
// `platelets` shows a small hole in the wall that tiny platelets gather to close.

const REDS = [0, 1, 2, 3, 4, 5]
const LANES = [176, 232, 204, 186, 244, 214]

export default function Blood({ focus }: SceneProps) {
  const still = useReducedMotion() ?? false
  const red = focus === 'red'
  const white = focus === 'white'
  const plate = focus === 'platelets'
  const float = (delay: number) => (still ? { duration: 0 } : { duration: 6, repeat: Infinity, ease: 'linear' as const, delay })
  return (
    <svg viewBox="0 0 640 420" className="scene" role="img" aria-label="血管裡的血球 Blood cells inside a blood vessel">
      <rect width="640" height="420" fill="#5A1F35" />
      {/* the vessel: a wide tube with soft walls */}
      <rect x="-10" y="140" width="660" height="140" fill="#F7D5C2" />
      <rect x="-10" y="150" width="660" height="120" fill="#FCE9A8" opacity="0.55" />
      <rect x="-10" y="132" width="660" height="18" fill="#E58A8A" />
      <rect x="-10" y="270" width="660" height="18" fill="#E58A8A" />
      {plate && <path d="M300 288h40v-18h-40z" fill="#5A1F35" />}
      {/* red cells drift along; with `red` each carries an oxygen bubble */}
      {REDS.map((i) => (
        <motion.g key={i} initial={{ x: 80 + i * 100, y: LANES[i] }}
          animate={still ? { x: 80 + i * 100, y: LANES[i] } : { x: [-40, 680] }}
          transition={float(i)}>
          <ellipse rx="22" ry="14" fill="#E8223A" stroke={red ? '#FFD23F' : '#B5172C'} strokeWidth={red ? 4 : 2} />
          <ellipse rx="10" ry="5" fill="#B5172C" />
          {red && <circle cx="14" cy="-14" r="7" fill="#5EC8FF" stroke="#FFFFFF" strokeWidth="2" />}
        </motion.g>
      ))}
      {/* a white cell chases a germ */}
      {white && (
        <>
          <motion.g initial={{ x: 380, y: 206, scale: 1, opacity: 1 }}
            animate={still ? { x: 440, y: 206 } : { x: [380, 470, 470], scale: [1, 1, 0], opacity: [1, 1, 0] }}
            transition={still ? { duration: 0 } : { duration: 3, repeat: Infinity, times: [0, 0.7, 1] }}>
            <circle r="13" fill="#7BC043" />
            {[0, 1, 2, 3, 4, 5].map((k) => (
              <circle key={k} cx={Math.cos(k) * 15} cy={Math.sin(k) * 15} r="4" fill="#4E8A22" />
            ))}
          </motion.g>
          <motion.g initial={{ x: 200, y: 206 }} animate={still ? { x: 380, y: 206 } : { x: [200, 450, 450] }}
            transition={still ? { duration: 0 } : { duration: 3, repeat: Infinity, times: [0, 0.75, 1] }}>
            <circle r="32" fill="#F4F1FF" stroke="#8C7AD9" strokeWidth="4" />
            <circle cx="-6" cy="-4" r="12" fill="#B9A6D9" />
            <circle cx="10" cy="8" r="7" fill="#B9A6D9" />
          </motion.g>
        </>
      )}
      {/* platelets gather at the hole */}
      {plate && [0, 1, 2, 3, 4].map((i) => (
        <motion.ellipse key={i} rx="8" ry="5" fill="#FFD23F" stroke="#B07D00" strokeWidth="2"
          initial={{ cx: 120 + i * 30, cy: 190 + (i % 2) * 30 }}
          animate={{ cx: 306 + i * 7, cy: 272 - (i % 2) * 7 }}
          transition={still ? { duration: 0 } : { duration: 1.2 + i * 0.2, ease: 'easeOut' }} />
      ))}
      {plate && (
        <motion.rect x="298" y="270" width="44" height="18" rx="8" fill="#FFD23F" stroke="#B07D00" strokeWidth="2"
          initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.6, delay: still ? 0 : 2 }} />
      )}
      {red && <text x="320" y="90" textAnchor="middle" className="label">紅血球帶著氧氣 Red cells carry oxygen</text>}
      {white && (
        <>
          <text x="200" y="90" textAnchor="middle" className="label">白血球 White cell</text>
          <text x="470" y="90" textAnchor="middle" className="label">病菌 Germ</text>
        </>
      )}
      {plate && <text x="320" y="345" textAnchor="middle" className="label">血小板 Platelets</text>}
    </svg>
  )
}
