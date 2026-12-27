import { motion, useReducedMotion, type Transition } from 'motion/react'
import Label from '../../physics/Label.tsx'
import type { SceneProps } from '../../types.ts'

// `triangle`: two shapes made of sticks on a table. A push folds the square over; the same push does
// not move the triangle, which glows. Then a diagonal stick goes into the square, and the push does
// not fold it any more.
// `member`: a steel truss bridge over a river, made of straight bars in triangles. A truck drives
// through; each bar glows in the parent scene's colours: red-orange for pushed (squeezed), blue for
// pulled (stretched). The top bars are pushed, the bottom bars are pulled, the slanted bars take turns.
// `deck`: the same truss in red. The road stays level with the banks while the truss moves: first the
// truss is under the road (a deck truss), then around it (a through truss). The road glows. With
// reduced motion the bridge stays a deck truss and a small picture beside it shows a through truss.
// On the deeper fact (大 only): a fly-over of the long red Xiluo Bridge over the Zhuoshui River, a
// through truss with the road inside; the truss glows. No cars: it is closed for repairs now.
// Every loop has a real `initial` value, so it starts. With reduced motion nothing moves.

const LABELS: Record<string, string> = {
  triangle: '三角形被壓也不變形 A triangle keeps its shape',
  member: '每根鋼條被拉或被壓 Each bar is pulled or pushed',
  deck: '路面在上面或在中間 The road on top or inside',
}
const DEEPER_LABEL = '西螺大橋是下承式桁架 Xiluo Bridge is a through truss'
const DEEPER_ARIA = '西螺大橋：雲林濁水溪上紅色的下承式鋼桁架橋，路面在桁架中間，大約1939公尺長，1953年通車 Xiluo Bridge: a long red steel through truss over the Zhuoshui River in Yunlin, with the road inside the truss; it is about 1,939 m long and opened in 1953'
const RED = '#C8452F'
const HIGHLIGHT = '#E8A33A'
const PUSH = '#D2694F'
const PULL = '#3C8DD8'
const INK = '#33475B'
const WOOD = '#C98E4A'
const ROAD = 250
const TOP = 170
const LEFT_END = 100
const PANEL = 55
const PANELS = 8
const CENTRE = LEFT_END + (PANEL * PANELS) / 2

/** The bars of a Warren truss, each marked pushed or pulled under a load in the middle. */
const BARS = (() => {
  const out: { d: string; pushed: boolean }[] = []
  const bottom = (k: number) => LEFT_END + k * PANEL
  const top = (k: number) => LEFT_END + PANEL / 2 + k * PANEL
  out.push({ d: `M${top(0)} ${TOP}H${top(PANELS - 1)}`, pushed: true })
  out.push({ d: `M${bottom(0)} ${ROAD}H${bottom(PANELS)}`, pushed: false })
  for (let k = 0; k < PANELS; k++) {
    // A slanted bar is pushed when its top end is nearer the middle than its bottom end.
    for (const b of [k, k + 1]) {
      out.push({ d: `M${bottom(b)} ${ROAD}L${top(k)} ${TOP}`, pushed: Math.abs(top(k) - CENTRE) < Math.abs(bottom(b) - CENTRE) })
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

/** A pushing hand: a fist with an arrow behind it, touching (0, 0) from the left. */
function Push() {
  return (
    <g>
      <path d="M-58 0H-20" stroke={PUSH} strokeWidth="5" strokeLinecap="round" />
      <Head x={-16} y={0} a={0} color={PUSH} />
      <circle cx={-6} cy={0} r={8} fill="#F2C9A0" stroke="#B98A5E" strokeWidth="2" />
    </g>
  )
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

/** One through-truss span from x to x + w: the road is the bottom chord, with triangles above it. */
function throughTruss(x: number, w: number, road: number, top: number, panels: number) {
  const p = w / panels
  let d = `M${x} ${road}H${x + w}M${x + p} ${top}H${x + w - p}M${x} ${road}L${x + p} ${top}M${x + w} ${road}L${x + w - p} ${top}`
  for (let k = 1; k < panels; k++) {
    d += `M${x + k * p} ${road}V${top}`
    if (k < panels - 1) d += k % 2 ? `M${x + k * p} ${top}L${x + (k + 1) * p} ${road}` : `M${x + k * p} ${road}L${x + (k + 1) * p} ${top}`
  }
  return d
}

/** The deeper fact: a slow fly-over of the long red Xiluo Bridge, a through truss. */
function Xiluo({ still }: { still: boolean }) {
  const fade = { duration: still ? 0 : 0.5 }
  const road = 232
  const top = 172
  const span = 110
  const spans = Array.from({ length: 8 }, (_, i) => -span + i * span)
  return (
    <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={fade}>
      <rect width="640" height="420" fill="#DCE8F0" />
      <circle cx={584} cy={50} r={22} fill="#F6D06B" />
      <path d="M0 196Q120 170 240 188T480 180T640 190V262H0Z" fill="#A9C7A0" />
      {/* The wide, shallow Zhuoshui River, with sand bars. */}
      <rect y={258} width="640" height={116} fill="#8FB3C9" />
      <path d="M40 300Q120 290 200 302T340 300Q300 312 180 312T40 300ZM400 336Q480 326 560 338T640 336V346Q560 350 480 346T400 336Z" fill="#D9CDB0" />
      <motion.path d="M0 326q40 -5 80 0t80 0t80 0t80 0t80 0t80 0t80 0t80 0t80 0" fill="none" stroke="#C9DEEA" strokeWidth="3"
        initial={{ x: 0 }} animate={still ? { x: 0 } : { x: [0, -80] }} transition={still ? fade : { duration: 5, repeat: Infinity, ease: 'linear' }} />
      {/* The bridge slides by, one span at a time, as if we fly along it. */}
      <motion.g initial={{ x: 0 }} animate={still ? { x: 0 } : { x: [0, -span] }}
        transition={still ? fade : { duration: 4, repeat: Infinity, ease: 'linear' }}>
        {spans.map((x) => <rect key={x} x={x - 7} y={road + 6} width={14} height={374 - road - 6} fill="#B9B3A8" />)}
        {spans.map((x) => <path key={x} d={throughTruss(x + 3, span - 6, road, top, 6)} fill="none" stroke={HIGHLIGHT} strokeWidth="9" strokeLinecap="round" />)}
        {spans.map((x) => <path key={x} d={throughTruss(x + 3, span - 6, road, top, 6)} fill="none" stroke={RED} strokeWidth="4.5" strokeLinecap="round" />)}
        <rect x={-span} y={road - 3} width={span * 9} height={8} fill="#9AA7B8" stroke="#6B7785" strokeWidth="1.5" />
      </motion.g>
      <Name x={320} y={38} zh="雲林 西螺大橋" en="Xiluo Bridge, Yunlin" />
      <Name x={320} y={74} zh="約 1,939 公尺・1953 年通車" en="About 1,939 m, opened 1953" fill="#5B6B7A" />
      <rect x={210} y={104} width={220} height={42} rx={12} fill="#FFF8EE" stroke={HIGHLIGHT} strokeWidth="2.5" />
      <Name x={320} y={121} zh="下承式：路在桁架中間" en="Through truss: road inside" />
      <Name x={320} y={284} zh="濁水溪" en="Zhuoshui River" fill="#FFFFFF" />
    </motion.g>
  )
}

export default function TrussBridge({ focus, deeper = false }: SceneProps) {
  const still = useReducedMotion() ?? false
  const label = deeper ? DEEPER_LABEL : LABELS[focus]
  const member = focus === 'member'
  const deck = focus === 'deck'
  const triangle = !member && !deck
  const fade = { duration: still ? 0 : 0.5 }
  const loop = (duration: number, delay = 0): Transition => ({ duration, delay, repeat: Infinity, ease: 'easeInOut' })
  // triangle: a 9-second story. 0.1 to 0.36: push the square, it folds, it comes back. 0.4 to 0.6: push
  // the triangle, it stays. 0.64: a diagonal goes into the square. 0.72 to 0.85: push it, it stays.
  const story = triangle && !still
  const storyT = (times: number[]): Transition => ({ duration: 9, repeat: Infinity, times, ease: 'easeInOut' })
  const square = 'M110 300L230 300L230 180L110 180Z'
  const folded = 'M110 300L230 300L300 202L180 202Z'
  // deck: the truss moves under the road and back every 8 seconds.
  const moving = deck && !still
  const moveT: Transition = { duration: 8, repeat: Infinity, times: [0, 0.4, 0.5, 0.9, 1], ease: 'easeInOut' }
  const below = ROAD - TOP
  return (
    <svg viewBox="0 0 640 420" className="scene" role="img" aria-label={deeper ? DEEPER_ARIA : "桁架橋：桌上一個用棍子做的四邊形一推就歪掉，三角形推了也不變形，四邊形加一根斜棍就穩了；鋼桁架橋用很多根鋼條拼成三角形，卡車開過時有的鋼條被壓、有的被拉；路面可以在桁架上面（上承式），也可以在桁架中間（下承式） A truss bridge: on a table, a square of sticks folds when pushed, a triangle keeps its shape, and a diagonal stick makes the square firm; a steel truss bridge is built of straight bars in triangles, and as a truck crosses some bars are pushed and some are pulled; the road can sit on top of the truss (a deck truss) or run through it (a through truss)"}>
      <rect width="640" height="420" fill="#E0E7EF" />
      <circle cx={584} cy={50} r={22} fill="#F6D06B" />

      {/* triangle: a square and a triangle of sticks on a table. */}
      <motion.g initial={{ opacity: 0 }} animate={{ opacity: triangle ? 1 : 0 }} transition={fade}>
        <rect x={40} y={300} width={560} height={12} rx={3} fill="#A66F3A" />
        <rect x={52} y={312} width={536} height={50} fill="#8A5A2B" />
        <Name x={170} y={334} zh="四邊形" en="Square" fill="#FFFFFF" />
        <Name x={460} y={334} zh="三角形" en="Triangle" fill="#FFFFFF" />

        <motion.path fill="none" stroke={WOOD} strokeWidth="7" strokeLinejoin="round"
          initial={{ d: square }}
          animate={story ? { d: [square, square, folded, folded, square, square] } : { d: square }}
          transition={story ? storyT([0, 0.1, 0.22, 0.3, 0.36, 1]) : fade} />
        {/* The diagonal brace. */}
        <motion.path d="M110 300L230 180" stroke={HIGHLIGHT} strokeWidth="7" strokeLinecap="round"
          initial={{ opacity: still ? 1 : 0, pathLength: 1 }}
          animate={story ? { opacity: [0, 0, 1, 1, 0], pathLength: [0, 0, 1, 1, 1] } : { opacity: 1, pathLength: 1 }}
          transition={story ? storyT([0, 0.62, 0.68, 0.92, 1]) : fade} />
        <motion.g initial={{ x: 0, y: 0, opacity: 0 }}
          animate={story ? { x: [-30, 0, 70, 70, -30, -30, 0, 0, -30], y: [0, 0, 22, 22, 0, 0, 0, 0, 0], opacity: [0, 1, 1, 1, 0, 0, 1, 1, 0] } : { x: 0, y: 0, opacity: 0 }}
          transition={story ? storyT([0, 0.1, 0.22, 0.3, 0.36, 0.7, 0.74, 0.85, 0.9]) : fade}>
          <g transform="translate(106 180)"><Push /></g>
        </motion.g>
        <motion.g initial={{ opacity: 0 }} animate={story ? { opacity: [0, 0, 1, 1, 0] } : { opacity: 0 }}
          transition={story ? storyT([0, 0.2, 0.24, 0.32, 0.36]) : fade}>
          <Name x={210} y={150} zh="歪掉了！" en="It folds!" fill={PUSH} />
        </motion.g>
        <motion.g initial={{ opacity: still ? 1 : 0 }} animate={story ? { opacity: [0, 0, 1, 1, 0] } : { opacity: 1 }}
          transition={story ? storyT([0, 0.66, 0.7, 0.9, 0.94]) : fade}>
          <Name x={170} y={150} zh="加一根斜棍" en="Add a diagonal" fill={INK} />
        </motion.g>

        <path d="M390 300L530 300L460 180Z" fill="none" stroke={HIGHLIGHT} strokeWidth="12" strokeLinejoin="round" />
        <path d="M390 300L530 300L460 180Z" fill="none" stroke={WOOD} strokeWidth="6" strokeLinejoin="round" />
        <motion.g initial={{ x: 0, opacity: 0 }}
          animate={story ? { x: [-30, -30, 0, 0, -30, -30], opacity: [0, 0, 1, 1, 0, 0] } : { x: 0, opacity: 0 }}
          transition={story ? storyT([0, 0.4, 0.46, 0.56, 0.6, 1]) : fade}>
          <g transform="translate(454 180)"><Push /></g>
        </motion.g>
        <motion.g initial={{ opacity: still ? 1 : 0 }} animate={story ? { opacity: [0, 0, 1, 1, 0] } : { opacity: 1 }}
          transition={story ? storyT([0, 0.45, 0.49, 0.6, 0.64]) : fade}>
          <Name x={460} y={150} zh="不會變形" en="It stays firm" fill={INK} />
        </motion.g>
      </motion.g>

      {/* member and deck: a truss bridge over a river. */}
      <motion.g initial={{ opacity: 0 }} animate={{ opacity: triangle ? 0 : 1 }} transition={fade}>
        <rect y={340} width="640" height={34} fill="#6FB6E6" />
        <motion.path d="M80 356q40 -5 80 0t80 0t80 0t80 0t80 0t80 0t80 0" fill="none" stroke="#BFE6FF" strokeWidth="3"
          initial={{ x: 0 }} animate={still ? { x: 0 } : { x: [0, -80] }} transition={still ? fade : { duration: 4, repeat: Infinity, ease: 'linear' }} />
        <path d={`M0 ${ROAD}H${LEFT_END}V374H0Z`} fill="#8CCB6A" />
        <path d={`M640 ${ROAD}H${LEFT_END + PANEL * PANELS}V374H640Z`} fill="#8CCB6A" />
        <path d={`M0 ${ROAD + 8}H${LEFT_END - 4}V374H0Z`} fill="#B08A64" opacity="0.5" />
        <path d={`M640 ${ROAD + 8}H${LEFT_END + PANEL * PANELS + 4}V374H640Z`} fill="#B08A64" opacity="0.5" />

        {/* The truss. In `deck` it sinks under the road and comes back up. */}
        <motion.g initial={{ y: 0 }}
          animate={moving ? { y: [below, below, 0, 0, below] } : { y: deck ? below : 0 }}
          transition={moving ? moveT : fade}>
          {BARS.map(({ d, pushed }, i) => (
            <g key={i}>
              <path d={d} stroke={deck ? '#C8452F' : '#7D8FA6'} strokeWidth="6" strokeLinecap="round" />
              <motion.path d={d} stroke={pushed ? PUSH : PULL} strokeWidth="6" strokeLinecap="round"
                initial={{ opacity: 0 }}
                animate={member && !still ? { opacity: [0.25, 1, 0.25] } : { opacity: member ? 1 : 0 }}
                transition={member && !still ? loop(1.8, (i % 4) * 0.15) : fade} />
            </g>
          ))}
          {Array.from({ length: PANELS + 1 }, (_, k) => <circle key={k} cx={LEFT_END + k * PANEL} cy={ROAD} r={4} fill={INK} />)}
          {Array.from({ length: PANELS }, (_, k) => <circle key={k} cx={LEFT_END + PANEL / 2 + k * PANEL} cy={TOP} r={4} fill={INK} />)}
        </motion.g>

        {/* The road, level with the banks. */}
        <rect x={0} y={ROAD - 4} width={640} height={10} fill="#9AA7B8" stroke={deck ? HIGHLIGHT : '#6B7785'} strokeWidth={deck ? 4 : 2} />
        <motion.g initial={{ x: still ? 0 : -400 }} animate={still ? { x: 0 } : { x: [-400, 400] }}
          transition={still ? fade : { duration: 7, repeat: Infinity, ease: 'linear' }}>
          <Truck x={320} y={ROAD - 6} />
        </motion.g>

        {/* member: what the colours mean. */}
        <motion.g initial={{ opacity: 0 }} animate={{ opacity: member ? 1 : 0 }} transition={fade}>
          <rect x={24} y={22} width={150} height={66} rx={12} fill="#FFF8EE" stroke={INK} strokeWidth="2" />
          <path d="M40 44H70" stroke={PUSH} strokeWidth="6" strokeLinecap="round" />
          <Name x={82} y={40} zh="被壓" en="Pushed" anchor="start" fill={PUSH} />
          <path d="M40 72H70" stroke={PULL} strokeWidth="6" strokeLinecap="round" />
          <Name x={82} y={68} zh="被拉" en="Pulled" anchor="start" fill={PULL} />
          <Name x={CENTRE} y={TOP - 34} zh="鋼條" en="Steel bars" />
        </motion.g>

        {/* deck: which kind of truss it is now. */}
        <motion.g initial={{ opacity: 0 }} animate={{ opacity: deck ? 1 : 0 }} transition={fade}>
          <rect x={CENTRE - 80} y={40} width={160} height={42} rx={12} fill="#FFF8EE" stroke={HIGHLIGHT} strokeWidth="2.5" />
          <motion.g initial={{ opacity: 1 }} animate={moving ? { opacity: [1, 1, 0, 0, 1, 1] } : { opacity: 1 }}
            transition={moving ? { duration: 8, repeat: Infinity, times: [0, 0.38, 0.42, 0.94, 0.98, 1] } : fade}>
            <Name x={CENTRE} y={57} zh="上承式：路在上面" en="Deck truss: road on top" />
          </motion.g>
          <motion.g initial={{ opacity: 0 }} animate={moving ? { opacity: [0, 0, 1, 1, 0, 0] } : { opacity: 0 }}
            transition={moving ? { duration: 8, repeat: Infinity, times: [0, 0.44, 0.48, 0.88, 0.92, 1] } : fade}>
            <Name x={CENTRE} y={57} zh="下承式：路在中間" en="Through truss: road inside" />
          </motion.g>
        </motion.g>
        {/* deck, with reduced motion: the bridge stays a deck truss, and this small picture shows a through truss. */}
        {deck && still && (
          <g>
            <rect x={24} y={92} width={200} height={136} rx={12} fill="#FFF8EE" stroke={HIGHLIGHT} strokeWidth="2.5" />
            <path d={throughTruss(44, 160, 186, 140, 4)} fill="none" stroke={RED} strokeWidth="3.5" strokeLinecap="round" />
            <rect x={36} y={184} width={176} height={6} fill="#9AA7B8" stroke={HIGHLIGHT} strokeWidth="2" />
            <rect x={110} y={172} width={26} height={11} rx={3} fill="#3C8DD8" />
            <circle cx={116} cy={183} r={3} fill={INK} />
            <circle cx={130} cy={183} r={3} fill={INK} />
            <Name x={124} y={206} zh="下承式：路在中間" en="Through truss: road inside" />
          </g>
        )}
      </motion.g>

      {deeper && <Xiluo still={still} />}

      {label && <Label text={label} />}
    </svg>
  )
}
