import { motion, useReducedMotion } from 'motion/react'
import type { SceneProps } from '../types.ts'

// A Formosan black bear in a Taiwan mountain forest. `mark` makes the white V on its chest glow,
// `climb` sends the bear up a tree trunk on its long claws, and `food` drops acorns and fruit
// while sniff lines show its keen nose.

const FERNS = [40, 110, 560, 610]
const FOOD = [[250, 250, '#8A5A2B'], [290, 262, '#8A5A2B'], [330, 252, '#D9534F'], [370, 264, '#8A5A2B'], [410, 256, '#D9534F']] as const

function Bear() {
  return (
    <g>
      <ellipse cx="0" cy="40" rx="62" ry="70" fill="#1C1C1E" />
      <ellipse cx="-44" cy="104" rx="20" ry="12" fill="#1C1C1E" />
      <ellipse cx="44" cy="104" rx="20" ry="12" fill="#1C1C1E" />
      <ellipse cx="-56" cy="40" rx="16" ry="40" fill="#1C1C1E" transform="rotate(16 -56 40)" />
      <ellipse cx="56" cy="40" rx="16" ry="40" fill="#1C1C1E" transform="rotate(-16 56 40)" />
      {[-1, 1].map((s) => [0, 1, 2].map((k) => <path key={`${s}${k}`} d={`M${s * 64 + (k - 1) * 5} 76l${s * 2} 9`} stroke="#E9E2CF" strokeWidth="2.5" strokeLinecap="round" />))}
      <circle cx="0" cy="-40" r="40" fill="#1C1C1E" />
      <circle cx="-30" cy="-72" r="14" fill="#1C1C1E" />
      <circle cx="30" cy="-72" r="14" fill="#1C1C1E" />
      <circle cx="-30" cy="-72" r="6" fill="#3A3A3C" />
      <circle cx="30" cy="-72" r="6" fill="#3A3A3C" />
      <ellipse cx="0" cy="-26" rx="18" ry="14" fill="#8C6A4A" />
      <ellipse cx="0" cy="-32" rx="8" ry="5" fill="#111111" />
      <circle cx="-15" cy="-48" r="4.5" fill="#FFFFFF" />
      <circle cx="15" cy="-48" r="4.5" fill="#FFFFFF" />
      <circle cx="-14" cy="-47" r="2.5" fill="#111111" />
      <circle cx="16" cy="-47" r="2.5" fill="#111111" />
    </g>
  )
}

export default function BlackBear({ focus }: SceneProps) {
  const still = useReducedMotion() ?? false
  const label = focus === 'mark' ? 'V 字斑紋 V-shaped mark' : focus === 'climb' ? '爬樹 Climbing' : focus === 'food' ? '橡實和果子 Acorns and fruit' : null
  const climb = focus === 'climb'
  return (
    <svg viewBox="0 0 640 420" className="scene" role="img" aria-label="臺灣山上森林裡的黑熊 A Formosan black bear in a Taiwan mountain forest">
      <rect width="640" height="420" fill="#CDEBD8" />
      <path d="M0 210l90-80l80 60l110-110l120 100l90-70l150 120v170H0z" fill="#8DBF8A" />
      <path d="M0 260l120-50l140 40l160-60l220 70v160H0z" fill="#5E9E5A" />
      <rect y="330" width="640" height="90" fill="#4C7F3D" />
      {FERNS.map((x) => (
        <g key={x}>
          {[-50, -25, 0, 25, 50].map((a) => <path key={a} d={`M${x} 360q${a * 0.6} -40 ${a * 1.1} -50`} stroke="#2F6B2C" strokeWidth="5" fill="none" strokeLinecap="round" />)}
        </g>
      ))}
      <rect x="470" y="40" width="46" height="300" rx="10" fill="#6B4A2E" />
      <ellipse cx="493" cy="60" rx="100" ry="56" fill="#3F8A3B" />
      <ellipse cx="440" cy="90" rx="60" ry="36" fill="#4E9A45" />
      <motion.g initial={{ x: 200, y: 230, scale: 1 }}
        animate={climb ? { x: 493, y: still ? 190 : [220, 170, 220], scale: 0.7 } : { x: 200, y: 230, scale: 1 }}
        transition={climb && !still ? { y: { duration: 2.4, repeat: Infinity, ease: 'easeInOut' }, default: { duration: 0.8 } } : { duration: 0.8 }}>
        <Bear />
        <motion.path d="M-34 6l34 34l34-34" stroke="#F4F0E0" strokeWidth="12" strokeLinecap="round" strokeLinejoin="round" fill="none"
          initial={{ opacity: 1, strokeWidth: 12 }} animate={focus === 'mark' && !still ? { opacity: [0.8, 1, 0.8], strokeWidth: [12, 15, 12] } : { opacity: 1, strokeWidth: 12 }}
          transition={focus === 'mark' && !still ? { duration: 1.2, repeat: Infinity } : { duration: 0.3 }} />
        {focus === 'mark' && (
          <motion.circle cx="0" cy="22" r="50" fill="none" stroke="#FFD23F" strokeWidth="4" strokeDasharray="8 8"
            initial={{ opacity: 0, scale: 0.6 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: still ? 0 : 0.5 }} />
        )}
        {focus === 'food' && [0, 1, 2].map((i) => (
          <motion.path key={i} d={`M${-10 + i * 10} -60q${-6 + i * 6} -14 ${-2 + i * 2} -28`} stroke="#FFFFFF" strokeWidth="3" fill="none" strokeLinecap="round"
            initial={{ opacity: 0 }} animate={still ? { opacity: 0.9 } : { opacity: [0, 1, 0], y: [0, -10, -20] }}
            transition={still ? { duration: 0 } : { duration: 1.4, repeat: Infinity, delay: i * 0.3 }} />
        ))}
      </motion.g>
      {FOOD.map(([x, y, c], i) => (
        <motion.g key={x} initial={false} animate={{ opacity: focus === 'food' ? 1 : 0, y: focus === 'food' ? 0 : -160 }}
          transition={{ duration: still ? 0 : 0.7, delay: still ? 0 : i * 0.12 }}>
          <circle cx={x + 40} cy={y + 90} r="10" fill={c} />
          {c === '#8A5A2B' && <path d={`M${x + 30} ${y + 84}h20`} stroke="#5A3A1B" strokeWidth="6" strokeLinecap="round" />}
        </motion.g>
      ))}
      {label && <text x="250" y="44" textAnchor="middle" className="label dark">{label}</text>}
    </svg>
  )
}
