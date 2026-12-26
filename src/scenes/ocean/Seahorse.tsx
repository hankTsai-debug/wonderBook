import { motion, useReducedMotion } from 'motion/react'
import type { SceneProps } from '../types.ts'

// A seahorse holding on to seaweed, facing right. `pouch` lights the brood pouch on its front with tiny
// babies inside, `tail` lights the tail curled round the seaweed, and `fin` makes the little back fin flutter fast.

const STALK = 'M250 408C236 330 266 260 248 190S262 90 252 40'
const BODY = 'M364 140C334 176 320 214 330 254C336 280 330 300 318 314'
const TAIL = 'M318 314C300 334 270 342 254 334C238 326 240 306 256 304C268 302 272 314 264 320'

export default function Seahorse({ focus }: SceneProps) {
  const still = useReducedMotion() ?? false
  const loop = (d: number) => (still ? { duration: 0 } : { duration: d, repeat: Infinity, ease: 'easeInOut' as const })
  const gold = '#F2A93B'
  return (
    <svg viewBox="0 0 640 420" className="scene" role="img" aria-label="海馬用尾巴抓著海草 A seahorse holding seaweed with its tail">
      <rect width="640" height="420" fill="#1E7A8C" />
      <rect width="640" height="80" fill="#4AA9B8" />
      <path d="M0 384q160-14 320-4t320 0v40H0z" fill="#D8C58E" />
      <path d="M520 400q24-60-8-140M548 400q-10-50 14-100" stroke="#4FB35C" strokeWidth="12" fill="none" strokeLinecap="round" />
      <path d={STALK} stroke="#3E9A4A" strokeWidth="16" fill="none" strokeLinecap="round" />
      {[[244, 150, -1], [256, 230, 1], [244, 290, -1]].map(([x, y, s]) => <path key={y} d={`M${x} ${y}q${s * 40} -20 ${s * 56} 6q${s * -28} 14 ${s * -56} -6z`} fill="#4FB35C" />)}
      <motion.g animate={still ? { rotate: 0 } : { rotate: [0, 2, 0] }} transition={loop(4)} style={{ originX: '256px', originY: '320px' }}>
        {/* the back fin, on its back */}
        <motion.path d="M326 196q-40 8-40 38q22 4 40-16z" fill={focus === 'fin' ? '#FFE066' : '#FFD27A'}
          animate={focus === 'fin' && !still ? { scaleX: [1, 0.45, 1] } : { scaleX: 1 }} transition={{ duration: 0.12, repeat: focus === 'fin' && !still ? Infinity : 0 }}
          style={{ originX: '326px', originY: '212px' }} />
        {focus === 'tail' && <path d={TAIL} stroke="#FFE066" strokeWidth="24" fill="none" strokeLinecap="round" />}
        <path d={TAIL} stroke={gold} strokeWidth="16" fill="none" strokeLinecap="round" />
        <path d={BODY} stroke={gold} strokeWidth="40" fill="none" strokeLinecap="round" />
        {/* the belly and the pouch on its front */}
        <ellipse cx="350" cy="236" rx={focus === 'pouch' ? 28 : 22} ry={focus === 'pouch' ? 40 : 34} fill={focus === 'pouch' ? '#FFE9A8' : '#F7C56B'} />
        {focus === 'pouch' && [[342, 220], [356, 230], [346, 244], [358, 254], [342, 262]].map(([x, y], i) => (
          <motion.circle key={i} cx={x} cy={y} r="4.5" fill="#E07A1F" animate={still ? { scale: 1 } : { scale: [1, 1.3, 1] }} transition={{ ...loop(1.4), delay: still ? 0 : i * 0.2 }} />
        ))}
        {/* rings round the body */}
        {[170, 200, 230, 262, 290].map((y) => <path key={y} d={`M${y < 230 ? 322 : 316} ${y}h${y < 230 ? 34 : 30}`} stroke="#D98A22" strokeWidth="3" opacity="0.6" />)}
        {/* the head: a crown, an eye and a long snout */}
        <ellipse cx="372" cy="122" rx="34" ry="26" fill={gold} />
        <path d="M398 114h48q8 0 8 9q0 9-8 9h-48z" fill={gold} />
        <path d="M350 100l-4-22l14 14l6-20l8 22z" fill="#E08C20" />
        <circle cx="382" cy="114" r="7" fill="#FFFFFF" /><circle cx="384" cy="114" r="4" fill="#111" />
      </motion.g>
      {focus === 'pouch' && <text x="520" y="200" textAnchor="middle" className="label">爸爸的育兒袋 Dad’s pouch</text>}
      {focus === 'tail' && <text x="140" y="380" textAnchor="middle" className="label">尾巴像手 A tail that grips</text>}
      {focus === 'fin' && <text x="140" y="120" textAnchor="middle" className="label">一秒拍 70 次 70 beats a second</text>}
    </svg>
  )
}
