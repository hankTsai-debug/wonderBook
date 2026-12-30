import { motion, useReducedMotion, type Transition } from 'motion/react'
import Label from '../physics/Label.tsx'
import type { SceneProps } from '../types.ts'

// A clear cup of water on the counter, and a spoon of sugar. `pieces` dips the spoon: grains fall in,
// shrink to tiny dots and spread all through the water, with a magnifier showing sugar pieces among the
// water. `sweet` shows the sugar is still there: a happy face says "sweet", and a small picture shows a cup
// left out for days, dried up, with sugar left at the bottom. `warm` puts a cup of cold tap water beside a
// cup of warm tap water, each with a heap of sugar: the warm one is stirred and its heap shrinks first,
// and its water bits jiggle faster. No stove, no kettle. With reduced motion everything stays still.

const LABELS: Record<string, string> = {
  pieces: '糖散成看不見的碎片 Sugar breaks into tiny pieces',
  sweet: '糖還在，水是甜的 The sugar is still there',
  warm: '溫水和攪拌讓糖溶得快 Warm water and stirring help',
}
const WALL = '#FCE3D8'
const COUNTER = '#E9C08A'
const GLASS = '#9FB4C7'
const WATER = '#BFE3FA'
const SUGAR = '#FFFFFF'
const SUGAR_EDGE = '#C9B79C'
const INK = '#5A2E0A'
const HOT = '#F07A24'
const COLD = '#2F7FD6'
// The cup: a clear glass, a little wider at the top.
const CUP = { x: 200, top: 150, bottom: 330, w: 130 }
const cupPath = (x: number, top: number, bottom: number, w: number) =>
  `M${x - w / 2} ${top}L${x - w / 2 + 10} ${bottom}H${x + w / 2 - 10}L${x + w / 2} ${top}`
// Sugar dots spread through the water, once it has dissolved.
const SPREAD = [[160, 220], [190, 250], [225, 230], [245, 280], [170, 290], [205, 305], [150, 260], [235, 200], [180, 190], [215, 270], [250, 245], [165, 310]]
// The grains that fall from the spoon.
const GRAINS = [[-8, 0], [0, 6], [8, -2], [-2, -8], [6, 10]]

function Words({ x, y, zh, en, anchor = 'middle', color = INK }: { x: number; y: number; zh: string; en: string; anchor?: 'middle' | 'start'; color?: string }) {
  return (
    <>
      <text x={x} y={y} textAnchor={anchor} fontSize="15" fontWeight="900" fill={color}>{zh}</text>
      <text x={x} y={y + 17} textAnchor={anchor} fontSize="12" fontWeight="800" fill={color}>{en}</text>
    </>
  )
}

/** A small cup with water and a heap of sugar that shrinks (`melt` 0 to 1 over `time` s). */
function SmallCup({ x, color, name, time, on, still, stir }: { x: number; color: string; name: [string, string]; time: number; on: boolean; still: boolean; stir?: boolean }) {
  const top = 160, bottom = 320, w = 120
  const run = on && !still
  return (
    <g>
      <path d={`${cupPath(x, top + 30, bottom, w - 6)}Z`} fill={color} opacity={0.55} />
      {/* the heap of sugar at the bottom, shrinking as it dissolves */}
      <motion.ellipse cx={x} cy={bottom - 6} rx={30} fill={SUGAR} stroke={SUGAR_EDGE} strokeWidth="2" initial={{ ry: 12, opacity: 1 }}
        animate={run ? { ry: [12, 12, 2, 2], opacity: [1, 1, 0, 0] } : { ry: 8, opacity: 1 }}
        transition={run ? { duration: time, repeat: Infinity, times: [0, 0.1, 0.8, 1], ease: 'easeInOut' } : { duration: 0 }} />
      {/* water bits jiggling: faster in warm water */}
      {[[-30, 220], [10, 250], [34, 200], [-12, 280]].map(([dx, y], i) => (
        <motion.circle key={i} cx={x + dx} cy={y} r={5} fill="#FFFFFF" opacity={0.8} initial={{ x: 0 }}
          animate={run ? { x: [0, 6, -6, 0] } : { x: 0 }}
          transition={run ? { duration: stir ? 0.5 : 1.6, delay: i * 0.1, repeat: Infinity, ease: 'easeInOut' } : { duration: 0 }} />
      ))}
      <path d={cupPath(x, top, bottom, w)} fill="none" stroke={GLASS} strokeWidth="6" strokeLinejoin="round" />
      {stir && (
        <motion.g initial={{ x: 0 }} animate={run ? { x: [-24, 24, -24] } : { x: 0 }}
          transition={run ? { duration: 1, repeat: Infinity, ease: 'easeInOut' } : { duration: 0 }}>
          <rect x={x - 4} y={top - 40} width={8} height={150} rx={4} fill="#9AA5B1" transform={`rotate(12 ${x} ${top + 40})`} />
        </motion.g>
      )}
      <Words x={x} y={bottom + 24} zh={name[0]} en={name[1]} color={INK} />
    </g>
  )
}

export default function Dissolving({ focus, deeper = false }: SceneProps) {
  const still = useReducedMotion() ?? false
  const pieces = focus === 'pieces'
  const sweet = focus === 'sweet'
  const warm = focus === 'warm'
  const fade = { duration: still ? 0 : 0.5 }
  const loop = (duration: number, delay = 0): Transition => ({ duration, delay, repeat: Infinity, ease: 'easeInOut' })
  return (
    <svg viewBox="0 0 640 420" className="scene" role="img" aria-label="一杯透明的水和一匙糖；糖散成很小的碎片，散在整杯水裡，旁邊有放大圖；還有一杯冷水和一杯溫水比賽誰先溶完 A clear cup of water and a spoon of sugar; the sugar breaks into tiny pieces that spread through the water, with a close-up; and a cup of cold water racing a cup of warm water">
      <defs>
        <clipPath id="ds-zoom"><circle cx={500} cy={180} r={90} /></clipPath>
      </defs>
      <rect width="640" height="420" fill={WALL} />
      <rect y={336} width="640" height="40" fill={COUNTER} />

      {/* One cup, for the first two facts. */}
      <motion.g initial={false} animate={{ opacity: warm ? 0 : 1 }} transition={fade}>
        <path d={`${cupPath(CUP.x, CUP.top + 30, CUP.bottom, CUP.w - 6)}Z`} fill={WATER} />
        {/* the sugar, spread all through the water */}
        {SPREAD.map(([x, y], i) => (
          <motion.circle key={`${x}-${y}`} cx={x} cy={y} r={2.5} fill="#E8A33A" initial={{ opacity: 0.5 }}
            animate={pieces && !still ? { opacity: [0, 0, 0.9, 0.9] } : { opacity: pieces || sweet ? 0.8 : 0.35 }}
            transition={pieces && !still ? { duration: 3, delay: i * 0.05, repeat: Infinity, times: [0, 0.35, 0.7, 1] } : fade} />
        ))}
        {/* the spoon, which tips the sugar in */}
        <motion.g initial={{ y: 0 }}
          animate={pieces && !still ? { y: [0, 12, 12, 0] } : { y: 0 }}
          transition={pieces && !still ? { duration: 3, repeat: Infinity, times: [0, 0.15, 0.4, 0.6] } : fade}>
          <rect x={230} y={104} width={110} height={10} rx={5} fill="#9AA5B1" />
          <ellipse cx={222} cy={110} rx={26} ry={12} fill="#9AA5B1" />
          <ellipse cx={222} cy={104} rx={18} ry={6} fill={SUGAR} stroke={SUGAR_EDGE} strokeWidth="1.5" />
        </motion.g>
        {/* grains fall in and shrink away */}
        {GRAINS.map(([dx, dy], i) => (
          <motion.rect key={i} width={8} height={8} rx={1} fill={SUGAR} stroke={SUGAR_EDGE} strokeWidth="1.5" initial={{ x: 196 + dx, y: 120 + dy, scale: 1, opacity: 0 }}
            animate={pieces && !still
              ? { y: [120 + dy, 120 + dy, 200 + dy, 260 + dy], scale: [1, 1, 1, 0.2], opacity: [0, 1, 1, 0] }
              : { y: 120 + dy, scale: 1, opacity: 0 }}
            transition={pieces && !still ? { duration: 3, repeat: Infinity, times: [0, 0.2, 0.4, 0.7], ease: 'easeIn' } : fade} />
        ))}
        <path d={cupPath(CUP.x, CUP.top, CUP.bottom, CUP.w)} fill="none" stroke={GLASS} strokeWidth="6" strokeLinejoin="round" />
        <path d={`M${CUP.x - 52} ${CUP.top + 20}L${CUP.x - 44} ${CUP.bottom - 20}`} stroke="#FFFFFF" strokeWidth="5" strokeLinecap="round" opacity={0.7} />
        <Words x={CUP.x} y={CUP.bottom + 24} zh="糖水" en="Sugar water" />
      </motion.g>

      {/* Pieces: a magnifier shows sugar pieces mixed among the water. */}
      <motion.g initial={false} animate={{ opacity: pieces ? 1 : 0 }} transition={fade}>
        <path d="M262 236L410 200" stroke="#6B7787" strokeWidth="3" strokeDasharray="6 6" />
        <circle cx={500} cy={180} r={90} fill={WATER} />
        <g clipPath="url(#ds-zoom)">
          {Array.from({ length: 30 }, (_, i) => {
            const x = 420 + (i % 6) * 32 + ((Math.floor(i / 6) % 2) * 16), y = 104 + Math.floor(i / 6) * 34
            return (
              <motion.circle key={i} cx={x} cy={y} r={9} fill="#6FB8EA" initial={{ y: 0 }}
                animate={pieces && !still ? { y: [0, 4, 0] } : { y: 0 }} transition={pieces && !still ? loop(1.4, (i % 5) * 0.15) : fade} />
            )
          })}
          {[[452, 138], [534, 120], [500, 190], [440, 230], [560, 214], [510, 252]].map(([x, y], i) => (
            <motion.rect key={i} x={x - 7} y={y - 7} width={14} height={14} rx={3} fill="#E8A33A" initial={{ x: 0 }}
              animate={pieces && !still ? { x: [0, 6, 0] } : { x: 0 }} transition={pieces && !still ? loop(2, i * 0.2) : fade} />
          ))}
        </g>
        <circle cx={500} cy={180} r={90} fill="none" stroke="#6B7787" strokeWidth="6" />
        <rect x={420} y={286} width={160} height={42} rx={10} fill="#FFFFFF" opacity={0.85} />
        <rect x={430} y={296} width={10} height={10} rx={2} fill="#E8A33A" />
        <text x={446} y={306} fontSize="12" fontWeight="900" fill={INK}>糖 Sugar</text>
        <circle cx={436} cy={318} r={5} fill="#6FB8EA" />
        <text x={446} y={322} fontSize="12" fontWeight="900" fill={INK}>水 Water</text>
        <text x={540} y={312} textAnchor="middle" fontSize="11" fontWeight="800" fill={INK}>放大很多倍</text>
        <text x={540} y={325} textAnchor="middle" fontSize="10" fontWeight="800" fill={INK}>Zoomed in a lot</text>
      </motion.g>

      {/* Sweet: a happy face tastes it, and a cup left out for days dries and leaves the sugar behind. */}
      <motion.g initial={false} animate={{ opacity: sweet ? 1 : 0 }} transition={fade}>
        <circle cx={400} cy={120} r={44} fill="#FFC9A3" />
        <circle cx={386} cy={110} r={4} fill={INK} />
        <circle cx={414} cy={110} r={4} fill={INK} />
        <path d="M382 130Q400 146 418 130" fill="none" stroke={INK} strokeWidth="4" strokeLinecap="round" />
        {[[452, 84], [462, 124], [346, 80]].map(([x, y], i) => (
          <motion.path key={i} d={`M${x} ${y - 8}L${x + 3} ${y - 3}L${x + 8} ${y}L${x + 3} ${y + 3}L${x} ${y + 8}L${x - 3} ${y + 3}L${x - 8} ${y}L${x - 3} ${y - 3}Z`} fill="#FFB400"
            initial={{ scale: 1 }} animate={sweet && !still ? { scale: [0.6, 1.2, 0.6] } : { scale: 1 }} transition={sweet && !still ? loop(1.4, i * 0.3) : fade} />
        ))}
        <Words x={400} y={192} zh="甜甜的！" en="Sweet!" />
        {/* a few days later: the water is gone, the sugar is left */}
        <rect x={470} y={210} width={150} height={120} rx={12} fill="#FFFFFF" opacity={0.8} />
        <path d={cupPath(545, 240, 300, 60)} fill="none" stroke={GLASS} strokeWidth="4" strokeLinejoin="round" />
        {[530, 540, 550, 560, 536, 554].map((x, i) => <rect key={i} x={x - 4} y={i < 4 ? 292 : 286} width={7} height={7} rx={1} fill={SUGAR} stroke={SUGAR_EDGE} strokeWidth="1.5" />)}
        <motion.path d="M520 232Q514 222 520 212T520 192" fill="none" stroke="#6FB8EA" strokeWidth="3" strokeLinecap="round" strokeDasharray="4 6"
          initial={{ strokeDashoffset: 0 }} animate={sweet && !still ? { strokeDashoffset: [0, -20] } : { strokeDashoffset: 0 }}
          transition={sweet && !still ? { duration: 1.2, repeat: Infinity, ease: 'linear' } : fade} />
        <text x={545} y={314} textAnchor="middle" fontSize="12" fontWeight="900" fill={INK}>過幾天，水乾了</text>
        <text x={545} y={327} textAnchor="middle" fontSize="10" fontWeight="800" fill={INK}>Days later, dry</text>
      </motion.g>

      {/* Warm: cold tap water against warm tap water; the warm cup is stirred and its sugar goes first. */}
      <motion.g initial={false} animate={{ opacity: warm ? 1 : 0 }} transition={fade}>
        <SmallCup x={190} color={COLD} name={['冷水', 'Cold water']} time={8} on={warm} still={still} />
        <SmallCup x={440} color={HOT} name={['溫的自來水，攪一攪', 'Warm tap water, stirred']} time={3.5} on={warm} still={still} stir />
        <Words x={315} y={60} zh={deeper ? '熱一點，溶得更多' : '哪一杯先溶完？'} en={deeper ? 'Warmer water holds more sugar' : 'Which one dissolves first?'} />
      </motion.g>

      {LABELS[focus] && <Label text={LABELS[focus]} />}
    </svg>
  )
}
