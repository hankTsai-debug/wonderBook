import { motion, useReducedMotion } from 'motion/react'
import Label from '../physics/Label.tsx'
import type { SceneProps } from '../types.ts'

// Mars rovers on red ground under a butterscotch sky. Perseverance, seen from the side, drives over
// bumps on six wheels (three show). `wheels` lights its wheels, which rise and fall with the bumps on
// the rocker-bogie arms, and shows its slow top speed; `power` shows Opportunity with its solar panels
// going dusty and blown clean, and Perseverance's nuclear power unit glowing at its back; `distance`
// draws Opportunity's long dotted trail ending at Opportunity itself, with a 45 km counter; on the deeper
// fact (大 only) Perseverance drills a rock core into a tube instead. Things move unless the device asks for reduced motion.

const LABELS: Record<string, string> = {
  wheels: '六個輪子，每個都有馬達 Six wheels, each with a motor',
  power: '太陽能板和核能電源 Solar panels and nuclear power',
  distance: '機會號開了 45 公里 Opportunity drove 45 km',
}
const DEEPER_LABEL = '鑽出石柱，封進管子 A rock core sealed in a tube'

const GLOW = '#FFB020'

/** One wheel at (x, y), with spokes. */
function Wheel({ x, y, glow }: { x: number; y: number; glow: boolean }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <circle r="17" fill="#3F3A38" stroke={glow ? GLOW : '#2A2523'} strokeWidth={glow ? 5 : 2} />
      <circle r="7" fill="#9A9490" />
      <path d="M-12,0 L12,0 M0,-12 L0,12" stroke="#6E6763" strokeWidth="2" />
    </g>
  )
}

export default function Rovers({ focus, deeper = false }: SceneProps) {
  const still = useReducedMotion() ?? false
  const label = deeper ? DEEPER_LABEL : LABELS[focus]
  const loop = (duration: number, delay = 0) =>
    still ? { duration: 0 } : { duration, repeat: Infinity, delay, ease: 'easeInOut' as const }
  const wheels = focus === 'wheels'
  const power = focus === 'power'
  const distance = focus === 'distance' && !deeper
  const tube = focus === 'distance' && deeper
  // The three wheels ride over bumps: each rises in turn, front to back.
  const bump = wheels && !still ? { y: [0, -10, 0, 0, 0] } : { y: 0 }
  return (
    <svg viewBox="0 0 640 420" className="scene" role="img" aria-label="火星上的火星車 Rovers on Mars">
      <defs>
        <linearGradient id="rv-sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#E9B98C" />
          <stop offset="1" stopColor="#F5D9B8" />
        </linearGradient>
      </defs>
      <rect width="640" height="420" fill="url(#rv-sky)" />
      {/* Far hills and the ground. */}
      <path d="M0,220 Q90,180 180,212 T380,200 T640,214 L640,420 L0,420 Z" fill="#C8704A" />
      <path d="M0,262 Q160,246 320,262 T640,258 L640,420 L0,420 Z" fill="#B5603C" />
      {[[70, 300, 14], [560, 330, 18], [430, 350, 10], [140, 350, 9]].map(([x, y, r]) => (
        <ellipse key={`${x}`} cx={x} cy={y} rx={r} ry={r * 0.6} fill="#8E4A2E" />
      ))}

      {/* distance: Opportunity's long dotted trail across the plain, ending at Opportunity, with a counter.
          The dots are drawn whole and a mask uncovers them, because animating pathLength would make the line solid. */}
      {distance && (
        <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
          <mask id="rv-trail">
            <motion.path d="M24,236 C70,226 110,246 145,236 S170,228 176,232" stroke="#FFFFFF" strokeWidth="14" fill="none"
              initial={{ pathLength: still ? 1 : 0 }} animate={{ pathLength: 1 }} transition={still ? { duration: 0 } : { duration: 4, repeat: Infinity, repeatDelay: 1 }} />
          </mask>
          <g mask="url(#rv-trail)">
            <path d="M24,236 C70,226 110,246 145,236 S170,228 176,232" stroke={GLOW} strokeWidth="10" strokeOpacity="0.45" strokeLinecap="round" fill="none" />
            <path d="M24,236 C70,226 110,246 145,236 S170,228 176,232" stroke="#7A3A22" strokeWidth="4" strokeDasharray="4 8" strokeLinecap="round" fill="none" />
          </g>
          {/* Opportunity, small and far, at the end of its trail. */}
          <g transform="translate(200 222) scale(0.4)">
            <rect x="-70" y="-6" width="140" height="12" rx="3" fill="#24407A" />
            <rect x="-26" y="6" width="52" height="22" rx="4" fill="#D8D4CF" />
            <line x1="0" y1="-6" x2="0" y2="-34" stroke="#8A8580" strokeWidth="4" />
            <rect x="-8" y="-44" width="16" height="10" rx="2" fill="#D8D4CF" />
            {[-20, 0, 20].map((x) => <circle key={x} cx={x} cy="34" r="7" fill="#3F3A38" />)}
          </g>
          <text x="190" y="182" textAnchor="middle" fill="#2A1A00" fontSize="14">機會號 Opportunity</text>
          <rect x="24" y="24" width="190" height="62" rx="14" fill="#FFF8EE" stroke="#7A3A22" strokeWidth="3" />
          <text x="119" y="50" textAnchor="middle" fill="#7A3A22" fontSize="15">機會號 Opportunity</text>
          <text x="119" y="76" textAnchor="middle" fill="#2A1A00" fontSize="22" fontWeight="900">45 公里 km</text>
        </motion.g>
      )}

      {/* power: Opportunity, small and far, with flat solar panels that get dusty and blow clean. */}
      {power && (
        <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transform="translate(120 160)">
          <rect x="-70" y="-6" width="140" height="12" rx="3" fill="#24407A" stroke={GLOW} strokeWidth="4" />
          <motion.rect x="-70" y="-6" width="140" height="12" rx="3" fill="#C8704A"
            initial={{ opacity: still ? 0.6 : 0 }} animate={still ? { opacity: 0.6 } : { opacity: [0, 0.85, 0.85, 0] }}
            transition={still ? { duration: 0 } : { duration: 6, repeat: Infinity, times: [0, 0.55, 0.8, 0.9] }} />
          <rect x="-26" y="6" width="52" height="22" rx="4" fill="#D8D4CF" />
          <line x1="0" y1="-6" x2="0" y2="-34" stroke="#8A8580" strokeWidth="4" />
          <rect x="-8" y="-44" width="16" height="10" rx="2" fill="#D8D4CF" />
          {[-20, 0, 20].map((x) => <circle key={x} cx={x} cy="34" r="7" fill="#3F3A38" />)}
          {/* A gust of wind sweeps the dust off. */}
          {!still && (
            <motion.path d="M-110,-30 q30,-12 60,0 t60,0" stroke="#FFFFFF" strokeWidth="4" fill="none" strokeLinecap="round"
              initial={{ opacity: 0, x: -40 }} animate={{ opacity: [0, 0, 1, 0], x: [-40, -40, 60, 140] }}
              transition={{ duration: 6, repeat: Infinity, times: [0, 0.7, 0.8, 0.9] }} />
          )}
          <text x="0" y="-60" textAnchor="middle" fill="#2A1A00" fontSize="15">機會號 Opportunity</text>
        </motion.g>
      )}

      {/* Perseverance, from the side. */}
      <g transform="translate(400 250)">
        {/* The body, the mast with its camera head, and the arm. */}
        <rect x="-90" y="-60" width="170" height="46" rx="8" fill="#EDEBE7" stroke="#8A8580" strokeWidth="3" />
        <rect x="-60" y="-56" width="80" height="10" rx="3" fill="#C9C4BE" />
        <line x1="50" y1="-60" x2="50" y2="-130" stroke="#8A8580" strokeWidth="6" />
        <rect x="34" y="-150" width="40" height="22" rx="5" fill="#EDEBE7" stroke="#8A8580" strokeWidth="3" />
        <circle cx="66" cy="-139" r="5" fill="#2A2523" />
        {/* The nuclear power unit at the back, with fins. */}
        <g transform="translate(-104 -46)">
          <motion.rect x="-22" y="-14" width="30" height="40" rx="6" fill={power ? '#FF8A3D' : '#6E6763'}
            stroke={power ? GLOW : '#4A4441'} strokeWidth={power ? 5 : 2}
            initial={{ opacity: 1 }} animate={power && !still ? { opacity: [1, 0.6, 1] } : { opacity: 1 }} transition={loop(1.6)} />
          {[-10, 0, 10].map((y) => <rect key={y} x="-30" y={y} width="8" height="5" fill="#4A4441" />)}
          {power && <text x="-8" y="-24" textAnchor="middle" fill="#2A1A00" fontSize="15">核能電源 Nuclear power</text>}
        </g>
        {/* The arm reaches down to a rock; on `distance` it drills a core and drops it in a tube. */}
        <path d="M80,-40 L118,-12 L132,22" stroke="#8A8580" strokeWidth="6" fill="none" strokeLinejoin="round" />
        <rect x="124" y="20" width="16" height="14" rx="3" fill="#6E6763" />
        <ellipse cx="140" cy="44" rx="26" ry="12" fill="#8E4A2E" />
        {tube && (
          <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
            <motion.rect x="128" width="6" height="16" fill="#C9C4BE"
              initial={{ y: 30 }} animate={still ? { y: 34 } : { y: [30, 36, 30] }} transition={loop(0.4)} />
            <rect x="-40" y="-104" width="14" height="40" rx="7" fill="#FFFFFF" stroke={GLOW} strokeWidth="4" />
            <rect x="-37" y="-84" width="8" height="16" rx="3" fill="#8E4A2E" />
            <text x="-33" y="-114" textAnchor="middle" fill="#2A1A00" fontSize="15">樣本管 Sample tube</text>
          </motion.g>
        )}
        {/* The rocker-bogie arms and the three wheels on this side. */}
        {[-70, -5, 60].map((x, i) => (
          <motion.g key={x} initial={{ y: 0 }} animate={bump}
            transition={wheels && !still ? { duration: 3, repeat: Infinity, delay: i * 0.5, times: [0, 0.12, 0.24, 0.6, 1] } : { duration: 0.3 }}>
            <line x1={x} y1="-14" x2={x} y2="18" stroke="#8A8580" strokeWidth="5" />
            <Wheel x={x} y={22} glow={wheels} />
          </motion.g>
        ))}
        <path d="M-70,-14 L-5,-24 L60,-14" stroke="#8A8580" strokeWidth="5" fill="none" />
      </g>
      {wheels && (
        <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
          <rect x="24" y="24" width="214" height="62" rx="14" fill="#FFF8EE" stroke="#7A3A22" strokeWidth="3" />
          <text x="131" y="50" textAnchor="middle" fill="#7A3A22" fontSize="15">最快 Top speed</text>
          <text x="131" y="76" textAnchor="middle" fill="#2A1A00" fontSize="20" fontWeight="900">152 公尺/小時 m/h</text>
        </motion.g>
      )}

      {label && <Label text={label} />}
    </svg>
  )
}
