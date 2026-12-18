import { motion, useReducedMotion } from 'motion/react'
import type { SceneProps } from '../types.ts'
import Label from '../physics/Label.tsx'

// A face seen up close with two eyes that blink. `tears` lights up the tear glands and shows tears
// spreading over the eyes, `count` blinks once every 4 seconds (15 a minute) and lights a dot for
// each blink, and `auto` brings out a bright sun so the eyelids squeeze shut by themselves.

const EYES = [
  { cx: 210, gland: 130 },
  { cx: 430, gland: 510 },
]
const EYE = { cy: 180, rx: 78, ry: 48 }
const TOP = EYE.cy - EYE.ry - 4
const OPEN = 0
const SHUT = EYE.ry * 2 + 8
const DOTS = Array.from({ length: 15 }, (_, i) => 320 + (i - 7) * 30)

export default function Blinking({ focus }: SceneProps) {
  const still = useReducedMotion() ?? false
  const tears = focus === 'tears'
  const count = focus === 'count'
  const auto = focus === 'auto'
  const lid = still
    ? { height: auto ? SHUT * 0.85 : OPEN }
    : auto
      ? { height: [OPEN, OPEN, SHUT * 0.85, SHUT * 0.85, OPEN] }
      : { height: [OPEN, OPEN, SHUT, OPEN] }
  const lidTime = still
    ? { duration: 0.3 }
    : auto
      ? { duration: 4, repeat: Infinity, times: [0, 0.2, 0.3, 0.8, 1] }
      : { duration: 4, repeat: Infinity, times: [0, 0.92, 0.96, 1] }
  return (
    <svg viewBox="0 0 640 420" className="scene" role="img" aria-label="近看一張臉和會眨的眼睛 A close-up face with blinking eyes">
      <defs>
        {EYES.map((e) => (
          <clipPath key={e.cx} id={`blink-eye-${e.cx}`}>
            <ellipse cx={e.cx} cy={EYE.cy} rx={EYE.rx} ry={EYE.ry} />
          </clipPath>
        ))}
      </defs>
      <rect width="640" height="420" fill="#F6C9A8" />
      <path d="M0 0H640V70Q480 40 320 60Q160 40 0 70Z" fill="#4A2F00" />
      {auto && (
        <motion.g initial={{ opacity: 0 }} animate={still ? { opacity: 1 } : { opacity: [0, 0, 1, 1, 0] }}
          transition={still ? { duration: 0 } : { duration: 4, repeat: Infinity, times: [0, 0.15, 0.22, 0.8, 0.95] }}>
          <rect width="640" height="420" fill="#FFF3A0" opacity="0.35" />
          <circle cx="575" cy="62" r="30" fill="#FFD23F" />
          {[0, 45, 90, 135, 180, 225, 270, 315].map((a) => (
            <path key={a} d="M575 22V10" stroke="#FFB000" strokeWidth="6" strokeLinecap="round"
              transform={`rotate(${a} 575 62)`} />
          ))}
        </motion.g>
      )}
      {EYES.map((e) => (
        <g key={e.cx}>
          <path d={`M${e.cx - 70} 112Q${e.cx} 88 ${e.cx + 70} 112`} stroke="#4A2F00" strokeWidth="10" fill="none" strokeLinecap="round" />
          <motion.ellipse cx={e.gland} cy="122" rx="26" ry="12" initial={false}
            animate={{ fill: tears ? '#FFD23F' : '#F6C9A8', opacity: tears ? 1 : 0 }} transition={{ duration: 0.4 }} />
          <g clipPath={`url(#blink-eye-${e.cx})`}>
            <rect x={e.cx - EYE.rx} y={TOP} width={EYE.rx * 2} height={SHUT} fill="#FFFFFF" />
            <circle cx={e.cx} cy={EYE.cy} r="34" fill="#3D7FD0" />
            <circle cx={e.cx} cy={EYE.cy} r="16" fill="#14213D" />
            <circle cx={e.cx + 10} cy={EYE.cy - 12} r="7" fill="#FFFFFF" />
            <motion.rect x={e.cx - EYE.rx} y={TOP} width={EYE.rx * 2} initial={false}
              animate={tears && !still ? { height: [SHUT, SHUT, 0, SHUT], opacity: 0.4 } : { height: SHUT, opacity: tears ? 0.4 : 0 }}
              transition={tears && !still ? { duration: 4, repeat: Infinity, times: [0, 0.92, 0.96, 1] } : { duration: 0.4 }}
              fill="#5EC8FF" />
            <motion.rect key={focus} x={e.cx - EYE.rx} y={TOP} width={EYE.rx * 2} fill="#EDB38E" initial={{ height: OPEN }}
              animate={lid} transition={lidTime} />
          </g>
          <ellipse cx={e.cx} cy={EYE.cy} rx={EYE.rx} ry={EYE.ry} fill="none" stroke="#4A2F00" strokeWidth="4" />
        </g>
      ))}
      {tears && [0, 1].map((i) => (
        <motion.circle key={i} r="7" fill="#5EC8FF" stroke="#FFFFFF" strokeWidth="2"
          initial={{ cx: i ? 510 : 130, cy: 130 }}
          animate={still ? { cx: i ? 360 : 280, cy: 200 } : { cx: i ? [510, 360, 336] : [130, 280, 304], cy: [130, 200, 250] }}
          transition={still ? { duration: 0 } : { duration: 3, repeat: Infinity, ease: 'easeInOut', delay: i * 0.4 }} />
      ))}
      <path d="M320 200Q300 250 306 262Q320 272 334 262Q340 250 320 200" fill="#EDB38E" />
      <path d="M270 310Q320 345 370 310" stroke="#A3324F" strokeWidth="8" fill="none" strokeLinecap="round" />
      {count && DOTS.map((x, i) => (
        <motion.circle key={x} cx={x} cy="356" r="9" stroke="#A3324F" strokeWidth="2" initial={false}
          animate={still ? { fill: '#FFD23F' } : { fill: ['#FFFFFF', '#FFFFFF', '#FFD23F', '#FFD23F'] }}
          transition={still ? { duration: 0 } : { duration: 60, repeat: Infinity, times: [0, (i * 4 + 3.8) / 60, (i * 4 + 3.9) / 60, 1] }} />
      ))}
      {tears && <Label text="眼淚讓眼睛濕濕的 Tears keep eyes wet" />}
      {count && <Label text="每分鐘大約 15 次 About 15 blinks a minute" />}
      {auto && <Label text="眼睛自己會眨 Blinking happens by itself" />}
    </svg>
  )
}
