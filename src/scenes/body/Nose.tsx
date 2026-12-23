import { motion, useReducedMotion } from 'motion/react'
import type { SceneProps } from '../types.ts'

// A head seen from the side and cut open: the space behind the nose with the smell sensors on its
// roof, the brain above, and the mouth below, joined to the nose at the back of the throat. `air`
// floats tiny smell bits from a cookie into the nostril, `brain` sends messages from the sensors up
// to the brain, and `taste` sends the smell of chewed food from the mouth up the back way to the nose.

const BITS = [0, 1, 2, 3, 4]
const SENSORS = [296, 312, 328, 344]
const HEAD = 'M600 20 H300 Q226 20 226 110 L226 160 L158 214 Q146 228 164 234 L226 238 L222 262 Q202 270 212 282 Q202 294 220 302 L228 330 Q240 380 300 388 L410 388 L410 420 H600z'

export default function Nose({ focus }: SceneProps) {
  const still = useReducedMotion() ?? false
  const air = focus === 'air'
  const brain = focus === 'brain'
  const taste = focus === 'taste'
  const loop = (duration: number, delay = 0) => (still ? { duration: 0 } : { duration, repeat: Infinity, delay, ease: 'easeInOut' as const })
  return (
    <svg viewBox="0 0 640 420" className="scene" role="img" aria-label="切開的頭，看得到鼻子裡面 A head cut open to show the inside of the nose">
      <rect width="640" height="420" fill="#2E4A6B" />
      <path d={HEAD} fill="#F6C9A8" />
      <path d="M600 20 H300 Q226 20 226 110 L230 120 Q300 60 600 60z" fill="#4A2F00" />
      {/* the brain, the smell bulb under it, and the nerves from the sensors */}
      <ellipse cx="440" cy="118" rx="140" ry="54" fill={brain ? '#FFB3C6' : '#F5A9B8'} stroke="#D97A93" strokeWidth="3" />
      <path d="M340 110 Q370 90 400 110 Q430 90 460 110 Q490 90 520 110" stroke="#D97A93" strokeWidth="3" fill="none" />
      <ellipse cx="322" cy="166" rx="26" ry="9" fill={brain ? '#FFD23F' : '#F2C94C'} />
      {SENSORS.map((x) => <line key={x} x1={x} y1="186" x2={x + (322 - x) / 2} y2="172" stroke="#F2C94C" strokeWidth="3" />)}
      {/* the space behind the nose, the mouth, and the way between them at the back of the throat */}
      <path d="M170 230 Q220 194 300 184 L360 188 Q384 204 372 236 L232 238z" fill="#F7A6A6" />
      <path d="M224 286 Q262 270 330 276 Q362 282 372 302 L362 312 Q300 318 226 302z" fill="#E8838C" />
      <path d="M368 232 Q394 266 374 304 L388 388" stroke="#F7A6A6" strokeWidth="16" fill="none" />
      <path d="M232 274 Q300 260 368 270" stroke="#F6C9A8" strokeWidth="8" fill="none" />
      {SENSORS.map((x, i) => (
        <motion.circle key={x} cx={x} cy="188" r="6" fill="#FFD23F" stroke="#B07D00" strokeWidth="2" initial={{ scale: 1 }}
          animate={brain && !still ? { scale: [1, 1.5, 1] } : { scale: 1 }} transition={loop(1.2, i * 0.15)} />
      ))}

      {air && (
        <>
          <circle cx="72" cy="300" r="34" fill="#C98A4B" stroke="#8A5A2B" strokeWidth="3" />
          {[[60, 290], [82, 306], [70, 316], [88, 286]].map(([x, y]) => <circle key={`${x}-${y}`} cx={x} cy={y} r="4" fill="#5A3A1A" />)}
        </>
      )}
      {air && BITS.map((i) => (
        <motion.circle key={i} r="6" fill="#B388FF" stroke="#FFFFFF" strokeWidth="2" initial={{ cx: 80, cy: 262, opacity: 0 }}
          animate={still ? { cx: 120 + i * 40, cy: 240 - i * 10, opacity: 1 } : { cx: [80, 130, 176, 260, 320], cy: [262, 236, 230, 200, 190], opacity: [0, 1, 1, 1, 0] }}
          transition={loop(3, i * 0.6)} />
      ))}
      {brain && [0, 1, 2].map((i) => (
        <motion.circle key={i} r="7" fill="#FFFFFF" initial={{ cx: 322, cy: 186 }}
          animate={still ? { cx: 380, cy: 130 } : { cx: [322, 322, 420], cy: [186, 166, 116], opacity: [1, 1, 0] }} transition={loop(1.8, i * 0.6)} />
      ))}
      {taste && <circle cx="290" cy="292" r="14" fill="#FF8A3D" stroke="#B04E0F" strokeWidth="2" />}
      {taste && BITS.map((i) => (
        <motion.circle key={i} r="6" fill="#B388FF" stroke="#FFFFFF" strokeWidth="2" initial={{ cx: 300, cy: 292, opacity: 0 }}
          animate={still ? { cx: 384, cy: 300 - i * 24, opacity: 1 } : { cx: [300, 366, 386, 370, 330], cy: [292, 300, 268, 232, 192], opacity: [0, 1, 1, 1, 0] }}
          transition={loop(3, i * 0.6)} />
      ))}

      {air && <text x="20" y="408" className="label">氣味飄進鼻子 Smells float in</text>}
      {brain && (
        <>
          <text x="392" y="124" className="label dark">大腦 Brain</text>
          <text x="234" y="262" className="label dark">嗅覺細胞 Smell sensors</text>
          <path d="M318 246 L320 196" stroke="#4A2F00" strokeWidth="2" />
        </>
      )}
      {taste && <text x="20" y="40" className="label">嘴巴後面通到鼻子 Mouth and nose connect</text>}
      <text x="250" y="350" className="label dark">嘴巴 Mouth</text>
    </svg>
  )
}
