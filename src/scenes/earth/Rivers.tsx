import { motion, useReducedMotion } from 'motion/react'
import type { SceneProps } from '../types.ts'

// A river from the mountains to the sea. `downhill` sends water along the river and lights the small
// streams that join it, `valley` opens a slice through the land that shows the river cutting a
// valley deeper, and `sea` lights the river mouth (estuary), where a fish and a bird appear.

const RIVER = 'M205 118C190 170 250 190 240 230S300 290 360 300S450 330 486 362'
const STREAMS = ['M92 92C110 140 150 180 240 228', 'M318 200C320 240 330 270 348 296']
const SHALLOW = 'M440 70L515 70L530 82L545 70L620 70'
const DEEP = 'M440 70L500 70L530 136L560 70L620 70'

export default function Rivers({ focus }: SceneProps) {
  const still = useReducedMotion() ?? false
  const downhill = focus === 'downhill'
  const valley = focus === 'valley'
  const sea = focus === 'sea'
  const flow = downhill && !still
  return (
    <svg viewBox="0 0 640 420" className="scene" role="img" aria-label="從高山流到大海的河流 A river flowing from the mountains to the sea">
      <rect width="640" height="420" fill="#BFE6F2" />
      {/* Land, mountains and the sea. */}
      <rect y="150" width="640" height="270" fill="#8CC46A" />
      <path d="M0 210L80 70L150 140L215 90L330 230H0z" fill="#6F8F5A" />
      <path d="M68 92L80 70L94 94l-12-4z" fill="#FFFFFF" />
      <path d="M380 420C450 340 540 300 640 285V420z" fill="#2E7DBA" />
      {/* The streams and the river. */}
      {STREAMS.map((d) => (
        <motion.path key={d} d={d} stroke="#5DB7F0" strokeLinecap="round" fill="none" initial={false}
          animate={{ strokeWidth: downhill ? 7 : 4 }} transition={{ duration: still ? 0 : 0.5 }} />
      ))}
      <path d={RIVER} stroke="#3C9AD8" strokeWidth="14" strokeLinecap="round" fill="none" />
      <motion.path d={RIVER} stroke="#E6F6FF" strokeWidth="4" strokeLinecap="round" fill="none" strokeDasharray="10 22"
        initial={false}
        animate={flow ? { strokeDashoffset: [0, -64], opacity: 1 } : { strokeDashoffset: 0, opacity: downhill ? 1 : 0 }}
        transition={flow ? { duration: 1.2, repeat: Infinity, ease: 'linear' } : { duration: 0 }} />
      {/* The river mouth (estuary). */}
      {sea && (
        <motion.g initial={{ opacity: still ? 1 : 0 }} animate={{ opacity: 1 }} transition={{ duration: still ? 0 : 0.6 }}>
          <ellipse cx="490" cy="362" rx="56" ry="30" fill="#FFE08A" opacity="0.45" />
          <motion.g animate={still ? { x: 0 } : { x: [0, 18, 0] }}
            transition={still ? { duration: 0 } : { duration: 3, repeat: Infinity, ease: 'easeInOut' }}>
            <ellipse cx="520" cy="374" rx="14" ry="7" fill="#FF9F43" />
            <path d="M506 374l-10-7v14z" fill="#FF9F43" />
          </motion.g>
          <path d="M440 330c6-8 12-8 18 0c6-8 12-8 18 0" stroke="#33291F" strokeWidth="4" strokeLinecap="round" fill="none" />
        </motion.g>
      )}
      {/* A slice through the land: the river cuts its valley deeper over a very long time. */}
      {valley && (
        <motion.g initial={{ opacity: still ? 1 : 0 }} animate={{ opacity: 1 }} transition={{ duration: still ? 0 : 0.5 }}>
          <rect x="436" y="40" width="188" height="110" rx="10" fill="#FFFFFF" stroke="#6D4C2F" strokeWidth="3" />
          <motion.path fill="#C4935A" stroke="#6D4C2F" strokeWidth="2"
            initial={{ d: `${still ? DEEP : SHALLOW}L620 146L440 146z` }}
            animate={{ d: `${DEEP}L620 146L440 146z` }}
            transition={{ duration: still ? 0 : 3, ease: 'easeInOut' }} />
          <motion.circle cx="530" r="6" fill="#3C9AD8" initial={{ cy: still ? 130 : 78 }} animate={{ cy: 130 }}
            transition={{ duration: still ? 0 : 3, ease: 'easeInOut' }} />
          <path d="M452 148L390 294" stroke="#6D4C2F" strokeWidth="3" strokeDasharray="6 6" />
        </motion.g>
      )}
      {downhill && <text x={470} y={50} textAnchor="middle" className="label dark">從高處往下流 Flows downhill</text>}
      {valley && <text x={530} y={30} textAnchor="middle" className="label dark">山谷 Valley</text>}
      {sea && <text x={560} y={410} textAnchor="middle" className="label">河口 Estuary</text>}
    </svg>
  )
}
