import { motion, useReducedMotion } from 'motion/react'
import type { SceneProps } from '../types.ts'

// A wide-open mouth with teeth and a big tongue covered in tiny bumps. `buds` zooms in on one bump to
// show the taste bud inside and a message going to the brain; `five` shows five foods, and dots for all
// five tastes light up mixed together all over the tongue (there is no "tongue map"); `muscle` makes the
// tongue lift and push a bit of food over to the teeth.

const BUMPS = Array.from({ length: 18 }, (_, i) => ({ x: 170 + (i % 6) * 36, y: 230 + Math.floor(i / 6) * 32 }))
const TASTES = [
  { zh: '甜', en: 'Sweet', color: '#FF6FB5' },
  { zh: '酸', en: 'Sour', color: '#FFE14D' },
  { zh: '鹹', en: 'Salty', color: '#FFFFFF' },
  { zh: '苦', en: 'Bitter', color: '#5BC25B' },
  { zh: '鮮', en: 'Umami', color: '#FF9A3D' },
]

export default function Tongue({ focus }: SceneProps) {
  const still = useReducedMotion() ?? false
  const buds = focus === 'buds'
  const five = focus === 'five'
  const muscle = focus === 'muscle'
  const loop = (duration: number, delay = 0) => (still ? { duration: 0 } : { duration, repeat: Infinity, delay, ease: 'easeInOut' as const })
  return (
    <svg viewBox="0 0 640 420" className="scene" role="img" aria-label="張大的嘴巴和舌頭 A wide-open mouth with a big tongue">
      <rect width="640" height="420" fill="#2E4A6B" />
      {/* lips, the inside of the mouth, and teeth */}
      <ellipse cx="260" cy="215" rx="215" ry="170" fill="#E05A6D" />
      <ellipse cx="260" cy="215" rx="185" ry="140" fill="#7A1E2E" />
      {[0, 1, 2, 3, 4, 5, 6].map((i) => <rect key={`t${i}`} x={152 + i * 32} y="78" width="28" height="34" rx="8" fill="#FFFFFF" />)}
      {[0, 1, 2, 3, 4, 5].map((i) => <rect key={`b${i}`} x={168 + i * 32} y="322" width="28" height="30" rx="8" fill="#FFFFFF" />)}

      {/* the tongue, with its bumps and the five-taste dots */}
      <motion.g initial={{ y: 0 }} animate={muscle && !still ? { y: [0, -36, 0], rotate: [0, -6, 0] } : { y: 0, rotate: 0 }}
        style={{ transformBox: 'view-box', originX: '260px', originY: '330px' }} transition={loop(2.4)}>
        <path d="M110 330 Q100 170 260 160 Q420 170 410 330z" fill="#F28AA0" stroke="#D96480" strokeWidth="4" />
        <path d="M260 180 V300" stroke="#D96480" strokeWidth="4" strokeLinecap="round" />
        {BUMPS.map((b, i) => (
          <circle key={i} cx={b.x} cy={b.y} r={five ? 9 : 6}
            fill={five ? TASTES[i % 5].color : buds && i === 9 ? '#FFD23F' : '#F7AFC0'} stroke="#D96480" strokeWidth="1.5" />
        ))}
      </motion.g>
      {muscle && (
        <motion.circle r="14" fill="#E8B04B" stroke="#9A6A12" strokeWidth="2" initial={{ cx: 260, cy: 200, opacity: 0 }}
          animate={still ? { cx: 200, cy: 120, opacity: 1 } : { cx: [260, 230, 200], cy: [200, 150, 120], opacity: [0, 1, 1] }} transition={loop(2.4)} />
      )}

      {/* buds: one bump zoomed in, with the taste bud inside and a message to the brain */}
      {buds && (
        <>
          <line x1="284" y1="262" x2="490" y2="160" stroke="#FFFFFF" strokeWidth="3" strokeDasharray="6 6" />
          <circle cx="545" cy="160" r="72" fill="#F7AFC0" stroke="#FFFFFF" strokeWidth="4" />
          <path d="M520 205 Q512 150 545 120 Q578 150 570 205z" fill="#FFD23F" stroke="#B07D00" strokeWidth="3" />
          {[528, 545, 562].map((x) => <path key={x} d={`M${x} 200 Q${x} 160 545 128`} stroke="#B07D00" strokeWidth="2" fill="none" />)}
          <path d="M545 232 V350" stroke="#F2C94C" strokeWidth="5" />
          <motion.circle r="8" fill="#FFFFFF" initial={{ cx: 545, cy: 230 }}
            animate={still ? { cx: 545, cy: 300 } : { cx: 545, cy: [230, 350], opacity: [1, 0] }} transition={loop(1.6)} />
          <text x="470" y="64" className="label">味蕾 Taste bud</text>
          <text x="440" y="380" className="label">到大腦 To the brain</text>
        </>
      )}
      {five && TASTES.map((t, i) => (
        <g key={t.en}>
          <circle cx="508" cy={50 + i * 76} r="16" fill={t.color} stroke="#2E4A6B" strokeWidth="2" />
          <text x="532" y={57 + i * 76} className="label">{t.zh} {t.en}</text>
        </g>
      ))}
      {muscle && <text x="20" y="410" className="label">舌頭是肌肉 Your tongue is muscle</text>}
    </svg>
  )
}
