import { useId } from 'react'
import { motion, useReducedMotion } from 'motion/react'
import type { SceneProps } from '../types.ts'

// A fly’s face up close on the left, and the same fly seen from above on the right. `many` lights
// up the tiny eyes and shows them through a magnifying glass, `around` draws the almost-full circle
// the fly can see, and `fast` moves a hand slowly toward the fly, which flies off before it arrives.

const hex = (cx: number, cy: number, r: number) =>
  Array.from({ length: 6 }, (_, i) => {
    const a = (Math.PI / 3) * i + Math.PI / 6
    return `${i ? 'L' : 'M'}${(cx + r * Math.cos(a)).toFixed(1)} ${(cy + r * Math.sin(a)).toFixed(1)}`
  }).join('') + 'z'

const grid = (cx: number, cy: number, rx: number, ry: number, r: number) => {
  const cells: string[] = []
  const dx = r * Math.sqrt(3)
  const dy = r * 1.5
  for (let row = -Math.ceil(ry / dy); row <= Math.ceil(ry / dy); row++) {
    for (let col = -Math.ceil(rx / dx) - 1; col <= Math.ceil(rx / dx) + 1; col++) {
      const x = cx + col * dx + (row % 2 ? dx / 2 : 0)
      const y = cy + row * dy
      if (((x - cx) / rx) ** 2 + ((y - cy) / ry) ** 2 <= 1) cells.push(hex(x, y, r - 0.6))
    }
  }
  return cells
}

const EYES = [
  { cx: 122, cy: 196 },
  { cx: 238, cy: 196 },
]
const CELLS = EYES.flatMap((e) => grid(e.cx, e.cy, 64, 78, 7))
const BIG_CELLS = grid(180, 330, 40, 40, 14)

// The fly can see all around except a small gap straight behind it.
const VIEW = (() => {
  const cx = 480
  const cy = 214
  const r = 112
  const a1 = ((90 + 16) * Math.PI) / 180
  const a2 = ((90 - 16) * Math.PI) / 180
  const p = (a: number) => `${(cx + r * Math.cos(a)).toFixed(1)} ${(cy + r * Math.sin(a)).toFixed(1)}`
  return `M${cx} ${cy}L${p(a1)}A${r} ${r} 0 1 1 ${p(a2)}z`
})()

function TopFly() {
  return (
    <g>
      <ellipse cx="462" cy="252" rx="12" ry="34" fill="#DDEEFF" opacity="0.8" transform="rotate(24 462 252)" />
      <ellipse cx="498" cy="252" rx="12" ry="34" fill="#DDEEFF" opacity="0.8" transform="rotate(-24 498 252)" />
      <ellipse cx="480" cy="250" rx="15" ry="32" fill="#3A3F46" />
      <path d="M468 244h24M468 256h24M470 268h20" stroke="#5A616B" strokeWidth="3" />
      <circle cx="480" cy="216" r="14" fill="#3A3F46" />
      <ellipse cx="470" cy="212" rx="8" ry="10" fill="#B8322A" />
      <ellipse cx="490" cy="212" rx="8" ry="10" fill="#B8322A" />
    </g>
  )
}

export default function FlyEyes({ focus }: SceneProps) {
  const still = useReducedMotion() ?? false
  const clip = `fly-eye-${useId().replace(/[^a-zA-Z0-9]/g, '')}`
  const many = focus === 'many'
  const around = focus === 'around'
  const fast = focus === 'fast'
  const fade = { duration: still ? 0 : 0.6 }
  return (
    <svg viewBox="0 0 640 420" className="scene" role="img" aria-label="蒼蠅的臉和從上面看的蒼蠅 A fly’s face up close, and a fly seen from above">
      <rect width="640" height="420" fill="#F4EBD8" />
      <rect x="340" y="70" width="290" height="300" rx="24" fill="#E7D7B8" />
      {/* the fly's face */}
      <path d="M150 300c-6 30-4 50 6 62M210 300c6 30 4 50-6 62" stroke="#3A3F46" strokeWidth="6" strokeLinecap="round" fill="none" />
      <ellipse cx="180" cy="228" rx="78" ry="78" fill="#3A3F46" />
      <path d="M170 290h20v46c0 8-20 8-20 0z" fill="#4A5059" />
      {EYES.map((e) => (
        <ellipse key={e.cx} cx={e.cx} cy={e.cy} rx="58" ry="72" fill="#7E1F1A" />
      ))}
      <clipPath id={clip}>
        {EYES.map((e) => (
          <ellipse key={e.cx} cx={e.cx} cy={e.cy} rx="58" ry="72" />
        ))}
      </clipPath>
      <g clipPath={`url(#${clip})`}>
        {CELLS.map((d, i) => (
          <path key={i} d={d} fill="#B8322A" />
        ))}
      </g>
      <motion.g clipPath={`url(#${clip})`} initial={false} animate={many && !still ? { opacity: [0.2, 0.8, 0.2] } : { opacity: many ? 0.7 : 0 }}
        transition={many && !still ? { duration: 1.8, repeat: Infinity, ease: 'easeInOut' } : fade}>
        {CELLS.map((d, i) => (
          <path key={i} d={d} fill="none" stroke="#FFE08A" strokeWidth="1.4" />
        ))}
      </motion.g>
      {many && (
        <motion.g initial={{ opacity: still ? 1 : 0, scale: still ? 1 : 0.6 }} animate={{ opacity: 1, scale: 1 }} transition={fade}
          style={{ originX: 0.5, originY: 0.5 }}>
          <path d="M210 360l34 30" stroke="#6D4C2F" strokeWidth="10" strokeLinecap="round" />
          <circle cx="180" cy="330" r="44" fill="#7E1F1A" />
          {BIG_CELLS.map((d, i) => (
            <path key={i} d={d} fill="#D9473C" stroke="#FFE08A" strokeWidth="2" />
          ))}
          <circle cx="180" cy="330" r="44" fill="none" stroke="#6D4C2F" strokeWidth="6" />
        </motion.g>
      )}
      {/* the fly from above, with what it can see */}
      <motion.path d={VIEW} fill="#FFE08A" stroke="#D9A21E" strokeWidth="3" initial={false}
        animate={{ opacity: around ? 0.7 : 0, scale: around ? 1 : 0.4 }} transition={fade} style={{ originX: 0.5, originY: 0.5 }} />
      <motion.g initial={false}
        animate={fast ? (still ? { x: -70, y: -90 } : { x: [0, 0, -70, -70, 0], y: [0, 0, -90, -90, 0] }) : { x: 0, y: 0 }}
        transition={fast && !still ? { duration: 4, times: [0, 0.35, 0.45, 0.85, 1], repeat: Infinity } : { duration: 0 }}>
        <TopFly />
        {fast && (
          <motion.path d="M500 290l18 22M480 296v26M460 290l-18 22" stroke="#6D4C2F" strokeWidth="4" strokeLinecap="round"
            initial={false} animate={still ? { opacity: 1 } : { opacity: [0, 0, 1, 0, 0] }}
            transition={still ? { duration: 0 } : { duration: 4, times: [0, 0.35, 0.42, 0.6, 1], repeat: Infinity }} />
        )}
      </motion.g>
      {fast && (
        <motion.g initial={false}
          animate={still ? { x: 0 } : { x: [140, 0, 0, 140] }}
          transition={still ? { duration: 0 } : { duration: 4, times: [0, 0.4, 0.7, 1], repeat: Infinity, ease: 'easeInOut' }}>
          <path d="M640 228h-60c-10 0-16 8-16 16s6 14 16 14h-24c-8 0-12 6-12 12s4 12 12 12h30c-6 0-10 6-10 11s4 11 10 11h54z" fill="#F2C29B" stroke="#C98F6A" strokeWidth="3" />
        </motion.g>
      )}
      {many && <text x="320" y="40" textAnchor="middle" className="label dark">很多個小眼 Many tiny eyes</text>}
      {around && <text x="320" y="40" textAnchor="middle" className="label dark">幾乎看得到一整圈 Sees almost all around</text>}
      {fast && <text x="320" y="40" textAnchor="middle" className="label dark">看得很快 Sees fast movement</text>}
    </svg>
  )
}
