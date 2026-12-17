import { motion, useReducedMotion } from 'motion/react'
import type { SceneProps } from '../types.ts'
import Label from './Label.tsx'

// A slice of the sea that gets darker with depth. A swimmer is just under the surface, a submersible
// is lower down, and a deep-sea fish and sea cucumber rest on the bottom. Arrows push in on each one,
// and they grow larger with depth. `deeper` makes the arrows grow, `ears` shows small arrows on the
// swimmer's ear, and `deep-sea` lights up the animals on the bottom. With reduced motion nothing moves.

const SURFACE = 80
const LABELS: Record<string, string> = {
  deeper: '越深，水推得越用力 Deeper water pushes harder',
  ears: '耳朵感覺到水在推 Your ears feel the push',
  'deep-sea': '深海動物不怕水壓 Deep-sea animals are fine',
}
// Where each thing is, and how long the arrows pushing on it are.
const DEPTHS = [
  { x: 163, y: 125, half: 64, top: 100, arrow: 12 },
  { x: 330, y: 215, half: 62, top: 172, arrow: 26 },
  { x: 500, y: 300, half: 52, top: 270, arrow: 40 },
]

function Arrows({ x, y, half, top, arrow }: { x: number; y: number; half: number; top: number; arrow: number }) {
  const head = Math.max(5, arrow / 4)
  const left = x - half - 8
  const right = x + half + 8
  return (
    <g fill="none" stroke="#FFD76A" strokeWidth={3 + arrow / 10} strokeLinecap="round" strokeLinejoin="round">
      <path d={`M${left - arrow} ${y}h${arrow}m-${head} -${head}l${head} ${head}l-${head} ${head}`} />
      <path d={`M${right + arrow} ${y}h-${arrow}m${head} -${head}l-${head} ${head}l${head} ${head}`} />
      <path d={`M${x} ${top - 6 - arrow}v${arrow}m-${head} -${head}l${head} ${head}l${head} -${head}`} />
    </g>
  )
}

export default function WaterPressure({ focus }: SceneProps) {
  const still = useReducedMotion() ?? false
  const deeper = focus === 'deeper'
  const ears = focus === 'ears'
  const deepSea = focus === 'deep-sea'
  const ring = (on: boolean) => ({
    animate: { strokeWidth: on ? 6 : 0 },
    transition: { duration: still ? 0 : 0.5 },
  })
  return (
    <svg viewBox="0 0 640 420" className="scene" role="img" aria-label="海的剖面：水面下的游泳的人、潛水器和海底的深海魚，越深的箭頭越大 A slice of the sea: a swimmer near the top, a submersible lower down, and a deep-sea fish on the bottom, with bigger arrows deeper down">
      <defs>
        <linearGradient id="wp-sea" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#7CC4F0" />
          <stop offset="0.5" stopColor="#2C6FB0" />
          <stop offset="1" stopColor="#14284F" />
        </linearGradient>
      </defs>
      <rect width="640" height="420" fill="#FCEFD6" />
      <rect x={20} y={30} width={600} height={330} rx={22} fill="#DDF1FF" />
      <path d={`M20 ${SURFACE}h600v258a22 22 0 0 1-22 22H42a22 22 0 0 1-22-22z`} fill="url(#wp-sea)" />
      <path d={`M20 ${SURFACE}q25-8 50 0t50 0t50 0t50 0t50 0t50 0t50 0t50 0t50 0t50 0t50 0t50 0`} fill="none" stroke="#FFFFFF" strokeWidth="3" />
      <path d="M20 338h600v0a22 22 0 0 1-22 22H42a22 22 0 0 1-22-22z" fill="#5C4A3A" />

      {/* Highlights for each part. */}
      <motion.rect x={100} y={88} width={128} height={74} rx={16} fill="none" stroke="#E8A33A" {...ring(ears)} />
      <motion.rect x={392} y={240} width={218} height={112} rx={18} fill="none" stroke="#E8A33A" {...ring(deepSea)} />

      {/* The swimmer just under the surface. */}
      <g>
        <ellipse cx={168} cy={125} rx={34} ry={11} fill="#E0463A" />
        <path d="M134 120l-26-8M134 130l-26 8" stroke="#F2C9A0" strokeWidth="7" strokeLinecap="round" />
        <circle cx={204} cy={122} r={13} fill="#F2C9A0" />
        <path d="M194 113q10-8 20 2" fill="#5A3A22" />
        <circle cx={203} cy={124} r={3} fill="#C28A60" />
      </g>
      {ears && (
        <g stroke="#FFD76A" strokeWidth="3" strokeLinecap="round" fill="none">
          <motion.path d="M203 98v12m-4-4l4 4l4-4"
            animate={still ? { y: 0 } : { y: [-4, 2, -4] }} transition={still ? { duration: 0 } : { duration: 1.4, repeat: Infinity }} />
          <motion.path d="M180 124h12m-4-4l4 4l-4 4"
            animate={still ? { x: 0 } : { x: [-4, 2, -4] }} transition={still ? { duration: 0 } : { duration: 1.4, repeat: Infinity }} />
        </g>
      )}

      {/* The submersible lower down. */}
      <g>
        <rect x={278} y={192} width={104} height={46} rx={23} fill="#FFC93C" />
        <rect x={312} y={178} width={34} height={18} rx={6} fill="#E8A33A" />
        <circle cx={306} cy={215} r={9} fill="#BFE6FF" stroke="#9A5B00" strokeWidth="3" />
        <circle cx={336} cy={215} r={9} fill="#BFE6FF" stroke="#9A5B00" strokeWidth="3" />
        <path d="M382 215h12m0-9v18" stroke="#9A5B00" strokeWidth="4" strokeLinecap="round" />
      </g>

      {/* A deep-sea fish and a sea cucumber on the bottom. */}
      <g>
        <ellipse cx={505} cy={300} rx={30} ry={15} fill="#C66BB5" />
        <path d="M475 300l-18-12v24z" fill="#C66BB5" />
        <circle cx={523} cy={296} r={4} fill="#FFFFFF" />
        <path d="M523 287q8-16 20-10" fill="none" stroke="#C66BB5" strokeWidth="2" />
        <motion.circle cx={544} cy={279} r={4} fill="#FFF3A0"
          animate={{ opacity: deepSea && !still ? [0.4, 1, 0.4] : 1 }}
          transition={deepSea && !still ? { duration: 1.6, repeat: Infinity } : { duration: 0 }} />
        <path d="M412 336q6-14 26-12t26 12z" fill="#E58FA0" />
        <path d="M428 324v-7M444 324v-7M458 328v-6" stroke="#E58FA0" strokeWidth="3" strokeLinecap="round" />
      </g>

      {/* Arrows push in from the water. They grow with depth. */}
      {DEPTHS.map((d, i) => (
        <motion.g key={d.y}
          animate={deeper && !still ? { scale: [1, 1.12, 1], opacity: 1 } : { scale: 1, opacity: deeper ? 1 : 0.55 }}
          transition={deeper && !still ? { duration: 1.8, delay: i * 0.3, repeat: Infinity } : { duration: still ? 0 : 0.5 }}>
          <Arrows {...d} />
        </motion.g>
      ))}

      {LABELS[focus] && <Label text={LABELS[focus]} />}
    </svg>
  )
}
