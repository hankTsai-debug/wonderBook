import { motion, useReducedMotion } from 'motion/react'
import type { SceneProps } from '../types.ts'

// A room above the ground, and the rock below it cut open. `plates` lights two plates and shows
// arrows pushing them together, `slip` moves one plate a little along the crack while the room gives
// a small, gentle shake, and `safety` shows a child safe under a strong table: Drop, Cover, Hold on.
// The shake is only a few pixels; with reduced motion nothing moves.

const FAULT = 'M300 420L340 250'

export default function Earthquake({ focus }: SceneProps) {
  const still = useReducedMotion() ?? false
  const plates = focus === 'plates'
  const slip = focus === 'slip'
  const safety = focus === 'safety'
  const shake = !still && (slip || safety)
  return (
    <svg viewBox="0 0 640 420" className="scene" role="img" aria-label="地底的板塊和上面的房間，孩子躲在桌子下 Plates under the ground and a room above, with a child under a table">
      {/* The room. */}
      <motion.g animate={shake ? { x: [0, -3, 3, -2, 2, 0] } : { x: 0 }}
        transition={shake ? { duration: 1.2, repeat: Infinity, repeatDelay: 1.6 } : { duration: 0 }}>
        <rect width="640" height="250" fill="#FFF4E0" />
        <rect x="60" y="80" width="110" height="90" rx="6" fill="#BFE6F2" stroke="#C9A77A" strokeWidth="6" />
        <rect y="232" width="640" height="18" fill="#C9A77A" />
        {/* A strong table. */}
        <motion.g animate={{ scale: safety ? 1.04 : 1 }} transition={{ duration: still ? 0 : 0.5 }}>
          {safety && <ellipse cx="460" cy="214" rx="130" ry="40" fill="#FFE08A" opacity="0.6" />}
          <rect x="350" y="160" width="220" height="16" rx="4" fill="#8A5C3E" />
          <rect x="362" y="176" width="14" height="58" fill="#8A5C3E" />
          <rect x="544" y="176" width="14" height="58" fill="#8A5C3E" />
        </motion.g>
        {/* The child: standing by the table, or curled up under it with a cushion on the head. */}
        {safety ? (
          <motion.g initial={{ opacity: still ? 1 : 0 }} animate={{ opacity: 1 }} transition={{ duration: still ? 0 : 0.5 }}>
            <ellipse cx="458" cy="216" rx="34" ry="16" fill="#E8503A" />
            <circle cx="430" cy="210" r="12" fill="#F2C9A0" />
            <rect x="414" y="190" width="30" height="12" rx="5" fill="#5B8DEF" />
            <rect x="474" y="222" width="22" height="10" rx="4" fill="#33291F" />
            {/* One hand holds a table leg. */}
            <path d="M470 210c14-6 26-12 38-30" stroke="#F2C9A0" strokeWidth="6" strokeLinecap="round" fill="none" />
          </motion.g>
        ) : (
          <g>
            <circle cx="260" cy="168" r="13" fill="#F2C9A0" />
            <rect x="250" y="182" width="20" height="30" rx="6" fill="#E8503A" />
            <rect x="251" y="210" width="7" height="22" rx="3" fill="#33291F" />
            <rect x="262" y="210" width="7" height="22" rx="3" fill="#33291F" />
          </g>
        )}
      </motion.g>
      {/* The ground, cut open: two plates with a crack (fault) between them. */}
      <motion.path d="M0 250H340L300 420H0z" fill="#8A6A4A"
        animate={{ opacity: plates ? 1 : 0.9 }} transition={{ duration: still ? 0 : 0.5 }} />
      <motion.path d="M340 250H640V420H300z" fill="#A9825C"
        animate={slip && !still ? { x: [0, 0, 6, 6], y: [0, 0, -3, -3] } : { x: 0, y: 0 }}
        transition={slip && !still ? { duration: 2.8, repeat: Infinity, times: [0, 0.4, 0.45, 1] } : { duration: 0 }} />
      <motion.path d={FAULT} stroke="#FFD76A" strokeLinecap="round" fill="none"
        animate={{ strokeWidth: slip ? 6 : 2, opacity: slip ? 1 : 0.5 }} transition={{ duration: still ? 0 : 0.5 }} />
      {plates && (
        <>
          <rect x="0" y="250" width="640" height="170" fill="#FFE08A" opacity="0.18" />
          {[[150, 1], [490, -1]].map(([x, dir]) => (
            <motion.path key={x} d={`M${x - 40 * dir} 300h${70 * dir}m${-14 * dir} -14l${14 * dir} 14l${-14 * dir} 14`}
              stroke="#FFFFFF" strokeWidth="8" strokeLinecap="round" strokeLinejoin="round" fill="none"
              animate={still ? { x: 0 } : { x: [0, 10 * dir, 0] }}
              transition={still ? { duration: 0 } : { duration: 2.4, repeat: Infinity, ease: 'easeInOut' }} />
          ))}
        </>
      )}
      {plates && <text x={160} y={390} textAnchor="middle" className="label">板塊 Plates</text>}
      {slip && <text x={160} y={390} textAnchor="middle" className="label">岩層突然錯開 Rock slips</text>}
      {safety && <text x={330} y={48} textAnchor="middle" className="label dark">趴下、掩護、穩住 Drop, Cover, Hold on</text>}
    </svg>
  )
}
