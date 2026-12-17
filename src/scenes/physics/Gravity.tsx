import { motion, useReducedMotion } from 'motion/react'
import type { SceneProps } from '../types.ts'
import Label from './Label.tsx'

// Three cards. `fall` drops an apple from a tree to the ground, `mass` shows Earth and a small ball
// with rings for how far their gravity reaches (Earth's are much bigger), and `moon` lets an astronaut bounce along
// the Moon. With reduced motion the apple rests on the ground and the astronaut stands still.

const CARDS: Record<string, { x: number; fill: string }> = {
  fall: { x: 20, fill: '#DDF1FF' },
  mass: { x: 225, fill: '#1B2550' },
  moon: { x: 430, fill: '#1B2550' },
}
const STARS = [[250, 60], [390, 70], [255, 320], [395, 330], [460, 60], [600, 90], [540, 50], [590, 170]]
const LABELS: Record<string, string> = {
  fall: '重力往下拉 Gravity pulls down',
  mass: '質量越大，重力越強 More mass, more gravity',
  moon: '月球的重力比較小 Weaker gravity on the Moon',
}

export default function Gravity({ focus }: SceneProps) {
  const still = useReducedMotion() ?? false
  const fall = focus === 'fall'
  const mass = focus === 'mass'
  const moon = focus === 'moon'
  return (
    <svg viewBox="0 0 640 420" className="scene" role="img" aria-label="蘋果從樹上掉下來、地球和小球、在月球上彈跳的太空人 An apple falling from a tree, Earth and a small ball, and an astronaut bouncing on the Moon">
      <rect width="640" height="420" fill="#FCEFD6" />
      {Object.entries(CARDS).map(([key, c]) => (
        <motion.rect key={key} x={c.x} y={30} width={190} height={330} rx={22} fill={c.fill}
          stroke="#E8A33A" animate={{ strokeWidth: focus === key ? 6 : 0 }} transition={{ duration: still ? 0 : 0.5 }} />
      ))}
      {STARS.map(([x, y]) => <circle key={`${x}-${y}`} cx={x} cy={y} r={2.5} fill="#FFFFFF" opacity={0.8} />)}

      {/* Card 1: an apple falls from the tree to the ground. */}
      <path d="M20 300h190v38a22 22 0 0 1-22 22H42a22 22 0 0 1-22-22z" fill="#8CCB6A" />
      <rect x={90} y={170} width={22} height={132} rx={6} fill="#8A5A33" />
      <circle cx={100} cy={140} r={58} fill="#4FA34A" />
      <circle cx={70} cy={120} r={8} fill="#E0463A" />
      <circle cx={122} cy={108} r={8} fill="#E0463A" />
      <motion.g
        animate={!fall ? { y: 0 } : still ? { y: 104 } : { y: [0, 0, 104, 104] }}
        transition={fall && !still ? { duration: 2.6, times: [0, 0.3, 0.6, 1], ease: 'easeIn', repeat: Infinity } : { duration: still ? 0 : 0.5 }}>
        <circle cx={160} cy={186} r={11} fill="#E0463A" />
        <path d="M160 175v-7" stroke="#5A3A22" strokeWidth="3" strokeLinecap="round" />
      </motion.g>
      {fall && (
        <path d="M186 200v60m-9-10l9 12l9-12" fill="none" stroke="#9A5B00" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
      )}

      {/* Card 2: Earth has much more mass than a small ball, so its gravity reaches out much more. */}
      {[54, 68].map((r, i) => (
        <motion.circle key={r} cx={300} cy={200} r={r} fill="none" stroke="#FFD76A" strokeWidth="4" strokeDasharray="8 8"
          animate={!mass ? { opacity: 0.3 } : still ? { opacity: 1 } : { opacity: [0.3, 1, 0.3] }}
          transition={mass && !still ? { duration: 2, delay: i * 0.5, repeat: Infinity } : { duration: still ? 0 : 0.5 }} />
      ))}
      <circle cx={300} cy={200} r={40} fill="#3FA0FF" />
      <path d="M278 182c12-12 28-8 30 4s-12 16-22 12s-14-8-8-16zM306 218c8-5 20-2 20 6s-14 10-20 5s-5-8 0-11z" fill="#5BC06B" />
      <motion.circle cx={390} cy={200} r={18} fill="none" stroke="#FFD76A" strokeWidth="3" strokeDasharray="4 6"
        animate={{ opacity: mass ? 1 : 0.3 }} transition={{ duration: still ? 0 : 0.5 }} />
      <circle cx={390} cy={200} r={10} fill="#FFC93C" />

      {/* Card 3: on the Moon an astronaut bounces along. */}
      <path d="M430 290h190v48a22 22 0 0 1-22 22H452a22 22 0 0 1-22-22z" fill="#C9CBD3" />
      <ellipse cx={480} cy={316} rx={16} ry={5} fill="#A7AAB5" />
      <ellipse cx={575} cy={330} rx={20} ry={6} fill="#A7AAB5" />
      {moon && (
        <path d="M470 288q40-150 80 0" fill="none" stroke="#FFD76A" strokeWidth="3" strokeDasharray="6 8" opacity={0.8} />
      )}
      <motion.g
        animate={moon && !still ? { x: [0, 40, 80, 40, 0], y: [0, -120, 0, -120, 0] } : { x: 40, y: 0 }}
        transition={moon && !still ? { duration: 4.4, repeat: Infinity, ease: 'easeInOut' } : { duration: still ? 0 : 0.5 }}>
        <rect x={462} y={264} width={8} height={22} rx={3} fill="#F2F2F2" />
        <rect x={474} y={264} width={8} height={22} rx={3} fill="#F2F2F2" />
        <rect x={458} y={236} width={28} height={32} rx={9} fill="#FFFFFF" />
        <circle cx={472} cy={224} r={15} fill="#FFFFFF" />
        <ellipse cx={475} cy={224} rx={9} ry={7} fill="#2B3A67" />
      </motion.g>

      {LABELS[focus] && <Label text={LABELS[focus]} />}
    </svg>
  )
}
