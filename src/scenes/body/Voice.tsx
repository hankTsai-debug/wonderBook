import { motion, useReducedMotion } from 'motion/react'
import type { SceneProps } from '../types.ts'

// A child seen from the side and cut open: the lungs, the windpipe, the voice box in the neck and the
// mouth. A round window on the right looks down on the two vocal folds. `folds` sends air up from the
// lungs and makes the folds close and shake; `buzz` puts fingers on the neck while the child hums;
// `shape` moves the lips and tongue and sends a word out of the mouth.

const AIR = [0, 1, 2, 3]
const BUZZ = [0, 1, 2]

export default function Voice({ focus }: SceneProps) {
  const still = useReducedMotion() ?? false
  const folds = focus === 'folds'
  const buzz = focus === 'buzz'
  const shape = focus === 'shape'
  const loop = (duration: number, delay = 0) => (still ? { duration: 0 } : { duration, repeat: Infinity, delay, ease: 'easeInOut' as const })
  const shake = (dir: number) => (still ? { x: dir * 12 } : { x: [0, dir * 14, dir * 10, dir * 14, dir * 10, dir * 14, 0] })
  return (
    <svg viewBox="0 0 640 420" className="scene" role="img" aria-label="切開的身體，看得到肺、聲帶和嘴巴 A body cut open to show the lungs, vocal folds and mouth">
      <rect width="640" height="420" fill="#2E4A6B" />
      {/* body, neck and head */}
      <rect x="140" y="280" width="290" height="160" rx="60" fill="#4F8BD6" />
      <rect x="222" y="190" width="80" height="110" fill="#F6C9A8" />
      <circle cx="252" cy="118" r="100" fill="#F6C9A8" />
      <path d="M152 40 Q252 -10 352 90 Q300 40 200 60z" fill="#4A2F00" />
      <path d="M156 110 L134 140 L156 146" fill="#F6C9A8" stroke="#E0A888" strokeWidth="3" />
      {/* lungs, windpipe, voice box, and the way up to the mouth */}
      <ellipse cx="225" cy="355" rx="46" ry="54" fill="#F5A9B8" stroke="#D97A93" strokeWidth="3" />
      <ellipse cx="335" cy="355" rx="46" ry="54" fill="#F5A9B8" stroke="#D97A93" strokeWidth="3" />
      <path d="M277 320 V215 M277 320 L240 340 M277 320 L320 340" stroke="#BFE6FF" strokeWidth="12" fill="none" strokeLinecap="round" />
      <rect x="262" y="222" width="30" height="24" rx="8" fill={folds || buzz ? '#FFD23F' : '#F2C94C'} />
      <path d="M277 215 Q276 168 200 168" stroke="#E8838C" strokeWidth="14" fill="none" />
      <ellipse cx="190" cy="168" rx="38" ry="14" fill="#7A1E2E" />
      <motion.path d="M166 170 Q190 156 214 168" stroke="#F28AA0" strokeWidth="8" fill="none" strokeLinecap="round" initial={{ y: 0 }}
        animate={shape && !still ? { y: [0, -8, 2, -6, 0] } : { y: 0 }} transition={loop(1.2)} />
      <motion.path d="M150 160 Q140 168 150 178" stroke="#D9576B" strokeWidth="8" fill="none" strokeLinecap="round" initial={{ x: 0 }}
        animate={shape && !still ? { x: [0, -8, 0, -6, 0] } : { x: 0 }} transition={loop(1.2)} />

      {folds && AIR.map((i) => (
        <motion.circle key={i} r="6" fill="#FFFFFF" initial={{ cx: 277, cy: 320, opacity: 0 }}
          animate={still ? { cx: 277, cy: 300 - i * 25, opacity: 1 } : { cx: [277, 277, 277, 200], cy: [320, 234, 200, 168], opacity: [0, 1, 1, 0] }}
          transition={loop(2.4, i * 0.6)} />
      ))}
      {/* the window: looking down on the two vocal folds */}
      {folds && (
        <>
          <line x1="292" y1="234" x2="450" y2="170" stroke="#FFFFFF" strokeWidth="3" strokeDasharray="6 6" />
          <circle cx="530" cy="140" r="86" fill="#7A1E2E" stroke="#FFFFFF" strokeWidth="4" />
          <motion.path d="M496 84 L524 204" stroke="#FFF4E8" strokeWidth="14" strokeLinecap="round" initial={{ x: 0 }} animate={shake(1)} transition={loop(1.6)} />
          <motion.path d="M564 84 L536 204" stroke="#FFF4E8" strokeWidth="14" strokeLinecap="round" initial={{ x: 0 }} animate={shake(-1)} transition={loop(1.6)} />
          <text x="452" y="262" className="label">聲帶 Vocal folds</text>
          <text x="196" y="414" className="label">肺 Lungs</text>
        </>
      )}
      {buzz && (
        <>
          <path d="M60 250 Q120 236 222 232 M60 266 Q120 252 222 248 M60 282 Q120 270 222 264" stroke="#F2B8A0" strokeWidth="14" strokeLinecap="round" fill="none" />
          {BUZZ.map((i) => (
            <motion.path key={i} d={`M${306 + i * 14} 220 l8 8 -8 8 8 8 -8 8`} stroke="#FFD23F" strokeWidth="4" fill="none" initial={{ opacity: 1 }}
              animate={still ? { opacity: 1 } : { opacity: [0.2, 1, 0.2] }} transition={loop(0.5, i * 0.15)} />
          ))}
          <motion.text x="70" y="210" className="label" initial={{ opacity: 1 }} animate={still ? { opacity: 1 } : { opacity: [0, 1, 0], x: [100, 60, 30] }}
            transition={loop(2)}>嗯～ Hmm</motion.text>
          <text x="380" y="300" className="label">摸喉嚨哼一哼 Hum and feel</text>
        </>
      )}
      {shape && (
        <motion.text x="30" y="110" className="label" initial={{ opacity: 1 }} animate={still ? { opacity: 1 } : { opacity: [0, 1, 1, 0], x: [120, 60, 30, 20] }}
          transition={loop(2.4)}>你好 Hello</motion.text>
      )}
      {shape && <text x="336" y="300" className="label">嘴唇和舌頭 Lips and tongue</text>}
      <text x="310" y="272" className="label">喉頭 Voice box</text>
    </svg>
  )
}
