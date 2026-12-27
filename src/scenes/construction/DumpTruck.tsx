import { motion, useReducedMotion, type Transition } from 'motion/react'
import Label from '../physics/Label.tsx'
import type { SceneProps } from '../types.ts'

// A dump truck seen from the side: the cab on the left, the big box on the right, full of tan sand.
// `box` rings the hinge at the back of the box. The front of the box tips up about 40 degrees, the
// sand slides out behind into a pile, and the box comes down again.
// `lift` cuts open the oil cylinder under the front of the box: it grows in stages, like a telescope,
// and pushes the box up; a small clock says "25 秒 s".
// `giant` swaps in a huge mining truck. A small car and a grown-up worker stand well clear in front
// of it, for scale. The box says "450 公噸 t".
// On the deeper fact (大 only, focus `lift`) the Cat 797F stands with its box raised all the way, next
// to the outline of a 5-storey building just as tall; a height line between them says "15.7 公尺 m".
// Only the height line and the raised box glow.
// Every loop has a real `initial` value, so it starts. With reduced motion nothing moves.

const LABELS: Record<string, string> = {
  box: '車斗會翹起來 The box tips up',
  lift: '油壓缸把車斗推高 Oil cylinders push it up',
  giant: '最大的礦場卡車 The biggest mine truck',
}
const DEEPER_LABEL = '車斗抬高，有 5 層樓高 Box up: 5 storeys tall'
const HIGHLIGHT = '#E8A33A'
const INK = '#33475B'
const YELLOW = '#F2B632'
const DARK_YELLOW = '#C98E12'
const SAFETY = '#F2B705'
const OIL = '#E2701E'
const SAND = '#D9B77E'
const GROUND = 336
// The hinge at the back of the box, the cylinder's base on the frame, and the cylinder's top under the box.
const H = { x: 500, y: 270 }
const B = { x: 262, y: 286 }
const TOP_BACK = 238
const TIP = 40
const N = 31
// One 6-second cycle, sampled N times: wait, tip up, hold, come down.
const smooth = (a: number) => (1 - Math.cos(Math.PI * Math.min(1, Math.max(0, a)))) / 2
const angleAt = (t: number) => {
  if (t < 0.1) return 0
  if (t < 0.45) return TIP * smooth((t - 0.1) / 0.35)
  if (t < 0.72) return TIP
  return TIP * (1 - smooth((t - 0.72) / 0.26))
}
const TS = Array.from({ length: N }, (_, i) => i / (N - 1))
const ANG = TS.map(angleAt)
/** The cylinder's top, under the front of the box, when the box has tipped `deg` degrees. */
function topAt(deg: number) {
  const r = (deg * Math.PI) / 180
  return { x: H.x - TOP_BACK * Math.cos(r), y: H.y - TOP_BACK * Math.sin(r) }
}
/** Three telescope stages from the base B to the top T: [x1, y1, x2, y2] for each. */
function stages(deg: number) {
  const t = topAt(deg)
  const p = (f: number) => ({ x: B.x + (t.x - B.x) * f, y: B.y + (t.y - B.y) * f })
  return [[0, 0.42], [0.3, 0.74], [0.64, 1]].map(([a, b]) => ({ a: p(a), b: p(b) }))
}
const STAGES = ANG.map(stages)
const SAND_IN = TS.map((t) => (t < 0.2 ? 1 : t < 0.32 ? 1 - (t - 0.2) / 0.12 : t < 0.94 ? 0 : (t - 0.94) / 0.06))
const PILE = TS.map((t) => (t < 0.22 ? 0 : t < 0.4 ? (t - 0.22) / 0.18 : t < 0.88 ? 1 : Math.max(0, 1 - (t - 0.88) / 0.08)))
const STREAM = TS.map((t) => (t > 0.22 && t < 0.42 ? 1 : 0))
// The deeper picture: the Cat 797F, drawn to scale (15.7 m from the ground to the top of the raised box).
// The box hinges at TH, is 230 long and 70 deep, and is tipped TALL_TIP degrees; TALL_TOP is its highest corner.
const TH = { x: 590, y: 240 }
const TALL_TIP = 39.4
const TALL_R = (TALL_TIP * Math.PI) / 180
const TALL_TOP = TH.y - 230 * Math.sin(TALL_R) - 70 * Math.cos(TALL_R)
const TALL_TOP_X = TH.x - 230 * Math.cos(TALL_R) + 70 * Math.sin(TALL_R)
const STOREY = (GROUND - TALL_TOP) / 5
// Where the cylinder meets the underside of the raised box, 130 in front of the hinge.
const TALL_CYL = { x: TH.x - 130 * Math.cos(TALL_R), y: TH.y - 130 * Math.sin(TALL_R) }

function Name({ x, y, zh, en, fill = INK, anchor = 'middle' }: { x: number; y: number; zh: string; en: string; fill?: string; anchor?: 'middle' | 'start' | 'end' }) {
  return (
    <g fontWeight="800" textAnchor={anchor} fill={fill}>
      <text x={x} y={y} fontSize="13">{zh}</text>
      <text x={x} y={y + 15} fontSize="12">{en}</text>
    </g>
  )
}

function Wheel({ x, y, r }: { x: number; y: number; r: number }) {
  return (
    <g>
      <circle cx={x} cy={y} r={r} fill="#2F3843" />
      <circle cx={x} cy={y} r={r * 0.45} fill="#9AA7B8" />
      <circle cx={x} cy={y} r={r * 0.15} fill="#4A5562" />
    </g>
  )
}

/** A grown-up worker standing with feet at (x, y): hard hat and safety vest. */
function Worker({ x, y }: { x: number; y: number }) {
  return (
    <g>
      <rect x={x - 7} y={y - 24} width={5} height={24} rx={2} fill={INK} />
      <rect x={x + 2} y={y - 24} width={5} height={24} rx={2} fill={INK} />
      <rect x={x - 10} y={y - 50} width={20} height={28} rx={5} fill={SAFETY} />
      <rect x={x - 10} y={y - 38} width={20} height={4} fill="#DDE3EA" />
      <circle cx={x} cy={y - 58} r={8} fill="#F4C9A0" />
      <path d={`M${x - 10} ${y - 60}Q${x} ${y - 74} ${x + 10} ${y - 60}Z`} fill={SAFETY} />
      <rect x={x - 12} y={y - 62} width={24} height={3} rx={1.5} fill={SAFETY} />
    </g>
  )
}

export default function DumpTruck({ focus, deeper = false }: SceneProps) {
  const still = useReducedMotion() ?? false
  const box = focus === 'box'
  const lift = focus === 'lift' && !deeper
  const tall = focus === 'lift' && deeper
  const label = deeper ? DEEPER_LABEL : LABELS[focus]
  const giant = focus === 'giant'
  const fade = { duration: still ? 0 : 0.5 }
  const moving = (box || lift) && !still
  const cycle: Transition = { duration: 6, repeat: Infinity, ease: 'linear' }
  // With reduced motion, `box` and `lift` hold the box tipped up, with the sand in a pile.
  const held = (box || lift) && still
  const k = held ? Math.round((N - 1) * 0.6) : 0
  const tr = moving ? cycle : fade
  return (
    <svg viewBox="0 0 640 420" className="scene" role="img" aria-label="砂石車：左邊是駕駛室，右邊是裝滿沙子的大車斗，車斗後面有轉軸，前面下方有油壓缸；還有一台很大的礦場卡車，旁邊站著一位工人和一台小汽車 A dump truck: the cab on the left and a big box full of sand on the right, hinged at the back, with an oil cylinder under the front; and a huge mining truck with a worker and a small car beside it">
      <rect width="640" height="420" fill="#E0E7EF" />
      {!giant && !tall && <circle cx={600} cy={40} r={20} fill="#F6D06B" />}
      <rect y={GROUND} width="640" height={374 - GROUND} fill="#B08A64" />
      <rect y={GROUND - 4} width="640" height="6" fill="#C9C2B5" />

      {!giant && !tall && (
        <g>
          {/* The sand pile behind the truck, and the sand pouring out. */}
          <motion.path d="M500 336Q540 296 584 300Q616 304 632 336Z" fill={SAND}
            initial={{ scaleY: PILE[k] }} animate={moving ? { scaleY: PILE } : { scaleY: PILE[k] }} transition={tr}
            style={{ transformBox: 'view-box', originX: '560px', originY: '336px' }} />
          <motion.path d="M506 246Q532 270 540 330" stroke={SAND} strokeWidth="14" strokeLinecap="round" fill="none"
            initial={{ opacity: 0 }} animate={moving ? { opacity: STREAM } : { opacity: 0 }} transition={tr} />

          {/* Frame, wheels and cab. */}
          <rect x={128} y={272} width={380} height={18} rx={4} fill="#4A5562" />
          <rect x={108} y={196} width={102} height={86} rx={10} fill={YELLOW} stroke={DARK_YELLOW} strokeWidth="2" />
          <path d="M124 208H192V244H124Z" fill="#9CC8E8" />
          <rect x={100} y={268} width={24} height={14} rx={3} fill="#9AA7B8" />
          <Wheel x={162} y={306} r={30} />
          <Wheel x={398} y={306} r={30} />
          <Wheel x={462} y={306} r={30} />

          {/* The oil cylinder: three stages that slide out, like a telescope. */}
          {[0, 1, 2].map((s) => {
            const w = [17, 12, 8][s]
            const at = (i: number) => STAGES[i][s]
            return (
              <motion.line key={s} strokeLinecap="round" strokeWidth={w}
                stroke={lift ? [OIL, '#FFFFFF', '#FFFFFF'][2 - s] : '#6B7785'}
                initial={{ x1: at(k).a.x, y1: at(k).a.y, x2: at(k).b.x, y2: at(k).b.y }}
                animate={moving
                  ? { x1: TS.map((_, i) => at(i).a.x), y1: TS.map((_, i) => at(i).a.y), x2: TS.map((_, i) => at(i).b.x), y2: TS.map((_, i) => at(i).b.y) }
                  : { x1: at(k).a.x, y1: at(k).a.y, x2: at(k).b.x, y2: at(k).b.y }}
                transition={tr} />
            )
          }).reverse()}
          {lift && (
            <motion.line strokeLinecap="round" strokeWidth={24} stroke={HIGHLIGHT} opacity={0.35}
              initial={{ x1: B.x, y1: B.y, x2: topAt(ANG[k]).x, y2: topAt(ANG[k]).y }}
              animate={moving ? { x2: ANG.map((a) => topAt(a).x), y2: ANG.map((a) => topAt(a).y) } : { x2: topAt(ANG[k]).x, y2: topAt(ANG[k]).y }}
              transition={tr} />
          )}

          {/* The box turns about the hinge at the back. */}
          <motion.g initial={{ rotate: ANG[k] }} animate={moving ? { rotate: ANG } : { rotate: ANG[k] }} transition={tr}
            style={{ transformBox: 'view-box', originX: `${H.x}px`, originY: `${H.y}px` }}>
            <motion.path d="M236 200Q300 168 370 176Q440 168 498 200Z" fill={SAND}
              initial={{ opacity: SAND_IN[k] }} animate={moving ? { opacity: SAND_IN } : { opacity: SAND_IN[k] }} transition={tr} />
            <path d="M218 196H504V270H232Z" fill={YELLOW} stroke={box ? HIGHLIGHT : DARK_YELLOW} strokeWidth={box ? 5 : 2} strokeLinejoin="round" />
            {[280, 340, 400, 460].map((x) => <path key={x} d={`M${x} 200V266`} stroke={DARK_YELLOW} strokeWidth="3" />)}
            {box && <Name x={360} y={230} zh="車斗" en="Box" />}
          </motion.g>
          <circle cx={H.x} cy={H.y} r={7} fill="#4A5562" />
          {box && (
            <motion.circle cx={H.x} cy={H.y} r={15} fill="none" stroke={HIGHLIGHT} strokeWidth="4"
              initial={{ opacity: 0.4 }} animate={still ? { opacity: 1 } : { opacity: [0.4, 1, 0.4] }}
              transition={still ? fade : { duration: 1.6, repeat: Infinity }} />
          )}

          {box && <Name x={H.x} y={356} zh="轉軸" en="Hinge" fill="#FFFFFF" />}
          {lift && <Name x={B.x} y={356} zh="油壓缸" en="Oil cylinder" fill="#FFFFFF" />}
          {/* A small clock in `lift`: about 25 seconds to raise the box. */}
          {lift && (
            <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={fade}>
              <circle cx={70} cy={74} r={34} fill="#FFFFFF" stroke={HIGHLIGHT} strokeWidth="4" />
              <motion.path d="M70 74V50" stroke={INK} strokeWidth="4" strokeLinecap="round"
                initial={{ rotate: 0 }} animate={still ? { rotate: 0 } : { rotate: [0, 360] }}
                transition={still ? fade : { duration: 6, repeat: Infinity, ease: 'linear' }}
                style={{ transformBox: 'view-box', originX: '70px', originY: '74px' }} />
              <circle cx={70} cy={74} r={4} fill={INK} />
              <text x={116} y={82} fontSize="22" fontWeight="900" fill={INK}>25 秒 s</text>
            </motion.g>
          )}
        </g>
      )}

      {/* `giant`: a huge mining truck, a small car and a worker, well clear of it. */}
      {giant && (
        <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={fade}>
          <g transform="translate(64 34) scale(0.9)">
          <motion.g initial={{ x: 0 }} animate={still ? { x: 0 } : { x: [0, -10] }}
            transition={still ? fade : { duration: 3, repeat: Infinity, repeatType: 'reverse', ease: 'easeInOut' }}>
            <rect x={250} y={196} width={374} height={34} rx={6} fill={DARK_YELLOW} />
            <path d="M262 60H632V196H300Z" fill={YELLOW} stroke={HIGHLIGHT} strokeWidth="5" strokeLinejoin="round" />
            {[340, 420, 500, 580].map((x) => <path key={x} d={`M${x} 66V190`} stroke={DARK_YELLOW} strokeWidth="4" />)}
            <rect x={244} y={150} width={66} height={50} rx={6} fill={YELLOW} stroke={DARK_YELLOW} strokeWidth="2" />
            <path d="M254 160H298V182H254Z" fill="#9CC8E8" />
            <path d="M240 210H312" stroke="#4A5562" strokeWidth="5" />
            <Wheel x={318} y={282} r={54} />
            <Wheel x={548} y={282} r={54} />
            <text x={460} y={136} textAnchor="middle" fontSize="40" fontWeight="900" fill={INK}>450 公噸 t</text>
          </motion.g>
          </g>
          {/* The car and the worker, for scale. */}
          <g transform="translate(-4 0)">
          <path d="M40 318Q40 296 60 294L84 278H140L162 296Q186 298 186 318V324H40Z" fill="#D2694F" />
          <path d="M90 284H118V296H80Z" fill="#9CC8E8" />
          <path d="M124 284H138L152 296H124Z" fill="#9CC8E8" />
          <Wheel x={74} y={326} r={10} />
          <Wheel x={156} y={326} r={10} />
          <Name x={110} y={262} zh="小汽車" en="Car" />
          </g>
          <Worker x={16} y={GROUND} />
        </motion.g>
      )}

      {/* The deeper picture: the Cat 797F with its box raised all the way, beside a 5-storey building. */}
      {tall && (
        <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={fade}>
          {/* The building outline, five storeys, with windows. */}
          <rect x={40} y={TALL_TOP} width={140} height={GROUND - TALL_TOP} fill="#F4F6F8" stroke={INK} strokeWidth="3" />
          {[1, 2, 3, 4].map((n) => <path key={n} d={`M40 ${TALL_TOP + n * STOREY}H180`} stroke="#9AA7B8" strokeWidth="2" />)}
          {[0, 1, 2, 3, 4].map((n) => [62, 98, 134].map((x) => (
            <rect key={`${n}-${x}`} x={x} y={TALL_TOP + n * STOREY + STOREY * 0.28} width={24} height={STOREY * 0.44} rx={2} fill="#9CC8E8" />
          )))}
          <Name x={110} y={TALL_TOP - 24} zh="5 層樓" en="5 storeys" />
          {/* The same height, from the roof to the top of the box. */}
          <path d={`M180 ${TALL_TOP}H${TALL_TOP_X}`} stroke={INK} strokeWidth="2" strokeDasharray="6 6" />
          <motion.g initial={{ opacity: 0.55 }} animate={still ? { opacity: 1 } : { opacity: [0.55, 1, 0.55] }}
            transition={still ? fade : { duration: 2, repeat: Infinity, ease: 'easeInOut' }}>
            <path d={`M214 ${TALL_TOP + 4}V${GROUND - 4}`} stroke={HIGHLIGHT} strokeWidth="5" />
            <path d={`M204 ${TALL_TOP + 16}L214 ${TALL_TOP}L224 ${TALL_TOP + 16}ZM204 ${GROUND - 16}L214 ${GROUND}L224 ${GROUND - 16}Z`} fill={HIGHLIGHT} />
          </motion.g>
          <text x={230} y={196} fontSize="26" fontWeight="900" fill={INK}>15.7</text>
          <text x={230} y={218} fontSize="15" fontWeight="800" fill={INK}>公尺 m</text>

          {/* The truck: frame, deck and cab at the front, two big wheels. */}
          <rect x={332} y={248} width={272} height={20} rx={4} fill="#4A5562" />
          <rect x={330} y={214} width={92} height={36} rx={6} fill={YELLOW} stroke={DARK_YELLOW} strokeWidth="2" />
          <rect x={348} y={182} width={58} height={34} rx={5} fill={YELLOW} stroke={DARK_YELLOW} strokeWidth="2" />
          <path d="M356 188H398V206H356Z" fill="#9CC8E8" />
          {/* The two-stage cylinder, pushed all the way out. */}
          <path d={`M432 254L${(432 + TALL_CYL.x) / 2} ${(254 + TALL_CYL.y) / 2}`} stroke="#6B7785" strokeWidth="14" strokeLinecap="round" />
          <path d={`M${(432 + TALL_CYL.x) / 2} ${(254 + TALL_CYL.y) / 2}L${TALL_CYL.x} ${TALL_CYL.y}`} stroke="#C7CED6" strokeWidth="8" strokeLinecap="round" />
          <g transform={`rotate(${TALL_TIP} ${TH.x} ${TH.y})`}>
            <path d={`M${TH.x - 230} ${TH.y - 70}H${TH.x}V${TH.y}H${TH.x - 216}Z`} fill={YELLOW} stroke={HIGHLIGHT} strokeWidth="5" strokeLinejoin="round" />
            {[60, 120, 180].map((d) => <path key={d} d={`M${TH.x - d} ${TH.y - 66}V${TH.y - 4}`} stroke={DARK_YELLOW} strokeWidth="3" />)}
          </g>
          <circle cx={TH.x} cy={TH.y} r={7} fill="#4A5562" />
          <Wheel x={384} y={298} r={38} />
          <Wheel x={540} y={298} r={38} />
          <text x={462} y={360} textAnchor="middle" fontSize="15" fontWeight="900" fill="#FFFFFF">Cat 797F</text>
        </motion.g>
      )}

      {label && <Label text={label} />}
    </svg>
  )
}
