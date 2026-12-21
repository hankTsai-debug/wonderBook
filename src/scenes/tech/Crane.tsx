import { motion, useReducedMotion, type Transition } from 'motion/react'
import Label from '../physics/Label.tsx'
import type { SceneProps } from '../types.ts'

// A tower crane beside a building that is going up. The tall mast stands on a big concrete base. On
// top: a long jib on the right with a trolley and a hook, a short counter-jib on the left with heavy
// concrete counterweights, and the operator's cab in the middle. A seesaw bubble shows the balance.
// `balance` lights the counterweights and the load, and rocks the seesaw gently about level: a heavy
// block near the middle balances a light block far out, like the crane.
// `hook` runs the trolley out and back along the jib and lifts a load of steel beams up and down.
// `cab` lights the cab, sends a little operator up the ladder inside the mast, and shows the base.
// Every loop has a real `initial` value, so it starts. With reduced motion nothing moves.

const LABELS: Record<string, string> = {
  balance: '配重和吊的東西互相平衡 The counterweights balance the load',
  hook: '小車子帶著吊鉤前後跑 The trolley carries the hook along the jib',
  cab: '司機坐在塔頂的駕駛室 The operator sits in the cab on top',
}
const HIGHLIGHT = '#E8A33A'
const INK = '#33475B'
const YELLOW = '#F2B632'
const DARK_YELLOW = '#C98E12'
const GROUND = 336
const MAST = 236
const TOP = 92
const JIB_END = 560
const CJ_END = 140

function Name({ x, y, zh, en, fill = INK, anchor = 'middle' }: { x: number; y: number; zh: string; en: string; fill?: string; anchor?: 'middle' | 'start' | 'end' }) {
  return (
    <g fontWeight="800" textAnchor={anchor} fill={fill}>
      <text x={x} y={y} fontSize="13">{zh}</text>
      <text x={x} y={y + 15} fontSize="12">{en}</text>
    </g>
  )
}

export default function Crane({ focus }: SceneProps) {
  const still = useReducedMotion() ?? false
  const balance = focus === 'balance'
  const hook = focus === 'hook'
  const cab = focus === 'cab'
  const fade = { duration: still ? 0 : 0.5 }
  const loop = (duration: number, delay = 0): Transition => ({ duration, delay, repeat: Infinity, repeatType: 'reverse', ease: 'easeInOut' })
  const moving = hook && !still
  // The trolley sits at x = 470 by default and runs between 330 and 520 in `hook`.
  const trolley = moving ? { x: [-140, 50] } : { x: 0 }
  // The hook line hangs from the trolley; in `hook` the load starts near the ground and rises.
  const drop = moving ? { y: [72, 0] } : { y: 0 }
  return (
    <svg viewBox="0 0 640 420" className="scene" role="img" aria-label="塔式起重機：高高的塔身站在水泥底座上，右邊長手臂有小車子和吊鉤，左邊短手臂掛著水泥配重，中間是司機的駕駛室；旁邊是正在蓋的大樓，還有一個蹺蹺板的泡泡 A tower crane: a tall mast on a concrete base, a long jib on the right with a trolley and hook, a short counter-jib on the left with concrete counterweights, and the operator's cab in the middle; a building going up beside it, and a seesaw bubble">
      <rect width="640" height="420" fill="#E0E7EF" />
      <circle cx={600} cy={40} r={20} fill="#F6D06B" />

      {/* The ground and the building going up. */}
      <rect y={GROUND} width="640" height={374 - GROUND} fill="#B08A64" />
      <rect y={GROUND - 4} width="640" height="6" fill="#C9C2B5" />
      <rect x={380} y={196} width={180} height={GROUND - 196} fill="#DDE3EA" stroke="#9AA7B8" strokeWidth="2" />
      {[216, 246, 276, 306].map((y) => [396, 436, 476, 516].map((x) => (
        <rect key={`${x}-${y}`} x={x} y={y} width={28} height={18} rx={2} fill="#9CC8E8" />
      )))}
      {[400, 440, 480, 520, 548].map((x) => <rect key={x} x={x - 3} y={170} width={6} height={26} fill="#7D8FA6" />)}
      <rect x={376} y={168} width={188} height={5} fill="#7D8FA6" />

      {/* The concrete base. It glows in `cab`. */}
      <motion.rect x={MAST - 46} y={GROUND - 4} width={92} height={30} rx={3} initial={false}
        animate={{ fill: cab ? HIGHLIGHT : '#B9B3A8' }} transition={fade} />
      <motion.g initial={{ opacity: 0 }} animate={{ opacity: cab ? 1 : 0 }} transition={fade}>
        <Name x={MAST - 60} y={GROUND + 14} zh="水泥底座" en="Concrete base" anchor="end" fill="#FFFFFF" />
      </motion.g>

      {/* The mast: a lattice tower with a ladder inside. */}
      <rect x={MAST - 12} y={TOP + 14} width={24} height={GROUND - TOP - 18} fill="none" stroke={YELLOW} strokeWidth="4" />
      {Array.from({ length: 10 }, (_, i) => {
        const y = TOP + 14 + i * 22
        return <path key={i} d={`M${MAST - 12} ${y}L${MAST + 12} ${y + 22}`} stroke={DARK_YELLOW} strokeWidth="2" />
      })}
      {/* The operator climbing the ladder in `cab`. */}
      {cab && (
        <motion.g initial={{ y: still ? 0 : 180 }} animate={still ? { y: 0 } : { y: [180, 0] }}
          transition={still ? fade : { duration: 3.5, repeat: Infinity, ease: 'linear' }}>
          <circle cx={MAST} cy={TOP + 40} r={5} fill="#F4C9A0" />
          <rect x={MAST - 4} y={TOP + 45} width={8} height={11} rx={2} fill="#D2694F" />
        </motion.g>
      )}

      {/* The top part: jib, counter-jib and cab. */}
      {/* The tip of the jib and the counter-jib, held up by tie lines from the peak. */}
      <path d={`M${MAST} ${TOP - 34}L${JIB_END - 40} ${TOP + 2}M${MAST} ${TOP - 34}L${CJ_END + 50} ${TOP + 2}`} stroke="#6B7785" strokeWidth="2" />
      <rect x={MAST - 5} y={TOP - 36} width={10} height={40} fill={YELLOW} />
      {/* The long jib. */}
      <rect x={MAST} y={TOP} width={JIB_END - MAST} height={14} fill="none" stroke={YELLOW} strokeWidth="3" />
      {Array.from({ length: 16 }, (_, i) => (
        <path key={i} d={`M${MAST + i * 20} ${TOP + 14}L${MAST + i * 20 + 10} ${TOP}L${MAST + i * 20 + 20} ${TOP + 14}`} fill="none" stroke={DARK_YELLOW} strokeWidth="1.5" />
      ))}
      <Name x={JIB_END - 10} y={TOP - 40} zh="長手臂" en="Jib" />
      {/* The short counter-jib with its counterweights. */}
      <rect x={CJ_END} y={TOP} width={MAST - CJ_END} height={12} fill={YELLOW} />
      {[0, 1, 2].map((i) => (
        <motion.rect key={i} x={CJ_END + 4 + i * 20} y={TOP + 12} width={18} height={34} rx={2} initial={false}
          animate={{ fill: balance ? HIGHLIGHT : '#B9B3A8' }} transition={fade} />
      ))}
      <Name x={CJ_END + 30} y={TOP + 66} zh="配重" en="Counterweight" />
      <Name x={CJ_END + 12} y={TOP - 24} zh="短手臂" en="Counter-jib" />
      {/* The cab, just under the jib, beside the mast. */}
      <motion.rect x={MAST + 14} y={TOP + 14} width={30} height={26} rx={4} strokeWidth="3" initial={false}
        animate={{ fill: cab ? '#FBEBCF' : '#FFFFFF', stroke: cab ? HIGHLIGHT : '#6B7785' }} transition={fade} />
      <rect x={MAST + 30} y={TOP + 19} width={11} height={12} fill="#9CC8E8" />
      <motion.rect x={MAST + 8} y={TOP + 8} width={42} height={38} rx={6} fill="none" stroke={HIGHLIGHT} strokeWidth="4"
        initial={{ opacity: 0 }}
        animate={cab && !still ? { opacity: [0.2, 0.9, 0.2] } : { opacity: cab ? 0.7 : 0 }}
        transition={cab && !still ? { duration: 1.6, repeat: Infinity } : fade} />
      <Name x={MAST + 64} y={TOP + 34} zh="駕駛室" en="Cab" anchor="start" />

      {/* The trolley, the hook line, the hook and the load. */}
      <motion.g initial={{ x: moving ? -140 : 0 }} animate={trolley} transition={moving ? loop(3.2) : fade}>
        <motion.rect x={458} y={TOP + 12} width={24} height={10} rx={2} initial={false}
          animate={{ fill: hook ? HIGHLIGHT : '#6B7785' }} transition={fade} />
        {/* The hook line always starts at the trolley: it gets longer as the hook goes down. */}
        {[465.25, 473.25].map((x) => (
          <motion.rect key={x} x={x} y={TOP + 22} width={1.5} fill={INK} initial={{ height: moving ? 170 : 98 }}
            animate={moving ? { height: [170, 98] } : { height: 98 }} transition={moving ? loop(3.2, 0.4) : fade} />
        ))}
        <motion.g initial={{ y: moving ? 72 : 0 }} animate={drop} transition={moving ? loop(3.2, 0.4) : fade}>
          <path d={`M470 ${TOP + 120}v10a6 6 0 1 1 -6 6`} fill="none" stroke={hook ? HIGHLIGHT : INK} strokeWidth="3.5" strokeLinecap="round" />
          <path d={`M470 ${TOP + 136}L446 ${TOP + 154}M470 ${TOP + 136}L494 ${TOP + 154}`} stroke={INK} strokeWidth="1.5" />
          {/* The load: a bundle of steel beams. */}
          <motion.g initial={false} animate={{ opacity: 1 }} transition={fade}>
            {[0, 1, 2].map((i) => (
              <motion.rect key={i} x={436} y={TOP + 154 + i * 7} width={68} height={6} rx={1} initial={false}
                animate={{ fill: balance ? HIGHLIGHT : '#7D8FA6' }} transition={fade} />
            ))}
          </motion.g>
        </motion.g>
      </motion.g>
      <motion.g initial={{ opacity: 0 }} animate={{ opacity: hook ? 1 : 0 }} transition={fade}>
        <Name x={600} y={TOP + 44} zh="小車子" en="Trolley" anchor="end" />
      </motion.g>

      {/* The seesaw bubble: two weights balance around the middle. */}
      <motion.g initial={{ opacity: 0 }} animate={{ opacity: balance ? 1 : 0 }} transition={fade}>
        <circle cx={92} cy={262} r={58} fill="#FFFFFF" stroke={HIGHLIGHT} strokeWidth="4" />
        <path d="M84 300L92 284L100 300Z" fill="#6B7785" />
        <motion.g style={{ transformOrigin: '92px 284px' }} initial={{ rotate: -4 }}
          animate={balance && !still ? { rotate: [-4, 4] } : { rotate: 0 }}
          transition={balance && !still ? loop(1.8) : fade}>
          <rect x={52} y={280} width={80} height={5} rx={2} fill={INK} />
          <rect x={64} y={258} width={22} height={22} rx={2} fill="#B9B3A8" />
          <rect x={118} y={270} width={14} height={10} rx={2} fill="#7D8FA6" />
        </motion.g>
        <Name x={92} y={234} zh="蹺蹺板" en="Seesaw" />
      </motion.g>

      {LABELS[focus] && <Label text={LABELS[focus]} />}
    </svg>
  )
}
