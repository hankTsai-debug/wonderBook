import { motion, useReducedMotion, type Transition } from 'motion/react'
import Label from '../../physics/Label.tsx'
import type { SceneProps } from '../../types.ts'

// A stone arch bridge over a stream: wedge-shaped stones in a half circle, a stone wall above it, and
// the road on top. Strong stone blocks (abutments) hold the two feet of the arch.
// `abutment`: a truck drives over; orange arrows run along the arch to its feet, the abutments glow and
// push back with blue arrows. Then a "what if": the abutments fade and the feet of the arch spread.
// `keystone`: the building site: a wooden frame (centring) stands under the arch, the stones drop in
// from both sides, the keystone goes in last at the top with a little bounce, and the frame drops away.
// `deck`: the red steel arches of Guandu Bridge over the Tamsui River; cars drive through the arches.
// On the deeper fact (大 only): Zhaozhou Bridge in China, a flat stone arch about 1,400 years old, with two
// small arches on each shoulder. The small arches glow; a flood rises and its water flows through them.
// Every loop has a real `initial` value, so it starts. With reduced motion nothing moves.

const LABELS: Record<string, string> = {
  abutment: '橋台把拱頂回去 Abutments push the arch back',
  keystone: '最上面是拱心石 The top stone is the keystone',
  deck: '關渡大橋的紅色鋼拱 Guandu Bridge’s red arches',
}
const DEEPER_LABEL = '趙州橋的四個小拱 Zhaozhou Bridge’s four small arches'
const DEEPER_ARIA = '趙州橋：中國一座大約1400年前蓋的石拱橋，大拱的兩肩各有兩個小拱，讓橋輕了大約15%；大水來時，水也從小拱流過去 Zhaozhou Bridge: a stone arch bridge in China built about 1,400 years ago, with two small arches on each side of the big arch that make it about 15 percent lighter; in a flood, water flows through them too'
const HIGHLIGHT = '#E8A33A'
const PUSH = '#D2694F'
const PULL = '#3C8DD8'
const INK = '#33475B'
const STONE = '#C9B79C'
const STONE_EDGE = '#8E7B62'
const ROAD = 160
const CX = 320
const SPRING = 330
const R_IN = 120
const R_OUT = 150
const STONES = 11
const KEY = 5
const BUILD = 10

const at = (r: number, a: number) => [CX + r * Math.cos(a), SPRING - r * Math.sin(a)] as const

/** The k-th wedge stone of the arch, from the left foot (0) to the right foot (10). */
function wedge(k: number) {
  const a0 = Math.PI - (k * Math.PI) / STONES
  const a1 = Math.PI - ((k + 1) * Math.PI) / STONES
  const [x0, y0] = at(R_IN, a0)
  const [x1, y1] = at(R_OUT, a0)
  const [x2, y2] = at(R_OUT, a1)
  const [x3, y3] = at(R_IN, a1)
  return `M${x0} ${y0}L${x1} ${y1}A${R_OUT} ${R_OUT} 0 0 1 ${x2} ${y2}L${x3} ${y3}A${R_IN} ${R_IN} 0 0 0 ${x0} ${y0}Z`
}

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

function Truck({ x, y }: { x: number; y: number }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <rect x={-22} y={-24} width={30} height={20} rx={3} fill="#3C8DD8" />
      <rect x={8} y={-18} width={16} height={14} rx={3} fill="#2A6FB0" />
      <rect x={12} y={-15} width={8} height={6} fill="#BFE6FF" />
      <circle cx={-12} cy={-3} r={5} fill={INK} />
      <circle cx={14} cy={-3} r={5} fill={INK} />
    </g>
  )
}

/** The deeper fact: Zhaozhou Bridge, a flat stone arch with two small arches on each shoulder. */
function Zhaozhou({ still }: { still: boolean }) {
  const fade = { duration: still ? 0 : 0.5 }
  // The big arch: its inner curve is part of a circle round (320, 520), 290 wide; the stone ring is 24 thick.
  const ext = (x: number) => 520 - Math.sqrt(314 * 314 - (x - 320) * (x - 320))
  // The small arches: [middle x, radius]. Each one sits on the big arch, with a round top.
  const small = [[152, 22], [208, 15], [432, 15], [488, 22]] as const
  // Each small arch leans a little with the slope of the big arch under it.
  const hole = ([cx, r]: readonly [number, number]) => {
    const lean = 0.6 * Math.atan((cx - 320) / Math.sqrt(314 * 314 - (cx - 320) * (cx - 320)))
    const [dx, dy] = [r * Math.cos(lean), r * Math.sin(lean)]
    const y = ext(cx) - 4
    return `M${cx - dx} ${y - dy}A${r} ${r} 0 0 1 ${cx + dx} ${y + dy}Z`
  }
  const stone = `M30 205Q320 168 610 205V232L545 330H530A290 290 0 0 0 110 330H95L30 232Z ${small.map(hole).join(' ')}`
  // The flood: the river rises, flows through the small arches, and goes down again, every 10 seconds.
  const flood = still ? { y: -118 } : { y: [0, 0, -118, -118, 0] }
  const floodT = still ? fade : { duration: 10, repeat: Infinity, times: [0, 0.15, 0.4, 0.8, 0.95], ease: 'easeInOut' as const }
  return (
    <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={fade}>
      <rect width="640" height="420" fill="#E6E2D6" />
      <circle cx={584} cy={50} r={22} fill="#F6D06B" />
      {/* The river, behind the bridge, so it shows only through the arches. */}
      <clipPath id="ab-river"><rect width="640" height="374" /></clipPath>
      <g clipPath="url(#ab-river)">
        <motion.g initial={{ y: 0 }} animate={flood} transition={floodT}>
          <rect x={60} y={330} width={520} height={200} fill="#7FA9C4" />
          {[[358, 0], [336, 1]].map(([y, i]) => (
            <motion.path key={y} d={`M60 ${y}${Array.from({ length: 13 }, () => 'm24 -5l8 5l-8 5m16 -5').join('')}`} fill="none" stroke="#DDEEF8" strokeWidth="2.5" strokeLinecap="round"
              initial={{ x: 0 }} animate={still ? { x: 0 } : { x: [0, 40] }}
              transition={still ? fade : { duration: 1.2 + i * 0.3, repeat: Infinity, ease: 'linear' }} />
          ))}
        </motion.g>
      </g>
      <path d="M0 214H70L120 374H0Z" fill="#9DBF7E" />
      <path d="M640 214H570L520 374H640Z" fill="#9DBF7E" />
      {/* The bridge: stone with the big arch and four small arches cut out. */}
      <path d={stone} fill={STONE} stroke={STONE_EDGE} strokeWidth="2" fillRule="evenodd" />
      {/* The joints between the stones of the big arch. */}
      {Array.from({ length: 15 }, (_, k) => {
        const end = Math.atan2(190, 210)
        const a = Math.PI - end - ((k + 1) * (Math.PI - 2 * end)) / 16
        return <path key={k} d={`M${320 + 290 * Math.cos(a)} ${520 - 290 * Math.sin(a)}L${320 + 314 * Math.cos(a)} ${520 - 314 * Math.sin(a)}`} stroke={STONE_EDGE} strokeWidth="1.5" />
      })}
      <path d="M110 330A290 290 0 0 1 530 330M87 310A314 314 0 0 1 553 310" fill="none" stroke={STONE_EDGE} strokeWidth="2" />
      {small.map((a) => <path key={a[0]} d={hole(a)} fill="none" stroke={HIGHLIGHT} strokeWidth="4" strokeLinejoin="round" />)}

      <Name x={320} y={38} zh="中國 趙州橋" en="Zhaozhou Bridge, China" />
      <Name x={320} y={74} zh="大約 1,400 年前蓋的" en="Built about 1,400 years ago" fill="#5B6B7A" />
      <Name x={178} y={132} zh="小拱" en="Small arches" />
      <Name x={462} y={132} zh="小拱" en="Small arches" />
      <Name x={320} y={132} zh="輕了約 15%" en="About 15% lighter" fill="#8A5A2B" />
      <motion.g initial={{ opacity: still ? 1 : 0 }} animate={still ? { opacity: 1 } : { opacity: [0, 0, 1, 1, 0] }}
        transition={still ? fade : { duration: 10, repeat: Infinity, times: [0, 0.35, 0.42, 0.8, 0.88] }}>
        <Name x={320} y={290} zh="大水也從小拱流過" en="Floods flow through them too" fill="#FFFFFF" />
      </motion.g>
    </motion.g>
  )
}

export default function ArchBridge({ focus, deeper = false }: SceneProps) {
  const still = useReducedMotion() ?? false
  const label = deeper ? DEEPER_LABEL : LABELS[focus]
  const keystone = focus === 'keystone'
  const deck = focus === 'deck'
  const abutment = !keystone && !deck
  const fade = { duration: still ? 0 : 0.5 }
  // abutment: an 8-second story. 0 to 0.6: the truck crosses and the forces show. 0.62 to 0.9: what if
  // there were no abutments? Then everything comes back.
  const story = abutment && !still
  const storyT = (times: number[]): Transition => ({ duration: 8, repeat: Infinity, times, ease: 'easeInOut' })
  // keystone: each stone drops in at its time; the keystone comes last, then the frame goes away.
  const building = keystone && !still
  const stoneAt = (k: number) => (k === KEY ? 0.58 : 0.05 + Math.min(k, STONES - 1 - k) * 0.1)
  const drop = (t: number) => building
    ? { animate: { y: [-36, -36, 0, 0, 0], opacity: [0, 0, 1, 1, 0] }, transition: { duration: BUILD, repeat: Infinity, times: [0, t, t + 0.05, 0.93, 1], ease: 'easeOut' } as Transition }
    : { animate: { y: 0, opacity: 1 }, transition: fade }
  return (
    <svg viewBox="0 0 640 420" className="scene" role="img" aria-label={deeper ? DEEPER_ARIA : "拱橋：小溪上的石拱橋，楔形的石塊排成半圓，最上面是拱心石，兩頭的橋台把拱頂住；蓋的時候先搭木頭拱架；還有淡水河上紅色鋼拱的關渡大橋，車子從拱中間開過 An arch bridge: a stone arch over a stream, wedge-shaped stones in a half circle with the keystone at the top, and abutments holding its two ends; a wooden frame called centring holds the stones while it is built; and Guandu Bridge over the Tamsui River, with red steel arches that cars drive through"}>
      <rect width="640" height="420" fill="#E0E7EF" />
      <circle cx={584} cy={50} r={22} fill="#F6D06B" />

      {/* The stone arch over a stream. */}
      <motion.g initial={{ opacity: 0 }} animate={{ opacity: deck ? 0 : 1 }} transition={fade}>
        <rect y={336} width="640" height={38} fill="#6FB6E6" />
        <motion.path d="M150 352q30 -5 60 0t60 0t60 0t60 0t60 0t60 0" fill="none" stroke="#BFE6FF" strokeWidth="3"
          initial={{ x: 0 }} animate={still ? { x: 0 } : { x: [0, -60] }} transition={still ? fade : { duration: 4, repeat: Infinity, ease: 'linear' }} />
        <path d={`M0 ${ROAD}H162L150 ${SPRING}H130V374H0Z`} fill="#8CCB6A" />
        <path d={`M640 ${ROAD}H478L490 ${SPRING}H510V374H640Z`} fill="#8CCB6A" />
        <path d={`M0 ${ROAD + 8}H156L144 ${SPRING}H124V374H0Z`} fill="#B08A64" opacity="0.5" />
        <path d={`M640 ${ROAD + 8}H484L496 ${SPRING}H516V374H640Z`} fill="#B08A64" opacity="0.5" />

        {/* The abutments under the two feet. In the "what if" they fade away. */}
        {[[132, 0], [438, 1]].map(([x, side]) => (
          <motion.rect key={side} x={x} y={SPRING} width={70} height={36} rx={3} fill={abutment ? '#E9C98A' : '#A99A84'}
            stroke={abutment ? HIGHLIGHT : STONE_EDGE} strokeWidth={abutment ? 5 : 2}
            initial={{ opacity: 1 }} animate={story ? { opacity: [1, 1, 0.12, 0.12, 1] } : { opacity: 1 }}
            transition={story ? storyT([0, 0.6, 0.66, 0.88, 0.95]) : fade} />
        ))}

        {/* The arch and the wall above it. In the "what if" the feet spread apart and the arch sinks. */}
        <motion.g initial={{ scaleX: 1, y: 0 }} animate={story ? { scaleX: [1, 1, 1.1, 1.1, 1], y: [0, 0, 16, 16, 0] } : { scaleX: 1, y: 0 }}
          transition={story ? storyT([0, 0.62, 0.72, 0.88, 0.95]) : fade}>
          <motion.path d={`M${CX - R_OUT} ${SPRING}V${ROAD + 14}H${CX + R_OUT}V${SPRING}Z`} fill="#D9CBB4" stroke={STONE_EDGE} strokeWidth="2"
            initial={{ opacity: 1 }} animate={{ opacity: keystone ? 0 : 1 }} transition={fade} />
          <path d={`M${CX - R_IN} ${SPRING}A${R_IN} ${R_IN} 0 0 1 ${CX + R_IN} ${SPRING}Z`} fill="#E0E7EF" />
          {/* The wooden centring frame, only on the building site. */}
          <motion.g initial={{ opacity: 0, y: 0 }}
            animate={building ? { opacity: [1, 1, 1, 0, 0], y: [0, 0, 0, 60, 60] } : { opacity: keystone ? 1 : 0, y: 0 }}
            transition={building ? { duration: BUILD, repeat: Infinity, times: [0, 0.68, 0.72, 0.8, 1] } : fade}>
            <path d={`M${CX - R_IN + 2} ${SPRING}A${R_IN - 2} ${R_IN - 2} 0 0 1 ${CX + R_IN - 2} ${SPRING}`} fill="none" stroke="#A66F3A" strokeWidth="6" />
            {[30, 60, 90, 120, 150].map((d) => {
              const [x, y] = at(R_IN - 4, (d * Math.PI) / 180)
              return <path key={d} d={`M${CX} ${SPRING - 6}L${x} ${y}`} stroke="#A66F3A" strokeWidth="4" />
            })}
            <rect x={CX - R_IN} y={SPRING - 8} width={R_IN * 2} height={8} fill="#8A5A2B" />
            <rect x={CX - 70} y={SPRING} width={8} height={40} fill="#8A5A2B" />
            <rect x={CX + 62} y={SPRING} width={8} height={40} fill="#8A5A2B" />
            <rect x={CX - 44} y={272} width={88} height={38} rx={10} fill="#FFF8EE" stroke="#A66F3A" strokeWidth="2" />
            <Name x={CX} y={288} zh="拱架" en="Centring" fill="#8A5A2B" />
          </motion.g>
          {Array.from({ length: STONES }, (_, k) => (
            <motion.path key={k} d={wedge(k)} fill={k === KEY && keystone ? '#F4C979' : STONE}
              stroke={k === KEY && keystone ? HIGHLIGHT : STONE_EDGE} strokeWidth={k === KEY && keystone ? 5 : 2}
              initial={{ y: 0, opacity: 1 }} {...drop(stoneAt(k))} />
          ))}
        </motion.g>
        <motion.rect x={0} y={ROAD} width={640} height={14} fill="#9AA7B8" stroke="#6B7785" strokeWidth="2"
          initial={{ opacity: 1 }} animate={{ opacity: keystone ? 0 : 1 }} transition={fade} />

        {/* abutment: the forces, the truck and the "what if". */}
        <motion.g initial={{ opacity: 0 }} animate={{ opacity: abutment ? 1 : 0 }} transition={fade}>
          {[0, 1].map((side) => {
            const [sx, sy] = at(135, ((side ? 75 : 105) * Math.PI) / 180)
            const [ex, ey] = at(135, ((side ? 18 : 162) * Math.PI) / 180)
            return (
              <motion.g key={side} initial={{ opacity: still ? 1 : 0 }}
                animate={story ? { opacity: [0, 1, 0, 1, 0, 0] } : { opacity: 1 }}
                transition={story ? storyT([0, 0.15, 0.3, 0.45, 0.6, 1]) : fade}>
                <path d={`M${sx} ${sy}A135 135 0 0 ${side} ${ex} ${ey}`} fill="none" stroke={PUSH} strokeWidth="5" strokeLinecap="round" strokeDasharray="10 8" />
                <Head x={ex} y={ey} a={side ? 72 : 108} color={PUSH} />
              </motion.g>
            )
          })}
          {[0, 1].map((side) => (
            <motion.g key={side} initial={{ opacity: 1 }}
              animate={story ? { opacity: [1, 1, 0, 0, 1] } : { opacity: 1 }}
              transition={story ? storyT([0, 0.6, 0.64, 0.9, 0.95]) : fade}>
              <path d={side ? 'M560 348H520' : 'M80 348H120'} stroke={PULL} strokeWidth="4.5" strokeLinecap="round" />
              <Head x={side ? 516 : 124} y={348} a={side ? 180 : 0} color={PULL} />
            </motion.g>
          ))}
          <Name x={62} y={280} zh="橋台" en="Abutment" fill="#FFFFFF" />
          <Name x={578} y={280} zh="橋台" en="Abutment" fill="#FFFFFF" />
          <motion.g initial={{ opacity: 0 }} animate={story ? { opacity: [0, 0, 1, 1, 0] } : { opacity: 0 }}
            transition={story ? storyT([0, 0.64, 0.7, 0.88, 0.92]) : fade}>
            <rect x={240} y={196} width={160} height={42} rx={10} fill="#FFF8EE" stroke={PUSH} strokeWidth="2.5" />
            <Name x={320} y={213} zh="如果沒有橋台…" en="Without abutments…" fill={PUSH} />
          </motion.g>
          <motion.g initial={{ x: still ? 0 : -380, opacity: 1 }}
            animate={story ? { x: [-380, 380, 380], opacity: [1, 1, 0] } : { x: 0, opacity: 1 }}
            transition={story ? { duration: 8, repeat: Infinity, times: [0, 0.6, 0.62], ease: 'linear' } : fade}>
            <Truck x={320} y={ROAD - 2} />
          </motion.g>
        </motion.g>

        {/* keystone: the name over the top stone. */}
        <motion.g initial={{ opacity: 0 }} animate={{ opacity: keystone ? 1 : 0 }} transition={fade}>
          <Name x={CX} y={104} zh="拱心石" en="Keystone" />
          <Name x={470} y={186} zh="楔形石塊" en="Wedge stones" anchor="start" />
        </motion.g>
      </motion.g>

      {/* deck: Guandu Bridge, with red steel arches over the Tamsui River. */}
      <motion.g initial={{ opacity: 0 }} animate={{ opacity: deck ? 1 : 0 }} transition={fade}>
        <path d="M0 230Q70 120 150 160T300 200T440 210T640 190V280H0Z" fill="#A9C7A0" />
        <rect y={272} width="640" height={102} fill="#6FB6E6" />
        <motion.path d="M0 316q40 -6 80 0t80 0t80 0t80 0t80 0t80 0t80 0t80 0t80 0" fill="none" stroke="#BFE6FF" strokeWidth="3"
          initial={{ x: 0 }} animate={deck && !still ? { x: [0, -80] } : { x: 0 }} transition={deck && !still ? { duration: 4, repeat: Infinity, ease: 'linear' } : fade} />
        {[60, 200, 440, 580].map((x) => <rect key={x} x={x - 9} y={262} width={18} height={112} fill="#B9B3A8" />)}
        {/* The arches: a big one in the middle and a smaller one on each side. */}
        {[[200, 440, 96], [60, 200, 186], [440, 580, 186]].map(([a, b, top]) => {
          const mid = (a + b) / 2
          return (
            <g key={a}>
              {Array.from({ length: Math.round((b - a) / 20) - 1 }, (_, i) => {
                const x = a + (i + 1) * 20
                const t = (x - a) / (b - a)
                const y = (1 - t) * (1 - t) * 268 + 2 * (1 - t) * t * (2 * top - 268) + t * t * 268
                return y < ROAD + 86 ? <path key={x} d={`M${x} ${y}V${ROAD + 86}`} stroke="#B8463B" strokeWidth="2" /> : null
              })}
              <path d={`M${a} 268Q${mid} ${2 * top - 268} ${b} 268`} fill="none" stroke="#D2453A" strokeWidth="10" strokeLinecap="round" />
            </g>
          )
        })}
        <rect x={0} y={ROAD + 86} width={640} height={10} fill="#9AA7B8" stroke={deck ? HIGHLIGHT : '#6B7785'} strokeWidth={deck ? 4 : 2} />
        {/* Cars drive through the arches. */}
        {[0, 1, 2].map((i) => (
          <motion.g key={i} initial={{ x: still ? i * 200 - 200 : -400 }}
            animate={deck && !still ? { x: [-400, 400] } : { x: i * 200 - 200 }}
            transition={deck && !still ? { duration: 7, repeat: Infinity, delay: i * 2.3, ease: 'linear' } : fade}>
            <g transform={`translate(320 ${ROAD + 86})`}>
              <rect x={-16} y={-14} width={32} height={10} rx={4} fill={['#F2B632', '#3C8DD8', '#FFFFFF'][i]} stroke={INK} strokeWidth="1" />
              <rect x={-9} y={-20} width={16} height={8} rx={3} fill={['#F2B632', '#3C8DD8', '#FFFFFF'][i]} stroke={INK} strokeWidth="1" />
              <circle cx={-9} cy={-3} r={3.5} fill={INK} />
              <circle cx={9} cy={-3} r={3.5} fill={INK} />
            </g>
          </motion.g>
        ))}
        <Name x={CX} y={60} zh="關渡大橋" en="Guandu Bridge" />
        <Name x={130} y={300} zh="路面" en="Deck" fill="#FFFFFF" />
        <Name x={540} y={330} zh="淡水河" en="Tamsui River" fill="#FFFFFF" />
      </motion.g>

      {deeper && <Zhaozhou still={still} />}

      {label && <Label text={label} />}
    </svg>
  )
}
