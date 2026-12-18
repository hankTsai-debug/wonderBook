import { motion, useReducedMotion } from 'motion/react'
import Label from '../physics/Label.tsx'
import type { SceneProps } from '../types.ts'

// A child on the left calls a friend on the right. Two cell towers stand between them, each in the
// middle of its own hexagon cell drawn flat on the ground, and a cable runs under the ground from one
// tower to the other. `mic` shows sound arcs going into the phone and a panel: sound → a wavy electric
// line → 0s and 1s. `tower` lights up the child's cell and sends wave arcs from the phone to the near
// tower. `far` sends dots along the underground cable, waves from the far tower to the friend's phone,
// and a "你好！Hi!" bubble. With reduced motion everything stays still at its end position.

const GROUND = 280
const CELL_Y = 322
// Towers stand at the middle of their cells. Their antennas are at TOP.
const TOWER_A = 200
const TOWER_B = 450
const TOP = 150
// Pointy-top hexagons, squashed to look flat on the ground. Neighbouring cells touch at x = 325.
const HEX_R = 144.3
const SQUASH = 0.3
const KID = 115
const FRIEND = 545
const PHONE_A = { x: KID + 20, y: 262 }
const PHONE_B = { x: FRIEND - 20, y: 262 }
const CABLE_Y = 346
const HIGHLIGHT = '#E8A33A'
const LABELS: Record<string, string> = {
  mic: '聲音變成 0 和 1 Your voice becomes 0s and 1s',
  tower: '電波飛到基地台 Radio waves reach the tower',
  far: '一站一站傳給朋友 Tower to tower to your friend',
}

const hex = (cx: number) =>
  [...Array(6)]
    .map((_, k) => {
      const a = ((-90 + 60 * k) * Math.PI) / 180
      return `${(cx + HEX_R * Math.cos(a)).toFixed(1)},${(CELL_Y + HEX_R * SQUASH * Math.sin(a)).toFixed(1)}`
    })
    .join(' ')

// The angle (degrees) and length of the line from one point to another.
const aim = (from: { x: number; y: number }, to: { x: number; y: number }) => ({
  deg: (Math.atan2(to.y - from.y, to.x - from.x) * 180) / Math.PI,
  len: Math.hypot(to.x - from.x, to.y - from.y),
})

function Tower({ x, lit, still }: { x: number; lit: boolean; still: boolean }) {
  return (
    <g>
      <path d={`M${x - 24} ${CELL_Y}L${x - 6} ${TOP + 14}M${x + 24} ${CELL_Y}L${x + 6} ${TOP + 14}`}
        stroke="#5B6573" strokeWidth="5" strokeLinecap="round" />
      <path d={`M${x - 20} ${CELL_Y - 14}L${x + 17} ${CELL_Y - 60}M${x + 20} ${CELL_Y - 14}L${x - 17} ${CELL_Y - 60}M${x - 15} ${CELL_Y - 70}L${x + 12} ${TOP + 70}M${x + 15} ${CELL_Y - 70}L${x - 12} ${TOP + 70}M${x - 17} ${CELL_Y - 60}h34M${x - 12} ${TOP + 70}h24`}
        stroke="#7D8FA6" strokeWidth="2.5" />
      <motion.rect x={x - 14} y={TOP - 4} width={28} height={22} rx={4} initial={false}
        animate={lit && !still ? { fill: ['#33475B', HIGHLIGHT, '#33475B'] } : { fill: lit ? HIGHLIGHT : '#33475B' }}
        transition={lit && !still ? { duration: 1.5, repeat: Infinity } : { duration: still ? 0 : 0.5 }} />
      <path d={`M${x - 18} ${TOP}v14M${x + 18} ${TOP}v14M${x} ${TOP - 4}v-14`} stroke="#33475B" strokeWidth="4" strokeLinecap="round" />
    </g>
  )
}

function Kid({ x, phone, shirt, flip }: { x: number; phone: { x: number; y: number }; shirt: string; flip: boolean }) {
  const s = flip ? -1 : 1
  return (
    <g>
      <path d={`M${x - 8} 312v26M${x + 8} 312v26`} stroke="#33475B" strokeWidth="7" strokeLinecap="round" />
      <rect x={x - 17} y={276} width={34} height={42} rx={12} fill={shirt} />
      <path d={`M${x + s * 12} 284L${phone.x - s * 2} ${phone.y + 12}`} stroke="#E9B48A" strokeWidth="7" strokeLinecap="round" />
      <circle cx={x} cy={256} r={18} fill="#F3C9A1" />
      <path d={`M${x - 18} 252a18 18 0 0 1 36 0q-18 -8 -36 0z`} fill="#4A3426" />
      <circle cx={x + s * 7} cy={254} r={2.5} fill="#33475B" />
      <path d={`M${x + s * 4} 264q${s * 6} 4 ${s * 11} -1`} stroke="#A3324F" strokeWidth="2.5" fill="none" strokeLinecap="round" />
      <rect x={phone.x - 5} y={phone.y - 10} width={10} height={22} rx={3} fill="#22313F" />
      <rect x={phone.x - 3} y={phone.y - 7} width={6} height={14} rx={1.5} fill="#7FB3E6" />
    </g>
  )
}

export default function PhoneCall({ focus }: SceneProps) {
  const still = useReducedMotion() ?? false
  const mic = focus === 'mic'
  const tower = focus === 'tower'
  const far = focus === 'far'
  const fade = { duration: still ? 0 : 0.5 }
  const up = aim(PHONE_A, { x: TOWER_A, y: TOP + 8 })
  const down = aim({ x: TOWER_B, y: TOP + 8 }, PHONE_B)
  // Arcs that travel along a line, one after another; still, they sit spread along it.
  const arcs = (on: boolean, from: { x: number; y: number }, way: { deg: number; len: number }, delay = 0) => (
    <g transform={`translate(${from.x} ${from.y}) rotate(${way.deg})`}>
      {[0, 1, 2].map((i) => (
        <motion.path key={i} d="M0 -12A14 14 0 0 1 0 12" fill="none" stroke={HIGHLIGHT} strokeWidth="5" strokeLinecap="round"
          initial={false}
          animate={on && !still ? { x: [10, way.len - 20], opacity: [0, 1, 1, 0] } : { x: 20 + i * ((way.len - 50) / 2), opacity: on ? 0.9 : 0 }}
          transition={on && !still ? { duration: 1.6, repeat: Infinity, delay: delay + i * 0.53, ease: 'linear' } : fade} />
      ))}
    </g>
  )
  // `far`: dots run down tower A, along the cable and up tower B.
  const cable = `M${TOWER_A} ${CELL_Y}V${CABLE_Y}H${TOWER_B}V${CELL_Y}`
  const run = { cx: [TOWER_A, TOWER_A, TOWER_B, TOWER_B], cy: [CELL_Y, CABLE_Y, CABLE_Y, CELL_Y] }
  const runTimes = [0, 0.12, 0.88, 1]
  return (
    <svg viewBox="0 0 640 420" className="scene" role="img" aria-label="一個小孩用手機打給朋友：兩座基地台各站在地上一格六角形的中間，地下有電纜連著兩座基地台 A child calls a friend on a phone: two cell towers each stand in the middle of a hexagon cell on the ground, with a cable under the ground joining them">
      <rect width="640" height="420" fill="#E0E7EF" />
      <rect y={GROUND} width="640" height={374 - GROUND} fill="#CBD9A8" />
      <rect y={340} width="640" height={34} fill="#B79E7E" />

      {/* Cells: faint hexagons on the ground. The child's cell lights up in `tower`. */}
      {[TOWER_A - 250, TOWER_B + 250, TOWER_B].map((cx) => (
        <polygon key={cx} points={hex(cx)} fill="none" stroke="#7D8FA6" strokeWidth="2" strokeDasharray="6 5" opacity={0.7} />
      ))}
      <motion.polygon points={hex(TOWER_A)} stroke="#7D8FA6" strokeWidth="2" strokeDasharray="6 5" initial={false}
        animate={{ fill: tower ? '#FFE07A' : '#CBD9A8', fillOpacity: tower ? 0.75 : 0, strokeOpacity: tower ? 1 : 0.7 }} transition={fade} />
      <motion.text x={TOWER_A + 60} y={CELL_Y + 8} textAnchor="middle" fontSize="13" fontWeight="800" fill="#33475B"
        initial={false} animate={{ opacity: tower ? 1 : 0 }} transition={fade}>一格 A cell</motion.text>

      {/* The cable under the ground. Dots run along it in `far`. */}
      <motion.path d={cable} fill="none" strokeWidth="6" strokeLinejoin="round" initial={false}
        animate={{ stroke: far ? HIGHLIGHT : '#6D4C2F' }} transition={fade} />
      {[0, 1, 2, 3].map((i) => (
        <motion.circle key={i} r={6} fill="#FFFFFF" stroke="#9A5B00" strokeWidth="2" initial={false}
          animate={far && !still ? { ...run, opacity: 1 } : { cx: TOWER_A + 50 + i * 50, cy: CABLE_Y, opacity: far ? 1 : 0 }}
          transition={far && !still ? { duration: 2.4, times: runTimes, repeat: Infinity, delay: i * 0.6, ease: 'linear' } : fade} />
      ))}
      <motion.text x={(TOWER_A + TOWER_B) / 2} y={CABLE_Y + 22} textAnchor="middle" fontSize="12" fontWeight="800" fill="#FFFFFF"
        initial={false} animate={{ opacity: far ? 1 : 0 }} transition={fade}>地下的電纜 Cable underground</motion.text>

      <Tower x={TOWER_A} lit={tower || far} still={still} />
      <Tower x={TOWER_B} lit={far} still={still} />
      <text x={TOWER_A} y={TOP - 26} textAnchor="middle" fontSize="13" fontWeight="800" fill="#33475B">基地台 Cell tower</text>
      <text x={TOWER_B} y={TOP - 26} textAnchor="middle" fontSize="13" fontWeight="800" fill="#33475B">基地台 Cell tower</text>

      <Kid x={KID} phone={PHONE_A} shirt="#2F6FD6" flip={false} />
      <Kid x={FRIEND} phone={PHONE_B} shirt="#D2342B" flip />
      <text x={KID} y={366} textAnchor="middle" fontSize="13" fontWeight="800" fill="#FFFFFF">你 You</text>
      <text x={FRIEND} y={366} textAnchor="middle" fontSize="13" fontWeight="800" fill="#FFFFFF">朋友 Friend</text>

      {/* Radio waves: phone → near tower in `tower`, far tower → friend's phone in `far`. */}
      {arcs(tower, PHONE_A, up)}
      {arcs(far, { x: TOWER_B, y: TOP + 8 }, down, 1.2)}
      <motion.text x={24} y={206} fontSize="14" fontWeight="800" fill="#9A5B00"
        initial={false} animate={{ opacity: tower ? 1 : 0 }} transition={fade}>電波 Radio waves</motion.text>

      {/* Mic: small sound arcs from the mouth into the phone, and the voice → electricity → numbers panel. */}
      {[0, 1].map((i) => (
        <motion.path key={i} d={`M${KID + 22 + i * 6} ${258 - 6 - i * 3}q${4 + i * 2} ${6 + i * 3} 0 ${12 + i * 6}`}
          fill="none" stroke={HIGHLIGHT} strokeWidth="3" strokeLinecap="round" initial={false}
          animate={mic && !still ? { opacity: [0, 1, 0] } : { opacity: mic ? 1 : 0 }}
          transition={mic && !still ? { duration: 1, repeat: Infinity, delay: i * 0.3 } : fade} />
      ))}
      <motion.circle cx={PHONE_A.x} cy={PHONE_A.y} r={16} fill="none" stroke={HIGHLIGHT} strokeWidth="3" initial={false}
        animate={mic ? { opacity: 1 } : { opacity: 0 }} transition={fade} />
      <motion.g initial={false} animate={{ opacity: mic ? 1 : 0 }} transition={fade}>
        <path d={`M${PHONE_A.x} ${PHONE_A.y - 18}L${PHONE_A.x + 10} 100`} stroke="#7D8FA6" strokeWidth="2" strokeDasharray="4 4" />
        <rect x={20} y={8} width={600} height={92} rx={14} fill="#FFFFFF" stroke="#3F5873" strokeWidth="2.5" />
        <text x={130} y={30} textAnchor="middle" fontSize="13" fontWeight="800" fill="#33475B">麥克風 Microphone</text>
        {/* Sound. */}
        {[10, 20, 30].map((r) => (
          <path key={r} d={`M${70 + r * 0.3} ${58 - r * 0.6}a${r} ${r} 0 0 1 0 ${r * 1.2}`} fill="none" stroke="#5B4BB0" strokeWidth="3" />
        ))}
        <circle cx={66} cy={58} r={5} fill="#5B4BB0" />
        <text x={80} y={90} textAnchor="middle" fontSize="12" fontWeight="800" fill="#33475B">聲音 Sound</text>
        <path d="M120 58h40m-8 -6l8 6l-8 6" stroke="#3F5873" strokeWidth="3" fill="none" strokeLinecap="round" />
        {/* Electricity: a wavy line that draws itself. */}
        <motion.path d="M180 58q12 -22 24 0t24 0t24 0t24 0t24 0" fill="none" stroke={HIGHLIGHT} strokeWidth="4" strokeLinecap="round"
          initial={false} animate={mic && !still ? { pathLength: [0, 1] } : { pathLength: 1 }}
          transition={mic && !still ? { duration: 1.6, repeat: Infinity, repeatDelay: 0.6 } : fade} />
        <text x={240} y={90} textAnchor="middle" fontSize="12" fontWeight="800" fill="#33475B">電 Electricity</text>
        <path d="M320 58h40m-8 -6l8 6l-8 6" stroke="#3F5873" strokeWidth="3" fill="none" strokeLinecap="round" />
        {/* Numbers. */}
        {['0110', '1001', '0111'].map((n, i) => (
          <motion.text key={n} x={382 + i * 74} y={66} fontSize="24" fontWeight="900" fill="#2457C5" fontFamily="monospace"
            initial={false} animate={mic && !still ? { opacity: [0, 0, 1, 1] } : { opacity: 1 }}
            transition={mic && !still ? { duration: 2.2, times: [0, 0.3 + i * 0.15, 0.4 + i * 0.15, 1], repeat: Infinity } : fade}>{n}</motion.text>
        ))}
        <text x={490} y={90} textAnchor="middle" fontSize="12" fontWeight="800" fill="#33475B">數字 Numbers</text>
      </motion.g>

      {/* Far: the friend hears "你好！Hi!". */}
      <motion.g initial={false} animate={{ opacity: far ? 1 : 0 }}
        transition={far && !still ? { duration: 0.5, delay: 1.4 } : fade}>
        <rect x={528} y={176} width={100} height={36} rx={18} fill="#3BC15A" />
        <path d={`M${PHONE_B.x + 8} 212l4 14 10-14z`} fill="#3BC15A" />
        <text x={578} y={200} textAnchor="middle" fontSize="16" fontWeight="900" fill="#FFFFFF">你好！Hi!</text>
      </motion.g>

      {LABELS[focus] && <Label text={LABELS[focus]} />}
    </svg>
  )
}
