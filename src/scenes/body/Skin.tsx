import { motion, useReducedMotion } from 'motion/react'
import type { SceneProps } from '../types.ts'

// A block of skin cut open like a cake: the thin outer layer, the thick middle layer with a hair, a
// sweat gland, a nerve and blood vessels, and the soft fat layer at the bottom. `shield` bounces germs
// off the top, `layers` names the three layers while old cells flake away, and `sweat` sends drops
// up from the gland under a hot sun.

const GERMS = [0, 1, 2, 3]
const FLAKES = [0, 1, 2, 3, 4]
const FAT = [60, 118, 176, 234, 292, 350]

export default function Skin({ focus }: SceneProps) {
  const still = useReducedMotion() ?? false
  const shield = focus === 'shield'
  const layers = focus === 'layers'
  const sweat = focus === 'sweat'
  const loop = (duration: number, delay = 0) => (still ? { duration: 0 } : { duration, repeat: Infinity, delay, ease: 'easeInOut' as const })
  return (
    <svg viewBox="0 0 640 420" className="scene" role="img" aria-label="切開的皮膚，看得到三層 A block of skin cut open to show three layers">
      <rect width="640" height="420" fill={sweat ? '#7A3E1E' : '#2E4A6B'} />
      {sweat && (
        <motion.g initial={{ scale: 1 }} animate={still ? { scale: 1 } : { scale: [1, 1.08, 1] }} style={{ originX: '560px', originY: '64px' }}
          transition={still ? { duration: 0 } : { duration: 2, repeat: Infinity }}>
          <circle cx="560" cy="64" r="30" fill="#FFC93C" />
          {[0, 1, 2, 3, 4, 5, 6, 7].map((k) => (
            <line key={k} x1={560 + Math.cos(k * 0.785) * 38} y1={64 + Math.sin(k * 0.785) * 38}
              x2={560 + Math.cos(k * 0.785) * 50} y2={64 + Math.sin(k * 0.785) * 50} stroke="#FFC93C" strokeWidth="5" strokeLinecap="round" />
          ))}
        </motion.g>
      )}
      {/* the block: epidermis, dermis, fat */}
      <rect x="30" y="150" width="380" height="22" fill="#F3C4A2" />
      <rect x="30" y="172" width="380" height="128" fill="#F5A9A2" />
      <rect x="30" y="300" width="380" height="80" fill="#FFE29A" />
      {FAT.map((x) => <ellipse key={x} cx={x} cy={340} rx="24" ry="20" fill="#FFD36B" stroke="#E8B53E" strokeWidth="2" />)}
      {/* blood vessels and a nerve in the dermis */}
      <path d="M30 270 C120 250 190 290 270 262 S380 250 410 268" stroke="#D7263D" strokeWidth="7" fill="none" />
      <path d="M30 284 C130 270 200 300 280 280 S380 272 410 286" stroke="#3B5BDB" strokeWidth="6" fill="none" />
      <path d="M50 200 C110 230 150 210 190 240" stroke="#F2C94C" strokeWidth="4" fill="none" />
      {/* a hair in its follicle */}
      <path d="M110 292 C102 250 106 200 108 150" stroke="#C97C6B" strokeWidth="16" fill="none" strokeLinecap="round" />
      <path d="M109 292 C104 220 108 160 112 60" stroke="#3A2A20" strokeWidth="5" fill="none" strokeLinecap="round" />
      {/* a sweat gland: a coil deep down with a tube up to a pore */}
      <path d="M300 150 L302 250" stroke="#7FB8E0" strokeWidth="6" fill="none" />
      <g fill="none" stroke="#5E9ED0" strokeWidth="7">
        <ellipse cx="302" cy="264" rx="18" ry="10" />
        <ellipse cx="302" cy="274" rx="14" ry="8" />
      </g>
      {sweat && [0, 1, 2].map((i) => (
        <motion.circle key={i} r="6" fill="#5EC8FF" initial={{ cx: 302, cy: 250, opacity: 1 }}
          animate={still ? { cx: 302, cy: 150 } : { cy: [250, 150, 132], opacity: [1, 1, 0] }} transition={loop(2.4, i * 0.8)} />
      ))}
      {sweat && <path d="M302 120 c-10 14 -10 24 0 24 c10 0 10 -10 0 -24z" fill="#5EC8FF" stroke="#FFFFFF" strokeWidth="2" />}
      {/* germs bounce off the top */}
      {shield && GERMS.map((i) => (
        <motion.g key={i} initial={{ x: 70 + i * 95, y: 40 }}
          animate={still ? { x: 70 + i * 95, y: 120 } : { y: [40, 132, 60] }} transition={loop(2.2, i * 0.5)}>
          <circle r="12" fill="#7BC043" />
          {[0, 1, 2, 3, 4, 5].map((k) => <circle key={k} cx={Math.cos(k) * 14} cy={Math.sin(k) * 14} r="3.5" fill="#4E8A22" />)}
        </motion.g>
      ))}
      {shield && <rect x="30" y="146" width="380" height="8" rx="4" fill="#FFD23F" />}
      {/* old cells flake off the top */}
      {layers && FLAKES.map((i) => (
        <motion.rect key={i} width="16" height="6" rx="3" fill="#E9B48F" initial={{ x: 60 + i * 75, y: 144, opacity: 1 }}
          animate={still ? { x: 60 + i * 75, y: 120 } : { y: [144, 100], opacity: [1, 0], rotate: [0, 40] }} transition={loop(3, i * 0.6)} />
      ))}
      {layers && (
        <>
          <text x="426" y="167" className="label">表皮 Epidermis</text>
          <text x="426" y="242" className="label">真皮 Dermis</text>
          <text x="426" y="345" className="label">脂肪 Fat</text>
        </>
      )}
      {shield && <text x="220" y="408" textAnchor="middle" className="label">皮膚擋住細菌 Skin keeps germs out</text>}
      {sweat && (
        <>
          <text x="426" y="270" className="label">汗腺 Sweat gland</text>
          <text x="326" y="116" className="label">汗 Sweat</text>
          <text x="128" y="96" className="label">毛髮 Hair</text>
        </>
      )}
    </svg>
  )
}
