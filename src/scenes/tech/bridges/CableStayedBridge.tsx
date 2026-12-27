import { motion, useReducedMotion, type Transition } from 'motion/react'
import Label from '../../physics/Label.tsx'
import type { SceneProps } from '../../types.ts'

// Danjiang Bridge at the mouth of the Tamsui River at sunset: one tall white tower, a short span on the
// left and a long span on the right, the road held by straight cables from the tower.
// `tower`: the tower rises out of the water and glows; a height bar reads "about 211 m"; then the road
// and cables appear and cars drive across.
// `stay`: the cables glow and switch between a harp (parallel cables) and a fan (all near the top).
// `deck`: building time-lapse: road pieces grow out from the tower one by one on both sides, each held
// by a new cable that snaps tight. The road glows.
// Every loop has a real `initial` value, so it starts. With reduced motion nothing moves.

const LABELS: Record<string, string> = {
  tower: '淡江大橋只有一座塔 Danjiang Bridge has one tower',
  stay: '鋼索像豎琴或扇子 Cables like a harp or a fan',
  deck: '路面一段一段長出去 The deck grows piece by piece',
}
const HIGHLIGHT = '#E8A33A'
const INK = '#33475B'
const STEEL = '#9AA7B8'
const STEEL_EDGE = '#6B7785'
const ROAD = 262
const TX = 180
const TOP = 36
const RIGHT = [220, 260, 300, 340, 380, 420, 460, 500, 540, 580]
const LEFT = [140, 112, 84, 56]
const SLOPE = (ROAD - 44) / (RIGHT[RIGHT.length - 1] - TX)

/** One cable from the tower down to the road at x, in a harp (parallel) or a fan (near the top). */
function stay(x: number, i: number, harp: boolean) {
  const right = x > TX
  const y = harp
    ? ROAD - Math.abs(x - TX) * SLOPE
    : right ? 44 + (RIGHT.length - 1 - i) * 5 : 50 + (LEFT.length - 1 - i) * 8
  return `M${TX} ${y}L${x} ${ROAD}`
}

function Name({ x, y, zh, en, fill = INK, anchor = 'middle' }: { x: number; y: number; zh: string; en: string; fill?: string; anchor?: 'middle' | 'start' | 'end' }) {
  return (
    <g fontWeight="800" textAnchor={anchor} fill={fill}>
      <text x={x} y={y} fontSize="13">{zh}</text>
      <text x={x} y={y + 15} fontSize="12">{en}</text>
    </g>
  )
}

export default function CableStayedBridge({ focus }: SceneProps) {
  const still = useReducedMotion() ?? false
  const stayOn = focus === 'stay'
  const deck = focus === 'deck'
  const tower = !stayOn && !deck
  const fade = { duration: still ? 0 : 0.5 }
  // tower: a 9-second story. The tower rises, then the road and cables appear; all reset at the end.
  const rising = tower && !still
  const riseT: Transition = { duration: 9, repeat: Infinity, times: [0, 0.25, 0.92, 1], ease: 'easeOut' }
  const roadIn = rising
    ? { animate: { opacity: [0, 0, 1, 1, 0] }, transition: { duration: 9, repeat: Infinity, times: [0, 0.28, 0.36, 0.92, 1] } as Transition }
    : { animate: { opacity: 1 }, transition: fade }
  // stay: the cables switch from harp to fan and back every 8 seconds.
  const switching = stayOn && !still
  const switchT: Transition = { duration: 8, repeat: Infinity, times: [0, 0.4, 0.5, 0.9, 1], ease: 'easeInOut' }
  // deck: piece i (counted out from the tower) and its cable appear at time t of a 10-second loop.
  const building = deck && !still
  const pieceAt = (i: number) => 0.05 + i * 0.075
  const piece = (i: number) => building
    ? { animate: { opacity: [0, 0, 1, 1, 0] }, transition: { duration: 10, repeat: Infinity, times: [0, pieceAt(i), pieceAt(i) + 0.03, 0.93, 1] } as Transition }
    : { animate: { opacity: 1 }, transition: fade }
  const snap = (i: number) => building
    ? { animate: { pathLength: [0, 0, 1, 1, 1] }, transition: { duration: 10, repeat: Infinity, times: [0, pieceAt(i) + 0.02, pieceAt(i) + 0.05, 0.93, 1] } as Transition }
    : { animate: { pathLength: 1 }, transition: fade }
  const cables = [...RIGHT.map((x, i) => [x, i] as const), ...LEFT.map((x, i) => [x, i] as const)]
  return (
    <svg viewBox="0 0 640 420" className="scene" role="img" aria-label="斜張橋：夕陽下淡水河口的淡江大橋，只有一座高高的白色橋塔，左邊短、右邊長，直直的鋼索從塔拉住路面；鋼索可以排成豎琴式或扇式；蓋橋時路面從塔往兩邊一段段長出去 A cable-stayed bridge: Danjiang Bridge at the mouth of the Tamsui River at sunset, with one tall white tower, a short side and a long side, and straight cables from the tower holding the road; the cables can make a harp or a fan; the road is built out from the tower piece by piece">
      <defs>
        <linearGradient id="csb-sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#F2B88A" />
          <stop offset="1" stopColor="#FBE6CF" />
        </linearGradient>
      </defs>
      <rect width="640" height="420" fill="url(#csb-sky)" />
      <circle cx={530} cy={165} r={22} fill="#F59A4C" />

      {/* The tower; in `tower` it rises out of the river. */}
      <motion.g initial={{ y: 0 }} animate={rising ? { y: [330, 0, 0, 330] } : { y: 0 }} transition={rising ? riseT : fade}>
        <path d={`M${TX - 11} 368L${TX - 6} ${TOP}H${TX + 6}L${TX + 11} 368Z`} fill="#F7F5F0"
          stroke={tower ? HIGHLIGHT : '#B5AC98'} strokeWidth={tower ? 5 : 2} />
      </motion.g>

      {/* The river mouth, in front of the tower's foot. */}
      <rect y={ROAD + 18} width="640" height={374 - ROAD - 18} fill="#5D9BC9" />
      <rect y={ROAD + 18} width="640" height="6" fill="#F59A4C" opacity="0.35" />
      <motion.path d="M0 320q40 -6 80 0t80 0t80 0t80 0t80 0t80 0t80 0t80 0t80 0" fill="none" stroke="#BFE0F5" strokeWidth="3"
        initial={{ x: 0 }} animate={still ? { x: 0 } : { x: [0, -80] }} transition={still ? fade : { duration: 5, repeat: Infinity, ease: 'linear' }} />
      <path d={`M0 ${ROAD + 10}H30L44 374H0Z`} fill="#7DB862" />
      <path d={`M640 ${ROAD + 10}H600L586 374H640Z`} fill="#7DB862" />
      <Name x={410} y={340} zh="淡水河口" en="Tamsui River mouth" fill="#FFFFFF" />

      {/* The cables and the road. */}
      <motion.g initial={{ opacity: 1 }} {...roadIn}>
        <motion.g initial={{ opacity: 1 }} animate={{ opacity: deck ? 0 : 1 }} transition={fade}>
          {cables.map(([x, i]) => (
            <motion.path key={x} fill="none" strokeWidth={stayOn ? 3 : 2} stroke={stayOn ? HIGHLIGHT : STEEL_EDGE}
              initial={{ d: stay(x, i, false) }}
              animate={switching ? { d: [stay(x, i, true), stay(x, i, true), stay(x, i, false), stay(x, i, false), stay(x, i, true)] } : { d: stay(x, i, false) }}
              transition={switching ? switchT : fade} />
          ))}
        </motion.g>
        {/* In `deck` the finished road is hidden, and pieces with their own cables build it. */}
        <motion.rect x={0} y={ROAD} width={640} height={10} fill={STEEL} stroke={STEEL_EDGE} strokeWidth="2"
          initial={{ opacity: 1 }} animate={{ opacity: deck ? 0 : 1 }} transition={fade} />
        {/* Cars drive across in `tower`. */}
        {[0, 1].map((i) => (
          <motion.g key={i} initial={{ x: still ? 120 + i * 260 : -60 }}
            animate={rising ? { x: [-60, 700] } : { x: 120 + i * 260 }}
            transition={rising ? { duration: 6, repeat: Infinity, delay: 3.4 + i * 2.5, ease: 'linear' } : fade}>
            <motion.g initial={{ opacity: 0 }} animate={{ opacity: tower ? 1 : 0 }} transition={fade}>
              <rect x={-16} y={ROAD - 12} width={32} height={10} rx={4} fill={i ? '#3C8DD8' : '#FFFFFF'} stroke={INK} strokeWidth="1" />
              <rect x={-9} y={ROAD - 18} width={16} height={8} rx={3} fill={i ? '#3C8DD8' : '#FFFFFF'} stroke={INK} strokeWidth="1" />
              <circle cx={-9} cy={ROAD - 2} r={3.5} fill={INK} />
              <circle cx={9} cy={ROAD - 2} r={3.5} fill={INK} />
            </motion.g>
          </motion.g>
        ))}
      </motion.g>

      {/* deck: pieces of road and their cables, out from the tower. */}
      <motion.g initial={{ opacity: 0 }} animate={{ opacity: deck ? 1 : 0 }} transition={fade}>
        <rect x={TX - 20} y={ROAD} width={40} height={10} fill={STEEL} stroke={HIGHLIGHT} strokeWidth="3" />
        {RIGHT.map((x, i) => (
          <g key={x}>
            <motion.rect x={x - 20} y={ROAD} width={x === RIGHT[RIGHT.length - 1] ? 60 : 40} height={10} fill={STEEL} stroke={HIGHLIGHT} strokeWidth="3"
              initial={{ opacity: 1 }} {...piece(i)} />
            <motion.path d={stay(x, i, false)} fill="none" stroke={STEEL_EDGE} strokeWidth="2.5"
              initial={{ pathLength: 1 }} {...snap(i)} />
          </g>
        ))}
        {LEFT.map((x, i) => (
          <g key={x}>
            <motion.rect x={i === LEFT.length - 1 ? 0 : x - 14} y={ROAD} width={(i === 0 ? TX - 20 : LEFT[i - 1] - 14) - (i === LEFT.length - 1 ? 0 : x - 14)} height={10} fill={STEEL} stroke={HIGHLIGHT} strokeWidth="3"
              initial={{ opacity: 1 }} {...piece(i)} />
            <motion.path d={stay(x, i, false)} fill="none" stroke={STEEL_EDGE} strokeWidth="2.5"
              initial={{ pathLength: 1 }} {...snap(i)} />
          </g>
        ))}
        <Name x={500} y={ROAD - 40} zh="路面" en="Deck" />
      </motion.g>

      {/* The names. */}
      <Name x={TX + 22} y={TOP + 8} zh="橋塔" en="Tower" anchor="start" />
      <Name x={470} y={46} zh="淡江大橋" en="Danjiang Bridge" />
      <motion.g initial={{ opacity: 0 }} animate={{ opacity: tower ? 1 : 0 }} transition={fade}>
        <motion.g initial={{ opacity: 1 }} animate={rising ? { opacity: [0, 0, 1, 1, 0] } : { opacity: 1 }}
          transition={rising ? { duration: 9, repeat: Infinity, times: [0, 0.22, 0.28, 0.92, 1] } : fade}>
          <path d={`M24 ${TOP}V${ROAD + 18}M16 ${TOP}H32M16 ${ROAD + 18}H32`} stroke={INK} strokeWidth="2.5" />
          <Name x={36} y={TOP + 40} zh="約 211 公尺" en="About 211 m" anchor="start" />
        </motion.g>
      </motion.g>
      {/* stay: which pattern the cables make now. */}
      <motion.g initial={{ opacity: 0 }} animate={{ opacity: stayOn ? 1 : 0 }} transition={fade}>
        <rect x={410} y={88} width={120} height={40} rx={12} fill="#FFF8EE" stroke={HIGHLIGHT} strokeWidth="2.5" />
        <motion.g initial={{ opacity: 0 }} animate={switching ? { opacity: [1, 1, 0, 0, 1] } : { opacity: 0 }}
          transition={switching ? { duration: 8, repeat: Infinity, times: [0, 0.4, 0.44, 0.96, 1] } : fade}>
          <Name x={470} y={104} zh="豎琴式" en="Harp" />
        </motion.g>
        <motion.g initial={{ opacity: 1 }} animate={switching ? { opacity: [0, 0, 1, 1, 0, 0] } : { opacity: 1 }}
          transition={switching ? { duration: 8, repeat: Infinity, times: [0, 0.46, 0.5, 0.9, 0.94, 1] } : fade}>
          <Name x={470} y={104} zh="扇式" en="Fan" />
        </motion.g>
      </motion.g>

      {LABELS[focus] && <Label text={LABELS[focus]} />}
    </svg>
  )
}
