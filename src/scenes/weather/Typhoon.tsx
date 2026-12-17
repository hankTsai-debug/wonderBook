import { motion, useReducedMotion } from 'motion/react'
import type { SceneProps } from '../types.ts'

// A typhoon seen from above, over the sea near Taiwan. `ocean` warms the sea and shows warm air
// rising, `spin` adds an arrow for the counterclockwise turn, and `eye` lights up the calm centre.
// The cloud bands turn slowly unless the device asks for reduced motion.

const C = { x: 410, y: 200 }

// Three cloud bands that curl in towards the centre.
const BANDS = [0, 2.09, 4.19].map((start) => {
  const points: string[] = []
  for (let r = 50; r <= 170; r += 10) {
    const a = start + 1.7 * Math.log(r / 50)
    points.push(`${(C.x + r * Math.cos(a)).toFixed(1)} ${(C.y + r * Math.sin(a)).toFixed(1)}`)
  }
  return `M${points.join('L')}`
})
const HEAT = [300, 380, 460, 540]

export default function Typhoon({ focus }: SceneProps) {
  const still = useReducedMotion() ?? false
  const warm = focus === 'ocean'
  const spin = focus === 'spin'
  const eye = focus === 'eye'
  return (
    <svg viewBox="0 0 640 420" className="scene" role="img" aria-label="從天空往下看的颱風和臺灣 A typhoon and Taiwan seen from above">
      <rect width="640" height="420" fill="#134A7C" />
      {/* Taiwan. */}
      <path d="M118 120c22 24 32 70 26 116c-6 44-26 74-44 80c-10-34-14-80-6-124c6-34 14-58 24-72z" fill="#4F9A45" />
      {/* Warm air rising from the sea. */}
      {warm && HEAT.map((x, i) => (
        <motion.path key={x} d={`M${x} 400c-8-12 8-22 0-34s8-22 0-34`} stroke="#FF8A3D" strokeWidth="6"
          strokeLinecap="round" fill="none"
          animate={still ? { opacity: 0.9, y: 0 } : { opacity: [0, 1, 0], y: [0, -40, -80] }}
          transition={still ? { duration: 0 } : { duration: 2.4, delay: i * 0.5, repeat: Infinity, ease: 'easeOut' }} />
      ))}
      {/* The storm: bands and a thick core, turning counterclockwise. */}
      <motion.g
        animate={still ? { rotate: 0 } : { rotate: -360 }}
        transition={still ? { duration: 0 } : { repeat: Infinity, ease: 'linear', duration: spin ? 8 : 20 }}>
        {/* The clear circle centres the group box on the eye, so it turns around the eye. */}
        <circle cx={C.x} cy={C.y} r={200} fill="none" />
        {BANDS.map((d) => (
          <path key={d} d={d} stroke="#FFFFFF" strokeWidth="26" strokeLinecap="round" strokeLinejoin="round" fill="none" opacity={0.85} />
        ))}
        <circle cx={C.x} cy={C.y} r={62} fill="#F4F7FB" />
      </motion.g>
      <motion.circle cx={C.x} cy={C.y} fill="#134A7C" stroke="#FFD76A"
        animate={{ r: eye ? 26 : 14, strokeWidth: eye ? 5 : 0 }} transition={{ type: 'spring', stiffness: 160, damping: 12 }} />
      {/* An arrow that shows the turn: counterclockwise, as seen from above. */}
      {spin && (
        <motion.g initial={{ opacity: still ? 1 : 0 }} animate={{ opacity: 1 }} transition={{ duration: still ? 0 : 0.6 }}
          stroke="#FFD76A" strokeWidth="7" strokeLinecap="round" fill="none">
          <path d={`M${C.x + 180} ${C.y}A180 180 0 0 0 ${C.x} ${C.y - 180}`} />
          <path d={`M${C.x + 18} ${C.y - 194}L${C.x} ${C.y - 180}L${C.x + 18} ${C.y - 164}`} />
        </motion.g>
      )}
      {warm && <text x={430} y={404} textAnchor="middle" className="label">溫暖的海 Warm sea</text>}
      {spin && <text x={140} y={370} textAnchor="middle" className="label">反時針轉 Counterclockwise</text>}
      {eye && <text x={140} y={370} textAnchor="middle" className="label">颱風眼 The eye</text>}
      <text x={112} y={104} textAnchor="middle" className="label">臺灣 Taiwan</text>
    </svg>
  )
}
