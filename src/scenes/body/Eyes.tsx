import { motion, useReducedMotion } from 'motion/react'
import type { SceneProps } from '../types.ts'

// Left: a friendly face with two eyes. Right: one eye cut open from the side, with its nerve to the
// brain. `light` sends rays through the pupil and lens onto the retina, then a message to the brain;
// `two` draws a sight line from each eye to a ball that moves nearer and farther; `protect` brings out
// a bright sun, then a hat and sunglasses.

const RAYS = [-14, 0, 14]
const CONES = ['#E63946', '#3DBE5A', '#3D7FD0']
const EYES = [180, 280]

export default function Eyes({ focus }: SceneProps) {
  const still = useReducedMotion() ?? false
  const light = focus === 'light'
  const two = focus === 'two'
  const protect = focus === 'protect'
  const loop = (duration: number, delay = 0) => (still ? { duration: 0 } : { duration, repeat: Infinity, delay, ease: 'easeInOut' as const })
  return (
    <svg viewBox="0 0 640 420" className="scene" role="img" aria-label="一張臉和切開的眼睛 A face, and an eye cut open to show how we see">
      <rect width="640" height="420" fill={protect ? '#3E6FA8' : '#2E4A6B'} />

      {/* the face */}
      <circle cx="230" cy="270" r="130" fill="#F6C9A8" />
      <path d="M110 230 Q120 130 230 136 Q340 130 350 230 Q300 170 230 176 Q160 170 110 230z" fill="#4A2F00" />
      {EYES.map((x) => (
        <g key={x}>
          <ellipse cx={x} cy="256" rx="30" ry="22" fill="#FFFFFF" stroke="#4A2F00" strokeWidth="3" />
          <circle cx={x} cy="256" r="14" fill="#3D7FD0" />
          <motion.circle cx={x} cy="256" fill="#14213D" initial={{ r: 7 }}
            animate={light && !still ? { r: [7, 9, 7] } : { r: 7 }} transition={loop(2)} />
        </g>
      ))}
      <path d="M190 330 Q230 356 270 330" stroke="#B4553A" strokeWidth="6" fill="none" strokeLinecap="round" />

      {/* two: a ball, and a sight line from each eye that meets on it */}
      {two && (
        <motion.g initial={{ y: 0 }} animate={still ? { y: 0 } : { y: [0, 60, 0] }} transition={loop(3.6)}>
          <circle cx="230" cy="60" r="20" fill="#FF8A3D" stroke="#FFFFFF" strokeWidth="3" />
          {EYES.map((x) => <line key={x} x1={x} y1="236" x2="230" y2="80" stroke="#FFD23F" strokeWidth="4" strokeDasharray="10 8" />)}
        </motion.g>
      )}

      {/* protect: the sun, a hat and sunglasses */}
      {protect && (
        <>
          <circle cx="585" cy="58" r="30" fill="#FFD23F" />
          {[0, 1, 2, 3, 4, 5, 6, 7].map((k) => (
            <line key={k} x1={585 + Math.cos(k * 0.785) * 38} y1={58 + Math.sin(k * 0.785) * 38}
              x2={585 + Math.cos(k * 0.785) * 50} y2={58 + Math.sin(k * 0.785) * 50} stroke="#FFD23F" strokeWidth="5" strokeLinecap="round" />
          ))}
          <motion.g initial={{ y: -80, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={still ? { duration: 0 } : { duration: 0.8 }}>
            <path d="M80 160 H380" stroke="#E0B040" strokeWidth="16" strokeLinecap="round" />
            <path d="M150 160 Q150 90 230 90 Q310 90 310 160z" fill="#F2C94C" />
          </motion.g>
          <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={still ? { duration: 0 } : { duration: 0.6, delay: 0.6 }}>
            {EYES.map((x) => <rect key={x} x={x - 36} y="236" width="72" height="42" rx="16" fill="#14213D" />)}
            <line x1="216" x2="244" y1="250" y2="250" stroke="#14213D" strokeWidth="6" />
          </motion.g>
        </>
      )}

      {/* the eye cut open from the side, and its nerve to the brain */}
      <circle cx="470" cy="190" r="64" fill="#FFFFFF" stroke="#D8C7A4" strokeWidth="3" />
      <path d="M412 160 Q396 190 412 220" fill="#BFE6FF" fillOpacity="0.6" stroke="#8CC8EE" strokeWidth="3" />
      <ellipse cx="430" cy="190" rx="10" ry="24" fill="#DDEBFF" stroke="#8CC8EE" strokeWidth="2" />
      <path d="M508 140 A64 64 0 0 1 508 240" stroke={light ? '#FFD23F' : '#F28AA0'} strokeWidth="8" fill="none" />
      <path d="M532 200 C570 220 560 280 520 300" stroke="#F2C94C" strokeWidth="8" fill="none" />
      <ellipse cx="500" cy="340" rx="80" ry="50" fill="#F5A9B8" stroke="#D97A93" strokeWidth="3" />
      <path d="M450 330 Q470 310 490 330 Q510 310 530 330 Q550 316 560 340" stroke="#D97A93" strokeWidth="3" fill="none" />

      {light && RAYS.map((dy, i) => (
        <motion.line key={dy} x1="370" y1={190 + dy * 2} stroke="#FFF3A0" strokeWidth="5" strokeLinecap="round"
          initial={{ x2: 370, y2: 190 + dy * 2 }} animate={still ? { x2: 530, y2: 190 - dy * 2.6 } : { x2: [370, 430, 530], y2: [190 + dy * 2, 190 + dy, 190 - dy * 2.6] }}
          transition={loop(2.4, i * 0.15)} />
      ))}
      {light && CONES.map((c, i) => <circle key={c} cx="526" cy={172 + i * 18} r="7" fill={c} stroke="#FFFFFF" strokeWidth="2" />)}
      {light && (
        <motion.circle r="9" fill="#FFD23F" stroke="#FFFFFF" strokeWidth="2" initial={{ cx: 540, cy: 210 }}
          animate={still ? { cx: 520, cy: 300 } : { cx: [540, 556, 520], cy: [210, 250, 300] }} transition={loop(2.4, 1.2)} />
      )}

      {light && (
        <>
          <text x="372" y="288" className="label">瞳孔 Pupil</text>
          <path d="M410 272 L414 210" stroke="#FFFFFF" strokeWidth="3" />
          <text x="446" y="112" className="label">視網膜 Retina</text>
          <text x="20" y="40" className="label">光進到眼睛 Light goes in</text>
        </>
      )}
      {two && <text x="300" y="66" className="label">多遠？ How far?</text>}
      {protect && <text x="20" y="400" className="label">不要直視太陽 Never look at the sun</text>}
      <text x="462" y="400" className="label">大腦 Brain</text>
    </svg>
  )
}
