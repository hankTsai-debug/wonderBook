import { motion, useReducedMotion } from 'motion/react'
import type { SceneProps } from '../types.ts'

// A Triceratops in a warm field. `horns` makes the three horns grow and shine, `frill` makes the
// frill behind the head grow, and `beak` brings low plants that it bends down to snip.

const SCALLOPS = [[330, 140], [350, 118], [380, 110], [410, 118], [430, 140], [322, 170], [438, 170]]
const FERN = 'M0 0c-6-20-4-40 6-60M0 0c-20-10-30-24-34-40M0 0c20-8 32-20 38-36'

export default function Triceratops({ focus }: SceneProps) {
  const still = useReducedMotion() ?? false
  const move = still ? { duration: 0 } : { type: 'spring' as const, stiffness: 120, damping: 14 }
  const horns = focus === 'horns'
  const frill = focus === 'frill'
  const eat = focus === 'beak'
  const hornFill = horns ? '#FFFFFF' : '#F2E6CC'
  return (
    <svg viewBox="0 0 640 420" className="scene" role="img" aria-label="一隻三角龍站在原野上 A Triceratops standing in a field">
      <rect width="640" height="420" fill="#FFE7B8" />
      <motion.g animate={still ? { x: 0 } : { x: [0, 40, 0] }}
        transition={still ? { duration: 0 } : { duration: 14, repeat: Infinity, ease: 'easeInOut' }}>
        <ellipse cx="120" cy="70" rx="50" ry="16" fill="#FFFFFF" opacity="0.8" />
        <ellipse cx="150" cy="60" rx="30" ry="14" fill="#FFFFFF" opacity="0.8" />
      </motion.g>
      <path d="M0 270c100-40 220-40 320-20s220 10 320-20v190H0z" fill="#C7D88A" />
      <path d="M0 350c160-14 320-14 640 0v70H0z" fill="#93B95A" />
      {/* far legs */}
      <rect x="176" y="270" width="38" height="86" rx="14" fill="#A65E22" />
      <rect x="316" y="270" width="38" height="86" rx="14" fill="#A65E22" />
      {/* tail and body */}
      <path d="M150 236c-40 10-80 24-112 40c36 2 76-4 120-14z" fill="#C9772E" />
      <ellipse cx="260" cy="248" rx="126" ry="68" fill="#C9772E" />
      <path d="M180 286c50 20 130 22 180 0c-40 30-140 30-180 0z" fill="#E7B074" />
      {/* near legs */}
      <rect x="206" y="280" width="40" height="80" rx="14" fill="#C9772E" />
      <rect x="342" y="280" width="40" height="80" rx="14" fill="#C9772E" />
      {eat && [[560, 352], [596, 356], [530, 358]].map(([x, y], i) => (
        <g key={x} transform={`translate(${x} ${y})`}>
          <motion.path d={FERN} stroke="#3E7D2C" strokeWidth="6" strokeLinecap="round" fill="none"
            initial={{ opacity: 0, scale: still ? 1 : 0.3 }} animate={{ opacity: 1, scale: 1 }}
            transition={still ? { duration: 0 } : { duration: 0.5, delay: i * 0.12 }} />
        </g>
      ))}
      {/* head: it bends down to the plants for `beak` */}
      <motion.g animate={{ y: eat ? 40 : 0, x: eat ? 10 : 0 }} transition={move}>
        <motion.g animate={{ scale: frill ? 1.18 : 1 }} transition={move}>
          {SCALLOPS.map(([x, y]) => <circle key={`${x}-${y}`} cx={x} cy={y} r="14" fill={frill ? '#FFB020' : '#D98A2B'} />)}
          <ellipse cx="380" cy="190" rx="62" ry="78" fill={frill ? '#FFC94D' : '#E9A23B'} />
          <ellipse cx="380" cy="190" rx="40" ry="54" fill={frill ? '#FFE08A' : '#F0B85A'} />
        </motion.g>
        <path d="M360 200c30-20 90-20 130 10c20 14 30 30 30 44l-40 14c-50 6-100-6-120-28c-10-12-10-28 0-40z" fill="#D88A3A" />
        <motion.path d="M506 236l30 16l-30 14c-6-10-6-20 0-30z"
          animate={{ scale: eat ? 1.3 : 1, fill: eat ? '#7A4A1E' : '#5A3A1E' }} transition={move} />
        <motion.path d="M420 204l12-10l66-46l-50 66z" style={{ originX: 0, originY: 1 }}
          animate={{ scale: horns ? 1.25 : 1, fill: hornFill }} transition={move} />
        <motion.path d="M444 210l10-8l66-38l-48 56z" style={{ originX: 0, originY: 1 }}
          animate={{ scale: horns ? 1.25 : 1, fill: hornFill }} transition={move} />
        <motion.path d="M490 236l8-26l10 24z" style={{ originX: 0.5, originY: 1 }}
          animate={{ scale: horns ? 1.4 : 1, fill: hornFill }} transition={move} />
        <circle cx="440" cy="222" r="7" fill="#2B1A0C" />
        <circle cx="443" cy="219" r="2.5" fill="#FFFFFF" />
        <path d="M470 254c8 4 18 4 26 0" stroke="#9C5A1E" strokeWidth="3" strokeLinecap="round" fill="none" />
      </motion.g>
      {horns && <text x="320" y="40" textAnchor="middle" className="label dark">角 Horns</text>}
      {frill && <text x="320" y="40" textAnchor="middle" className="label dark">頸盾 Frill</text>}
      {eat && <text x="320" y="40" textAnchor="middle" className="label dark">嘴喙 Beak</text>}
    </svg>
  )
}
