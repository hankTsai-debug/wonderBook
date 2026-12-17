import { motion, useReducedMotion } from 'motion/react'
import type { SceneProps } from '../types.ts'

// A head seen from the side with the brain inside. `messages` sends signals down the spinal cord
// and along a nerve, `cerebellum` lights up the small part at the lower back, and `skull` shows the
// hard skull and the soft cushion of fluid around the brain.

const ROUTE = { cx: [235, 215, 225, 410, 225, 215, 235], cy: [140, 205, 370, 380, 370, 205, 140] }

export default function Brain({ focus }: SceneProps) {
  const still = useReducedMotion() ?? false
  const messages = focus === 'messages'
  const small = focus === 'cerebellum'
  const skull = focus === 'skull'
  return (
    <svg viewBox="0 0 640 420" className="scene" role="img" aria-label="頭裡的大腦 The brain inside the head">
      <rect width="640" height="420" fill="#3B2A6B" />
      <rect x="110" y="340" width="320" height="120" rx="60" fill="#F6C9A8" />
      <rect x="200" y="240" width="80" height="120" fill="#F6C9A8" />
      <ellipse cx="250" cy="160" rx="140" ry="125" fill="#F6C9A8" />
      <path d="M384 140q30 24 4 44" fill="#F6C9A8" stroke="#E0A882" strokeWidth="3" />
      <circle cx="345" cy="140" r="7" fill="#4A2F00" />
      <path d="M335 222q16 8 32-4" stroke="#4A2F00" strokeWidth="4" fill="none" strokeLinecap="round" />
      <motion.ellipse cx="240" cy="150" rx="124" ry="100"
        initial={false}
        animate={{ fill: skull ? '#BFE8FF' : '#F2B998', stroke: skull ? '#FFD23F' : '#FCEFD9', strokeWidth: skull ? 14 : 6 }}
        transition={{ duration: 0.4 }} />
      <path d="M215 200L225 420" stroke="#FFD7A0" strokeWidth="16" strokeLinecap="round" />
      <motion.path d="M225 370Q320 350 410 380" stroke="#FFD23F" fill="none" strokeLinecap="round"
        initial={false} animate={{ strokeWidth: messages ? 7 : 4, opacity: messages ? 1 : 0.5 }} />
      <path d="M140 140c-10-50 40-80 80-70c30-30 90-20 110 10c30 10 40 50 20 80c-10 30-50 40-80 34c-30 14-70 10-90-10c-30 0-50-20-40-44z"
        fill="#FF9DB5" />
      <path d="M180 110q20 20 0 40M240 90q-14 30 10 50M290 110q20 20 0 50M210 170q30-10 50 10" stroke="#E07A9B" strokeWidth="4"
        fill="none" strokeLinecap="round" />
      <motion.g initial={false} animate={{ scale: small ? 1.3 : 1 }} transition={{ type: 'spring', stiffness: 160, damping: 12 }}>
        <motion.ellipse cx="175" cy="205" rx="40" ry="24" initial={false}
          animate={{ fill: small ? '#FFD23F' : '#E07A9B' }} transition={{ duration: 0.4 }} />
        <path d="M143 199h62M141 209h66M149 219h50" stroke="#B5476B" strokeWidth="3" strokeLinecap="round" />
      </motion.g>
      {messages && [0, 1, 2].map((i) => (
        <motion.circle key={i} r="8" fill="#FFF3A0" stroke="#FFD23F" strokeWidth="3"
          initial={{ cx: ROUTE.cx[i + 1], cy: ROUTE.cy[i + 1] }}
          animate={still ? { cx: ROUTE.cx[i + 1], cy: ROUTE.cy[i + 1] } : ROUTE}
          transition={still ? { duration: 0 } : { duration: 3.6, repeat: Infinity, ease: 'linear', delay: i * 1.2 }} />
      ))}
      {messages && <text x="520" y="60" textAnchor="middle" className="label">訊息 Messages</text>}
      {small && <text x="520" y="60" textAnchor="middle" className="label">小腦 Cerebellum</text>}
      {skull && <text x="520" y="60" textAnchor="middle" className="label">頭骨 Skull</text>}
    </svg>
  )
}
