import { motion, useReducedMotion } from 'motion/react'
import type { SceneProps } from '../types.ts'

// A map in winter: the cold land of Asia at the top left, the sea, and Taiwan at the bottom right.
// `flow` shows the Siberian High (H) and cold blue air streaming out over the sea, turning to blow
// onto Taiwan from the northeast, with snowflakes riding along. `monsoon` zooms in on Taiwan: rain
// clouds on the north and east, the Central Mountain Range in the middle with snow on its peaks, and
// a dry, sunny south-west. `levels` shows Taipei's thermometer with the three CWA levels: 14 °C or
// below, 12 °C or below, 10 °C or below. With reduced motion nothing flows or falls.

const STREAMS = ['M200 112C300 50 470 60 560 140C582 162 574 190 548 212', 'M210 136C300 96 440 104 520 160C540 176 536 196 520 214', 'M196 160C280 140 390 150 470 196C486 206 488 220 482 232']
const FLAKES = [0, 1, 2, 3, 4, 5]
/** Taiwan, north at the top: a long island, wider in the middle, with a pointed south end. */
const TAIWAN = 'M528 214C548 214 566 236 566 262C568 300 556 336 534 368C524 382 512 398 506 400C500 380 486 352 482 320C478 288 486 254 500 232C508 220 516 214 528 214Z'
const PEAKS = [[524, 262], [520, 292], [516, 322], [512, 350]]
const LEVELS: [number, string, string, string][] = [[14, '大陸冷氣團', 'Cold air mass', '#8CC8F0'], [12, '強烈大陸冷氣團', 'Strong cold air mass', '#4F9BE0'], [10, '寒流', 'Cold wave', '#2D5FC2']]

export default function ColdAirMass({ focus }: SceneProps) {
  const still = useReducedMotion() ?? false
  const flow = focus === 'flow'
  const monsoon = focus === 'monsoon'
  const levels = focus === 'levels'
  return (
    <svg viewBox="0 0 640 420" className="scene" role="img" aria-label="冬天的冷空氣從亞洲大陸吹到臺灣 Winter's cold air blowing from the land of Asia to Taiwan">
      <defs>
        <marker id="cold-head" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="4" markerHeight="4" orient="auto-start-reverse">
          <path d="M0 0L10 5L0 10z" fill="#DDF1FF" />
        </marker>
      </defs>
      <rect width="640" height="420" fill="#2F78B7" />
      {/* The cold land of Asia, frosty at the top. */}
      <path d="M0 0H430C440 60 446 120 424 170C404 216 420 258 392 300C372 338 362 380 346 420H0Z" fill="#B9C9B0" />
      <path d="M0 0H430C434 30 436 52 432 74C300 92 140 84 0 96Z" fill="#EEF4FA" />
      {/* The Siberian High: cold, heavy air over the land. */}
      <motion.g animate={{ scale: flow ? 1.12 : 1 }} style={{ originX: '180px', originY: '120px' }} transition={{ type: 'spring', stiffness: 140, damping: 12 }}>
        <circle cx="180" cy="120" r="40" fill="#5A8FD8" stroke="#FFFFFF" strokeWidth="4" />
        <text x="180" y="134" textAnchor="middle" fontSize="40" fontWeight="900" fill="#FFFFFF">H</text>
      </motion.g>
      {/* Taiwan and its mountains. */}
      <path d={TAIWAN} fill="#6FA85A" stroke="#E8F4DF" strokeWidth="3" />
      {PEAKS.map(([x, y]) => (
        <g key={y}>
          <path d={`M${x - 14} ${y + 12}L${x} ${y - 12}L${x + 14} ${y + 12}Z`} fill="#4E7A45" />
          <motion.path d={`M${x - 6} ${y - 2}L${x} ${y - 12}L${x + 6} ${y - 2}Z`} fill="#FFFFFF" animate={{ opacity: monsoon ? 1 : 0 }} transition={{ duration: 0.5 }} />
        </g>
      ))}
      {/* The cold air: three streams from the high over the sea, turning to blow onto Taiwan from the northeast. */}
      {STREAMS.map((d, i) => (
        <motion.path key={d} d={d} fill="none" stroke="#DDF1FF" strokeWidth={flow ? 9 : 6} strokeLinecap="round" strokeDasharray="18 14" markerEnd="url(#cold-head)"
          animate={still ? { strokeDashoffset: 0, opacity: flow || monsoon ? 0.95 : 0.6 } : { strokeDashoffset: [64, 0], opacity: flow || monsoon ? 0.95 : 0.6 }}
          transition={still ? { duration: 0 } : { strokeDashoffset: { duration: 1.4 + i * 0.2, repeat: Infinity, ease: 'linear' }, opacity: { duration: 0.4 } }} />
      ))}
      {/* Snowflakes riding the cold air. */}
      {FLAKES.map((i) => (
        <motion.text key={i} fontSize="20" fill="#FFFFFF" textAnchor="middle" x={0} y={0}
          animate={still ? { x: 260 + i * 46, y: 70 + (i % 2) * 22, opacity: 0.9 } : { x: [220, 360, 480, 540], y: [100 + (i % 3) * 18, 60 + (i % 3) * 18, 90 + (i % 3) * 18, 170 + (i % 3) * 14], opacity: [0, 1, 1, 0] }}
          transition={still ? { duration: 0 } : { duration: 5, delay: i * 0.85, repeat: Infinity, ease: 'linear' }}>❄</motion.text>
      ))}
      {/* The northeast monsoon meets Taiwan: rain clouds on the north and east, a dry sunny south-west. */}
      <motion.g animate={{ opacity: monsoon ? 1 : 0 }} transition={{ duration: 0.5 }}>
        <g fill="#8E9AA6">
          <ellipse cx="560" cy="226" rx="44" ry="18" />
          <circle cx="546" cy="214" r="18" />
          <circle cx="572" cy="210" r="22" />
          <ellipse cx="590" cy="290" rx="34" ry="15" />
          <circle cx="592" cy="278" r="17" />
        </g>
        {[540, 556, 572, 586, 600].map((x, i) => (
          <motion.path key={x} d={`M${x} ${i > 2 ? 300 : 244}l-4 14`} stroke="#CFE8FA" strokeWidth="3" strokeLinecap="round"
            animate={still ? { y: 0 } : { y: [0, 14], opacity: [1, 0] }}
            transition={still ? { duration: 0 } : { duration: 0.7, delay: i * 0.15, repeat: Infinity }} />
        ))}
        <circle cx="450" cy="370" r="20" fill="#FFD23F" />
        {[0, 1, 2, 3, 4, 5, 6, 7].map((k) => (
          <path key={k} d="M450 340v-8" stroke="#FFD23F" strokeWidth="4" strokeLinecap="round" transform={`rotate(${k * 45} 450 370)`} />
        ))}
        <rect x="12" y="304" width="356" height="96" rx="14" fill="#1E3F66" opacity="0.88" />
        <text x="190" y="340" textAnchor="middle" className="label">北部、東部下雨 Rain north and east</text>
        <text x="190" y="376" textAnchor="middle" className="label">中南部比較乾 Drier south</text>
      </motion.g>
      {/* Taipei's thermometer and the three levels of cold. */}
      <motion.g animate={{ opacity: levels ? 1 : 0 }} transition={{ duration: 0.5 }}>
        <rect x="18" y="150" width="330" height="250" rx="16" fill="#FFFFFF" opacity="0.95" />
        <text x="183" y="182" textAnchor="middle" fontSize="18" fontWeight="900" fill="#1E3F66">臺北最低溫 Taipei's low</text>
        <rect x="52" y="200" width="22" height="160" rx="11" fill="#E6EEF6" stroke="#3F5873" strokeWidth="3" />
        <circle cx="63" cy="370" r="18" fill="#2D5FC2" stroke="#3F5873" strokeWidth="3" />
        <motion.rect x="57" width="12" fill="#2D5FC2"
          animate={levels && !still ? { y: [214, 330, 330], height: [150, 34, 34] } : { y: 330, height: 34 }}
          transition={levels && !still ? { duration: 4, times: [0, 0.7, 1], repeat: Infinity } : { duration: 0 }} />
        {LEVELS.map(([deg, zh, en, c], i) => (
          <g key={deg}>
            <path d={`M78 ${236 + i * 46}h22`} stroke="#3F5873" strokeWidth="3" />
            <rect x="106" y={216 + i * 46} width="230" height="42" rx="10" fill={c} />
            <text x="116" y={234 + i * 46} fontSize="16" fontWeight="900" fill="#FFFFFF">{deg}°C 以下 {zh}</text>
            <text x="116" y={252 + i * 46} fontSize="13" fontWeight="700" fill="#FFFFFF">{deg} °C or below: {en}</text>
          </g>
        ))}
      </motion.g>
      {flow && (
        <>
          <rect x="12" y="300" width="340" height="48" rx="12" fill="#1E3F66" opacity="0.88" />
          <text x="182" y="331" textAnchor="middle" className="label">冷空氣往南吹 Cold air flows south</text>
        </>
      )}
    </svg>
  )
}
