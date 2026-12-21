import { motion, useReducedMotion } from 'motion/react'
import type { SceneProps } from '../types.ts'

// Five friends side by side, each with a different skin colour and the same happy smile. `melanin`
// shows a close-up circle of each one's skin with more or fewer melanin dots, `same` shows the same
// three melanin cells under every friend, and `sun` sends UV rays down while everyone wears a hat.

const KIDS = [
  { skin: '#F8DCC8', hair: '#E3B95A', dots: 2 },
  { skin: '#EBBE98', hair: '#6B3F22', dots: 4 },
  { skin: '#C98D60', hair: '#2E1F16', dots: 7 },
  { skin: '#94603E', hair: '#1E1510', dots: 10 },
  { skin: '#5F3D2A', hair: '#140E0B', dots: 13 },
]

export default function SkinColor({ focus }: SceneProps) {
  const still = useReducedMotion() ?? false
  const melanin = focus === 'melanin'
  const same = focus === 'same'
  const sun = focus === 'sun'
  return (
    <svg viewBox="0 0 640 420" className="scene" role="img" aria-label="五個膚色不同的好朋友 Five friends with different skin colours">
      <rect width="640" height="420" fill={sun ? '#3E6FA8' : '#3B4E7A'} />
      <rect y="330" width="640" height="90" fill="#4F8A3E" />
      {sun && <circle cx="320" cy="34" r="26" fill="#FFC93C" />}
      {sun && [0, 1, 2, 3, 4].map((i) => (
        <motion.line key={i} x1={320} y1={60} stroke="#8E5BD6" strokeWidth="4" strokeDasharray="8 6"
          initial={{ x2: 320, y2: 60 }} animate={{ x2: 75 + i * 122, y2: 120 }}
          transition={still ? { duration: 0 } : { duration: 1.2, delay: i * 0.15 }} />
      ))}
      {KIDS.map((k, i) => {
        const x = 75 + i * 122
        return (
          <motion.g key={i} initial={{ y: 0 }} animate={still ? { y: 0 } : { y: [0, -6, 0] }}
            transition={still ? { duration: 0 } : { duration: 1.6, repeat: Infinity, delay: i * 0.25 }}>
            {/* body and arms */}
            <rect x={x - 26} y="250" width="52" height="70" rx="20" fill={['#FF8A5C', '#5EC8FF', '#7BC043', '#FFD23F', '#B98AF2'][i]} />
            <rect x={x - 40} y="258" width="16" height="44" rx="8" fill={k.skin} />
            <rect x={x + 24} y="258" width="16" height="44" rx="8" fill={k.skin} />
            {/* head with hair, eyes and a smile */}
            <circle cx={x} cy="210" r="40" fill={k.skin} />
            <path d={`M${x - 40} 205 Q${x} 150 ${x + 40} 205 Q${x + 20} 182 ${x} 186 Q${x - 20} 182 ${x - 40} 205z`} fill={k.hair} />
            <circle cx={x - 13} cy="212" r="5" fill="#1B1B1B" />
            <circle cx={x + 13} cy="212" r="5" fill="#1B1B1B" />
            <path d={`M${x - 14} 228 Q${x} 242 ${x + 14} 228`} stroke="#7A2E2E" strokeWidth="4" fill="none" strokeLinecap="round" />
            {sun && <path d={`M${x - 52} 180 L${x + 52} 180 L${x + 36} 172 Q${x} 140 ${x - 36} 172z`} fill="#F2E3B3" stroke="#C9A85A" strokeWidth="2" />}
            {sun && <circle cx={x - 22} cy="226" r="5" fill="#FFFFFF" opacity="0.85" />}
            {/* a close-up circle of the skin, with its melanin dots */}
            {melanin && (
              <g>
                <circle cx={x} cy="370" r="30" fill={k.skin} stroke="#FFFFFF" strokeWidth="4" />
                {Array.from({ length: k.dots }, (_, d) => (
                  <circle key={d} cx={x + Math.cos(d * 2.4) * (6 + (d % 4) * 4.5)} cy={370 + Math.sin(d * 2.4) * (6 + (d % 4) * 4.5)} r="3.5" fill="#3B2314" />
                ))}
              </g>
            )}
            {/* three melanin-making cells under every friend */}
            {same && [-18, 0, 18].map((dx) => (
              <g key={dx}>
                <circle cx={x + dx} cy="365" r="8" fill="#B7845C" stroke="#FFFFFF" strokeWidth="2" />
                <path d={`M${x + dx - 12} 365 h24 M${x + dx} 353 v24`} stroke="#B7845C" strokeWidth="2" />
              </g>
            ))}
          </motion.g>
        )
      })}
      {melanin && <text x="320" y="60" textAnchor="middle" className="label">黑色素 Melanin：少 less → 多 more</text>}
      {same && <text x="320" y="60" textAnchor="middle" className="label">黑色素細胞差不多一樣多 About the same melanin cells</text>}
      {sun && <text x="320" y="410" textAnchor="middle" className="label">大家都要防曬 Everyone needs sun protection</text>}
    </svg>
  )
}
