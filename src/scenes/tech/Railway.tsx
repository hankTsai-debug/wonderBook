import { motion, useReducedMotion, type Transition } from 'motion/react'
import Label from '../physics/Label.tsx'
import type { SceneProps } from '../types.ts'

// A train car on its track, seen from the side: rails on sleepers, sleepers on a bed of stones
// (ballast). A zoom bubble at the top right shows one pair of wheels from the front, with the flange
// on the inside edge of each wheel and the slightly cone-shaped tread. A panel at the bottom right
// shows a switch from above: two short switch rails slide, and a small train takes the side track.
// `track` lights the rail, sleepers and stones and sends arrows that spread the weight out.
// `wheels` lights the flanges and lets the wheels sway gently from side to side on the rails.
// `switch` slides the switch rails and sends the small train onto the side track.
// Every loop has a real `initial` value, so it starts from it and keeps looping. With reduced motion
// everything stays still.

const LABELS: Record<string, string> = {
  track: '道碴把重量分散開 Ballast spreads the weight',
  wheels: '輪緣讓輪子留在軌上 Flanges keep wheels on the rails',
  switch: '尖軌移動，火車換軌道 Switch rails pick the way',
}
const HIGHLIGHT = '#E8A33A'
const INK = '#33475B'
const STEEL = '#7D8FA6'
const GROUND = 330
const RAIL_TOP = 262
const SLEEPERS = [44, 88, 132, 176, 220, 264, 308, 352, 396]
const WHEELS = [116, 156, 264, 304]
// Stones in the ballast bed: [x, y, r].
const STONES: [number, number, number][] = [
  [52, 300, 5], [80, 316, 6], [112, 296, 5], [140, 318, 6], [170, 302, 5], [198, 320, 5], [226, 298, 6],
  [256, 316, 5], [284, 300, 6], [312, 320, 5], [340, 298, 5], [368, 314, 6], [394, 304, 5], [36, 322, 4],
  [124, 306, 4], [240, 308, 4], [356, 324, 4], [96, 290, 3], [300, 290, 3], [410, 322, 4],
]
// The wheel bubble.
const BX = 530
const BY = 112
// One wheel seen from the front: the disc, the flange on its inner (right) edge and the tread,
// which is a little lower on the inside, like a cone.
const WHEEL = 'M-68 -6Q-68 -16-58 -16H-28V44Q-31 48-34 44V34L-68 30Z'
// The switch panel, seen from above.
const PX = 432
const PY = 214

function Name({ x, y, zh, en, fill = INK }: { x: number; y: number; zh: string; en: string; fill?: string }) {
  return (
    <g fontWeight="800" textAnchor="middle" fill={fill}>
      <text x={x} y={y} fontSize="13">{zh}</text>
      <text x={x} y={y + 15} fontSize="12">{en}</text>
    </g>
  )
}

export default function Railway({ focus }: SceneProps) {
  const still = useReducedMotion() ?? false
  const track = focus === 'track'
  const wheels = focus === 'wheels'
  const sw = focus === 'switch'
  const fade = { duration: still ? 0 : 0.5 }
  const loop = (duration: number, delay = 0): Transition => ({ duration, delay, repeat: Infinity, ease: 'linear' })
  const roll = (track || wheels) && !still
  const lit = (on: boolean, off: string) => (on ? HIGHLIGHT : off)
  return (
    <svg viewBox="0 0 640 420" className="scene" role="img" aria-label="鐵軌的側面：火車車廂停在兩條鐵軌上，鐵軌架在枕木上，枕木下面鋪著道碴；右上放大的泡泡從前面看一對車輪，輪子內側有輪緣；右下從上面看轉轍器，尖軌移動，小火車開進旁邊的軌道 A train track from the side: a train car on the rails, the rails on sleepers and the sleepers on a bed of stones called ballast; a zoom bubble at the top right shows a pair of wheels from the front with a flange on the inside of each wheel; a panel at the bottom right shows a switch from above, where the switch rails slide and a small train takes the side track">
      <rect width="640" height="420" fill="#E0E7EF" />
      <circle cx={52} cy={52} r={22} fill="#F6D06B" />

      {/* The ground. */}
      <rect y={GROUND} width="640" height="44" fill="#A98463" />
      <rect y={GROUND - 4} width="640" height="6" fill="#8CCB6A" />

      {/* The ballast bed of stones. */}
      <motion.path d="M8 330L36 284H410L432 330Z" strokeWidth="3" initial={false}
        animate={{ fill: track ? '#C4BDB2' : '#B3ADA4', stroke: lit(track, '#8E877D') }} transition={fade} />
      {STONES.map(([x, y, r]) => (
        <circle key={`${x}-${y}`} cx={x} cy={y} r={r} fill="#8E877D" />
      ))}
      <Name x={330} y={348} zh="道碴" en="Ballast" fill="#FFFFFF" />
      <path d="M330 336V318" stroke="#FFFFFF" strokeWidth="2" />

      {/* Weight arrows that spread out through the sleepers into the stones. */}
      {track && WHEELS.flatMap((x, i) => [-1, 0, 1].map((dx) => (
        <motion.path key={`${x}${dx}`} d={`M${x} 286l${dx * 10} 22m-6 -5l6 5l3 -7`} fill="none" stroke={HIGHLIGHT}
          strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"
          initial={{ y: 0, opacity: still ? 1 : 0 }}
          animate={still ? { y: 0, opacity: 1 } : { y: [-4, 10], opacity: [0, 1, 0] }}
          transition={still ? fade : loop(1.2, i * 0.15)} />
      )))}

      {/* The sleepers: their ends show under the rail. */}
      {SLEEPERS.map((x) => (
        <motion.rect key={x} x={x - 12} y={272} width={24} height={12} rx={2} strokeWidth="2.5" initial={false}
          animate={{ fill: track ? '#B07A4A' : '#8A6446', stroke: lit(track, '#5E4632') }} transition={fade} />
      ))}
      <Name x={110} y={348} zh="枕木" en="Sleepers" fill="#FFFFFF" />
      <path d="M110 336V286" stroke="#FFFFFF" strokeWidth="2" />

      {/* The flanges sit behind the rail, on the inside of the track. */}
      {WHEELS.map((x) => (
        <motion.circle key={x} cx={x} cy={249} r={17} initial={false}
          animate={{ fill: wheels ? HIGHLIGHT : '#55606E' }} transition={fade} />
      ))}

      {/* The rail. */}
      <motion.rect x={24} y={RAIL_TOP} width={396} height={10} rx={2} strokeWidth="2" initial={false}
        animate={{ fill: track ? '#A9B6C6' : STEEL, stroke: lit(track, '#5E6B7A') }} transition={fade} />
      <rect x={26} y={RAIL_TOP + 1} width={392} height={2} fill="#DCE2EA" />
      <Name x={398} y={234} zh="鐵軌" en="Rail" />

      {/* The train car. */}
      <rect x={78} y={146} width={264} height={92} rx={14} fill="#F4F1EA" stroke="#9AA7B8" strokeWidth="3" />
      <rect x={78} y={206} width={264} height={10} fill="#3F7FBF" />
      {[96, 150, 258].map((x) => (
        <rect key={x} x={x} y={162} width={44} height={32} rx={6} fill="#BFE6FF" stroke="#7D8FA6" strokeWidth="2" />
      ))}
      <rect x={204} y={160} width={40} height={64} rx={4} fill="#DCE2EA" stroke="#7D8FA6" strokeWidth="2" />
      <rect x={100} y={236} width={72} height={8} rx={3} fill="#55606E" />
      <rect x={248} y={236} width={72} height={8} rx={3} fill="#55606E" />
      {WHEELS.map((x) => (
        <g key={x} transform={`translate(${x} 249)`}>
          <motion.g key={focus} initial={{ rotate: 0 }}
            animate={roll ? { rotate: 360 } : { rotate: 0 }}
            transition={roll ? loop(1.6) : { duration: 0 }}>
            <circle r={13} fill="#9AA7B8" stroke={INK} strokeWidth="2.5" />
            <path d="M-11 0H11M0 -11V11" stroke={INK} strokeWidth="2" />
            <circle r={3} fill={INK} />
          </motion.g>
        </g>
      ))}

      {/* The zoom bubble: a pair of wheels from the front. */}
      <path d={`M320 258L${BX - 72} ${BY + 40}`} stroke="#9AA7B8" strokeWidth="2" strokeDasharray="4 4" />
      <motion.circle cx={BX} cy={BY} r={80} fill="#FFFFFF" strokeWidth="4" initial={false}
        animate={{ stroke: lit(wheels, '#9AA7B8') }} transition={fade} />
      <clipPath id="railway-bubble">
        <circle cx={BX} cy={BY} r={78} />
      </clipPath>
      <g clipPath="url(#railway-bubble)"><g transform={`translate(${BX} ${BY})`}>
        {/* The two rails, cut across: head, web and foot. */}
        {[-46, 46].map((x) => (
          <g key={x} fill={STEEL}>
            <rect x={x - 8} y={33} width={16} height={9} rx={2} />
            <rect x={x - 3} y={42} width={6} height={14} />
            <rect x={x - 12} y={56} width={24} height={5} />
          </g>
        ))}
        <rect x={-74} y={61} width={148} height={8} fill="#8A6446" />
        {/* The wheels and their axle sway a little from side to side. */}
        <motion.g key={focus} initial={{ x: 0 }}
          animate={wheels && !still ? { x: [0, -3, 0, 3, 0] } : { x: 0 }}
          transition={wheels && !still ? { duration: 2.4, repeat: Infinity, ease: 'easeInOut' } : { duration: 0 }}>
          <rect x={-30} y={4} width={60} height={10} fill="#6B7785" />
          {[1, -1].map((s) => (
            <g key={s} transform={`scale(${s} 1)`}>
              <path d={WHEEL} fill="#9AA7B8" stroke={INK} strokeWidth="2.5" strokeLinejoin="round" />
              <motion.path d="M-28 20V44Q-31 48-34 44V20Z" initial={false}
                animate={{ fill: wheels ? HIGHLIGHT : '#6B7785' }} transition={fade} />
            </g>
          ))}
        </motion.g>
      </g></g>
      <Name x={BX} y={BY - 52} zh="輪緣" en="Flange" />
      <path d={`M${BX - 8} ${BY - 26}L${BX - 28} ${BY + 26}M${BX + 8} ${BY - 26}L${BX + 28} ${BY + 26}`}
        stroke={lit(wheels, '#9AA7B8')} strokeWidth="2" />

      {/* The switch panel, from above. */}
      <motion.rect x={PX} y={PY} width={196} height={150} rx={12} fill="#F4F1EA" strokeWidth="3" initial={false}
        animate={{ stroke: lit(sw, '#9AA7B8') }} transition={fade} />
      <Name x={PX + 98} y={PY + 20} zh="轉轍器" en="Switch" />
      {/* Sleepers under both tracks. */}
      {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => (
        <rect key={i} x={PX + 14 + i * 22} y={PY + 98} width={8} height={36} fill="#B9A38C" />
      ))}
      {/* The straight track. */}
      <path d={`M${PX + 8} ${PY + 104}H${PX + 188}M${PX + 8} ${PY + 128}H${PX + 188}`} stroke={STEEL} strokeWidth="4" />
      {/* The side track, curving up and away. */}
      <path d={`M${PX + 74} ${PY + 104}Q${PX + 130} ${PY + 100} ${PX + 188} ${PY + 50}M${PX + 96} ${PY + 128}Q${PX + 150} ${PY + 124} ${PX + 188} ${PY + 80}`}
        fill="none" stroke={STEEL} strokeWidth="4" />
      {/* The two switch rails, linked: they slide together toward the side track. */}
      <motion.g key={focus} initial={{ y: 0 }}
        animate={sw && !still ? { y: [0, -5, -5, 0, 0] } : { y: still && sw ? -5 : 0 }}
        transition={sw && !still ? { duration: 4, times: [0, 0.1, 0.8, 0.9, 1], repeat: Infinity } : fade}>
        <path d={`M${PX + 30} ${PY + 108}L${PX + 76} ${PY + 104}M${PX + 30} ${PY + 132}L${PX + 98} ${PY + 128}`}
          stroke={lit(sw, '#55606E')} strokeWidth="5" strokeLinecap="round" />
      </motion.g>
      <Name x={PX + 50} y={PY + 52} zh="尖軌" en="Switch rails" />
      <path d={`M${PX + 50} ${PY + 72}V${PY + 98}`} stroke={lit(sw, '#9AA7B8')} strokeWidth="2" />
      {/* A small train, from above. While `switch` is on, it takes the side track. */}
      <motion.g key={`t${focus}`}
        initial={{ x: PX + 6, y: PY + 116, rotate: 0, opacity: 1 }}
        animate={sw && !still
          ? { x: [PX + 6, PX + 6, PX + 70, PX + 130, PX + 176], y: [PY + 116, PY + 116, PY + 114, PY + 96, PY + 66], rotate: [0, 0, 0, -22, -40], opacity: [0, 1, 1, 1, 0] }
          : { x: sw ? PX + 130 : PX + 60, y: sw ? PY + 96 : PY + 116, rotate: sw ? -22 : 0, opacity: 1 }}
        transition={sw && !still ? { duration: 4, times: [0, 0.15, 0.45, 0.75, 1], repeat: Infinity, ease: 'linear' } : fade}>
        <rect x={-15} y={-8} width={30} height={16} rx={5} fill="#3F7FBF" stroke={INK} strokeWidth="2" />
        <rect x={6} y={-5} width={6} height={10} rx={2} fill="#BFE6FF" />
      </motion.g>

      {LABELS[focus] && <Label text={LABELS[focus]} />}
    </svg>
  )
}
