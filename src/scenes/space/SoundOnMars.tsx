import { motion, useReducedMotion } from 'motion/react'
import type { SceneProps } from '../types.ts'
import Label from '../physics/Label.tsx'

// A dusty Mars landscape. `mics` lights up the rover's two microphones while wind blows past,
// `quiet` makes one astronaut's voice small and faint so the friend walks closer, and `slow` races a
// sound wave on Earth (340 m/s) against one on Mars (240 m/s). With reduced motion every part sits
// still where it would end up.

const LABELS: Record<string, string> = {
  mics: '麥克風 Microphones',
  quiet: '空氣很稀薄 Thin air',
  slow: '聲音比較慢 Slower sound',
}
const LANE_START = 440
const LANE_LENGTH = 160
// Both races restart together: each run plus its pause lasts 2.7 seconds.
const LANES = [
  { y: 58, name: '地球 Earth', speed: '340 m/s', color: '#2F7BD8', time: 1.7 },
  { y: 112, name: '火星 Mars', speed: '240 m/s', color: '#C8502A', time: 2.4 },
]
const WIND = [[20, 110], [60, 160], [10, 200]]

function Astronaut({ x, flip }: { x: number; flip?: boolean }) {
  return (
    <g transform={`translate(${x} 0)${flip ? ' scale(-1 1)' : ''}`}>
      <rect x={-12} y={326} width={10} height={34} rx={4} fill="#E6E9F0" />
      <rect x={2} y={326} width={10} height={34} rx={4} fill="#E6E9F0" />
      <rect x={-20} y={276} width={40} height={56} rx={12} fill="#FFFFFF" />
      <rect x={-30} y={282} width={12} height={34} rx={6} fill="#FFFFFF" />
      <rect x={-26} y={284} width={10} height={30} rx={4} fill="#C9CED9" />
      <circle cx={0} cy={256} r={22} fill="#FFFFFF" />
      <path d="M-2 246h18a6 6 0 0 1 6 6v8a6 6 0 0 1-6 6h-18z" fill="#2E5E9E" />
    </g>
  )
}

export default function SoundOnMars({ focus }: SceneProps) {
  const still = useReducedMotion() ?? false
  const mics = focus === 'mics'
  const quiet = focus === 'quiet'
  const slow = focus === 'slow'
  return (
    <svg viewBox="0 0 640 420" className="scene" role="img" aria-label="火星上的探測車和麥克風、兩個說話的太空人、地球和火星上的聲音賽跑 A rover with microphones on Mars, two astronauts talking, and a sound race on Earth and on Mars">
      <rect width="640" height="420" fill="#F2BE94" />
      <circle cx={250} cy={60} r={18} fill="#FFF1D8" opacity={0.8} />
      <path d="M0 250c80-30 160-20 240 0s180 10 260-14s110-6 140 4v180H0z" fill="#D98455" />
      <path d="M0 290c120-16 240-10 360 0s200 6 280-6v136H0z" fill="#C2603A" />
      <circle cx={420} cy={316} r={6} fill="#9E4A2A" />
      <circle cx={250} cy={350} r={9} fill="#9E4A2A" />
      <circle cx={600} cy={352} r={7} fill="#9E4A2A" />

      {/* Wind blows past the rover. */}
      {WIND.map(([x, y], i) => (
        <motion.path key={i} d={`M${x} ${y}h70q16 0 16-12`} fill="none" stroke="#FFFFFF" strokeWidth="4" strokeLinecap="round"
          animate={!mics ? { opacity: 0.3, x: 0 } : still ? { opacity: 1, x: 30 } : { opacity: [0, 1, 0], x: [0, 60] }}
          transition={mics && !still ? { duration: 1.6, delay: i * 0.45, repeat: Infinity, ease: 'linear' } : { duration: still ? 0 : 0.4 }} />
      ))}

      {/* The rover, with a microphone on its mast and one on its side. */}
      <g>
        <rect x={176} y={160} width={8} height={82} fill="#B9B4AA" />
        <rect x={158} y={138} width={44} height={24} rx={5} fill="#E9E4DA" />
        <circle cx={168} cy={150} r={5} fill="#2E3440" />
        <rect x={46} y={238} width={160} height={38} rx={6} fill="#E9E4DA" />
        <rect x={60} y={226} width={70} height={14} rx={4} fill="#B9B4AA" />
        <path d="M70 276l-6 22M125 276v22M180 276l6 22" stroke="#7D776C" strokeWidth="5" />
        {[66, 125, 186].map((cx) => (
          <g key={cx}>
            <circle cx={cx} cy={302} r={17} fill="#3A3A3A" />
            <circle cx={cx} cy={302} r={6} fill="#9A958B" />
          </g>
        ))}
        {[[210, 150], [40, 257]].map(([cx, cy]) => (
          <g key={cx}>
            <motion.circle cx={cx} cy={cy} r={14} fill="none" stroke="#FFD24A" strokeWidth="4"
              animate={!mics ? { opacity: 0, scale: 1 } : still ? { opacity: 1, scale: 1 } : { opacity: [1, 0.2, 1], scale: [1, 1.3, 1] }}
              transition={mics && !still ? { duration: 1.2, repeat: Infinity } : { duration: still ? 0 : 0.3 }} />
            <circle cx={cx} cy={cy} r={6} fill="#E8A33A" stroke="#4A2F00" strokeWidth="2" />
          </g>
        ))}
      </g>

      {/* Two astronauts. In thin air the voice is faint, so the friend walks closer. */}
      <Astronaut x={300} />
      {[0, 1, 2].map((i) => (
        <motion.path key={i} d="M330 268q14 18 0 36" fill="none" stroke="#FFFFFF" strokeWidth="5" strokeLinecap="round"
          animate={!quiet ? { opacity: 0.45, x: i * 26, scale: 1 } : still ? { opacity: 0.6 - i * 0.2, x: i * 18, scale: 0.7 } : { opacity: [0.8, 0], x: [0, 70], scale: [0.8, 0.5] }}
          transition={quiet && !still ? { duration: 1.6, delay: i * 0.5, repeat: Infinity, ease: 'linear' } : { duration: still ? 0 : 0.4 }} />
      ))}
      <motion.g animate={{ x: quiet ? -130 : 0 }} transition={still ? { duration: 0 } : { duration: 1.2, ease: 'easeInOut' }}>
        <Astronaut x={566} flip />
      </motion.g>

      {/* The race: the same sound wave on Earth and on Mars. */}
      <motion.rect x={300} y={22} width={322} height={130} rx={18} fill="#FFFFFF" opacity={0.92}
        stroke="#E8A33A" animate={{ strokeWidth: slow ? 6 : 0 }} transition={{ duration: still ? 0 : 0.5 }} />
      {LANES.map((l) => (
        <g key={l.y}>
          <text x={314} y={l.y + 4} className="label dark">{l.name}</text>
          <text x={314} y={l.y + 26} className="label dark" style={{ fontSize: 15 }}>{l.speed}</text>
          <line x1={LANE_START} x2={LANE_START + LANE_LENGTH + 8} y1={l.y + 10} y2={l.y + 10} stroke="#E3D6C3" strokeWidth="4" strokeLinecap="round" />
          <path d={`M${LANE_START + LANE_LENGTH + 10} ${l.y - 14}v24`} stroke="#4A2F00" strokeWidth="3" />
          <motion.path d={`M${LANE_START} ${l.y - 8}q14 14 0 28`} fill="none" stroke={l.color} strokeWidth="6" strokeLinecap="round"
            animate={!slow ? { x: 0, opacity: 0.4 } : still ? { x: (LANE_LENGTH * LANES[0].time) / l.time, opacity: 1 } : { x: [0, LANE_LENGTH], opacity: 1 }}
            transition={slow && !still ? { duration: l.time, repeat: Infinity, repeatDelay: 2.7 - l.time, ease: 'linear' } : { duration: still ? 0 : 0.4 }} />
        </g>
      ))}

      {LABELS[focus] && <Label text={LABELS[focus]} />}
    </svg>
  )
}
