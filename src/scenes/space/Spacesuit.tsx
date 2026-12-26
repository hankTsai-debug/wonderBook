import { motion, useReducedMotion } from 'motion/react'
import Label from '../physics/Label.tsx'
import type { SceneProps } from '../types.ts'

// An astronaut in a white spacesuit on a spacewalk, outside the station, above Earth. `spacecraft`
// outlines the suit and names its parts, `air` lights the backpack: oxygen bubbles go up to the
// helmet and carbon dioxide is taken away, and small SAFER jets puff. `shield` brings the hot Sun,
// turns the visor gold and bounces bits of space dust off the suit. The astronaut floats gently
// unless the device asks for reduced motion.

const LABELS: Record<string, string> = {
  spacecraft: '一個人的小太空船 A one-person spaceship',
  air: '背包裡有氧氣 Oxygen in the backpack',
  shield: '擋住熱、冷和灰塵 It keeps out heat, cold and dust',
}
const PARTS: [string, number, number, number, number][] = [
  ['頭盔 Helmet', 330, 92, 400, 70],
  ['胸前硬殼 Hard top', 318, 178, 420, 160],
  ['手套 Gloves', 248, 258, 120, 300],
  ['腿和靴子 Legs and boots', 330, 330, 440, 340],
]

export default function Spacesuit({ focus }: SceneProps) {
  const still = useReducedMotion() ?? false
  const label = LABELS[focus]
  const loop = (duration: number, delay = 0) =>
    still ? { duration: 0 } : { duration, repeat: Infinity, delay, ease: 'easeInOut' as const }
  const craft = focus === 'spacecraft'
  const air = focus === 'air'
  const shield = focus === 'shield'
  return (
    <svg viewBox="0 0 640 420" className="scene" role="img" aria-label="太空漫步時穿著太空衣的太空人 An astronaut in a spacesuit on a spacewalk">
      <rect width="640" height="420" fill="#0B1233" />
      {[[40, 40], [600, 60], [90, 200], [560, 230], [250, 30], [470, 120], [180, 340]].map(([x, y]) => (
        <circle key={`${x}-${y}`} cx={x} cy={y} r={2} fill="#FFFFFF" opacity={0.7} />
      ))}
      <circle cx="320" cy="1180" r="830" fill="#2F7FD8" />
      <ellipse cx="200" cy="372" rx="60" ry="10" fill="#4DB36A" />
      {/* A corner of the station, and the safety tether to it. */}
      <rect x="520" y="16" width="130" height="80" rx="12" fill="#C9CED8" />
      <path d="M520,80 C460,110 430,150 382,190" stroke="#FFB020" strokeWidth="3" fill="none" strokeDasharray="6 5" />

      {shield && (
        <g>
          <motion.circle cx="70" cy="80" r="36" fill="#FFB020"
            animate={still ? { scale: 1 } : { scale: [1, 1.08, 1] }} transition={loop(1.6)} />
          {[0, 1, 2].map((i) => (
            <motion.line key={i} x1="110" y1={70 + i * 18} x2="220" y2={110 + i * 26} stroke="#FFB020" strokeWidth="4" strokeLinecap="round"
              animate={still ? { opacity: 0.8 } : { opacity: [0.2, 1, 0.2] }} transition={loop(1.2, i * 0.3)} />
          ))}
          <text x="70" y="146" textAnchor="middle" fill="#FFE08A" fontSize="16" fontWeight="900">120 °C</text>
          <text x="560" y="300" textAnchor="middle" fill="#9FD8E0" fontSize="16" fontWeight="900">−157 °C</text>
          <text x="560" y="320" textAnchor="middle" fill="#9FD8E0" fontSize="13">沒有陽光 No sunlight</text>
          {/* Bits of space dust bounce off the suit. */}
          {[0, 1, 2].map((i) => (
            <motion.circle key={`d${i}`} r="4" fill="#D8D8D8"
              initial={{ cx: 520, cy: 200 + i * 40 }}
              animate={still ? { cx: 400, cy: 210 + i * 40 } : { cx: [560, 392, 470], cy: [190 + i * 40, 210 + i * 40, 160 + i * 50], opacity: [1, 1, 0] }}
              transition={still ? { duration: 0 } : { duration: 1.8, repeat: Infinity, delay: i * 0.6, ease: 'linear' }} />
          ))}
        </g>
      )}

      <motion.g animate={still ? { y: 0, rotate: -6 } : { y: [0, -8, 0], rotate: -6 }}
        style={{ transformOrigin: '50% 50%' }} transition={still ? { duration: 0 } : { y: loop(3), rotate: { duration: 0 } }}>
        {/* The backpack behind the body. */}
        <rect x="350" y="140" width="56" height="120" rx="12" fill={air ? '#FFB020' : '#C9CED8'} stroke="#8A93A8" strokeWidth="3" />
        {air && [0, 1].map((i) => (
          // The SAFER jets: small puffs from the backpack.
          <motion.circle key={i} cx="412" cy={160 + i * 80} r="8" fill="#FFFFFF"
            animate={still ? { opacity: 0.6 } : { opacity: [0, 0.9, 0], scale: [0.5, 1.4, 0.5] }} transition={loop(1.4, i * 0.7)} />
        ))}
        {/* Legs and boots, arms and gloves, the body, and the helmet. */}
        <rect x="286" y="250" width="34" height="96" rx="14" fill="#F2F5F8" stroke="#C9CED8" strokeWidth="3" />
        <rect x="326" y="250" width="34" height="96" rx="14" fill="#F2F5F8" stroke="#C9CED8" strokeWidth="3" />
        <rect x="280" y="334" width="42" height="22" rx="8" fill="#8A93A8" />
        <rect x="324" y="334" width="42" height="22" rx="8" fill="#8A93A8" />
        <path d="M282,170 L238,250" stroke="#F2F5F8" strokeWidth="30" strokeLinecap="round" />
        <path d="M362,170 L400,240" stroke="#F2F5F8" strokeWidth="30" strokeLinecap="round" />
        <circle cx="236" cy="258" r="16" fill="#E8EBF0" stroke="#8A93A8" strokeWidth="3" />
        <circle cx="402" cy="248" r="16" fill="#E8EBF0" stroke="#8A93A8" strokeWidth="3" />
        <rect x="276" y="140" width="92" height="124" rx="28" fill="#FFFFFF" stroke="#C9CED8" strokeWidth="3" />
        <rect x="300" y="186" width="44" height="28" rx="6" fill="#5F6B80" />
        {[310, 322, 334].map((x, i) => <circle key={x} cx={x} cy="200" r="4" fill={['#4DB36A', '#FFB020', '#E6261F'][i]} />)}
        <circle cx="322" cy="100" r="50" fill="#FFFFFF" stroke="#C9CED8" strokeWidth="4" />
        <motion.ellipse cx="324" cy="102" rx="36" ry="30"
          animate={{ fill: shield ? '#E0B04F' : '#1E2A55' }} transition={{ duration: 0.6 }} />
        <ellipse cx="312" cy="90" rx="10" ry="6" fill="#FFFFFF" opacity="0.5" />
        {craft && (
          <motion.rect x="214" y="40" width="210" height="326" rx="60" fill="none" stroke="#FFB020" strokeWidth="5"
            animate={still ? { opacity: 1 } : { opacity: [0.3, 1, 0.3] }} transition={loop(1.8)} />
        )}
        {craft && PARTS.map(([name, x, y, tx, ty]) => (
          <motion.g key={name} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.5 }}>
            <line x1={x} y1={y} x2={tx} y2={ty} stroke="#FFFFFF" strokeWidth="2" />
            <circle cx={x} cy={y} r="4" fill="#FFB020" />
            <text x={tx} y={ty - 6} textAnchor={tx < x ? 'end' : 'start'} fill="#FFFFFF" fontSize="15" fontWeight="700">{name}</text>
          </motion.g>
        ))}
      </motion.g>

      {air && (
        <g>
          {/* Oxygen goes up to the helmet; carbon dioxide is taken away. */}
          {[0, 1, 2].map((i) => (
            <motion.g key={i} initial={{ x: 0, y: 0 }}
              animate={still ? { x: 0, y: -40 } : { x: [0, -20], y: [0, -90], opacity: [0, 1, 0] }} transition={loop(2.2, i * 0.7)}>
              <circle cx="440" cy="200" r="13" fill="#7FC8FF" />
              <text x="440" y="205" textAnchor="middle" fill="#0B1233" fontSize="12" fontWeight="900">O₂</text>
            </motion.g>
          ))}
          <text x="480" y="230" fill="#FFFFFF" fontSize="15">氧氣 Oxygen</text>
          <motion.g initial={{ x: 0 }} animate={still ? { x: 20 } : { x: [0, 60], opacity: [1, 0] }} transition={loop(2.4)}>
            <circle cx="390" cy="60" r="14" fill="#9AA4B5" />
            <text x="390" y="65" textAnchor="middle" fill="#0B1233" fontSize="11" fontWeight="900">CO₂</text>
          </motion.g>
        </g>
      )}

      {label && <Label text={label} />}
    </svg>
  )
}
