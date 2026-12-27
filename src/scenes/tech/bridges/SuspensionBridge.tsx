import { useEffect } from 'react'
import { animate, motion, useMotionValue, useReducedMotion, useTransform, type Transition } from 'motion/react'
import Label from '../../physics/Label.tsx'
import type { SceneProps } from '../../types.ts'

// A suspension bridge over a bay: two towers, a main cable that sags between them, and the road
// hanging from thin hangers. Each end of the main cable goes down into a concrete block on the shore.
// `cable`: the main cable glows; a bubble zooms into it, and the solid cable splits into many thin
// wires while a counter runs up to 27,572 (the Golden Gate Bridge).
// `anchorage`: the two concrete blocks glow; blue pulses run down the hangers (the road pulls on the
// cable) and orange arrows press down on the tower tops.
// `tower`: Bitan Suspension Bridge over the Xindian River: two towers, a light walkway, and people
// walking across, no cars. The towers glow.
// Every loop has a real `initial` value, so it starts. With reduced motion nothing moves.

const LABELS: Record<string, string> = {
  cable: '一條主纜有 27,572 條鋼絲 One cable: 27,572 wires',
  anchorage: '主纜兩頭固定在錨碇 Cable ends sit in anchorages',
  tower: '碧潭吊橋有兩座橋塔 Bitan Bridge has two towers',
}
const HIGHLIGHT = '#E8A33A'
const PUSH = '#D2694F'
const PULL = '#3C8DD8'
const INK = '#33475B'
const STEEL_EDGE = '#6B7785'
const ROAD = 236
const TOWERS = [190, 450]
const TOP = 76
const SAG = 324 // the control point of the cable between the towers; its lowest point is at y 200
const ANCHOR_L = [46, 270] as const
const ANCHOR_R = [594, 270] as const
const WIRES = 27572

/** The height of the main cable at x, between the two towers. */
function cableY(x: number) {
  const t = (x - TOWERS[0]) / (TOWERS[1] - TOWERS[0])
  return (1 - t) * (1 - t) * TOP + 2 * (1 - t) * t * SAG + t * t * TOP
}

/** Points on a small hex grid inside a circle: the thin wires seen end-on. */
const DOTS = (() => {
  const out: [number, number][] = []
  for (let row = -8; row <= 8; row++) {
    for (let col = -9; col <= 9; col++) {
      const x = col * 5.2 + (row % 2 ? 2.6 : 0)
      const y = row * 4.6
      if (x * x + y * y <= 40 * 40) out.push([x, y])
    }
  }
  return out
})()

function Name({ x, y, zh, en, fill = INK, anchor = 'middle' }: { x: number; y: number; zh: string; en: string; fill?: string; anchor?: 'middle' | 'start' | 'end' }) {
  return (
    <g fontWeight="800" textAnchor={anchor} fill={fill}>
      <text x={x} y={y} fontSize="13">{zh}</text>
      <text x={x} y={y + 15} fontSize="12">{en}</text>
    </g>
  )
}

// A short arrow head at (x, y), pointing at angle a in degrees.
function Head({ x, y, a, color }: { x: number; y: number; a: number; color: string }) {
  return <path d="M-8 -6L0 0L-8 6" transform={`translate(${x} ${y}) rotate(${a})`} fill="none" stroke={color} strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" />
}

function Walker({ color }: { color: string }) {
  return (
    <g>
      <circle cx={0} cy={-19} r={3.5} fill={INK} />
      <path d="M0 -15V-6M0 -6L-3 0M0 -6L3 0M0 -12L-3 -8M0 -12L3 -8" stroke={color} strokeWidth="2.5" strokeLinecap="round" />
    </g>
  )
}

export default function SuspensionBridge({ focus }: SceneProps) {
  const still = useReducedMotion() ?? false
  const tower = focus === 'tower'
  const anchorage = focus === 'anchorage'
  const cable = !tower && !anchorage
  const fade = { duration: still ? 0 : 0.5 }
  const loop = (duration: number, delay = 0): Transition => ({ duration, delay, repeat: Infinity, ease: 'easeInOut' })
  // cable: the counter runs up to 27,572 every 5 seconds, while the cable splits into wires.
  const count = useMotionValue(still ? WIRES : 0)
  const shown = useTransform(count, (v) => Math.round(v).toLocaleString('en-US'))
  useEffect(() => {
    if (!cable || still) {
      count.set(WIRES)
      return
    }
    const run = animate(count, [0, WIRES], { duration: 3, repeat: Infinity, repeatDelay: 2, ease: 'easeOut' })
    return () => run.stop()
  }, [cable, still, count])
  const split = cable && !still
  const splitT: Transition = { duration: 5, repeat: Infinity, times: [0, 0.1, 0.25, 0.9, 1] }
  const hangers = [220, 250, 280, 310, 340, 370, 400, 430]
  return (
    <svg viewBox="0 0 640 420" className="scene" role="img" aria-label="吊橋：海灣上兩座高塔，主纜跨過塔頂、在中間垂下來，路面用細鋼索吊在主纜下；主纜兩頭鑽進岸上的混凝土錨碇；一條主纜裡有很多細鋼絲；還有新店溪上的碧潭吊橋，有兩座橋塔，只有行人在走 A suspension bridge: two towers over a bay, a main cable over the tower tops that sags between them, and the road hanging from thin cables; both ends of the main cable go into concrete anchorages on the shore; one main cable holds many thin wires; and Bitan Suspension Bridge over the Xindian River, with two towers and only people walking">
      <rect width="640" height="420" fill="#E0E7EF" />
      <circle cx={584} cy={44} r={22} fill="#F6D06B" />

      {/* The bay and the big suspension bridge. */}
      <motion.g initial={{ opacity: 0 }} animate={{ opacity: tower ? 0 : 1 }} transition={fade}>
        <rect y={262} width="640" height={112} fill="#6FB6E6" />
        <motion.path d="M80 300q40 -6 80 0t80 0t80 0t80 0t80 0t80 0t80 0" fill="none" stroke="#BFE6FF" strokeWidth="3"
          initial={{ x: 0 }} animate={still ? { x: 0 } : { x: [0, -80] }} transition={still ? fade : { duration: 4, repeat: Infinity, ease: 'linear' }} />
        <path d={`M0 ${ROAD + 12}H104L124 374H0Z`} fill="#8CCB6A" />
        <path d={`M640 ${ROAD + 12}H536L516 374H640Z`} fill="#8CCB6A" />
        <path d={`M0 ${ROAD + 20}H100L118 374H0Z`} fill="#B08A64" opacity="0.5" />
        <path d={`M640 ${ROAD + 20}H540L522 374H640Z`} fill="#B08A64" opacity="0.5" />

        {/* The towers. */}
        {TOWERS.map((x) => (
          <g key={x}>
            <rect x={x - 8} y={TOP - 6} width={16} height={374 - TOP + 6} fill="#D2694F" />
            <rect x={x - 12} y={TOP - 8} width={24} height={8} fill="#A9503B" />
          </g>
        ))}
        {/* The hangers, with pulses in `anchorage`. */}
        {hangers.map((x, i) => {
          const y = cableY(x)
          return (
            <g key={x}>
              <path d={`M${x} ${y}V${ROAD}`} stroke={STEEL_EDGE} strokeWidth="2" />
              <motion.circle cx={x} r={3.5} fill={PULL}
                initial={{ cy: y, opacity: 0 }}
                animate={anchorage && !still ? { cy: [y, ROAD], opacity: [0, 1, 0] } : { cy: (ROAD + y) / 2, opacity: anchorage ? 1 : 0 }}
                transition={anchorage && !still ? loop(1.4, i * 0.12) : fade} />
            </g>
          )
        })}
        {([[ANCHOR_L, 110, 150], [ANCHOR_R, 530, 490]] as const).map(([[ax, ay], h1, h2]) => [h1, h2].map((x) => {
          const t = (x - ax) / ((x < 320 ? TOWERS[0] : TOWERS[1]) - ax)
          return <path key={x} d={`M${x} ${ay + t * (TOP - ay)}V${ROAD}`} stroke={STEEL_EDGE} strokeWidth="2" />
        }))}
        {/* The main cable: from one anchorage over both towers to the other. */}
        <path d={`M${ANCHOR_L[0]} ${ANCHOR_L[1]}L${TOWERS[0]} ${TOP}Q320 ${SAG} ${TOWERS[1]} ${TOP}L${ANCHOR_R[0]} ${ANCHOR_R[1]}`} fill="none"
          stroke={cable ? HIGHLIGHT : STEEL_EDGE} strokeWidth={cable ? 6 : 4} />
        <rect x={0} y={ROAD} width={640} height={12} fill="#9AA7B8" stroke={STEEL_EDGE} strokeWidth="2" />
        {/* The anchorages: big concrete blocks in the shore. */}
        {[ANCHOR_L, ANCHOR_R].map(([x]) => (
          <rect key={x} x={x - 34} y={ROAD + 16} width={68} height={50} rx={4} fill={anchorage ? '#C9C4BE' : '#A39C90'}
            stroke={anchorage ? HIGHLIGHT : '#7D776E'} strokeWidth={anchorage ? 5 : 2} />
        ))}

        {/* cable: the bubble, the counter and the name. */}
        <motion.g initial={{ opacity: 0 }} animate={{ opacity: cable ? 1 : 0 }} transition={fade}>
          <path d={`M320 162V${cableY(320) - 4}`} stroke={INK} strokeWidth="2.5" strokeDasharray="5 4" />
          <circle cx={320} cy={108} r={52} fill="#FFF8EE" stroke={INK} strokeWidth="3" />
          <motion.circle cx={320} cy={108} r={42} fill="#9AA7B8"
            initial={{ opacity: 1 }} animate={split ? { opacity: [1, 1, 0, 0, 1] } : { opacity: 0 }} transition={split ? splitT : fade} />
          <motion.g initial={{ opacity: 0 }} animate={split ? { opacity: [0, 0, 1, 1, 0] } : { opacity: 1 }} transition={split ? splitT : fade}>
            {DOTS.map(([x, y]) => <circle key={`${x}-${y}`} cx={320 + x} cy={108 + y} r={2.3} fill="#B8C4D2" stroke="#6B7785" strokeWidth="0.8" />)}
          </motion.g>
          <rect x={16} y={14} width={160} height={60} rx={14} fill="#FFF8EE" stroke={INK} strokeWidth="3" />
          <motion.text x={96} y={44} textAnchor="middle" fill="#2A1A00" fontSize="24" fontWeight="900">{shown}</motion.text>
          <text x={96} y={64} textAnchor="middle" fill={INK} fontSize="14" fontWeight="800">條鋼絲 steel wires</text>
          <Name x={560} y={122} zh="主纜" en="Main cable" />
        </motion.g>

        {/* anchorage: the names and the push on the towers. */}
        <motion.g initial={{ opacity: 0 }} animate={{ opacity: anchorage ? 1 : 0 }} transition={fade}>
          <Name x={ANCHOR_L[0]} y={ROAD + 84} zh="錨碇" en="Anchorage" fill="#FFFFFF" />
          <Name x={ANCHOR_R[0]} y={ROAD + 84} zh="錨碇" en="Anchorage" fill="#FFFFFF" />
          {TOWERS.map((x) => (
            <motion.g key={x} initial={{ y: 0 }} animate={anchorage && !still ? { y: [0, 8, 0] } : { y: 0 }}
              transition={anchorage && !still ? loop(1.4) : fade}>
              <path d={`M${x} ${TOP - 52}V${TOP - 18}`} stroke={PUSH} strokeWidth="4.5" strokeLinecap="round" />
              <Head x={x} y={TOP - 16} a={90} color={PUSH} />
            </motion.g>
          ))}
          <Name x={320} y={40} zh="主纜壓著塔" en="The cable presses on the towers" fill={PUSH} />
          <Name x={320} y={ROAD + 34} zh="路面拉著主纜" en="The road pulls the cable" fill="#FFFFFF" />
        </motion.g>
      </motion.g>

      {/* tower: Bitan Suspension Bridge over the Xindian River. */}
      <motion.g initial={{ opacity: 0 }} animate={{ opacity: tower ? 1 : 0 }} transition={fade}>
        <rect y={250} width="640" height={124} fill="#5FA7A0" />
        <motion.path d="M100 300q40 -6 80 0t80 0t80 0t80 0t80 0t80 0" fill="none" stroke="#BFE6E0" strokeWidth="3"
          initial={{ x: 0 }} animate={tower && !still ? { x: [0, -80] } : { x: 0 }} transition={tower && !still ? { duration: 5, repeat: Infinity, ease: 'linear' } : fade} />
        <path d="M0 140Q40 120 80 146T128 200L120 374H0Z" fill="#5E9C5A" />
        <path d="M640 150Q600 126 560 150T514 204L520 374H640Z" fill="#5E9C5A" />
        <path d="M0 210Q60 200 110 222L120 374H0Z" fill="#8A7A66" opacity="0.45" />
        <path d="M640 214Q580 204 530 226L520 374H640Z" fill="#8A7A66" opacity="0.45" />
        {/* The cables over the two towers, tied into the hills behind. */}
        <path d="M20 160L150 122Q320 296 490 122L620 166" fill="none" stroke="#6B7785" strokeWidth="3" />
        {[180, 210, 240, 270, 300, 330, 360, 390, 420, 450].map((x) => {
          const t = (x - 150) / 340
          const y = (1 - t) * (1 - t) * 122 + 2 * (1 - t) * t * 296 + t * t * 122
          return <path key={x} d={`M${x} ${y}V220`} stroke="#6B7785" strokeWidth="1.5" />
        })}
        {/* The walkway. */}
        <rect x={150} y={220} width={340} height={6} fill="#C8B79A" />
        {/* The two towers: white gates on the banks. */}
        {[150, 490].map((x) => (
          <g key={x}>
            <path d={`M${x - 18} 238V118H${x + 18}V238H${x + 8}V150Q${x} 140 ${x - 8} 150V238Z`} fill="#F5F0E4"
              stroke={tower ? HIGHLIGHT : '#B5AC98'} strokeWidth={tower ? 5 : 2} />
            <rect x={x - 22} y={112} width={44} height={8} rx={2} fill="#E3DACA" />
          </g>
        ))}
        {/* People walking across. */}
        {[0, 1, 2, 3].map((i) => (
          <motion.g key={i} initial={{ x: still ? 200 + i * 70 : 170 }}
            animate={tower && !still ? { x: [170, 470] } : { x: 200 + i * 70 }}
            transition={tower && !still ? { duration: 12, repeat: Infinity, delay: i * 3, ease: 'linear' } : fade}>
            <g transform="translate(0 220)">
              <Walker color={['#D2694F', '#3C8DD8', '#F2B632', '#7A5BA8'][i]} />
            </g>
          </motion.g>
        ))}
        <Name x={320} y={60} zh="碧潭吊橋" en="Bitan Suspension Bridge" />
        <Name x={150} y={84} zh="橋塔" en="Tower" />
        <Name x={490} y={84} zh="橋塔" en="Tower" />
        <Name x={320} y={320} zh="新店溪" en="Xindian River" fill="#FFFFFF" />
      </motion.g>

      {LABELS[focus] && <Label text={LABELS[focus]} />}
    </svg>
  )
}
