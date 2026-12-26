import { motion, useReducedMotion } from 'motion/react'
import Label from '../physics/Label.tsx'
import type { SceneProps } from '../types.ts'

// Three things to write with, on a clipboard on the space station's wall: an ordinary ballpoint pen
// (left), a pencil (middle) and a space pen (right), each drawn with its insides showing. `pen` shows
// the ink drifting up away from the tip, so the line on the paper breaks; `pencil` snaps the tip off,
// sends bits floating to a laptop and an astronaut, and shows that pencils can burn; `spacepen`
// shows squeezed gas pushing a small piston and the ink down to the tip, so its line stays whole.
// Things move unless the device asks for reduced motion.

const LABELS: Record<string, string> = {
  pen: '墨水不會往下流 The ink does not flow down',
  pencil: '筆芯斷掉會飄走 Broken tips float away',
  spacepen: '氣體把墨水推出來 Gas pushes the ink out',
}

/** The barrel of a pen or pencil, standing up, its tip at the bottom (0,0). */
function Barrel({ color, glow }: { color: string; glow: boolean }) {
  return (
    <g>
      <rect x="-16" y="-200" width="32" height="170" rx="8" fill={color} stroke={glow ? '#FFB020' : '#5F6B80'} strokeWidth={glow ? 6 : 3} />
      <path d="M-16,-30 L16,-30 L4,-6 L-4,-6 Z" fill="#C9CED8" stroke="#5F6B80" strokeWidth="3" />
    </g>
  )
}

export default function SpaceWriting({ focus }: SceneProps) {
  const still = useReducedMotion() ?? false
  const label = LABELS[focus]
  const loop = (duration: number, delay = 0) =>
    still ? { duration: 0 } : { duration, repeat: Infinity, delay, ease: 'easeInOut' as const }
  const pen = focus === 'pen'
  const pencil = focus === 'pencil'
  const spacepen = focus === 'spacepen'
  return (
    <svg viewBox="0 0 640 420" className="scene" role="img" aria-label="太空站裡的原子筆、鉛筆和太空筆 A ballpoint pen, a pencil and a space pen on the space station">
      {/* The module wall, and paper on a clipboard along the bottom. */}
      <rect width="640" height="420" fill="#AEB8C8" />
      <rect x="16" y="16" width="608" height="352" rx="40" fill="#DDE3EC" />
      <rect x="40" y="300" width="560" height="56" rx="8" fill="#FFFFFF" stroke="#9AA4B5" strokeWidth="3" />

      {/* Left: an ordinary ballpoint pen, with its ink tube showing. */}
      <g transform="translate(130 290)">
        <Barrel color="#E9EDF3" glow={pen} />
        <rect x="-5" y="-190" width="10" height="160" rx="4" fill="#FFFFFF" stroke="#9AA4B5" strokeWidth="2" />
        {/* The ink: on Earth it sits at the tip; here it drifts up, away from the tip. */}
        <motion.rect x="-5" width="10" height="60" rx="4" fill="#2457C5"
          initial={{ y: -90 }} animate={pen ? (still ? { y: -170 } : { y: [-90, -180, -90] }) : { y: -90 }}
          transition={pen ? loop(3) : { duration: 0.4 }} />
        <circle cx="0" cy="-3" r="4" fill="#3F4A5E" />
      </g>
      {/* The line it writes: whole, or breaking up when the ink does not reach the tip. */}
      <path d="M70,330 Q100,316 130,330" stroke="#2457C5" strokeWidth="4" fill="none" strokeLinecap="round"
        strokeDasharray={pen ? '6 12' : undefined} />
      {pen && (
        <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
          {/* Gravity would pull the ink down; in space there is no down. */}
          <path d="M66,110 L66,170 M54,156 L66,170 L78,156" stroke="#8A93A8" strokeWidth="5" fill="none" strokeLinecap="round" />
          <line x1="44" y1="150" x2="88" y2="128" stroke="#D93A2B" strokeWidth="5" strokeLinecap="round" />
          <text x="66" y="96" textAnchor="middle" fill="#3F4A5E" fontSize="15">重力 Gravity</text>
          <text x="190" y="110" fill="#3F4A5E" fontSize="15">墨水 Ink</text>
          <path d="M186,106 L140,112" stroke="#3F4A5E" strokeWidth="2" />
        </motion.g>
      )}

      {/* Middle: a pencil. */}
      <g transform="translate(320 290)">
        <Barrel color="#FFD166" glow={pencil} />
        <path d="M-4,-6 L4,-6 L0,4 Z" fill={pencil ? 'none' : '#3F4A5E'} />
      </g>
      <path d="M260,332 Q290,318 316,330" stroke="#6B7280" strokeWidth="3" fill="none" strokeLinecap="round" />
      {pencil && (
        <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
          {/* The broken tip and its crumbs float off, to the laptop and to the astronaut's face. */}
          {[[0, 380, 120], [1, 250, 110], [2, 400, 200]].map(([i, x, y]) => (
            <motion.path key={i} d="M-8,-8 L8,-8 L0,10 Z" fill="#2A1A00"
              initial={{ x: 320, y: 292, rotate: 0 }}
              animate={still ? { x, y, rotate: 90 } : { x: [320, x], y: [292, y], rotate: [0, 180] }}
              transition={still ? { duration: 0 } : { duration: 3, repeat: Infinity, delay: i * 0.8, ease: 'easeOut' }} />
          ))}
          {/* A laptop, and an astronaut's face. */}
          <rect x="380" y="60" width="90" height="56" rx="6" fill="#3F4A5E" />
          <rect x="388" y="68" width="74" height="40" rx="3" fill="#7FC8FF" />
          <rect x="370" y="116" width="110" height="10" rx="4" fill="#8A93A8" />
          <text x="425" y="146" textAnchor="middle" fill="#3F4A5E" fontSize="15">機器 Machines</text>
          <circle cx="210" cy="90" r="34" fill="#F2C9A0" />
          <path d="M176,84 Q176,52 210,52 Q244,52 244,84 Q232,66 210,66 Q188,66 176,84 Z" fill="#5A3A20" />
          <circle cx="198" cy="92" r="4" fill="#2A1A00" />
          <circle cx="222" cy="92" r="4" fill="#2A1A00" />
          <path d="M200,108 q10,6 20,0" stroke="#2A1A00" strokeWidth="3" fill="none" strokeLinecap="round" />
          <text x="210" y="146" textAnchor="middle" fill="#3F4A5E" fontSize="15">太空人 Astronaut</text>
          {/* Pencils can burn. */}
          <motion.path d="M372,250 Q360,226 376,206 Q378,224 390,222 Q396,240 384,252 Z" fill="#FF7A1A"
            style={{ transformOrigin: '50% 100%' }}
            initial={{ scale: 1 }} animate={still ? { scale: 1 } : { scale: [1, 1.15, 1] }} transition={loop(0.8)} />
          <text x="402" y="246" fill="#D93A2B" fontSize="15" fontWeight="900">會燒 Burns</text>
        </motion.g>
      )}

      {/* Right: the space pen, with its gas, piston and ink showing. */}
      <g transform="translate(510 290)">
        <Barrel color="#C9CED8" glow={spacepen} />
        <rect x="-6" y="-190" width="12" height="160" rx="4" fill="#FFFFFF" stroke="#9AA4B5" strokeWidth="2" />
        <motion.g initial={{ y: 0 }} animate={spacepen && !still ? { y: [0, 14, 0] } : { y: 0 }} transition={spacepen ? loop(2) : { duration: 0.4 }}>
          {/* The gas above the piston. */}
          <rect x="-6" y="-190" width="12" height="70" rx="4" fill={spacepen ? '#BFE3FF' : '#E9EDF3'} />
          <rect x="-8" y="-122" width="16" height="8" rx="2" fill="#5F6B80" />
        </motion.g>
        {/* The ink, pushed down: it gets shorter from the top as the piston moves. */}
        <motion.rect x="-5" width="10" rx="3" fill="#2457C5"
          initial={{ y: -110, height: 78 }} animate={spacepen && !still ? { y: [-110, -96, -110], height: [78, 64, 78] } : { y: -110, height: 78 }}
          transition={spacepen ? loop(2) : { duration: 0.4 }} />
        <circle cx="0" cy="-3" r="4" fill="#3F4A5E" />
      </g>
      <path d="M520,330 Q550,314 580,330" stroke="#2457C5" strokeWidth="4" fill="none" strokeLinecap="round" />
      {spacepen && (
        <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
          {/* Arrows: the gas pushes down on the ink. */}
          {[0, 1].map((i) => (
            <motion.path key={i} d="M552,120 L552,170 M542,158 L552,170 L562,158" stroke="#2F7FD8" strokeWidth="5" fill="none" strokeLinecap="round"
              initial={{ opacity: 0.3 }} animate={still ? { opacity: 1 } : { opacity: [0.3, 1, 0.3] }} transition={loop(1.2, i * 0.6)}
              transform={`translate(${i * 22} 0)`} />
          ))}
          <text x="470" y="80" textAnchor="end" fill="#3F4A5E" fontSize="15">氮氣 Gas</text>
          <path d="M474,76 L500,96" stroke="#3F4A5E" strokeWidth="2" />
          <text x="470" y="210" textAnchor="end" fill="#3F4A5E" fontSize="15">墨水 Ink</text>
          <path d="M474,206 L500,206" stroke="#3F4A5E" strokeWidth="2" />
        </motion.g>
      )}

      {label && <Label text={label} />}
    </svg>
  )
}
