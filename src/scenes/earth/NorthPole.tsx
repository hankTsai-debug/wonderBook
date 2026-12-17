import { motion, useReducedMotion } from 'motion/react'
import type { SceneProps } from '../types.ts'

// Sea ice floating on the dark Arctic Ocean, cut open so you can see deep water and no land under it.
// `sea-ice` rocks the ice gently and lights the water below, `animals` brings in a polar bear and an
// Arctic fox, and `sun` sends the Sun round a low loop in the sky without ever setting.

const SUN_LOOP = { cx: 320, cy: 110, rx: 230, ry: 30 }
// Points round the loop, for the Sun to visit in turn.
const LOOP = Array.from({ length: 13 }, (_, i) => {
  const a = (i / 12) * Math.PI * 2
  return { x: Math.cos(a) * SUN_LOOP.rx, y: Math.sin(a) * SUN_LOOP.ry }
})

export default function NorthPole({ focus }: SceneProps) {
  const still = useReducedMotion() ?? false
  const ice = focus === 'sea-ice'
  const animals = focus === 'animals'
  const sun = focus === 'sun'
  const ease = { duration: still ? 0 : 0.6 }
  return (
    <svg viewBox="0 0 640 420" className="scene" role="img" aria-label="漂在北極海上的海冰、北極熊和不下山的太陽 Sea ice floating on the Arctic Ocean, a polar bear and a Sun that does not set">
      <rect width="640" height="420" fill="#BFE6F2" />
      {/* The Sun's path: a low loop that stays above the ice. */}
      {sun && (
        <ellipse cx={SUN_LOOP.cx} cy={SUN_LOOP.cy} rx={SUN_LOOP.rx} ry={SUN_LOOP.ry} fill="none"
          stroke="#F6B13D" strokeWidth="3" strokeDasharray="8 10" />
      )}
      <motion.g initial={false}
        animate={sun && !still
          ? { x: LOOP.map((p) => SUN_LOOP.cx + p.x), y: LOOP.map((p) => SUN_LOOP.cy + p.y) }
          : { x: 540, y: 96 }}
        transition={sun && !still ? { duration: 8, repeat: Infinity, ease: 'linear' } : ease}>
        <circle r={sun ? 28 : 22} fill="#FFD76A" stroke="#F6B13D" strokeWidth="4" />
      </motion.g>
      {/* The deep sea, cut open. */}
      <motion.rect y="196" width="640" height="224" initial={false}
        animate={{ fill: ice ? '#1F5E8F' : '#1B4F7A' }} transition={ease} />
      <path d="M0 360c80-10 160 10 240 0s160-10 240 0s120 10 160 0V420H0z" fill="#163F63" />
      {ice && (
        <g>
          <path d="M600 232V364" stroke="#FFFFFF" strokeWidth="4" strokeDasharray="8 8" />
          <path d="M590 352l10 14l10-14" stroke="#FFFFFF" strokeWidth="4" fill="none" strokeLinecap="round" strokeLinejoin="round" />
          <text x={320} y={400} textAnchor="middle" className="label">海上的冰，下面沒有陸地 Sea ice, no land below</text>
        </g>
      )}
      {/* The sea ice. It bobs gently on the water. */}
      <motion.g initial={false}
        animate={ice && !still ? { y: [0, 5, 0] } : { y: 0 }}
        transition={ice && !still ? { duration: 3, repeat: Infinity, ease: 'easeInOut' } : ease}>
        <path d="M40 200L70 182H250L270 190H400L420 180H570L590 200L570 222H60z" fill="#FFFFFF"
          stroke={ice ? '#FFD76A' : '#9FC3D8'} strokeWidth={ice ? 5 : 2} strokeLinejoin="round" />
        <path d="M60 206H570" stroke="#D5ECF7" strokeWidth="6" />
        {/* The pole marker. */}
        <rect x="317" y="130" width="6" height="56" fill="#E8503A" />
        <rect x="317" y="138" width="6" height="8" fill="#FFFFFF" />
        <rect x="317" y="156" width="6" height="8" fill="#FFFFFF" />
        <circle cx="320" cy="128" r="7" fill="#FFD76A" />
        {/* The polar bear, always there. */}
        <motion.g initial={false} animate={{ scale: animals ? 1.15 : 1 }} transition={ease} style={{ originX: 0.5, originY: 1 }}>
          <ellipse cx="150" cy="166" rx="44" ry="22" fill="#FBFBF5" stroke="#C9C2A8" strokeWidth="2" />
          <circle cx="194" cy="156" r="15" fill="#FBFBF5" stroke="#C9C2A8" strokeWidth="2" />
          <circle cx="188" cy="143" r="5" fill="#FBFBF5" stroke="#C9C2A8" strokeWidth="2" />
          <circle cx="201" cy="153" r="2.5" fill="#33291F" />
          <circle cx="208" cy="160" r="3" fill="#33291F" />
          {[118, 138, 160, 178].map((x) => <rect key={x} x={x} y="176" width="11" height="10" rx="4" fill="#FBFBF5" stroke="#C9C2A8" strokeWidth="2" />)}
        </motion.g>
        {/* The Arctic fox comes out when we talk about animals. */}
        {animals && (
          <motion.g initial={{ opacity: still ? 1 : 0, x: still ? 0 : 30 }} animate={{ opacity: 1, x: 0 }} transition={ease}>
            <path d="M430 172c-20-4-30-14-26-24c10 6 20 10 30 12z" fill="#F4F1EA" stroke="#C9C2A8" strokeWidth="2" />
            <ellipse cx="458" cy="170" rx="26" ry="12" fill="#F4F1EA" stroke="#C9C2A8" strokeWidth="2" />
            <circle cx="486" cy="160" r="10" fill="#F4F1EA" stroke="#C9C2A8" strokeWidth="2" />
            <path d="M480 152l2-12l6 9zM490 151l6-11l1 11z" fill="#F4F1EA" stroke="#C9C2A8" strokeWidth="2" strokeLinejoin="round" />
            <circle cx="489" cy="159" r="2" fill="#33291F" />
            <circle cx="497" cy="163" r="2" fill="#33291F" />
            {[444, 470].map((x) => <rect key={x} x={x} y="178" width="7" height="8" rx="3" fill="#F4F1EA" stroke="#C9C2A8" strokeWidth="2" />)}
          </motion.g>
        )}
      </motion.g>
      {animals && <text x={320} y={36} textAnchor="middle" className="label dark">北極熊和北極狐 Polar bear and Arctic fox</text>}
      {sun && <text x={320} y={36} textAnchor="middle" className="label dark">夏天太陽不下山 The summer Sun never sets</text>}
    </svg>
  )
}
