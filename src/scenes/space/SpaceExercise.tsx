import { motion, useReducedMotion } from 'motion/react'
import Label from '../physics/Label.tsx'
import type { SceneProps } from '../types.ts'

// The space station's gym. An astronaut runs on a treadmill, held down by a harness with two bungee
// cords. The right side changes with the fact: `body` shows a bone and an arm muscle that shrink
// without exercise, `time` a clock that fills two hours, and `machines` lights the harness and shows
// the bike with no seat and the ARED weight machine. The runner's legs move unless the device asks
// for reduced motion.

const LABELS: Record<string, string> = {
  body: '骨頭和肌肉會變弱 Bones and muscles get weaker',
  time: '每天大約兩小時 About two hours a day',
  machines: '跑步機、腳踏車、舉重機 Treadmill, bike, weights',
}

/** A point on a clock face of radius r round 0,0, at `h` hours. */
const onClock = (h: number, r: number) => [Math.sin((h / 12) * 2 * Math.PI) * r, -Math.cos((h / 12) * 2 * Math.PI) * r]

export default function SpaceExercise({ focus }: SceneProps) {
  const still = useReducedMotion() ?? false
  const label = LABELS[focus]
  const loop = (duration: number, delay = 0) =>
    still ? { duration: 0 } : { duration, repeat: Infinity, delay, ease: 'easeInOut' as const }
  const machines = focus === 'machines'
  const [ex, ey] = onClock(2, 70)
  return (
    <svg viewBox="0 0 640 420" className="scene" role="img" aria-label="太空站健身房裡在跑步機上跑步的太空人 An astronaut running on a treadmill in the space station's gym">
      <rect width="640" height="420" fill="#AEB8C8" />
      <rect x="16" y="16" width="608" height="352" rx="40" fill="#DDE3EC" />
      <line x1="360" y1="16" x2="360" y2="368" stroke="#C7CFDB" strokeWidth="3" />

      {/* The treadmill, with a belt that runs. */}
      <rect x="60" y="316" width="260" height="30" rx="10" fill="#5F6B80" />
      <motion.line x1="70" y1="316" x2="310" y2="316" stroke="#3F4A5E" strokeWidth="6" strokeDasharray="14 10"
        animate={still ? { strokeDashoffset: 0 } : { strokeDashoffset: [0, 48] }}
        transition={still ? { duration: 0 } : { duration: 0.6, repeat: Infinity, ease: 'linear' }} />

      {/* The runner: legs, body, arms and head. */}
      {[0, 1].map((i) => (
        <motion.rect key={i} x="176" y="236" width="20" height="80" rx="9" fill="#2457C5"
          style={{ transformOrigin: '50% 5%' }}
          animate={still ? { rotate: i ? -12 : 12 } : { rotate: i ? [-20, 20, -20] : [20, -20, 20] }} transition={loop(0.7)} />
      ))}
      <rect x="160" y="146" width="56" height="96" rx="18" fill="#E6261F" />
      <motion.path d="M168,160 L148,210" stroke="#F2C9A0" strokeWidth="14" strokeLinecap="round"
        style={{ transformOrigin: '100% 0%' }} animate={still ? { rotate: 0 } : { rotate: [-18, 18, -18] }} transition={loop(0.7)} />
      <circle cx="188" cy="118" r="28" fill="#F2C9A0" />
      <path d="M160,114 Q158,88 188,88 Q218,88 216,114 Q206,100 188,100 Q170,100 160,114 Z" fill="#5A3A20" />
      <circle cx="198" cy="116" r="3.5" fill="#2A1A00" />
      <path d="M190,132 Q198,137 206,132" stroke="#2A1A00" strokeWidth="3" fill="none" strokeLinecap="round" />

      {/* The harness: a belt round the waist and shoulders, and bungee cords down to the treadmill. */}
      <rect x="156" y="150" width="64" height="12" rx="5" fill={machines ? '#FFB020' : '#3F4A5E'} />
      <rect x="156" y="222" width="64" height="12" rx="5" fill={machines ? '#FFB020' : '#3F4A5E'} />
      {[[158, 90], [218, 290]].map(([x, foot]) => (
        <motion.path key={x} d={`M${x},228 Q${(x + foot) / 2},270 ${foot},316`} fill="none"
          strokeWidth="5" animate={{ stroke: machines ? '#FFB020' : '#8A93A8' }} transition={{ duration: 0.4 }} />
      ))}

      {focus === 'body' && (
        <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
          {/* A bone that gets thinner and an arm muscle that gets smaller. */}
          <motion.g style={{ transformOrigin: '50% 50%' }} animate={still ? { scaleY: 0.8 } : { scaleY: [1, 0.7, 1] }} transition={loop(3)}>
            <rect x="400" y="140" width="80" height="20" rx="8" fill="#F7F1E3" stroke="#B9AE95" strokeWidth="3" />
            {[396, 484].map((x) => (
              <g key={x}>
                <circle cx={x} cy="136" r="12" fill="#F7F1E3" stroke="#B9AE95" strokeWidth="3" />
                <circle cx={x} cy="164" r="12" fill="#F7F1E3" stroke="#B9AE95" strokeWidth="3" />
              </g>
            ))}
          </motion.g>
          <text x="440" y="200" textAnchor="middle" fill="#3F4A5E" fontSize="15">骨頭 Bone</text>
          <path d="M520,250 Q540,200 580,240" stroke="#F2C9A0" strokeWidth="22" strokeLinecap="round" fill="none" />
          <motion.ellipse cx="548" cy="226" rx="22" fill="#E89A8A"
            animate={still ? { ry: 12 } : { ry: [16, 9, 16] }} transition={loop(3)} />
          <text x="550" y="290" textAnchor="middle" fill="#3F4A5E" fontSize="15">肌肉 Muscle</text>
          <path d="M490,320 L490,346 M480,336 L490,346 L500,336" stroke="#D93A2B" strokeWidth="5" fill="none" strokeLinecap="round" />
          <text x="520" y="342" fill="#D93A2B" fontSize="16" fontWeight="900">變弱 Weaker</text>
        </motion.g>
      )}

      {focus === 'time' && (
        <g transform="translate(490 190)"><motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
          <circle r="90" fill="#FFFFFF" stroke="#3F4A5E" strokeWidth="6" />
          {/* Two hours of the clock, filled in. */}
          <motion.path d={`M0,0 L0,-70 A70,70 0 0 1 ${ex},${ey} Z`} fill="#4DB36A"
            initial={{ opacity: 0.2 }} animate={still ? { opacity: 0.9 } : { opacity: [0.3, 0.9, 0.3] }} transition={loop(2.4)} />
          {[...Array(12)].map((_, h) => {
            const [x, y] = onClock(h, 80)
            return <circle key={h} cx={x} cy={y} r="4" fill="#3F4A5E" />
          })}
          <line x1="0" y1="0" x2="0" y2="-62" stroke="#3F4A5E" strokeWidth="6" strokeLinecap="round" />
          <line x1="0" y1="0" x2={ex * 0.6} y2={ey * 0.6} stroke="#3F4A5E" strokeWidth="8" strokeLinecap="round" />
          <text y="130" textAnchor="middle" fill="#3F4A5E" fontSize="18" fontWeight="900">2 小時 2 hours</text>
        </motion.g></g>
      )}

      {machines && (
        <motion.g initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }} style={{ transformOrigin: '50% 50%' }}>
          {/* The bike: no seat, only handles and pedals. */}
          <rect x="400" y="140" width="80" height="40" rx="10" fill="#8A93A8" />
          <path d="M410,140 L404,110 M470,140 L476,110" stroke="#3F4A5E" strokeWidth="6" strokeLinecap="round" />
          <rect x="396" y="100" width="88" height="10" rx="5" fill="#FFB020" />
          <g transform="translate(440 160)">
            <motion.g animate={still ? { rotate: 0 } : { rotate: 360 }} transition={still ? { duration: 0 } : { duration: 1.2, repeat: Infinity, ease: 'linear' }}>
              <line x1="-18" y1="0" x2="18" y2="0" stroke="#3F4A5E" strokeWidth="5" strokeLinecap="round" />
            </motion.g>
          </g>
          <text x="440" y="208" textAnchor="middle" fill="#3F4A5E" fontSize="15">腳踏車 Bike</text>
          {/* ARED: a bar pulled by two vacuum cylinders. */}
          {[520, 590].map((x) => <rect key={x} x={x - 12} y="230" width="24" height="90" rx="8" fill="#5F6B80" />)}
          <motion.rect x="500" width="110" height="10" rx="5" fill="#FFB020"
            initial={{ y: 240 }} animate={still ? { y: 260 } : { y: [240, 290, 240] }} transition={loop(2)} />
          <text x="555" y="342" textAnchor="middle" fill="#3F4A5E" fontSize="15">舉重機 ARED</text>
        </motion.g>
      )}

      {label && <Label text={label} />}
    </svg>
  )
}
