import { motion, useReducedMotion, type Transition } from 'motion/react'
import Label from '../physics/Label.tsx'
import type { SceneProps } from '../types.ts'

// An air fryer cut open, seen from the front. At the top, a fan and an orange zigzag heater; below
// them, a basket of fries in the drawer. `fan` spins the fan and sends dashed hot-air arrows down the
// sides, under the basket and up through the fries. `water` sends tiny blue drops off the fries, turns
// them golden with a little sparkle, and a magnifier shows water leaving one fry as steam. `oil` shows a
// pot of oil with thick heat arrows next to a small air fryer with thin ones, and a bar chart: the oil
// bar is six times taller. With reduced motion everything stays still.

const LABELS: Record<string, string> = {
  fan: '風扇吹著熱風 A fan blows hot air',
  water: '烘乾外面就變脆 Dry outside, crispy food',
  oil: '熱油傳熱比較快 Hot oil passes heat faster',
}
const HIGHLIGHT = '#E8A33A'
const WARM = '#F07A24'
const WATER = '#4A90D9'
const PALE = '#F6E7A1'
const GOLD = '#E3A23B'
const OIL = '#F5C542'
// The fries in the basket: x, y and tilt.
const FRIES = [
  [214, 236, -20], [236, 244, 15], [258, 232, -8], [280, 246, 22], [302, 238, -14],
  [224, 262, 30], [250, 264, -25], [276, 266, 10], [300, 262, -30],
]
// The hot air's ways: from the fan down each side, under the basket and up through the fries.
const AIR = ['M232 150H182V302H226V236', 'M288 150H338V302H294V236']
// The heater: a zigzag across the top.
const HEATER = 'M184 140l10-10 10 10 10-10 10 10 10-10 10 10 10-10 10 10 10-10 10 10 10-10 10 10 10-10 10 10 10-10 10 10'

export default function AirFryer({ focus }: SceneProps) {
  const still = useReducedMotion() ?? false
  const fan = focus === 'fan'
  const water = focus === 'water'
  const oil = focus === 'oil'
  const fade = { duration: still ? 0 : 0.5 }
  const loop = (duration: number, delay = 0): Transition => ({ duration, delay, repeat: Infinity, ease: 'easeInOut' })
  return (
    <svg viewBox="0 0 640 420" className="scene" role="img" aria-label="氣炸鍋剖面：上面有風扇和加熱器，下面的籃子裡有薯條，旁邊有放大的薯條、一鍋熱油和比較熱量的長條圖 An air fryer cut open: a fan and a heater at the top and a basket of fries below, with a fry up close, a pot of hot oil and a bar chart comparing the heat">
      <rect width="640" height="420" fill="#E0E7EF" />
      <rect y={340} width="640" height="34" fill="#C9B79C" />

      {/* The air fryer body, cut open, and the drawer handle. */}
      <rect x={150} y={60} width={220} height={274} rx={26} fill="#3A4250" />
      <rect x={166} y={78} width={188} height={240} rx={10} fill="#FFF1DE" />
      <rect x={370} y={238} width={40} height={18} rx={6} fill="#2F3640" />
      <rect x={170} y={334} width={30} height={6} rx={2} fill="#2F3640" />
      <rect x={320} y={334} width={30} height={6} rx={2} fill="#2F3640" />

      {/* The fan. */}
      <motion.g style={{ transformBox: 'fill-box', transformOrigin: '50% 50%' }} initial={{ rotate: 0 }}
        animate={fan && !still ? { rotate: [0, 360] } : { rotate: 0 }}
        transition={fan && !still ? { duration: 0.8, repeat: Infinity, ease: 'linear' } : fade}>
        {[0, 90, 180, 270].map((a) => (
          <ellipse key={a} cx={271} cy={98} rx={11} ry={5} transform={`rotate(${a} 260 98)`}
            fill={fan ? HIGHLIGHT : '#7D8FA6'} />
        ))}
        <circle cx={260} cy={98} r={5} fill="#33475B" />
      </motion.g>
      {/* The heater. */}
      <motion.path d={HEATER} fill="none" strokeWidth="5" strokeLinejoin="round" initial={false}
        animate={{ stroke: fan ? '#E0463A' : WARM }} transition={fade} />

      {/* The basket and the fries. */}
      <rect x={196} y={206} width={128} height={84} rx={6} fill="#FFFFFF" fillOpacity={0.4} stroke="#6B7787" strokeWidth="4" />
      {FRIES.map(([x, y, a], i) => (
        <g key={i} transform={`rotate(${a} ${x} ${y})`}>
          <motion.rect x={x - 5} y={y - 14} width={10} height={28} rx={3} stroke="#B07A3E" strokeWidth="1.5" initial={false}
            animate={{ fill: water ? GOLD : PALE }} transition={still ? fade : { duration: 3 }} />
        </g>
      ))}
      {[214, 236, 258, 280, 302].map((x) => (
        <path key={x} d={`M${x} 288v-10`} stroke="#6B7787" strokeWidth="2" />
      ))}

      {/* Names of the parts. */}
      <path d="M112 100H236M112 136H182M112 248H196" stroke="#33475B" strokeWidth="2" strokeDasharray="4 4" />
      <text x={62} y={98} textAnchor="middle" fontSize="13" fontWeight="900" fill="#33475B">風扇</text>
      <text x={62} y={113} textAnchor="middle" fontSize="11" fontWeight="800" fill="#33475B">Fan</text>
      <text x={62} y={134} textAnchor="middle" fontSize="13" fontWeight="900" fill="#33475B">加熱器</text>
      <text x={62} y={149} textAnchor="middle" fontSize="11" fontWeight="800" fill="#33475B">Heater</text>
      <text x={62} y={246} textAnchor="middle" fontSize="13" fontWeight="900" fill="#33475B">籃子</text>
      <text x={62} y={261} textAnchor="middle" fontSize="11" fontWeight="800" fill="#33475B">Basket</text>

      {/* Fan: hot air goes round the basket and up through the fries. */}
      <motion.g initial={false} animate={{ opacity: fan ? 1 : 0 }} transition={fade}>
        {AIR.map((d) => (
          <motion.path key={d} d={d} fill="none" stroke={WARM} strokeWidth="5" strokeDasharray="12 9" strokeLinejoin="round"
            strokeLinecap="round" initial={{ strokeDashoffset: 0 }}
            animate={fan && !still ? { strokeDashoffset: [0, -84] } : { strokeDashoffset: 0 }}
            transition={fan && !still ? { duration: 1.2, repeat: Infinity, ease: 'linear' } : fade} />
        ))}
        <path d="M218 238l8-12 8 12z M286 238l8-12 8 12z" fill={WARM} />
        <rect x={430} y={110} width={186} height={170} rx={14} fill="#FFFFFF" stroke={WARM} strokeWidth="3" />
        <text x={523} y={140} textAnchor="middle" fontSize="15" fontWeight="900" fill="#33475B">熱風一直轉</text>
        <text x={523} y={158} textAnchor="middle" fontSize="13" fontWeight="800" fill="#33475B">Hot air whirls round</text>
        <motion.path d="M523 182a26 26 0 1 1-26 26" fill="none" stroke={WARM} strokeWidth="5" strokeLinecap="round"
          style={{ transformBox: 'fill-box', transformOrigin: '50% 50%' }} initial={{ rotate: 0 }}
          animate={fan && !still ? { rotate: [0, 360] } : { rotate: 0 }}
          transition={fan && !still ? { duration: 2, repeat: Infinity, ease: 'linear' } : fade} />
        <text x={523} y={258} textAnchor="middle" fontSize="12" fontWeight="800" fill="#33475B">沒有一鍋油 No pot of oil</text>
      </motion.g>

      {/* Water: drops leave the fries, which turn golden and crispy. */}
      <motion.g initial={false} animate={{ opacity: water ? 1 : 0 }} transition={fade}>
        {[214, 244, 268, 296, 318].map((x, i) => (
          <motion.path key={x} d={`M${x} 214c-4 6-5 8-5 10a5 5 0 0 0 10 0c0-2-1-4-5-10z`} fill={WATER}
            initial={{ y: 0, opacity: 1 }}
            animate={water && !still ? { y: [0, -50], opacity: [1, 1, 0] } : { y: -26, opacity: 1 }}
            transition={water && !still ? loop(1.8, i * 0.35) : fade} />
        ))}
        <motion.path d="M300 226l3 8 8 3-8 3-3 8-3-8-8-3 8-3z" fill="#FFFFFF" stroke={HIGHLIGHT} strokeWidth="1.5"
          initial={{ opacity: 1 }}
          animate={water && !still ? { opacity: [0, 1, 0] } : { opacity: 1 }}
          transition={water && !still ? loop(1.6) : fade} />
        {/* A magnifier on one fry. */}
        <path d="M262 236L444 196" stroke="#6B7787" strokeWidth="3" strokeDasharray="6 6" />
        <circle cx={524} cy={180} r={80} fill="#FFF8E8" stroke="#6B7787" strokeWidth="6" />
        <rect x={476} y={176} width={96} height={52} rx={10} fill={GOLD} />
        <rect x={488} y={186} width={72} height={32} rx={6} fill={PALE} />
        {[0, 1, 2, 3].map((i) => (
          <motion.path key={i} d={`M${494 + i * 20} 170c-5 7-6 10-6 12a6 6 0 0 0 12 0c0-2-1-5-6-12z`} fill={WATER}
            initial={{ y: 0, opacity: 1 }}
            animate={water && !still ? { y: [8, -40], opacity: [1, 1, 0] } : { y: -14 - (i % 2) * 14, opacity: 1 }}
            transition={water && !still ? loop(1.6, i * 0.4) : fade} />
        ))}
        <text x={524} y={212} textAnchor="middle" fontSize="11" fontWeight="900" fill="#7A4A12">脆 Crispy</text>
        <text x={524} y={286} textAnchor="middle" fontSize="13" fontWeight="900" fill="#33475B">水變成蒸氣跑走</text>
        <text x={524} y={302} textAnchor="middle" fontSize="12" fontWeight="800" fill="#33475B">Water leaves as steam</text>
      </motion.g>

      {/* Oil: thick heat arrows from hot oil, thin ones from hot air, and a bar chart. */}
      <motion.g initial={false} animate={{ opacity: oil ? 1 : 0 }} transition={fade}>
        <rect x={414} y={70} width={212} height={266} rx={14} fill="#FFFFFF" stroke={HIGHLIGHT} strokeWidth="3" />
        <text x={468} y={94} textAnchor="middle" fontSize="13" fontWeight="900" fill="#33475B">熱油 Hot oil</text>
        <text x={574} y={94} textAnchor="middle" fontSize="13" fontWeight="900" fill="#33475B">熱空氣 Hot air</text>
        {/* A pot of oil with a fry. */}
        <path d="M432 112V156Q432 164 440 164H496Q504 164 504 156V112" fill={OIL} stroke="#5B6573" strokeWidth="4" />
        <rect x={463} y={124} width={10} height={28} rx={3} fill={GOLD} stroke="#B07A3E" strokeWidth="1.5" />
        {/* A small air fryer with a fry. */}
        <rect x={544} y={106} width={60} height={60} rx={10} fill="#3A4250" />
        <rect x={552} y={114} width={44} height={44} rx={5} fill="#FFF1DE" />
        <rect x={569} y={122} width={10} height={28} rx={3} fill={GOLD} stroke="#B07A3E" strokeWidth="1.5" />
        {[0, 1].map((s) => (
          <motion.g key={s} initial={{ x: 0 }}
            animate={oil && !still ? { x: s ? [0, -3, 0] : [0, 3, 0] } : { x: 0 }}
            transition={oil && !still ? loop(1.2) : fade}>
            <path d={s ? 'M498 138h-18m6-7-7 7 7 7' : 'M438 138h18m-6-7 7 7-7 7'} fill="none" stroke="#E0463A" strokeWidth="7"
              strokeLinecap="round" strokeLinejoin="round" />
            <path d={s ? 'M592 136h-8m4-4-4 4 4 4' : 'M556 136h8m-4-4 4 4-4 4'} fill="none" stroke="#E0463A" strokeWidth="2"
              strokeLinecap="round" strokeLinejoin="round" />
          </motion.g>
        ))}
        {/* The bar chart: oil gives about six times as much heat. */}
        <path d="M430 304H610" stroke="#33475B" strokeWidth="3" />
        <motion.rect x={448} y={196} width={40} height={108} fill={OIL} stroke="#B07A3E" strokeWidth="2"
          style={{ transformBox: 'fill-box', transformOrigin: '50% 100%' }} initial={false}
          animate={{ scaleY: oil ? 1 : 0.2 }} transition={still ? fade : { duration: 1.2 }} />
        <rect x={554} y={286} width={40} height={18} fill="#C9D2DC" stroke="#7D8FA6" strokeWidth="2" />
        <text x={518} y={238} fontSize="20" fontWeight="900" fill="#B4441B">6倍</text>
        <text x={518} y={258} fontSize="15" fontWeight="900" fill="#B4441B">6×</text>
        <text x={468} y={324} textAnchor="middle" fontSize="12" fontWeight="900" fill="#33475B">油 Oil</text>
        <text x={574} y={324} textAnchor="middle" fontSize="12" fontWeight="900" fill="#33475B">空氣 Air</text>
      </motion.g>

      {LABELS[focus] && <Label text={LABELS[focus]} />}
    </svg>
  )
}
