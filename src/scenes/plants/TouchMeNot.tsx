import { motion, useReducedMotion, type Transition } from 'motion/react'
import Label from '../physics/Label.tsx'
import type { SceneProps } from '../types.ts'

// A sensitive plant (含羞草) in a pot, seen from the side, with a pink puff-ball flower on top. One big
// leaf on a stalk has two feather-like parts, each with pairs of small leaflets. `touch` brings a
// fingertip in: the leaflets fold up, tip first, and the whole leaf droops, then it all opens again.
// `water` shows the leaf folded and a magnifier on its cells: blue water drops leave the cells and the
// cells sag. `reopen` shows the folded leaf slowly opening again beside a clock (10–20 minutes). The deeper
// fact (大 only, `touch`) adds a grasshopper looking at the folded leaf with a question mark. With
// reduced motion the leaf shows the fact's state, still.

const LABELS: Record<string, string> = {
  touch: '一碰就合起來 Touch, and it folds',
  water: '水跑出細胞 Water leaves the cells',
  reopen: '過一陣子又打開 It opens again',
}
const INK = '#2E4A35'
const LEAF = '#4E9A48'
const LEAF_DARK = '#3C7A38'
const GLOW = '#FFE066'
// The leaf stalk starts at the stem; its two feather-like parts start at the end of the stalk.
const NODE = { x: 96, y: 176 }
const FORK = { x: 196, y: 150 }
const PINNAE = [{ angle: -20, length: 176 }, { angle: 12, length: 176 }]
const PAIRS = 8
// Open, a leaflet stands out from its rib; folded, it lies forward along it.
const OPEN = 72
const SHUT = 10
const DROOP = 26

type Pose = 'open' | 'folded' | 'touchLoop' | 'reopenLoop'

/** One leaflet. The invisible circle centres the box on the joint, so it turns about the joint. */
function Leaflet({ x, side, pose, i, still }: { x: number; side: 1 | -1; pose: Pose; i: number; still: boolean }) {
  // Tip first: the leaflets near the tip (high i) fold a little earlier.
  const lag = (PAIRS - 1 - i) * 0.012
  const open = side * OPEN
  const shut = side * SHUT
  const anim =
    pose === 'open' ? { rotate: open }
      : pose === 'folded' ? { rotate: shut }
        : pose === 'touchLoop' ? { rotate: [open, open, shut, shut, open] }
          : { rotate: [shut, shut, open, open] }
  const trans: Transition =
    still ? { duration: 0 }
      : pose === 'touchLoop' ? { duration: 6, repeat: Infinity, ease: 'easeInOut', times: [0, 0.24 + lag, 0.32 + lag, 0.8, 0.95] }
        : pose === 'reopenLoop' ? { duration: 6, repeat: Infinity, ease: 'easeInOut', times: [0, 0.15, 0.75, 1] }
          : { duration: 0.6 }
  return (
    <g transform={`translate(${x} 0)`}>
      <motion.g initial={{ rotate: open }} animate={anim} transition={trans}>
        <circle r={24} fill="none" />
        <ellipse cx={12} cy={0} rx={12} ry={4.5} fill={LEAF} stroke={LEAF_DARK} strokeWidth="1" />
      </motion.g>
    </g>
  )
}

export default function TouchMeNot({ focus, deeper = false }: SceneProps) {
  const still = useReducedMotion() ?? false
  const touch = focus === 'touch'
  const water = focus === 'water'
  const reopen = focus === 'reopen'
  const bug = touch && deeper
  const fade = { duration: still ? 0 : 0.5 }
  const loop = (duration: number, delay = 0): Transition => ({ duration, delay, repeat: Infinity, ease: 'easeInOut' })
  // What the big leaf does for each fact. Still: touched or water = folded; reopen = open again.
  const pose: Pose = touch ? (still || bug ? 'folded' : 'touchLoop') : water ? 'folded' : reopen ? (still ? 'open' : 'reopenLoop') : 'open'
  const droop =
    pose === 'folded' ? { rotate: DROOP }
      : pose === 'touchLoop' ? { rotate: [0, 0, DROOP, DROOP, 0] }
        : pose === 'reopenLoop' ? { rotate: [DROOP, DROOP, 0, 0] }
          : { rotate: 0 }
  const droopT: Transition =
    pose === 'touchLoop' ? { duration: 6, repeat: Infinity, ease: 'easeInOut', times: [0, 0.3, 0.4, 0.8, 0.95] }
      : pose === 'reopenLoop' ? { duration: 6, repeat: Infinity, ease: 'easeInOut', times: [0, 0.15, 0.75, 1] }
        : fade
  return (
    <svg viewBox="0 0 640 420" className="scene" role="img" aria-label="一盆含羞草，頂上有粉紅色的毛球花，一片大葉子分成兩邊，上面有一對一對的小葉子，旁邊有手指、細胞的放大圖和時鐘 A sensitive plant in a pot with a pink puff-ball flower, one big leaf in two feather-like parts covered in pairs of small leaflets, with a fingertip, a close-up of its cells and a clock">
      <rect width="640" height="420" fill="#EAF6EC" />
      <rect y={340} width="640" height="80" fill="#D9C7A8" />
      {/* The pot and the stem. */}
      <path d="M50 300H150L140 362H60Z" fill="#C8693A" />
      <rect x={44} y={292} width={112} height={14} rx={4} fill="#B35A2E" />
      <path d="M96 296V96" stroke="#7A8A4A" strokeWidth="6" strokeLinecap="round" />
      {/* A smaller leaf low down, which nobody touches: it stays open. */}
      <g transform="translate(96 250) rotate(-8)">
        <path d="M0 0H70" stroke="#6A8A3A" strokeWidth="3" />
        {[0, 1, 2, 3, 4].map((i) => (
          <g key={i}>
            <ellipse cx={20 + i * 11} cy={-9} rx={4} ry={9} fill={LEAF} transform={`rotate(20 ${20 + i * 11} -9)`} />
            <ellipse cx={20 + i * 11} cy={9} rx={4} ry={9} fill={LEAF} transform={`rotate(-20 ${20 + i * 11} 9)`} />
          </g>
        ))}
      </g>
      {/* The pink puff-ball flower. */}
      <g transform="translate(96 88)">
        {Array.from({ length: 16 }, (_, i) => (
          <path key={i} d="M0 0V-16" stroke="#E86AA6" strokeWidth="2.5" strokeLinecap="round" transform={`rotate(${i * 22.5})`} />
        ))}
        <circle r={8} fill="#F29CC4" />
      </g>

      {/* The big leaf: it droops about the place where it joins the stem. */}
      <motion.g initial={{ rotate: 0 }} animate={droop} transition={droopT}>
        {/* Invisible: centres the group's box on the joint, so the leaf turns about the joint. */}
        <circle cx={NODE.x} cy={NODE.y} r={400} fill="none" />
        <motion.path d={`M${NODE.x} ${NODE.y}L${FORK.x} ${FORK.y}`} strokeWidth="5" strokeLinecap="round" initial={false}
          animate={{ stroke: water ? '#E8A33A' : '#6A8A3A' }} transition={fade} />
        {PINNAE.map((p) => (
          <g key={p.angle} transform={`translate(${FORK.x} ${FORK.y}) rotate(${p.angle})`}>
            <path d={`M0 0H${p.length}`} stroke="#6A8A3A" strokeWidth="3" strokeLinecap="round" />
            {Array.from({ length: PAIRS }, (_, i) => {
              const x = 22 + i * ((p.length - 30) / (PAIRS - 1))
              return (
                <g key={i}>
                  <Leaflet x={x} side={-1} pose={pose} i={i} still={still} />
                  <Leaflet x={x} side={1} pose={pose} i={i} still={still} />
                </g>
              )
            })}
          </g>
        ))}
      </motion.g>
      {/* A glow where the leaf joins the stem, for the water fact. */}
      <motion.circle cx={NODE.x + 4} cy={NODE.y} r={14} fill={GLOW} initial={false}
        animate={{ opacity: water ? 0.6 : 0 }} transition={fade} />

      {/* Touch: a fingertip comes in and taps the tip of the leaf, gently. */}
      <motion.g initial={false} animate={{ opacity: touch ? 1 : 0 }} transition={fade}>
        <motion.g initial={{ x: 0 }}
          animate={touch && !still && !bug ? { x: [70, 70, 0, 0, 70, 70] } : { x: 0 }}
          transition={touch && !still && !bug ? { duration: 6, repeat: Infinity, ease: 'easeInOut', times: [0, 0.1, 0.22, 0.28, 0.4, 1] } : fade}>
          <path d="M372 78C390 70 430 72 470 80L470 104C430 110 392 108 372 100C362 96 362 82 372 78Z" fill="#F2C9A4" stroke="#C8946A" strokeWidth="2" />
          <path d="M372 82q-4 8 0 14" stroke="#E8B48C" strokeWidth="3" fill="none" />
        </motion.g>
        {!bug && (
          <>
            <text x={520} y={150} textAnchor="middle" fontSize="16" fontWeight="900" fill={INK}>輕輕碰一下</text>
            <text x={520} y={168} textAnchor="middle" fontSize="13" fontWeight="800" fill={INK}>One gentle touch</text>
            <text x={520} y={204} textAnchor="middle" fontSize="16" fontWeight="900" fill={INK}>幾秒鐘就合起來</text>
            <text x={520} y={222} textAnchor="middle" fontSize="13" fontWeight="800" fill={INK}>Folds in seconds</text>
          </>
        )}
      </motion.g>

      {/* Deeper: a grasshopper looks at the folded leaf and wonders. */}
      <motion.g initial={false} animate={{ opacity: bug ? 1 : 0 }} transition={fade}>
        <g transform="translate(470 262)">
          <ellipse cx={0} cy={0} rx={30} ry={11} fill="#8AB84A" />
          <circle cx={-30} cy={-4} r={10} fill="#8AB84A" />
          <circle cx={-33} cy={-7} r={2.5} fill="#2A2A2A" />
          <path d="M-34 -12q-10 -20 -24 -22M-30 -13q-4 -22 -14 -28" stroke="#5C7A2A" strokeWidth="2" fill="none" />
          <path d="M6 -6l26 -22l12 32" stroke="#6E9A3A" strokeWidth="5" fill="none" strokeLinejoin="round" />
          <path d="M-12 10l-6 14M2 10l2 14" stroke="#6E9A3A" strokeWidth="3" />
        </g>
        <motion.g initial={{ y: 0 }} animate={bug && !still ? { y: [0, -8, 0] } : { y: 0 }} transition={bug && !still ? loop(1.6) : fade}>
          <text x={432} y={226} textAnchor="middle" fontSize="34" fontWeight="900" fill="#2E7550">?</text>
        </motion.g>
        <rect x={400} y={120} width={220} height={66} rx={14} fill="#FFFFFF" />
        <text x={510} y={146} textAnchor="middle" fontSize="15" fontWeight="900" fill={INK}>也許是在保護自己</text>
        <text x={510} y={170} textAnchor="middle" fontSize="13" fontWeight="800" fill={INK}>Maybe it keeps animals away</text>
      </motion.g>

      {/* Water: a magnifier on the cells; drops leave and the cells sag. */}
      <motion.g initial={false} animate={{ opacity: water ? 1 : 0 }} transition={fade}>
        <path d="M110 170L420 176" stroke="#6B7787" strokeWidth="3" strokeDasharray="6 6" />
        <circle cx={510} cy={180} r={92} fill="#F4FBF5" />
        {[[466, 146], [530, 146], [466, 210], [530, 210]].map(([x, y], i) => (
          <motion.rect key={`${x}${y}`} x={x - 28} y={y - 26} width={56} height={52} rx={14} fill="#BFE3B5" stroke={LEAF_DARK} strokeWidth="3"
            initial={{ scale: 1 }} style={{ originX: 0.5, originY: 0.5 }}
            animate={water && !still ? { scale: [1, 1, 0.78, 0.78, 1] } : { scale: still ? 0.82 : 1 }}
            transition={water && !still ? { duration: 4, delay: i * 0.1, repeat: Infinity, ease: 'easeInOut', times: [0, 0.2, 0.5, 0.9, 1] } : fade} />
        ))}
        {[[466, 146, -1, -1], [530, 146, 1, -1], [466, 210, -1, 1], [530, 210, 1, 1]].map(([x, y, sx, sy], i) => (
          <motion.circle key={`${x}${y}`} r={6} fill="#3E8FD8" initial={{ cx: x, cy: y, opacity: 1 }}
            animate={water && !still
              ? { cx: [x, x, x + sx * 40], cy: [y, y, y + sy * 34], opacity: [1, 1, 0] }
              : { cx: x + sx * 26, cy: y + sy * 22, opacity: 1 }}
            transition={water && !still ? { duration: 4, delay: i * 0.1, repeat: Infinity, ease: 'easeIn', times: [0, 0.2, 0.6] } : fade} />
        ))}
        <circle cx={510} cy={180} r={92} fill="none" stroke="#6B7787" strokeWidth="6" />
        <text x={510} y={296} textAnchor="middle" fontSize="15" fontWeight="900" fill={INK}>細胞變軟，葉子就合起來</text>
        <text x={510} y={314} textAnchor="middle" fontSize="13" fontWeight="800" fill={INK}>Soft cells, folded leaves</text>
      </motion.g>

      {/* Reopen: a clock; its hand goes round while the leaf opens again. */}
      <motion.g initial={false} animate={{ opacity: reopen ? 1 : 0 }} transition={fade}>
        <circle cx={510} cy={170} r={66} fill="#FFFFFF" stroke="#6B7787" strokeWidth="6" />
        {Array.from({ length: 12 }, (_, i) => (
          <path key={i} d="M0 -56V-48" stroke="#6B7787" strokeWidth="3" transform={`translate(510 170) rotate(${i * 30})`} />
        ))}
        <path d="M510 170V128" stroke="#33475B" strokeWidth="5" strokeLinecap="round" />
        <motion.g initial={{ rotate: 0 }}
          animate={reopen && !still ? { rotate: [0, 0, 120, 120] } : { rotate: 120 }}
          transition={reopen && !still ? { duration: 6, repeat: Infinity, ease: 'easeInOut', times: [0, 0.15, 0.75, 1] } : fade}>
          <circle cx={510} cy={170} r={56} fill="none" />
          <path d="M510 170V116" stroke="#E0463A" strokeWidth="3" strokeLinecap="round" />
        </motion.g>
        <circle cx={510} cy={170} r={5} fill="#33475B" />
        <text x={510} y={268} textAnchor="middle" fontSize="18" fontWeight="900" fill={INK}>10–20 分鐘</text>
        <text x={510} y={290} textAnchor="middle" fontSize="14" fontWeight="800" fill={INK}>10–20 minutes</text>
        <text x={510} y={316} textAnchor="middle" fontSize="13" fontWeight="800" fill={INK}>不要再碰它 Leave it alone</text>
      </motion.g>

      {LABELS[focus] && <Label text={bug ? '科學家還在研究 Scientists still wonder why' : LABELS[focus]} />}
    </svg>
  )
}
