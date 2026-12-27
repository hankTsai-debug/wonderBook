import { motion, useReducedMotion, type Transition } from 'motion/react'
import Label from '../../physics/Label.tsx'
import type { SceneProps } from '../../types.ts'

// Bridges that open to let ships through, in a harbour.
// `bascule`: Tower Bridge in London. Its two road halves tip up to 82 degrees while a counterweight swings
// down inside each pier; a tall ship comes through towards us; then the road halves come down again.
// The two road halves glow.
// `swing`: the Great Harbour Bridge in Kaohsiung, seen from above. Its white deck turns aside on a
// pivot pier near the middle of the bridge (both ends rest on the banks when it is closed), so when it
// is open the deck lies along the harbour and the small boat passes beside it. A clock shows about
// three minutes, and the deck turns back.
// The deck glows.
// `lift`: a lift bridge with a tower at each end. The whole deck rises straight up like an elevator
// while the counterweights in the towers go down; a ship passes under it. The deck glows.
// On the deeper fact (大 only), a split picture: on the left a very tall fixed bridge, with tall piers,
// long ramps and a tall pile of coins; on the right a low bridge that opens for the ship, with a small
// pile of coins. The low bridge's road halves glow.
// Every loop has a real `initial` value, so it starts. With reduced motion the bridges stand open.

const LABELS: Record<string, string> = {
  bascule: '倫敦塔橋的路面翹起來 Tower Bridge tips up its road',
  swing: '大港橋轉開讓船過 Great Harbour Bridge swings aside',
  lift: '整段路面直直升高 The whole deck lifts straight up',
}
const DEEPER_LABEL = '會打開的橋比較省錢 Opening bridges cost less'
const DEEPER_ARIA = '兩座橋比一比：左邊是很高的固定橋，要很高的橋墩和很長的引道，旁邊的錢幣堆得很高；右邊是會打開的低橋，路面翹起來讓船過，錢幣只有一小堆 Two bridges side by side: on the left a very tall fixed bridge, with tall piers, long ramps and a tall pile of coins; on the right a low bridge that opens its road for the ship, with only a small pile of coins'
const HIGHLIGHT = '#E8A33A'
const INK = '#33475B'
const STEEL = '#9AA7B8'
const STEEL_EDGE = '#6B7785'
const ROAD = 236
const WATER = 250
const CYCLE = 10

function Name({ x, y, zh, en, fill = INK, anchor = 'middle' }: { x: number; y: number; zh: string; en: string; fill?: string; anchor?: 'middle' | 'start' | 'end' }) {
  return (
    <g fontWeight="800" textAnchor={anchor} fill={fill}>
      <text x={x} y={y} fontSize="13">{zh}</text>
      <text x={x} y={y + 15} fontSize="12">{en}</text>
    </g>
  )
}

/** A ship seen from the front, standing on (0, 0). */
function Ship() {
  return (
    <g>
      <path d="M0 -40V-124" stroke={INK} strokeWidth="3" />
      <path d="M0 -122L22 -114L0 -106Z" fill="#D2694F" />
      <path d="M-30 -86H30M-22 -64H22" stroke={INK} strokeWidth="2.5" />
      <rect x={-18} y={-42} width={36} height={20} rx={3} fill="#FFFFFF" stroke={INK} strokeWidth="1.5" />
      <path d="M-34 -22H34L24 0H-24Z" fill="#3F5873" />
    </g>
  )
}

/** The ship comes towards us through the opening between times a and b of the loop. */
function Coming({ on, still, a, b }: { on: boolean; still: boolean; a: number; b: number }) {
  const moving = on && !still
  const t: Transition = { duration: CYCLE, repeat: Infinity, times: [0, a, b, b + 0.04, 1], ease: 'easeIn' }
  return (
    <motion.g initial={{ y: still ? 330 : 270, opacity: 0 }}
      animate={moving ? { y: [270, 270, 340, 340, 270], opacity: [0, 1, 1, 0, 0] } : { y: 330, opacity: on ? 1 : 0 }}
      transition={moving ? t : { duration: still ? 0 : 0.5 }}>
      <g transform="translate(320 0)">
        <motion.g initial={{ scale: still ? 1 : 0.45 }} animate={moving ? { scale: [0.45, 0.45, 1.05, 1.05, 0.45] } : { scale: 1 }}
          transition={moving ? t : { duration: still ? 0 : 0.5 }}>
          <Ship />
        </motion.g>
      </g>
    </motion.g>
  )
}

/** A pile of n coins standing on (x, y). */
function Coins({ x, y, n }: { x: number; y: number; n: number }) {
  return (
    <g>
      {Array.from({ length: n }, (_, i) => (
        <g key={i}>
          <rect x={x - 16} y={y - 9 * (i + 1)} width={32} height={6} fill="#E0A82E" />
          <ellipse cx={x} cy={y - 9 * (i + 1)} rx={16} ry={4} fill="#F6CD5A" stroke="#B9851B" strokeWidth="1.2" />
        </g>
      ))}
    </g>
  )
}

/** The deeper fact: a tall fixed bridge costs more than a low bridge that opens. */
function Cost({ still }: { still: boolean }) {
  const fade = { duration: still ? 0 : 0.5 }
  const water = 280
  const low = 262
  const tall = 110
  // The low bridge opens, waits for the ship, and closes, like the others; with reduced motion it stands open.
  const leaf = (open: number) => still
    ? { animate: { rotate: open }, transition: fade as Transition }
    : { animate: { rotate: [0, 0, open, open, 0, 0] }, transition: { duration: CYCLE, repeat: Infinity, times: [0, 0.05, 0.25, 0.75, 0.92, 1], ease: 'easeInOut' } as Transition }
  return (
    <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={fade}>
      <rect width="640" height="420" fill="#E0E7EF" />
      <rect y={water} width="640" height={374 - water} fill="#6FA8C8" />

      {/* Left: a tall fixed bridge, high enough for the ship, with tall piers and long ramps. */}
      <path d={`M0 ${water - 6}H30V374H0ZM290 ${water - 6}H316V374H290Z`} fill="#8CCB6A" />
      <g transform={`translate(166 ${water + 56}) scale(0.9)`}><Ship /></g>
      {[110, 222].map((x) => <rect key={x} x={x - 7} y={tall + 8} width={14} height={374 - tall - 8} fill="#B9B3A8" />)}
      {[[66, 168], [52, 208], [38, 246], [266, 168], [280, 208], [294, 246]].map(([x, y]) => (
        <rect key={`${x}`} x={x - 3} y={y} width={6} height={water - 6 - y} fill="#B9B3A8" />
      ))}
      <path d={`M24 ${water - 6}L96 ${tall}H236L308 ${water - 6}`} fill="none" stroke={STEEL} strokeWidth="9" strokeLinejoin="round" />
      <Coins x={40} y={176} n={10} />
      <Name x={40} y={66} zh="比較貴" en="Costs more" />
      <Name x={176} y={24} zh="很高的固定橋" en="A tall fixed bridge" />
      <Name x={180} y={62} zh="高橋墩、長引道" en="Tall piers, long ramps" fill="#5B6B7A" />

      <path d="M320 10V374" stroke={INK} strokeWidth="2.5" strokeDasharray="8 6" />

      {/* Right: a low bridge that opens for the ship. */}
      <path d={`M324 ${low + 8}H400V374H324ZM560 ${low + 8}H640V374H560Z`} fill="#8CCB6A" />
      <g transform="translate(160 0)"><Coming on still={still} a={0.27} b={0.7} /></g>
      <rect x={324} y={low} width={76} height={10} fill={STEEL} stroke={STEEL_EDGE} strokeWidth="2" />
      <rect x={560} y={low} width={80} height={10} fill={STEEL} stroke={STEEL_EDGE} strokeWidth="2" />
      {([[400, 1, -82], [560, -1, 82]] as const).map(([px, d, open]) => (
        <g key={px} transform={`translate(${px} ${low + 5})`}>
          <motion.g initial={{ rotate: still ? open : 0 }} {...leaf(open)}>
            <rect x={-84} y={-34} width={168} height={68} fill="transparent" />
            <rect x={d > 0 ? 0 : -80} y={-5} width={80} height={10} fill={STEEL} stroke={HIGHLIGHT} strokeWidth="4" />
          </motion.g>
        </g>
      ))}
      <Coins x={606} y={low} n={3} />
      <Name x={606} y={198} zh="比較省錢" en="Costs less" />
      <Name x={480} y={24} zh="會打開的低橋" en="A low bridge that opens" />
    </motion.g>
  )
}

export default function MovableBridge({ focus, deeper = false }: SceneProps) {
  const still = useReducedMotion() ?? false
  const swing = focus === 'swing'
  const lift = focus === 'lift'
  const bascule = !swing && !lift
  const label = deeper ? DEEPER_LABEL : LABELS[focus]
  const fade = { duration: still ? 0 : 0.5 }
  // Each bridge opens, stays open while the ship passes, and closes, in a 10-second loop.
  const openT: Transition = { duration: CYCLE, repeat: Infinity, times: [0, 0.05, 0.25, 0.75, 0.92, 1], ease: 'easeInOut' }
  // The values one moving part takes; with reduced motion it stands open.
  const opening = (on: boolean, shut: number, open: number) => on && !still
    ? { animate: [shut, shut, open, open, shut, shut], transition: openT }
    : { animate: [still ? open : shut], transition: fade as Transition }
  const leafL = opening(bascule, 0, -82)
  const leafR = opening(bascule, 0, 82)
  const turn = opening(swing, 0, -90)
  const rise = opening(lift, 0, -110)
  const sink = opening(lift, 0, 110)
  return (
    <svg viewBox="0 0 640 420" className="scene" role="img" aria-label={deeper ? DEEPER_ARIA : "會打開的橋：倫敦塔橋的兩片路面翹起來，橋墩裡的配重往下擺，大船開過去；從上面看高雄的大港橋，白色橋面轉開，小船開過；升降橋兩頭有塔，整段路面直直升高，配重往下降，船從下面開過 Bridges that open: Tower Bridge's two road halves tip up while counterweights swing down inside the piers, and a ship passes; Kaohsiung's Great Harbour Bridge seen from above, its white deck turning aside for a small boat; a lift bridge with a tower at each end, its whole deck rising straight up while counterweights go down, and a ship passing under"}>
      <rect width="640" height="420" fill="#E0E7EF" />

      {/* bascule: Tower Bridge. */}
      <motion.g initial={{ opacity: 0 }} animate={{ opacity: bascule ? 1 : 0 }} transition={fade}>
        <circle cx={584} cy={50} r={22} fill="#F6D06B" />
        <rect y={WATER} width="640" height={374 - WATER} fill="#6FA8C8" />
        <Coming on={bascule} still={still} a={0.27} b={0.7} />
        {/* The piers, with a dark chamber where the counterweight swings. */}
        {[220, 420].map((x) => (
          <g key={x}>
            <rect x={x - 32} y={ROAD + 8} width={64} height={374 - ROAD - 8} fill="#B9B3A8" />
            <rect x={x - 24} y={ROAD + 8} width={48} height={50} fill="#6E6A63" />
          </g>
        ))}
        {/* The two road halves. Each turns on a pivot at the tower; its counterweight is inside. */}
        {([[236, 1, leafL], [404, -1, leafR]] as const).map(([px, d, m]) => {
          return (
            <g key={px} transform={`translate(${px} ${ROAD + 5})`}>
              <motion.g initial={{ rotate: m.animate[0] }} animate={{ rotate: m.animate }} transition={m.transition}>
                <rect x={-84} y={-34} width={168} height={68} fill="transparent" />
                <rect x={d > 0 ? 0 : -84} y={-5} width={84} height={10} fill={STEEL}
                  stroke={bascule ? HIGHLIGHT : STEEL_EDGE} strokeWidth={bascule ? 4 : 2} />
                <rect x={d > 0 ? -36 : 10} y={0} width={26} height={12} rx={2} fill="#4A4640" stroke="#2E2B27" strokeWidth="1.5" />
              </motion.g>
            </g>
          )
        })}
        {/* The towers and the high walkways. */}
        {[220, 420].map((x) => (
          <g key={x}>
            <rect x={x - 22} y={70} width={44} height={ROAD - 66} fill="#D8CDB4" stroke="#A89A7C" strokeWidth="2" />
            <path d={`M${x - 24} 72L${x} 34L${x + 24} 72Z`} fill="#5B7FA6" />
            {[96, 140, 184].map((y) => <rect key={y} x={x - 6} y={y} width={12} height={20} rx={6} fill="#8C8270" />)}
          </g>
        ))}
        <rect x={242} y={84} width={156} height={7} fill="#5B7FA6" />
        <rect x={242} y={98} width={156} height={7} fill="#5B7FA6" />
        <rect x={0} y={ROAD} width={198} height={10} fill={STEEL} stroke={STEEL_EDGE} strokeWidth="2" />
        <rect x={442} y={ROAD} width={198} height={10} fill={STEEL} stroke={STEEL_EDGE} strokeWidth="2" />
        <motion.g initial={{ opacity: still ? 1 : 0 }}
          animate={bascule && !still ? { opacity: [0, 0, 1, 1, 0, 0] } : { opacity: bascule ? 1 : 0 }}
          transition={bascule && !still ? openT : fade}>
          <path d={`M288 ${ROAD + 5}A50 50 0 0 0 245 ${ROAD - 45}`} fill="none" stroke={HIGHLIGHT} strokeWidth="2.5" strokeDasharray="4 4" />
          <text x={266} y={ROAD - 14} fontSize="15" fontWeight="900" fill={INK}>82°</text>
        </motion.g>
        <Name x={320} y={40} zh="倫敦塔橋" en="Tower Bridge" />
        <Name x={184} y={300} zh="配重" en="Counterweight" anchor="end" fill="#FFFFFF" />
      </motion.g>

      {/* swing: the Great Harbour Bridge, seen from above. */}
      <motion.g initial={{ opacity: 0 }} animate={{ opacity: swing ? 1 : 0 }} transition={fade}>
        <rect width="640" height={112} fill="#C9D6C0" />
        <rect y={112} width="640" height={212} fill="#5D9BC9" />
        <rect y={324} width="640" height={50} fill="#C9D6C0" />
        <path d="M0 112H640M0 324H640" stroke="#8E9A88" strokeWidth="4" />
        {/* A small boat sails along the harbour while the deck is open. */}
        <motion.g initial={{ x: still ? 0 : -560, opacity: 1 }}
          animate={swing && !still ? { x: [-560, -560, 420, 420] } : { x: 0 }}
          transition={swing && !still ? { duration: CYCLE, repeat: Infinity, times: [0, 0.28, 0.72, 1], ease: 'linear' } : fade}>
          <g transform="translate(200 288)">
            <path d="M-34 -10H18Q38 0 18 10H-34Z" fill="#FFFFFF" stroke={INK} strokeWidth="2" />
            <rect x={-20} y={-5} width={22} height={10} rx={2} fill="#D2694F" />
            <path d="M-50 -6H-38M-54 6H-40" stroke="#BFE0F5" strokeWidth="3" strokeLinecap="round" />
          </g>
        </motion.g>
        {/* The deck turns on a pivot pier in the middle of the bridge; closed, each end rests on a bank. */}
        <g transform="translate(300 218)">
          <motion.g initial={{ rotate: turn.animate[0] }} animate={{ rotate: turn.animate }} transition={turn.transition}>
            <rect x={-12} y={-122} width={24} height={244} fill="transparent" />
            <rect x={-10} y={-118} width={20} height={236} rx={4} fill="#FFFFFF"
              stroke={swing ? HIGHLIGHT : STEEL_EDGE} strokeWidth={swing ? 4 : 2} />
            <path d="M0 -110V110" stroke="#D5DCE4" strokeWidth="2" strokeDasharray="8 6" />
          </motion.g>
        </g>
        <circle cx={300} cy={218} r={13} fill="#FFFFFF" stroke={INK} strokeWidth="2.5" />
        <circle cx={300} cy={218} r={4} fill={INK} />
        {/* The clock: about three minutes to turn. */}
        <circle cx={500} cy={56} r={24} fill="#FFFFFF" stroke={INK} strokeWidth="2.5" />
        <motion.path d="M500 56V38" stroke="#D2694F" strokeWidth="3" strokeLinecap="round"
          initial={{ rotate: 0 }} animate={swing && !still ? { rotate: [0, 0, 360, 360, 720, 720] } : { rotate: 0 }}
          transition={swing && !still ? openT : fade} style={{ originX: 0.5, originY: 1 }} />
        <Name x={534} y={52} zh="約 3 分鐘" en="About 3 min" anchor="start" />
        <Name x={24} y={40} zh="高雄 大港橋" en="Great Harbour Bridge" anchor="start" />
        <Name x={24} y={76} zh="從上面看" en="Seen from above" anchor="start" fill="#5B6B5A" />
        <Name x={560} y={150} zh="高雄港" en="Kaohsiung Port" fill="#FFFFFF" />
      </motion.g>

      {/* lift: a lift bridge with two towers. */}
      <motion.g initial={{ opacity: 0 }} animate={{ opacity: lift ? 1 : 0 }} transition={fade}>
        <circle cx={584} cy={50} r={22} fill="#F6D06B" />
        <rect y={WATER} width="640" height={374 - WATER} fill="#6FA8C8" />
        <Coming on={lift} still={still} a={0.3} b={0.7} />
        {[175, 465].map((x) => (
          <g key={x}>
            <rect x={x - 22} y={ROAD + 8} width={44} height={374 - ROAD - 8} fill="#B9B3A8" />
            {/* The tower: an open steel frame, so the counterweight shows inside. */}
            <rect x={x - 15} y={60} width={30} height={ROAD - 60} fill="none" stroke="#7D8FA6" strokeWidth="5" />
            {[90, 130, 170, 210].map((y) => <path key={y} d={`M${x - 15} ${y}L${x + 15} ${y + 30}`} stroke="#A9B5C4" strokeWidth="2" />)}
            <circle cx={x} cy={58} r={11} fill="#5B7FA6" stroke={INK} strokeWidth="2" />
          </g>
        ))}
        {/* The counterweights go down as the deck goes up; the cables follow. */}
        {[175, 465].map((x) => {
          const inner = x < 320 ? x + 10 : x - 10
          const outer = x < 320 ? x - 6 : x + 6
          return (
            <g key={x}>
              <motion.line x1={inner} y1={58} x2={inner} initial={{ y2: ROAD + rise.animate[0] }}
                animate={{ y2: rise.animate.map((v) => ROAD + v) }}
                transition={rise.transition} stroke={INK} strokeWidth="2" />
              <motion.line x1={outer} y1={58} x2={outer} initial={{ y2: 90 + sink.animate[0] }}
                animate={{ y2: sink.animate.map((v) => 90 + v) }}
                transition={sink.transition} stroke={INK} strokeWidth="2" />
              <motion.rect x={outer - 10} width={20} height={26} rx={2} fill="#4A4640"
                initial={{ y: 90 + sink.animate[0] }}
                animate={{ y: sink.animate.map((v) => 90 + v) }}
                transition={sink.transition} />
            </g>
          )
        })}
        <motion.g initial={{ y: rise.animate[0] }} animate={{ y: rise.animate }} transition={rise.transition}>
          <rect x={190} y={ROAD} width={260} height={12} fill={STEEL} stroke={lift ? HIGHLIGHT : STEEL_EDGE} strokeWidth={lift ? 4 : 2} />
        </motion.g>
        <rect x={0} y={ROAD} width={153} height={10} fill={STEEL} stroke={STEEL_EDGE} strokeWidth="2" />
        <rect x={487} y={ROAD} width={153} height={10} fill={STEEL} stroke={STEEL_EDGE} strokeWidth="2" />
        <Name x={320} y={34} zh="升降橋" en="Lift bridge" />
        <Name x={140} y={120} zh="配重" en="Counterweight" anchor="end" />
      </motion.g>

      {deeper && <Cost still={still} />}

      {label && <Label text={label} />}
    </svg>
  )
}
