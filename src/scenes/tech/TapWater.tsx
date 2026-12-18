import { motion, useReducedMotion, type Transition } from 'motion/react'
import Label from '../physics/Label.tsx'
import type { SceneProps } from '../types.ts'

// Tap water's trip, left to right. Rain falls on the mountains and a river runs into a reservoir held
// by a dam. A treatment plant has three tanks: settling (dirt sinks), a filter (coal, sand, gravel)
// and a clear-water tank (a chlorine drop). A pump pushes the water through a pipe under the ground,
// up the side of a house to the water tank on its roof, then down to a tap over a sink.
// `source` makes it rain and the river flow. `clean` sinks the dirt and drops the chlorine. `pipes`
// sends water along the pipes to the tap. With reduced motion everything stays still at its end position.

const LABELS: Record<string, string> = {
  source: '大壩把河水存起來 A dam stores river water',
  clean: '沉澱、過濾、消毒 Settle, filter, disinfect',
  pipes: '抽水機把水送到家 Pumps send water home',
}
const HIGHLIGHT = '#E8A33A'
const WATER = '#4FA3D9'
// The whole pipe from the dam to the tap, for the flowing-water line.
const PIPE = 'M222 288H248M444 288H462M492 288H500V357H612V130H600M570 150V236H548V244'
const RAIN = [30, 52, 74, 96]
const DIRT = [262, 278, 294]
const FILTER = [
  { y: 244, h: 14, fill: '#3D3D3D' },
  { y: 258, h: 18, fill: '#E3C98B' },
  { y: 276, h: 16, fill: '#9AA0A6' },
]

function Name({ x, zh, en }: { x: number; zh: string; en: string }) {
  return (
    <g fontWeight="800" textAnchor="middle" fill="#FFFFFF">
      <text x={x} y={322} fontSize="13">{zh}</text>
      <text x={x} y={338} fontSize="12">{en}</text>
    </g>
  )
}

export default function TapWater({ focus }: SceneProps) {
  const still = useReducedMotion() ?? false
  const source = focus === 'source'
  const clean = focus === 'clean'
  const pipes = focus === 'pipes'
  const fade = { duration: still ? 0 : 0.5 }
  const loop = (duration: number, delay = 0): Transition => ({ duration, delay, repeat: Infinity, ease: 'linear' })
  // A dashed line that seems to flow along a path while `on`.
  const flow = (on: boolean) =>
    on && !still
      ? { animate: { strokeDashoffset: [0, -32], opacity: 1 }, transition: { strokeDashoffset: loop(0.8), opacity: fade } }
      : { animate: { strokeDashoffset: 0, opacity: on ? 1 : 0 }, transition: fade }
  return (
    <svg viewBox="0 0 640 420" className="scene" role="img" aria-label="自來水的旅程：下雨的山、河流、翡翠水庫的大壩、淨水場的沉澱池、過濾池和清水池、抽水機、地下水管、屋頂的水塔和水龍頭 Tap water's trip: rain on the mountains, a river, the Feitsui Reservoir dam, a treatment plant with settling, filter and clear-water tanks, a pump, a pipe under the ground, a roof water tank and a tap">
      <rect width="640" height="420" fill="#E0E7EF" />
      {/* The ground, cut open below the grass so the pipe shows. */}
      <rect y={300} width="640" height="74" fill="#A98463" />
      <rect y={296} width="640" height="8" fill="#8CCB6A" />

      {/* Source: a cloud, rain, mountains, a river, the reservoir and the dam. */}
      <motion.g initial={false} animate={{ fill: source ? '#7D8FA6' : '#FFFFFF' }} transition={fade}>
        <circle cx={50} cy={50} r={18} />
        <circle cx={74} cy={40} r={22} />
        <circle cx={98} cy={52} r={16} />
        <rect x={34} y={50} width={80} height={18} rx={9} />
      </motion.g>
      <motion.g initial={false} animate={{ opacity: source ? 1 : 0 }} transition={fade}>
        {RAIN.map((x, i) => (
          <motion.line key={x} x1={x + 8} y1={76} x2={x + 4} y2={88} stroke={WATER} strokeWidth="3" strokeLinecap="round"
            initial={false}
            animate={source && !still ? { y: [0, 22], opacity: [1, 0] } : { y: 0, opacity: 1 }}
            transition={source && !still ? loop(0.9, i * 0.2) : fade} />
        ))}
      </motion.g>
      <path d="M0 300V160L55 100L110 170L150 135L215 222V300Z" fill="#7FA36B" />
      <path d="M58 118C70 160 40 190 90 220S120 250 130 262" fill="none" stroke={WATER} strokeWidth="7" strokeLinecap="round" />
      <motion.path d="M58 118C70 160 40 190 90 220S120 250 130 262" fill="none" stroke="#DDF1FF" strokeWidth="3"
        strokeDasharray="6 10" strokeLinecap="round" initial={false} {...flow(source)} />
      <motion.rect x={92} y={258} width={114} height={40} rx={6} initial={false}
        animate={{ fill: source ? '#2F86C9' : WATER }} transition={fade} />
      <motion.path d="M204 236H222L232 300H204Z" strokeWidth="4" initial={false}
        animate={{ fill: '#B8C2CE', stroke: source ? HIGHLIGHT : '#9AA7B8' }} transition={fade} />
      <Name x={150} zh="水庫" en="Reservoir" />

      {/* The house, cut open: a sink inside. Its roof tank is drawn over the pipes, below. */}
      <rect x={510} y={150} width={96} height={150} fill="#F4F1EA" stroke="#9AA7B8" strokeWidth="3" />
      <rect x={520} y={200} width={78} height={86} rx={4} fill="#DDF1FF" />
      <rect x={526} y={262} width={50} height={14} rx={4} fill="#FFFFFF" stroke="#9AA7B8" strokeWidth="2" />
      {/* A cup with a toothbrush beside the sink. */}
      <rect x={582} y={258} width={12} height={18} rx={2} fill="#F2C94C" />
      <path d="M586 258l-4-16" stroke="#2F6FD6" strokeWidth="3" strokeLinecap="round" />
      {/* All the pipes, under the flowing-water line. */}
      <path d={PIPE} fill="none" stroke="#7D8FA6" strokeWidth="9" strokeLinejoin="round" />

      {/* The treatment plant. */}
      <rect x={240} y={214} width={210} height={86} rx={6} fill="#DCE2EA" stroke="#9AA7B8" strokeWidth="3" />
      <text x={345} y={204} textAnchor="middle" fontSize="14" fontWeight="800" fill="#33475B">淨水場 Treatment plant</text>
      {/* Settling tank: dirt sinks to the bottom. */}
      <motion.rect x={248} y={228} width={60} height={64} rx={3} fill="#9FBFCF" strokeWidth="3" initial={false}
        animate={{ stroke: clean ? HIGHLIGHT : '#9AA7B8' }} transition={fade} />
      {DIRT.map((x, i) => (
        <motion.circle key={x} cx={x} cy={242 + (i % 2) * 8} r={4} fill="#7A5A3A" initial={false}
          animate={clean && !still ? { y: [0, 40 - (i % 2) * 8, 40 - (i % 2) * 8] } : { y: clean ? 40 - (i % 2) * 8 : 0 }}
          transition={clean && !still ? { duration: 3, times: [0, 0.6, 1], repeat: Infinity, delay: i * 0.3 } : fade} />
      ))}
      {/* Filter: water over layers of coal, sand and gravel. */}
      <rect x={316} y={228} width={60} height={16} fill="#BFE6FF" />
      {FILTER.map((l) => (
        <rect key={l.y} x={316} y={l.y} width={60} height={l.h} fill={l.fill} />
      ))}
      <motion.rect x={316} y={228} width={60} height={64} rx={3} fill="none" strokeWidth="3" initial={false}
        animate={{ stroke: clean ? HIGHLIGHT : '#9AA7B8' }} transition={fade} />
      {/* Clear-water tank: a drop of chlorine falls in. */}
      <motion.rect x={384} y={228} width={60} height={64} rx={3} fill="#DDF1FF" strokeWidth="3" initial={false}
        animate={{ stroke: clean ? HIGHLIGHT : '#9AA7B8' }} transition={fade} />
      <motion.path d="M414 232c-6 8-8 12-8 15a8 8 0 0 0 16 0c0-3-2-7-8-15z" fill="#7FD1B9" initial={false}
        animate={clean && !still ? { y: [0, 28, 28], opacity: [1, 1, 0] } : { y: clean ? 28 : 0, opacity: clean ? 1 : 0 }}
        transition={clean && !still ? { duration: 2.4, times: [0, 0.6, 1], repeat: Infinity } : fade} />
      {[316, 384].map((x) => (
        <rect key={x} x={x - 8} y={232} width={8} height={6} fill="#7D8FA6" />
      ))}
      <Name x={278} zh="沉澱" en="Settle" />
      <Name x={346} zh="過濾" en="Filter" />
      <Name x={414} zh="消毒" en="Disinfect" />

      <motion.rect x={560} y={112} width={40} height={38} rx={6} strokeWidth="3" initial={false}
        animate={{ fill: pipes ? HIGHLIGHT : '#6FB3E0', stroke: pipes ? '#B87A1F' : '#4A86B0' }} transition={fade} />
      {/* The tap over the sink. */}
      <rect x={540} y={240} width={16} height={8} rx={3} fill="#6B7785" />
      <text x={566} y={102} textAnchor="middle" fontSize="13" fontWeight="800" fill="#33475B">水塔 Water tank</text>
      {/* A drop falls from the tap while the water arrives. */}
      <motion.circle cx={548} r={3.5} fill={WATER} initial={false}
        animate={pipes && !still ? { cy: [250, 262], opacity: [1, 0] } : { cy: 254, opacity: pipes ? 1 : 0 }}
        transition={pipes && !still ? loop(0.7) : fade} />

      {/* The pump between the plant and the house. */}
      <motion.rect x={462} y={272} width={30} height={26} rx={5} initial={false}
        animate={{ fill: pipes ? HIGHLIGHT : '#7D8FA6' }} transition={fade} />
      <motion.circle cx={477} cy={285} r={7} fill="none" stroke="#FFFFFF" strokeWidth="3" strokeDasharray="8 6" initial={false}
        animate={pipes && !still ? { rotate: 360 } : { rotate: 0 }} transition={pipes && !still ? loop(1.2) : fade} />
      <Name x={470} zh="抽水機" en="Pump" />

      {/* Water flowing in the pipes. */}
      <motion.path d={PIPE} fill="none" stroke="#BFE6FF" strokeWidth="3" strokeDasharray="6 10" strokeLinejoin="round"
        initial={false} {...flow(pipes)} />

      {LABELS[focus] && <Label text={LABELS[focus]} />}
    </svg>
  )
}
