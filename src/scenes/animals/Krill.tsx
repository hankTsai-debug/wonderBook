import { motion, useReducedMotion } from 'motion/react'
import type { SceneProps } from '../types.ts'

// Under the Southern Ocean, below a strip of sea ice. `body` shows one big see-through krill with
// a green gut and black eyes, `swarm` fills the sea with krill and tints it reddish-brown, and
// `food` brings a penguin, a seal and a whale who all eat krill.

const SWARM = Array.from({ length: 36 }, (_, i) => [60 + ((i * 97) % 520), 190 + ((i * 53) % 190)])

function OneKrill({ k = 1 }: { k?: number }) {
  return (
    <g transform={`scale(${k})`}>
      <path d="M-90 0q40 -34 120 -14q30 8 40 24q-40 10 -110 8q-34 -2 -50 -18z" fill="#F7B2A6" opacity="0.65" stroke="#E2574C" strokeWidth="3" />
      {[-60, -40, -20, 0, 20].map((x) => <path key={x} d={`M${x} 6q4 14 -4 24`} stroke="#E2574C" strokeWidth="3" fill="none" />)}
      <path d="M-70 -4h70" stroke="#E2574C" strokeWidth="2" strokeDasharray="2 10" />
      <ellipse cx="-10" cy="-4" rx="36" ry="9" fill="#5DBB4A" opacity="0.9" />
      <circle cx="62" cy="-6" r="11" fill="#111111" />
      <path d="M72 -10q40 -30 70 -24M72 -6q44 -10 78 4" stroke="#E2574C" strokeWidth="2.5" fill="none" />
      <path d="M-90 0l-24 -12M-90 0l-24 12" stroke="#E2574C" strokeWidth="5" strokeLinecap="round" />
    </g>
  )
}

export default function Krill({ focus }: SceneProps) {
  const still = useReducedMotion() ?? false
  const label = focus === 'body' ? '一隻磷蝦 One krill' : focus === 'swarm' ? '一大群磷蝦 A huge swarm' : focus === 'food' ? '誰吃磷蝦？ Who eats krill?' : null
  const swarm = focus === 'swarm'
  const food = focus === 'food'
  return (
    <svg viewBox="0 0 640 420" className="scene" role="img" aria-label="南極海冰下面的磷蝦 Antarctic krill under the sea ice">
      <motion.rect width="640" height="420" initial={false} animate={{ fill: swarm ? '#6B4A4A' : '#1F5A8C' }} transition={{ duration: 0.8 }} />
      <rect width="640" height="70" fill="#DDEFFA" />
      <path d="M0 70h640v12H0z" fill="#9BD08A" opacity="0.8" />
      {[[40, 82], [200, 82], [380, 82], [560, 82]].map(([x, y]) => <path key={x} d={`M${x} ${y}q10 20 0 30M${x + 16} ${y}q-8 16 0 24`} stroke="#6FB35A" strokeWidth="3" fill="none" />)}
      <motion.g initial={false} animate={{ opacity: focus === 'body' ? 1 : 0, scale: focus === 'body' ? 1 : 0.4 }} transition={{ duration: still ? 0 : 0.6 }}
        style={{ originX: '320px', originY: '250px' }}>
        <motion.g animate={focus === 'body' && !still ? { y: [0, -8, 0] } : { y: 0 }} transition={{ duration: 2, repeat: focus === 'body' && !still ? Infinity : 0 }}>
          <g transform="translate(300 250)"><OneKrill k={1.6} /></g>
        </motion.g>
      </motion.g>
      {SWARM.map(([x, y], i) => (
        <motion.g key={i} initial={false} animate={{ opacity: swarm || food ? 1 : 0 }} transition={{ duration: 0.5, delay: still ? 0 : (i % 6) * 0.06 }}>
          <motion.g animate={(swarm || food) && !still ? { x: [0, 18, 0], y: [0, -6, 0] } : { x: 0 }}
            transition={(swarm || food) && !still ? { duration: 2.4, repeat: Infinity, delay: (i % 9) * 0.2 } : { duration: 0 }}>
            <g transform={`translate(${x} ${y})`}><OneKrill k={0.16} /></g>
          </motion.g>
        </motion.g>
      ))}
      <motion.g initial={false} animate={{ opacity: food ? 1 : 0, x: food ? 0 : -80 }} transition={{ duration: still ? 0 : 0.6 }}>
        <g transform="translate(90 220) rotate(-20)">
          <ellipse cx="0" cy="0" rx="40" ry="16" fill="#1B1F2A" />
          <ellipse cx="4" cy="6" rx="30" ry="9" fill="#FFFFFF" />
          <circle cx="38" cy="-4" r="12" fill="#1B1F2A" />
          <path d="M48 -6l14 4l-14 4z" fill="#F2A23A" />
        </g>
      </motion.g>
      <motion.g initial={false} animate={{ opacity: food ? 1 : 0, x: food ? 0 : 80 }} transition={{ duration: still ? 0 : 0.6, delay: still ? 0 : 0.2 }}>
        <g transform="translate(540 160) scale(-1 1)">
          <ellipse cx="0" cy="0" rx="50" ry="18" fill="#5E6773" />
          <circle cx="46" cy="-4" r="16" fill="#5E6773" />
          <circle cx="52" cy="-8" r="3" fill="#111111" />
          <path d="M-48 0l-20 -12v24z" fill="#4B535E" />
        </g>
      </motion.g>
      <motion.g initial={false} animate={{ opacity: food ? 1 : 0, y: food ? 0 : 80 }} transition={{ duration: still ? 0 : 0.6, delay: still ? 0 : 0.4 }}>
        <g transform="translate(430 350)">
          <path d="M-150 0q60 -50 190 -30q40 6 50 30q-80 30 -200 20q-30 -4 -40 -20z" fill="#3A5A80" />
          <path d="M-150 0l-40 -24M-150 0l-40 20" stroke="#3A5A80" strokeWidth="14" strokeLinecap="round" />
          <path d="M40 4q30 8 50 -4" stroke="#C9D6E4" strokeWidth="4" fill="none" />
          <circle cx="30" cy="-10" r="4" fill="#111111" />
        </g>
      </motion.g>
      {label && <text x="320" y="44" textAnchor="middle" className="label dark">{label}</text>}
    </svg>
  )
}
