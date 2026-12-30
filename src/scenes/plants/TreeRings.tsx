import { motion, useReducedMotion, type Transition } from 'motion/react'
import Label from '../physics/Label.tsx'
import type { SceneProps } from '../types.ts'

// A tree stump in the grass on the left (the tree was cut long ago; nobody cuts a tree here), and a big
// close-up of its top on the right: eight years of rings, each a wide light band and a thin dark band,
// inside the bark. `ring` lights the rings one by one from the middle out, counting the years, until
// "8 rings = 8 years old". `width`'s and `lightdark`'s notes sit on the left: `lightdark` lights one year's
// light band (spring and early summer) and dark band (late summer and autumn); `width` lights a wide ring
// (a wet year, with a rain cloud) and a narrow ring (a dry year, with a sun). The deeper fact (大 only,
// `ring`) shows a card: a special drill takes a thin core from a living tree, the hole is sealed, and
// matched rings reach back over 10,000 years. With reduced motion everything stays still.

const LABELS: Record<string, string> = {
  ring: '一年多一圈 One new ring a year',
  lightdark: '一圈淺加一圈深是一年 Light + dark = one year',
  width: '寬年輪雨多，窄年輪很乾 Wide = wet, narrow = dry',
}
const INK = '#4A3410'
const LIGHT = '#EBD3A6'
const DARK = '#A0703E'
const BARK = '#6B4426'
const GOLD = '#E8A33A'
const C = { x: 460, y: 198 }
const PITH = 6
// Each year's light (early) and dark (late) wood, from the middle out. Years 5 (wet) and 6 (dry).
const EARLY = [14, 16, 6, 15, 17, 5, 14, 13]
const LATE = [4, 4, 3, 4, 4, 3, 4, 4]
const YEARS = EARLY.reduce<{ inner: number; mid: number; outer: number }[]>((acc, e, i) => {
  const inner = i ? acc[i - 1].outer : PITH
  acc.push({ inner, mid: inner + e, outer: inner + e + LATE[i] })
  return acc
}, [])
const R = YEARS[YEARS.length - 1].outer
const WET = 4
const DRY = 5
const ONE = 3
/** A point on a circle round the middle of the disc. */
const at = (r: number, deg: number) => ({ x: C.x + r * Math.cos((deg * Math.PI) / 180), y: C.y + r * Math.sin((deg * Math.PI) / 180) })

export default function TreeRings({ focus, deeper = false }: SceneProps) {
  const still = useReducedMotion() ?? false
  const ring = focus === 'ring'
  const lightdark = focus === 'lightdark'
  const width = focus === 'width'
  const core = ring && deeper
  const count = ring && !core
  const fade = { duration: still ? 0 : 0.5 }
  const loop = (duration: number, delay = 0): Transition => ({ duration, delay, repeat: Infinity, ease: 'easeInOut' })
  const run = (on: boolean) => on && !still
  // The counting: each year lights at its own moment in a 9-second loop.
  const start = (i: number) => 0.06 + i * 0.1
  const wetAt = at((YEARS[WET].inner + YEARS[WET].outer) / 2, 205)
  const dryAt = at((YEARS[DRY].inner + YEARS[DRY].outer) / 2, 150)
  const lightAt = at((YEARS[ONE].inner + YEARS[ONE].mid) / 2, 200)
  const darkAt = at((YEARS[ONE].mid + YEARS[ONE].outer) / 2, 160)
  return (
    <svg viewBox="0 0 640 420" className="scene" role="img" aria-label="草地上一個很久以前留下的樹樁，旁邊是樹樁頂面的放大圖：八圈年輪，每圈有寬寬的淺色木頭和窄窄的深色木頭，外面是樹皮 A tree stump left in the grass long ago, beside a close-up of its top: eight rings, each with wide light wood and thin dark wood, inside the bark">
      <rect width="640" height="420" fill="#E6F0DC" />
      <rect y={300} width="640" height="120" fill="#A8C98A" />

      {/* The stump. */}
      <path d="M92 290V346Q150 362 208 346V290Z" fill={BARK} />
      <ellipse cx={150} cy={290} rx={58} ry={16} fill={LIGHT} stroke={BARK} strokeWidth="5" />
      {[44, 32, 22, 12].map((rx) => <ellipse key={rx} cx={150} cy={290} rx={rx} ry={rx * 0.27} fill="none" stroke={DARK} strokeWidth="2" />)}
      <path d="M86 350q10 -10 14 0M200 350q8 -12 14 0" stroke="#6E9A4A" strokeWidth="3" fill="none" />
      <motion.path d="M208 284L326 236M208 300L330 290" stroke="#6B7787" strokeWidth="2.5" strokeDasharray="6 6" initial={false}
        animate={{ opacity: core ? 0 : 1 }} transition={fade} />

      {/* The close-up: bark, then each year's dark and light wood from the outside in. */}
      <circle cx={C.x} cy={C.y} r={R + 10} fill={BARK} />
      {[...YEARS].reverse().map((y) => (
        <g key={y.inner}>
          <circle cx={C.x} cy={C.y} r={y.outer} fill={DARK} />
          <circle cx={C.x} cy={C.y} r={y.mid} fill={LIGHT} />
        </g>
      ))}
      <circle cx={C.x} cy={C.y} r={PITH} fill={DARK} />

      {/* Ring: each year lights up in turn, from the middle out. */}
      {YEARS.map((y, i) => (
        <motion.circle key={y.inner} cx={C.x} cy={C.y} r={(y.mid + y.outer) / 2} fill="none" stroke={GOLD} strokeWidth="5"
          initial={{ opacity: 0 }}
          animate={run(count) ? { opacity: [0, 0, 1, 1, 0] } : { opacity: count ? 1 : 0 }}
          transition={run(count) ? { duration: 9, repeat: Infinity, ease: 'linear', times: [0, start(i), start(i) + 0.03, 0.92, 1] } : fade} />
      ))}
      <motion.g initial={false} animate={{ opacity: count ? 1 : 0 }} transition={fade}>
        <text x={150} y={70} textAnchor="middle" fontSize="18" fontWeight="900" fill={INK}>數一數年輪</text>
        <text x={150} y={92} textAnchor="middle" fontSize="14" fontWeight="800" fill={INK}>Count the rings</text>
        {!still && YEARS.map((y, i) => (
          <motion.g key={y.inner} initial={{ opacity: 0 }}
            animate={run(count) ? { opacity: [0, 0, 1, 1, 0, 0] } : { opacity: 0 }}
            transition={run(count) ? { duration: 9, repeat: Infinity, ease: 'linear', times: [0, start(i), start(i) + 0.02, start(i) + 0.09, start(i) + 0.1, 1] } : fade}>
            <text x={150} y={156} textAnchor="middle" fontSize="34" fontWeight="900" fill="#B35A00">{`第 ${i + 1} 年`}</text>
            <text x={150} y={184} textAnchor="middle" fontSize="18" fontWeight="800" fill="#B35A00">{`Year ${i + 1}`}</text>
          </motion.g>
        ))}
        <rect x={56} y={210} width={188} height={56} rx={14} fill="#FFFFFF" />
        <text x={150} y={234} textAnchor="middle" fontSize="17" fontWeight="900" fill={INK}>8 圈 = 8 歲</text>
        <text x={150} y={254} textAnchor="middle" fontSize="13" fontWeight="800" fill={INK}>8 rings = 8 years old</text>
      </motion.g>

      {/* Light and dark: one year's two bands, with their seasons. */}
      <motion.g initial={false} animate={{ opacity: lightdark ? 1 : 0 }} transition={fade}>
        <motion.circle cx={C.x} cy={C.y} r={(YEARS[ONE].inner + YEARS[ONE].mid) / 2} fill="none" stroke="#FFF6D8"
          strokeWidth={YEARS[ONE].mid - YEARS[ONE].inner} initial={{ opacity: 0.8 }}
          animate={run(lightdark) ? { opacity: [0.3, 1, 0.3] } : { opacity: 0.8 }} transition={run(lightdark) ? loop(2) : fade} />
        <motion.circle cx={C.x} cy={C.y} r={(YEARS[ONE].mid + YEARS[ONE].outer) / 2} fill="none" stroke="#5A3410"
          strokeWidth={YEARS[ONE].outer - YEARS[ONE].mid} initial={{ opacity: 0.8 }}
          animate={run(lightdark) ? { opacity: [1, 0.3, 1] } : { opacity: 0.8 }} transition={run(lightdark) ? loop(2) : fade} />
        <rect x={24} y={60} width={26} height={26} rx={5} fill={LIGHT} stroke={DARK} strokeWidth="2" />
        <text x={60} y={72} fontSize="15" fontWeight="900" fill={INK}>淺色：春天、初夏</text>
        <text x={60} y={90} fontSize="12" fontWeight="800" fill={INK}>Light: spring, early summer</text>
        <text x={60} y={108} fontSize="12" fontWeight="800" fill={INK}>長得快 Grows fast</text>
        <rect x={24} y={140} width={26} height={26} rx={5} fill={DARK} />
        <text x={60} y={152} fontSize="15" fontWeight="900" fill={INK}>深色：夏末、秋天</text>
        <text x={60} y={170} fontSize="12" fontWeight="800" fill={INK}>Dark: late summer, autumn</text>
        <text x={60} y={188} fontSize="12" fontWeight="800" fill={INK}>長得慢 Grows slowly</text>
        <path d={`M232 92L${lightAt.x} ${lightAt.y}`} stroke="#33475B" strokeWidth="2.5" />
        <path d={`M232 170L${darkAt.x} ${darkAt.y}`} stroke="#33475B" strokeWidth="2.5" />
        <circle cx={lightAt.x} cy={lightAt.y} r={4} fill="#33475B" />
        <circle cx={darkAt.x} cy={darkAt.y} r={4} fill="#33475B" />
        <rect x={40} y={214} width={210} height={52} rx={14} fill="#FFFFFF" />
        <text x={145} y={236} textAnchor="middle" fontSize="16" fontWeight="900" fill={INK}>淺 + 深 = 一年</text>
        <text x={145} y={255} textAnchor="middle" fontSize="13" fontWeight="800" fill={INK}>Light + dark = 1 year</text>
      </motion.g>

      {/* Width: a wide ring from a wet year, a narrow ring from a dry year. */}
      <motion.g initial={false} animate={{ opacity: width ? 1 : 0 }} transition={fade}>
        <motion.circle cx={C.x} cy={C.y} r={(YEARS[WET].inner + YEARS[WET].outer) / 2} fill="none" stroke="#3E8FD8"
          strokeWidth={YEARS[WET].outer - YEARS[WET].inner} initial={{ opacity: 0.45 }}
          animate={run(width) ? { opacity: [0.2, 0.6, 0.2] } : { opacity: 0.45 }} transition={run(width) ? loop(2.4) : fade} />
        <motion.circle cx={C.x} cy={C.y} r={(YEARS[DRY].inner + YEARS[DRY].outer) / 2} fill="none" stroke="#F07A24"
          strokeWidth={YEARS[DRY].outer - YEARS[DRY].inner} initial={{ opacity: 0.8 }}
          animate={run(width) ? { opacity: [1, 0.4, 1] } : { opacity: 0.8 }} transition={run(width) ? loop(2.4) : fade} />
        {/* A rain cloud. */}
        <g transform="translate(62 84)">
          <circle cx={-14} cy={0} r={14} fill="#B8C4D4" />
          <circle cx={6} cy={-8} r={18} fill="#B8C4D4" />
          <circle cx={24} cy={2} r={12} fill="#B8C4D4" />
          {[-14, 2, 18].map((x, i) => (
            <motion.path key={x} d={`M${x} 18l-4 10`} stroke="#3E8FD8" strokeWidth="3" strokeLinecap="round" initial={{ y: 0, opacity: 1 }}
              animate={run(width) ? { y: [0, 12], opacity: [1, 0] } : { y: 0, opacity: 1 }}
              transition={run(width) ? { duration: 0.9, delay: i * 0.25, repeat: Infinity, ease: 'linear' } : fade} />
          ))}
        </g>
        <text x={110} y={80} fontSize="15" fontWeight="900" fill={INK}>雨多 → 寬</text>
        <text x={110} y={98} fontSize="12" fontWeight="800" fill={INK}>Wet year → wide</text>
        <path d={`M228 90L${wetAt.x} ${wetAt.y}`} stroke="#33475B" strokeWidth="2.5" />
        <circle cx={wetAt.x} cy={wetAt.y} r={4} fill="#33475B" />
        {/* A hot sun. */}
        <g transform="translate(62 200)">
          <motion.g initial={{ rotate: 0 }} animate={run(width) ? { rotate: [0, 45] } : { rotate: 0 }}
            transition={run(width) ? { duration: 3, repeat: Infinity, ease: 'linear' } : fade}>
            {Array.from({ length: 8 }, (_, i) => (
              <path key={i} d="M0 -26V-34" stroke="#F2A830" strokeWidth="4" strokeLinecap="round" transform={`rotate(${i * 45})`} />
            ))}
          </motion.g>
          <circle r={18} fill="#FFC93A" />
        </g>
        <text x={110} y={196} fontSize="15" fontWeight="900" fill={INK}>很乾 → 窄</text>
        <text x={110} y={214} fontSize="12" fontWeight="800" fill={INK}>Dry year → narrow</text>
        <path d={`M228 206L${dryAt.x} ${dryAt.y}`} stroke="#33475B" strokeWidth="2.5" />
        <circle cx={dryAt.x} cy={dryAt.y} r={4} fill="#33475B" />
      </motion.g>

      {/* Deeper: a card about taking a thin core from a living tree. */}
      <motion.g initial={false} animate={{ opacity: core ? 1 : 0 }} transition={fade}>
        <rect x={16} y={24} width={290} height={344} rx={18} fill="#FFFFFF" stroke="#C9B79C" strokeWidth="3" />
        <text x={161} y={54} textAnchor="middle" fontSize="16" fontWeight="900" fill={INK}>不用砍樹</text>
        <text x={161} y={74} textAnchor="middle" fontSize="13" fontWeight="800" fill={INK}>No need to cut the tree down</text>
        {/* A living tree's trunk, with leaves at the top. */}
        <rect x={40} y={110} width={52} height={200} fill={BARK} />
        <circle cx={66} cy={104} r={30} fill="#5FA052" />
        <circle cx={44} cy={118} r={18} fill="#5FA052" />
        <circle cx={90} cy={116} r={20} fill="#5FA052" />
        <circle cx={92} cy={200} r={4} fill="#3A2410" />
        {/* The thin core, striped with the tree's rings, slides out. */}
        <motion.g initial={{ x: 0 }} animate={run(core) ? { x: [0, 0, 20, 20] } : { x: 20 }}
          transition={run(core) ? { duration: 4, repeat: Infinity, ease: 'easeInOut', times: [0, 0.2, 0.6, 1] } : fade}>
          {Array.from({ length: 12 }, (_, i) => (
            <rect key={i} x={110 + i * 12} y={194} width={12} height={12} fill={i % 2 ? DARK : LIGHT} />
          ))}
          <rect x={110} y={194} width={144} height={12} fill="none" stroke={BARK} strokeWidth="1.5" />
        </motion.g>
        <text x={196} y={176} textAnchor="middle" fontSize="13" fontWeight="900" fill={INK}>細細的一條木頭</text>
        <text x={196} y={226} textAnchor="middle" fontSize="12" fontWeight="800" fill={INK}>A thin core of wood</text>
        <text x={190} y={262} textAnchor="middle" fontSize="13" fontWeight="900" fill={INK}>小洞會封好</text>
        <text x={190} y={280} textAnchor="middle" fontSize="12" fontWeight="800" fill={INK}>The hole is sealed</text>
        <rect x={34} y={316} width={254} height={42} rx={10} fill="#FFF2D0" />
        <text x={161} y={334} textAnchor="middle" fontSize="14" fontWeight="900" fill={INK}>紀錄接回一萬多年前</text>
        <text x={161} y={351} textAnchor="middle" fontSize="12" fontWeight="800" fill={INK}>Records go back 10,000+ years</text>
      </motion.g>

      {LABELS[focus] && <Label text={core ? '科學家用年輪讀過去 Scientists read the past' : LABELS[focus]} />}
    </svg>
  )
}
