import { motion, useReducedMotion } from 'motion/react'
import type { SceneProps } from '../types.ts'

// A round tummy, close up, with its belly button. `cord` joins a soft cord to the belly button and
// sends oxygen (blue) and food (yellow) along it to the tummy, `cut` shows the short cord stump after a
// gentle snip, drying and dropping away to leave the belly button, and `shape` shows an innie and an
// outie side by side, with soap bubbles for washing.

const DOTS = [0, 1, 2, 3, 4, 5]
// Points along the cord, from the far end to the belly button.
const CX = [510, 464, 428, 395, 360, 318, 280, 242, 205]
const CY = [205, 194, 211, 228, 220, 209, 231, 255, 250]
const BUBBLES = [0, 1, 2, 3, 4]

export default function BellyButton({ focus }: SceneProps) {
  const still = useReducedMotion() ?? false
  const cord = focus === 'cord'
  const cut = focus === 'cut'
  const shape = focus === 'shape'
  const loop = (duration: number, delay = 0) => (still ? { duration: 0 } : { duration, repeat: Infinity, delay, ease: 'easeInOut' as const })
  return (
    <svg viewBox="0 0 640 420" className="scene" role="img" aria-label="肚子上的肚臍 A tummy with its belly button">
      <rect width="640" height="420" fill="#2E4A6B" />

      {/* the tummy, with a shirt pulled up, and the belly button */}
      <ellipse cx="200" cy="260" rx="170" ry="190" fill="#F2B8A0" />
      <path d="M40 120 C90 60 310 60 360 120 L360 40 L40 40z" fill="#4F8BD6" />
      <ellipse cx="200" cy="250" rx="14" ry="10" fill="#C9765F" />
      <path d="M188 246 C196 256 206 256 212 246" stroke="#9C5440" strokeWidth="3" fill="none" />

      {cord && (
        <>
          <circle cx="560" cy="210" r="54" fill="#E58FA8" stroke="#FFFFFF" strokeWidth="4" />
          <path d="M200 250 C260 290 300 170 360 220 C410 260 440 160 510 205" stroke="#F7C9D4" strokeWidth="20" fill="none" strokeLinecap="round" />
          {DOTS.map((i) => (
            <motion.circle key={i} r="7" fill={i % 2 ? '#7FD3FF' : '#FFD23F'} stroke="#FFFFFF" strokeWidth="2"
              initial={{ cx: CX[0], cy: CY[0], opacity: 0 }} transition={loop(3, i * 0.5)}
              animate={still ? { cx: CX[1 + i], cy: CY[1 + i], opacity: 1 } : { cx: CX, cy: CY, opacity: [0, 1, 1, 1, 1, 1, 1, 1, 0] }} />
          ))}
          <text x="380" y="330" className="label">臍帶 Umbilical cord</text>
          <text x="400" y="90" className="label">氧氣 Oxygen</text>
          <circle cx="388" cy="84" r="7" fill="#7FD3FF" />
          <text x="400" y="120" className="label">養分 Food</text>
          <circle cx="388" cy="114" r="7" fill="#FFD23F" />
        </>
      )}

      {cut && (
        <>
          {/* the stump: dries (turns brown) and drops away */}
          <motion.g initial={{ y: 0, opacity: 1 }} transition={loop(4)}
            animate={still ? { y: 0, opacity: 1 } : { y: [0, 0, 0, 120], opacity: [1, 1, 1, 0] }}>
            <motion.rect x="200" y="240" width="60" height="18" rx="9" initial={{ fill: '#F7C9D4' }} transition={loop(4)}
              animate={still ? { fill: '#C9A27A' } : { fill: ['#F7C9D4', '#C9A27A', '#9C7A55', '#9C7A55'] }} />
            <rect x="242" y="234" width="10" height="30" rx="3" fill="#FFFFFF" />
          </motion.g>
          <g transform="translate(280 214)">
            <circle cx="0" cy="0" r="12" fill="none" stroke="#9AA5B1" strokeWidth="6" />
            <circle cx="0" cy="40" r="12" fill="none" stroke="#9AA5B1" strokeWidth="6" />
            <path d="M10 6 L60 30 M10 34 L60 10" stroke="#C7D0DA" strokeWidth="6" strokeLinecap="round" />
          </g>
          <text x="380" y="200" className="label">不會痛 No pain</text>
          <text x="380" y="240" className="label">1 到 3 週掉下來</text>
          <text x="380" y="268" className="label">Falls off in 1–3 weeks</text>
        </>
      )}

      {shape && (
        <>
          {[{ x: 470, name: '凹 Innie', outie: false }, { x: 580, name: '凸 Outie', outie: true }].map(({ x, name, outie }) => (
            <g key={x}>
              <circle cx={x} cy="210" r="48" fill="#E8A486" />
              {outie
                ? <circle cx={x} cy="210" r="11" fill="#F2B8A0" stroke="#C9765F" strokeWidth="3" />
                : <ellipse cx={x} cy="210" rx="11" ry="7" fill="#9C5440" />}
              <text x={x - 44} y="290" className="label">{name}</text>
            </g>
          ))}
          {BUBBLES.map((i) => (
            <motion.circle key={i} r={6 + (i % 3) * 4} fill="#FFFFFF" fillOpacity="0.35" stroke="#FFFFFF" strokeWidth="2"
              initial={{ cx: 170 + i * 15, cy: 270, opacity: 0 }} transition={loop(2.6, i * 0.4)}
              animate={still ? { cy: 200, opacity: 1 } : { cy: [270, 160], opacity: [0, 1, 0] }} />
          ))}
          <text x="40" y="404" className="label">用肥皂和水輕輕洗 Wash gently</text>
        </>
      )}
      <text x="140" y="300" className="label dark">肚臍 Belly button</text>
    </svg>
  )
}
