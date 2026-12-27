import { motion, useReducedMotion, type Transition } from 'motion/react'
import Label from '../physics/Label.tsx'
import type { SceneProps } from '../types.ts'

// An induction stove cut open, seen from the side, with an iron pot of water on its black glass top.
// Under the glass, a copper coil shows as two bundles of wire dots. `coil` lights the coil and pulses
// dashed blue field loops up through the glass into the pot; their arrows flip about twice a second,
// with a side panel: the field flips over 20,000 times a second. `pot` makes small orange swirls (eddy
// currents) turn in the pot's base, which glows; the water bubbles and the glass stays dark, with a
// magnifier on the base. `magnet` shows two small pots: a magnet sticks to the iron pot, which gets
// hot; on the aluminium pot the magnet slides off and there is no heat. With reduced motion everything
// stays still.

const LABELS: Record<string, string> = {
  coil: '線圈做出磁場 The coil makes magnetism',
  pot: '鍋子自己變熱 The pot heats itself',
  magnet: '磁鐵吸得住才會熱 Iron pots heat up',
}
const HIGHLIGHT = '#E8A33A'
const WARM = '#F07A24'
const FIELD = '#2F8FE0'
const COPPER = '#B5652E'
const IRON = '#5B6573'
const WATER = '#6FB7F0'
// The coil's wire dots: two bundles, one each side of the middle, in two rows.
const WIRES = [130, 150, 170, 190, 210, 230, 270, 290, 310, 330, 350, 370].flatMap((x) => [
  { x, y: 284 },
  { x, y: 302 },
])
// The field loops round each bundle.
const LOOPS = [180, 320]
// Eddy currents in the pot's base.
const SWIRLS = [180, 215, 250, 285, 320]

export default function InductionStove({ focus }: SceneProps) {
  const still = useReducedMotion() ?? false
  const coil = focus === 'coil'
  const pot = focus === 'pot'
  const magnet = focus === 'magnet'
  const fade = { duration: still ? 0 : 0.5 }
  const loop = (duration: number, delay = 0): Transition => ({ duration, delay, repeat: Infinity, ease: 'easeInOut' })
  // The field's arrows flip: right for half a second, then left.
  const flipArrow = { scaleX: [1, 1, -1, -1, 1] }
  const flipTiming: Transition = { duration: 1, times: [0, 0.45, 0.5, 0.95, 1], repeat: Infinity, ease: 'linear' }
  return (
    <svg viewBox="0 0 640 420" className="scene" role="img" aria-label="電磁爐剖面：黑色玻璃面板上放著一個裝水的鐵鍋，面板下面有銅線圈，旁邊有磁場、渦電流的放大圖，還有一個鐵鍋和一個鋁鍋 An induction stove cut open: an iron pot of water on the black glass top, a copper coil under the glass, with the magnetic field, a close-up of eddy currents, and an iron pot beside an aluminium pot">
      <rect width="640" height="420" fill="#E0E7EF" />
      <rect y={340} width="640" height="34" fill="#C9B79C" />

      {/* The stove body, cut open, and its black glass top. */}
      <rect x={90} y={258} width={320} height={82} rx={10} fill="#4A5361" />
      <rect x={104} y={266} width={292} height={62} rx={6} fill="#DDE3EA" />
      <rect x={84} y={248} width={332} height={12} rx={4} fill="#1F2A36" />
      <text x={46} y={248} textAnchor="middle" fontSize="13" fontWeight="900" fill="#33475B">玻璃面板</text>
      <text x={46} y={263} textAnchor="middle" fontSize="11" fontWeight="800" fill="#33475B">Glass top</text>
      <text x={46} y={292} textAnchor="middle" fontSize="13" fontWeight="900" fill="#33475B">銅線圈</text>
      <text x={46} y={307} textAnchor="middle" fontSize="11" fontWeight="800" fill="#33475B">Coil</text>

      {/* The coil. */}
      {WIRES.map((w) => (
        <motion.circle key={`${w.x}-${w.y}`} cx={w.x} cy={w.y} r={7} stroke="#7A3F18" strokeWidth="2" initial={false}
          animate={{ fill: coil ? HIGHLIGHT : COPPER }} transition={fade} />
      ))}

      {/* The iron pot of water. */}
      <motion.rect x={150} y={160} width={200} height={90} rx={8} initial={false}
        animate={{ fill: IRON, stroke: magnet ? HIGHLIGHT : IRON }} strokeWidth="6" transition={fade} />
      <rect x={120} y={172} width={32} height={10} rx={4} fill="#2F3640" />
      <rect x={348} y={172} width={32} height={10} rx={4} fill="#2F3640" />
      <rect x={162} y={160} width={176} height={72} fill="#FFF8E8" />
      <rect x={162} y={186} width={176} height={46} fill={WATER} />
      <text x={250} y={150} textAnchor="middle" fontSize="13" fontWeight="900" fill="#33475B">鐵鍋 Iron pot</text>
      {/* The pot's base: it glows in `pot`. */}
      <motion.rect x={150} y={232} width={200} height={16} initial={false}
        animate={{ fill: pot ? WARM : IRON }} transition={fade} />

      {/* Coil: field loops pulse up through the glass; their arrows flip. */}
      <motion.g initial={false} animate={{ opacity: coil ? 1 : 0 }} transition={fade}>
        {LOOPS.map((x, i) => (
          <motion.g key={x} initial={{ opacity: 1 }}
            animate={coil && !still ? { opacity: [0.45, 1, 0.45] } : { opacity: 1 }}
            transition={coil && !still ? loop(1, i * 0.1) : fade}>
            <ellipse cx={x} cy={286} rx={46} ry={54} fill="none" stroke={FIELD} strokeWidth="4" strokeDasharray="10 7" />
            <motion.path d={`M${x - 9} 222l18 10-18 10z`} fill={FIELD}
              style={{ transformBox: 'fill-box', transformOrigin: '50% 50%' }} initial={{ scaleX: 1 }}
              animate={coil && !still ? flipArrow : { scaleX: 1 }}
              transition={coil && !still ? flipTiming : fade} />
          </motion.g>
        ))}
        <rect x={436} y={90} width={184} height={220} rx={14} fill="#FFFFFF" stroke={FIELD} strokeWidth="3" />
        <text x={528} y={118} textAnchor="middle" fontSize="15" fontWeight="900" fill="#1D4F8C">磁場來回翻轉</text>
        <text x={528} y={136} textAnchor="middle" fontSize="12" fontWeight="800" fill="#33475B">The field keeps flipping</text>
        <motion.path d="M500 160h56m-12-10l14 10-14 10" fill="none" stroke={FIELD} strokeWidth="5" strokeLinecap="round"
          strokeLinejoin="round" style={{ transformBox: 'fill-box', transformOrigin: '50% 50%' }} initial={{ scaleX: 1 }}
          animate={coil && !still ? flipArrow : { scaleX: 1 }}
          transition={coil && !still ? flipTiming : fade} />
        <text x={528} y={204} textAnchor="middle" fontSize="13" fontWeight="900" fill="#33475B">每秒兩萬次以上</text>
        <text x={528} y={220} textAnchor="middle" fontSize="12" fontWeight="800" fill="#33475B">Over 20,000 times a second</text>
        <text x={528} y={262} textAnchor="middle" fontSize="13" fontWeight="900" fill="#33475B">線圈幾乎不熱</text>
        <text x={528} y={278} textAnchor="middle" fontSize="12" fontWeight="800" fill="#33475B">The coil stays cool</text>
      </motion.g>

      {/* Pot: eddy currents turn in the base, and the water bubbles. */}
      <motion.g initial={false} animate={{ opacity: pot ? 1 : 0 }} transition={fade}>
        {SWIRLS.map((x, i) => (
          <motion.circle key={x} cx={x} cy={240} r={6} fill="none" stroke="#FFF1C9" strokeWidth="2.5" strokeDasharray="8 5"
            style={{ transformBox: 'fill-box', transformOrigin: '50% 50%' }} initial={{ rotate: 0 }}
            animate={pot && !still ? { rotate: [0, 360] } : { rotate: 0 }}
            transition={pot && !still ? { duration: 1.2, delay: i * 0.1, repeat: Infinity, ease: 'linear' } : fade} />
        ))}
        {[184, 232, 268, 316].map((x, i) => (
          <motion.circle key={x} cx={x} cy={226} r={4} fill="#FFFFFF" initial={{ y: 0, opacity: 1 }}
            animate={pot && !still ? { y: [0, -34], opacity: [1, 1, 0] } : { y: -16, opacity: 1 }}
            transition={pot && !still ? loop(1.4, i * 0.35) : fade} />
        ))}
        {[200, 250, 300].map((x, i) => (
          <motion.path key={x} d={`M${x} 140q-6-8 0-16t0-16`} fill="none" stroke={WARM} strokeWidth="3" strokeLinecap="round"
            initial={{ y: 0, opacity: 1 }}
            animate={pot && !still ? { y: [0, -10], opacity: [0, 1, 0] } : { y: -4, opacity: 1 }}
            transition={pot && !still ? loop(2, i * 0.5) : fade} />
        ))}
        {/* A magnifier on the base. */}
        <path d="M330 240L454 200" stroke="#6B7787" strokeWidth="3" strokeDasharray="6 6" />
        <circle cx={530} cy={180} r={80} fill="#FFF8E8" stroke="#6B7787" strokeWidth="6" />
        <rect x={454} y={150} width={152} height={60} fill={WARM} />
        {[490, 530, 570].map((x, i) => (
          <motion.g key={x} style={{ transformBox: 'fill-box', transformOrigin: '50% 50%' }} initial={{ rotate: 0 }}
            animate={pot && !still ? { rotate: [0, 360] } : { rotate: 0 }}
            transition={pot && !still ? { duration: 1.6, delay: i * 0.2, repeat: Infinity, ease: 'linear' } : fade}>
            <circle cx={x} cy={180} r={15} fill="none" stroke="#FFF1C9" strokeWidth="4" strokeDasharray="20 8" />
            <path d={`M${x + 15} 172l-6 10h12z`} fill="#FFF1C9" />
          </motion.g>
        ))}
        <text x={530} y={286} textAnchor="middle" fontSize="15" fontWeight="900" fill="#33475B">渦電流</text>
        <text x={530} y={304} textAnchor="middle" fontSize="13" fontWeight="800" fill="#33475B">Eddy currents</text>
      </motion.g>

      {/* Magnet: a magnet sticks to the iron pot, but slides off the aluminium one. */}
      <motion.g initial={false} animate={{ opacity: magnet ? 1 : 0 }} transition={fade}>
        <rect x={430} y={258} width={196} height={10} rx={4} fill="#1F2A36" />
        {/* The iron pot gets hot. */}
        <rect x={440} y={204} width={76} height={54} rx={6} fill={IRON} />
        <rect x={428} y={212} width={14} height={7} rx={3} fill="#2F3640" />
        <rect x={514} y={212} width={14} height={7} rx={3} fill="#2F3640" />
        <rect x={468} y={218} width={22} height={16} rx={3} fill="#E0463A" />
        {[458, 478, 498].map((x, i) => (
          <motion.path key={x} d={`M${x} 194q-5-7 0-14t0-14`} fill="none" stroke={WARM} strokeWidth="3" strokeLinecap="round"
            initial={{ y: 0, opacity: 1 }}
            animate={magnet && !still ? { y: [0, -8], opacity: [0, 1, 0] } : { y: -3, opacity: 1 }}
            transition={magnet && !still ? loop(2, i * 0.5) : fade} />
        ))}
        <text x={478} y={290} textAnchor="middle" fontSize="13" fontWeight="900" fill="#33475B">鐵鍋 Iron</text>
        <text x={478} y={306} textAnchor="middle" fontSize="12" fontWeight="900" fill="#2E7D32">✓ 會熱 Gets hot</text>
        {/* The aluminium pot: the magnet slides off, no heat. */}
        <rect x={546} y={204} width={70} height={54} rx={6} fill="#D5DBE2" stroke="#9AA7B8" strokeWidth="2" />
        <motion.rect x={570} y={218} width={22} height={16} rx={3} fill="#E0463A" initial={{ y: 0, opacity: 1 }}
          animate={magnet && !still ? { y: [0, 0, 30, 30], opacity: [1, 1, 1, 0] } : { y: 30, opacity: 1 }}
          transition={magnet && !still ? { duration: 2.4, times: [0, 0.3, 0.7, 1], repeat: Infinity, ease: 'easeIn' } : fade} />
        <text x={581} y={290} textAnchor="middle" fontSize="13" fontWeight="900" fill="#33475B">鋁鍋 Aluminium</text>
        <text x={581} y={306} textAnchor="middle" fontSize="12" fontWeight="900" fill="#C62828">✗ 不會熱 No heat</text>
        <text x={528} y={110} textAnchor="middle" fontSize="15" fontWeight="900" fill="#33475B">用磁鐵試一試</text>
        <text x={528} y={128} textAnchor="middle" fontSize="13" fontWeight="800" fill="#33475B">Test with a magnet</text>
      </motion.g>

      {LABELS[focus] && <Label text={LABELS[focus]} />}
    </svg>
  )
}
