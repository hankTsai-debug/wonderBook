import { motion, useReducedMotion } from 'motion/react'
import type { SceneProps } from '../types.ts'

// A big smiling mouth. `baby-teeth` pops in the 20 baby teeth one by one, `enamel` shows one tooth
// up close with its shiny hard outer layer, and `brushing` brushes the teeth beside a timer.

const XS = Array.from({ length: 10 }, (_, i) => 140 + i * 24.4)
const dip = (x: number) => ((x - 250) / 110) ** 2 * 26
const TEETH = [
  ...XS.map((x) => ({ x, y: 125 + dip(x) })),
  ...XS.map((x) => ({ x, y: 285 - dip(x) })),
]
const BUBBLES = [[200, 118], [232, 104], [268, 112], [300, 100], [180, 104]]

export default function Teeth({ focus }: SceneProps) {
  const still = useReducedMotion() ?? false
  const baby = focus === 'baby-teeth'
  const enamel = focus === 'enamel'
  const brushing = focus === 'brushing'
  return (
    <svg viewBox="0 0 640 420" className="scene" role="img" aria-label="笑開的嘴巴和牙齒 A smiling mouth full of teeth">
      <rect width="640" height="420" fill="#A3324F" />
      <ellipse cx="250" cy="220" rx="190" ry="120" fill="#F28CA0" />
      <ellipse cx="250" cy="220" rx="160" ry="95" fill="#5A1028" />
      <ellipse cx="250" cy="282" rx="92" ry="34" fill="#E8607C" />
      {TEETH.map(({ x, y }, i) => (
        <motion.rect key={i} x={x - 11} y={y} width="22" height="30" rx="8" fill="#FFFFFF"
          stroke={enamel ? '#9ED8FF' : '#E8DCCB'} strokeWidth={enamel ? 3 : 1.5}
          animate={baby && !still ? { scale: [0, 1.2, 1] } : { scale: 1 }}
          transition={{ duration: 0.4, delay: baby && !still ? i * 0.08 : 0 }} />
      ))}
      {baby && <text x="250" y="60" textAnchor="middle" className="label">20 顆乳牙 20 baby teeth</text>}
      {enamel && (
        <motion.g initial={{ opacity: 0, scale: 0.6 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.5 }}>
          <path d="M488 150Q488 110 540 110Q592 110 592 150L588 230Q584 300 566 330Q556 340 550 300L546 260Q540 250 534 260L530 300Q524 340 514 330Q496 300 492 230Z"
            fill="#F3E2B3" />
          <path d="M524 172Q540 162 556 172L552 240Q540 250 528 240Z" fill="#F28CA0" />
          <path d="M488 150Q488 110 540 110Q592 110 592 150L590 196Q540 212 490 196Z"
            fill="#FFFFFF" stroke="#9ED8FF" strokeWidth="5" />
          <motion.path d="M512 132l4 10l10 4l-10 4l-4 10l-4-10l-10-4l10-4z" fill="#9ED8FF"
            animate={still ? { opacity: 1 } : { opacity: [0.3, 1, 0.3], scale: [0.8, 1.2, 0.8] }}
            transition={still ? { duration: 0 } : { duration: 1.6, repeat: Infinity }} />
          <text x="540" y="380" textAnchor="middle" className="label">琺瑯質 Enamel</text>
        </motion.g>
      )}
      {brushing && (
        <>
          {BUBBLES.map(([x, y], i) => (
            <motion.circle key={x} cx={x} cy={y} r={8 - (i % 3) * 2} fill="#FFFFFF" fillOpacity="0.85"
              initial={{ opacity: 0 }} animate={still ? { opacity: 1 } : { opacity: [0, 1, 0], y: [0, -14, -24] }}
              transition={still ? { duration: 0 } : { duration: 1.4, repeat: Infinity, delay: i * 0.25 }} />
          ))}
          <motion.g animate={still ? { x: 0 } : { x: [-50, 50, -50] }}
            transition={still ? { duration: 0 } : { duration: 1.2, repeat: Infinity, ease: 'easeInOut' }}>
            <rect x="200" y="128" width="64" height="18" rx="6" fill="#2E8BE6" />
            {[206, 216, 226, 236, 246, 256].map((x) => <rect key={x} x={x} y="146" width="6" height="12" rx="2" fill="#FFFFFF" />)}
            <rect x="264" y="130" width="170" height="14" rx="7" fill="#2E8BE6" />
          </motion.g>
          <circle cx="545" cy="210" r="58" fill="#FFFFFF" />
          <circle cx="545" cy="210" r="50" fill="none" stroke="#A3324F" strokeWidth="4" />
          <motion.g animate={still ? { rotate: 0 } : { rotate: 360 }}
            transition={still ? { duration: 0 } : { duration: 6, repeat: Infinity, ease: 'linear' }}>
            <circle cx="545" cy="210" r="44" fill="none" />
            <path d="M545 210V174" stroke="#A3324F" strokeWidth="6" strokeLinecap="round" />
          </motion.g>
          <circle cx="545" cy="210" r="6" fill="#A3324F" />
          <text x="545" y="310" textAnchor="middle" className="label">刷牙 Brushing</text>
        </>
      )}
    </svg>
  )
}
