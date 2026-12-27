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
// On the deeper fact (大 only) the picture cuts to the Kaoping River Cable-Stayed Bridge: an A-shaped
// tower (it glows) with a height bar "about 183 m", and its longest span of 330 m over the river.
// With reduced motion, `stay` shows the fan on the bridge and a small harp beside it, so both show.
// Every loop has a real `initial` value, so it starts. With reduced motion nothing moves.

const LABELS: Record<string, string> = {
  tower: '淡江大橋只有一座塔 Danjiang Bridge has one tower',
  stay: '鋼索像豎琴或扇子 Cables like a harp or a fan',
  deck: '路面一段一段長出去 The deck grows piece by piece',
}
const DEEPER_LABEL = '高屏溪斜張橋 A 字塔 Kaoping’s A-shaped tower'
const DEEPER_ARIA = '高屏溪斜張橋：國道3號的斜張橋，1999年通車，橋塔像字母A，大約183公尺高，最長的一跨330公尺跨過高屏溪 The Kaoping River Cable-Stayed Bridge on National Freeway 3, opened in 1999: its tower is shaped like the letter A, about 183 m tall, and its longest span of 330 m crosses the Kaoping River'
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

/** The deeper fact: the Kaoping River bridge, with its A-shaped tower and its 330 m span. */
function Kaoping({ still }: { still: boolean }) {
  const fade = { duration: still ? 0 : 0.5 }
  const ax = 200
  const apex = 70
  const road = 262
  const foot = 356
  // The two legs of the A meet at the top; at height y they are this far from the middle.
  const half = (y: number) => ((y - apex) / (foot - apex)) * 42
  const right = [262, 304, 346, 388, 430, 472, 514, 556, 598]
  const left = [56, 92, 128, 164]
  return (
    <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={fade}>
      <rect width="640" height="420" fill="#D6E8F5" />
      <circle cx={584} cy={150} r={20} fill="#F6D06B" />
      <rect y={road + 18} width="640" height={374 - road - 18} fill="#6FA8C8" />
      <motion.path d="M0 340q40 -6 80 0t80 0t80 0t80 0t80 0t80 0t80 0t80 0t80 0" fill="none" stroke="#BFE0F5" strokeWidth="3"
        initial={{ x: 0 }} animate={still ? { x: 0 } : { x: [0, -80] }} transition={still ? fade : { duration: 5, repeat: Infinity, ease: 'linear' }} />
      <path d={`M0 ${road + 10}H34L46 374H0Z`} fill="#7DB862" />
      <path d={`M640 ${road + 10}H612L600 374H640Z`} fill="#7DB862" />
      {/* The far pier at the end of the long span. */}
      <rect x={592} y={road + 8} width={16} height={374 - road - 8} fill="#B9B3A8" />
      {/* The cables, all from near the top of the A. */}
      {right.map((x, i) => <path key={x} d={`M${ax} ${apex + 6 + (right.length - 1 - i) * 4}L${x} ${road}`} stroke="#6B7785" strokeWidth="2" />)}
      {left.map((x, i) => <path key={x} d={`M${ax} ${apex + 6 + i * 6}L${x} ${road}`} stroke="#6B7785" strokeWidth="2" />)}
      {/* The longest span, marked under the road, behind the tower's legs. */}
      <path d={`M${ax} ${road + 36}H600M${ax} ${road + 30}V${road + 42}M600 ${road + 30}V${road + 42}`} stroke="#FFFFFF" strokeWidth="2.5" />
      {/* The A-shaped tower: two legs that meet at the top, and a cross beam under the road. */}
      <path d={`M${ax - half(foot) - 7} ${foot}L${ax - 5} ${apex}H${ax + 5}L${ax + half(foot) + 7} ${foot}H${ax + half(foot) - 7}L${ax} ${apex + 22}L${ax - half(foot) + 7} ${foot}Z`}
        fill="#F2EFE8" stroke={HIGHLIGHT} strokeWidth="4" strokeLinejoin="round" />
      <rect x={ax - half(road + 22) - 4} y={road + 18} width={2 * half(road + 22) + 8} height={8} fill="#E3DACA" stroke="#B5AC98" strokeWidth="1.5" />
      <rect x={0} y={road} width={640} height={10} fill={STEEL} stroke={STEEL_EDGE} strokeWidth="2" />
      {/* Cars drive across. */}
      {[0, 1].map((i) => (
        <motion.g key={i} initial={{ x: still ? 330 + i * 160 : -60 }}
          animate={still ? { x: 330 + i * 160 } : { x: [-60, 700] }}
          transition={still ? fade : { duration: 7, repeat: Infinity, delay: i * 3.5, ease: 'linear' }}>
          <rect x={-16} y={road - 12} width={32} height={10} rx={4} fill={i ? '#F2B632' : '#FFFFFF'} stroke={INK} strokeWidth="1" />
          <rect x={-9} y={road - 18} width={16} height={8} rx={3} fill={i ? '#F2B632' : '#FFFFFF'} stroke={INK} strokeWidth="1" />
          <circle cx={-9} cy={road - 2} r={3.5} fill={INK} />
          <circle cx={9} cy={road - 2} r={3.5} fill={INK} />
        </motion.g>
      ))}
      {/* The height bar beside the tower. */}
      <path d={`M24 ${apex}V${road + 18}M16 ${apex}H32M16 ${road + 18}H32`} stroke={INK} strokeWidth="2.5" />
      <Name x={36} y={apex + 40} zh="約 183 公尺" en="About 183 m" anchor="start" />
      <Name x={ax + 30} y={apex - 2} zh="A 字形橋塔" en="A-shaped tower" anchor="start" />
      <Name x={400} y={road + 58} zh="最長一跨 330 公尺" en="Longest span 330 m" fill="#FFFFFF" />
      <Name x={470} y={34} zh="高屏溪斜張橋" en="Kaoping River Bridge" />
      <Name x={470} y={70} zh="國道 3 號・1999 年通車" en="Freeway 3, opened 1999" fill="#5B6B7A" />
    </motion.g>
  )
}

export default function CableStayedBridge({ focus, deeper = false }: SceneProps) {
  const still = useReducedMotion() ?? false
  const label = deeper ? DEEPER_LABEL : LABELS[focus]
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
    <svg viewBox="0 0 640 420" className="scene" role="img" aria-label={deeper ? DEEPER_ARIA : "斜張橋：夕陽下淡水河口的淡江大橋，只有一座高高的白色橋塔，左邊短、右邊長，直直的鋼索從塔拉住路面；鋼索可以排成豎琴式或扇式；蓋橋時路面從塔往兩邊一段段長出去 A cable-stayed bridge: Danjiang Bridge at the mouth of the Tamsui River at sunset, with one tall white tower, a short side and a long side, and straight cables from the tower holding the road; the cables can make a harp or a fan; the road is built out from the tower piece by piece"}>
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
      {/* stay, with reduced motion: the bridge shows the fan, and this small picture shows the harp. */}
      {stayOn && still && (
        <g>
          <rect x={12} y={14} width={116} height={110} rx={12} fill="#FFF8EE" stroke={HIGHLIGHT} strokeWidth="2.5" />
          <rect x={34} y={26} width={6} height={64} fill="#F7F5F0" stroke="#B5AC98" strokeWidth="1.5" />
          <rect x={22} y={88} width={96} height={5} fill={STEEL} stroke={STEEL_EDGE} strokeWidth="1" />
          {[32, 44, 56, 68].map((y) => <path key={y} d={`M40 ${y}L${40 + (88 - y) * 1.25} 88`} stroke={HIGHLIGHT} strokeWidth="2" />)}
          <Name x={70} y={106} zh="豎琴式" en="Harp" />
        </g>
      )}

      {deeper && <Kaoping still={still} />}

      {label && <Label text={label} />}
    </svg>
  )
}
