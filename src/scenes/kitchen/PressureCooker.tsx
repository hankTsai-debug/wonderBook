import { motion, useReducedMotion, type Transition } from 'motion/react'
import Label from '../physics/Label.tsx'
import type { SceneProps } from '../types.ts'

// A pressure cooker cut open, seen from the front, on an electric hot plate (no flame). Water and a
// carrot are inside; the lid has two clips, a steam valve and a pressure pin. No people are near it.
// `lid` brings the lid down, snaps the clips shut with a 喀 click, fills the pot with more and more steam
// dots, and a gauge needle rises. `boil` warms the water and shows two thermometers: an open pot at
// 100 °C and the pressure cooker at about 121 °C, each with a small clock (the pressure cooker's time is
// much shorter). `valve` puffs steam from the valve while the pin is up; then the steam stops, the pin
// drops, and only then an open-lock sign appears. With reduced motion everything stays still.

const LABELS: Record<string, string> = {
  lid: '蓋子鎖緊，壓力變大 Locked lid, more pressure',
  boil: '壓力大，水比100°C更燙 More pressure, hotter water',
  valve: '小閥放出蒸氣 The valve lets steam out',
}
const HIGHLIGHT = '#E8A33A'
const HEAT = '#E0463A'
const METAL = '#8A96A6'
const WATER = '#6FB7F0'
const STEAM = '#8FA3BA'
// Steam dots crowding the pot.
const DOTS = [
  [176, 182], [206, 196], [236, 180], [266, 198], [296, 182], [326, 196],
  [190, 220], [220, 236], [250, 216], [280, 234], [310, 218], [178, 244], [338, 238], [250, 244],
]
// `lid`: the lid comes down, clips snap, steam crowds in, the needle rises, then everything resets.
const LID_T = [0, 0.15, 0.3, 0.8, 0.9, 1]
// `valve`: steam puffs, stops, the pin drops, the open lock shows, then it starts again.
const VALVE_T = [0, 0.45, 0.55, 0.65, 0.75, 0.95, 1]
// Thermometers in `boil`: y of a temperature on a tube from 0 °C (y 250) to 130 °C (y 120).
const tempY = (t: number) => 250 - t
// A clock's time: an arc from 12 o'clock, `deg` degrees round.
const arc = (cx: number, cy: number, r: number, deg: number) => {
  const a = (deg * Math.PI) / 180
  return `M${cx} ${cy}V${cy - r}A${r} ${r} 0 ${deg > 180 ? 1 : 0} 1 ${cx + r * Math.sin(a)} ${cy - r * Math.cos(a)}Z`
}

export default function PressureCooker({ focus }: SceneProps) {
  const still = useReducedMotion() ?? false
  const lid = focus === 'lid'
  const boil = focus === 'boil'
  const valve = focus === 'valve'
  const lidMoves = lid && !still
  const valveMoves = valve && !still
  const fade = { duration: still ? 0 : 0.5 }
  const loop = (duration: number, delay = 0): Transition => ({ duration, delay, repeat: Infinity, ease: 'easeInOut' })
  const lidCycle: Transition = { duration: 6, times: LID_T, repeat: Infinity, ease: 'easeInOut' }
  const valveCycle: Transition = { duration: 6, times: VALVE_T, repeat: Infinity, ease: 'easeInOut' }
  // The pin is up while there is pressure.
  const pin = valveMoves ? { y: [-10, -10, -10, 0, 0, 0, -10] } : { y: valve ? 0 : -10 }
  return (
    <svg viewBox="0 0 640 420" className="scene" role="img" aria-label="壓力鍋剖面：電熱爐上的鍋子，裡面有水和紅蘿蔔，鍋蓋上有夾子、洩氣閥和壓力指示器，旁邊有壓力錶、兩支溫度計和時鐘 A pressure cooker cut open: a pot on an electric hot plate with water and a carrot inside, clips, a valve and a pressure pin on the lid, with a pressure gauge, two thermometers and clocks">
      <rect width="640" height="420" fill="#E0E7EF" />
      <rect y={340} width="640" height="34" fill="#C9B79C" />

      {/* The electric hot plate. */}
      <rect x={130} y={304} width={240} height={36} rx={6} fill="#3A4250" />
      <motion.rect x={150} y={298} width={200} height={8} rx={4} initial={false}
        animate={{ fill: boil ? HEAT : '#B4441B' }} transition={fade} />

      {/* The pot, cut open: water and a carrot. */}
      <path d="M150 162V292Q150 300 158 300H342Q350 300 350 292V162" fill="#FFF8E8" stroke="#6B7787" strokeWidth="8" />
      <rect x={350} y={176} width={50} height={12} rx={5} fill="#2F3640" />
      <motion.rect x={154} y={250} width={192} height={46} initial={false}
        animate={{ fill: boil ? '#8FC3F2' : WATER }} transition={fade} />
      <path d="M216 274L284 262L290 276L222 282Z" fill="#F07A24" />
      <path d="M284 262l12-8M288 270l14-2" stroke="#3FA65A" strokeWidth="4" strokeLinecap="round" />
      {/* Bubbles in the boiling water. */}
      <motion.g initial={false} animate={{ opacity: boil ? 1 : 0 }} transition={fade}>
        {[176, 206, 300, 330].map((x, i) => (
          <motion.circle key={x} cx={x} cy={292} r={4} fill="#FFFFFF" initial={{ y: 0, opacity: 1 }}
            animate={boil && !still ? { y: [0, -38], opacity: [1, 1, 0] } : { y: -18, opacity: 1 }}
            transition={boil && !still ? loop(1.2, i * 0.3) : fade} />
        ))}
      </motion.g>

      {/* Steam dots crowd the pot in `lid`. */}
      {DOTS.map(([x, y], i) => {
        const a = 0.3 + i * 0.035
        return (
          <motion.circle key={i} cx={x} cy={y} r={7} fill="#FFFFFF" stroke={STEAM} strokeWidth="2" initial={{ opacity: 0 }}
            animate={lidMoves ? { opacity: [0, 0, 1, 1, 0, 0] } : { opacity: lid ? 1 : 0 }}
            transition={lidMoves ? { duration: 6, times: [0, a, a + 0.05, 0.8, 0.9, 1], repeat: Infinity } : fade} />
        )
      })}

      {/* The lid, its handle, the valve and the pressure pin. In `lid`, it comes down. */}
      <motion.g initial={{ y: 0 }} animate={lidMoves ? { y: [-34, 0, 0, 0, 0, -34] } : { y: 0 }}
        transition={lidMoves ? lidCycle : fade}>
        <motion.path d="M140 164Q250 122 360 164Z" strokeWidth="4" strokeLinejoin="round" initial={false}
          animate={{ fill: '#B8C2CE', stroke: lid ? HIGHLIGHT : '#6B7787' }} transition={fade} />
        <rect x={358} y={158} width={42} height={12} rx={5} fill="#2F3640" />
        <motion.rect x={240} y={118} width={20} height={22} rx={4} initial={false}
          animate={{ fill: valve ? HIGHLIGHT : '#2F3640' }} transition={fade} />
        <motion.rect x={292} y={140} width={8} height={12} rx={3} fill={HEAT} initial={{ y: -10 }}
          animate={pin} transition={valveMoves ? valveCycle : fade} />
      </motion.g>
      {/* The two clips snap shut. */}
      {[{ x: 138, s: 1 }, { x: 362, s: -1 }].map(({ x, s }) => (
        <motion.path key={x} d={`M${x} 150v22h${8 * s}`} fill="none" strokeWidth="6" strokeLinecap="round"
          style={{ transformBox: 'fill-box', transformOrigin: s > 0 ? '0% 100%' : '100% 100%' }}
          initial={{ rotate: 0 }} animate={lidMoves ? { rotate: [-40 * s, -40 * s, 0, 0, 0, -40 * s] } : { rotate: 0 }}
          transition={lidMoves ? lidCycle : fade} stroke={lid ? HIGHLIGHT : '#2F3640'} />
      ))}

      {/* Lid: a 喀 click and a gauge whose needle rises. */}
      <motion.g initial={false} animate={{ opacity: lid ? 1 : 0 }} transition={fade}>
        <motion.g initial={{ opacity: 0 }} animate={lidMoves ? { opacity: [0, 0, 1, 0, 0, 0] } : { opacity: 1 }}
          transition={lidMoves ? lidCycle : fade}>
          <text x={96} y={150} textAnchor="middle" fontSize="15" fontWeight="900" fill="#B4441B">喀</text>
          <text x={96} y={168} textAnchor="middle" fontSize="13" fontWeight="900" fill="#B4441B">Click</text>
        </motion.g>
        <circle cx={524} cy={186} r={80} fill="#FFFFFF" stroke="#6B7787" strokeWidth="6" />
        <path d="M466 210A62 62 0 1 1 582 210" fill="none" stroke="#E0E7EF" strokeWidth="12" />
        <path d="M555 132A62 62 0 0 1 582 210" fill="none" stroke={HEAT} strokeWidth="12" />
        <motion.g style={{ transformBox: 'fill-box', transformOrigin: '50% 100%' }} initial={{ rotate: -60 }}
          animate={lidMoves ? { rotate: [-60, -60, -60, 60, -60, -60] } : { rotate: lid ? 60 : -60 }}
          transition={lidMoves ? lidCycle : fade}>
          <path d="M521 186V132h6v54z" fill="#33475B" />
        </motion.g>
        <circle cx={524} cy={186} r={9} fill="#33475B" />
        <text x={524} y={226} textAnchor="middle" fontSize="15" fontWeight="900" fill="#33475B">壓力</text>
        <text x={524} y={244} textAnchor="middle" fontSize="13" fontWeight="800" fill="#33475B">Pressure</text>
        <text x={524} y={296} textAnchor="middle" fontSize="13" fontWeight="900" fill="#33475B">蒸氣越擠，壓力越大</text>
        <text x={524} y={312} textAnchor="middle" fontSize="12" fontWeight="800" fill="#33475B">More steam, more pressure</text>
      </motion.g>

      {/* Boil: an open pot at 100 °C and the pressure cooker at 121 °C, with clocks. */}
      <motion.g initial={false} animate={{ opacity: boil ? 1 : 0 }} transition={fade}>
        <rect x={414} y={70} width={212} height={266} rx={14} fill="#FFFFFF" stroke={METAL} strokeWidth="3" />
        {[
          { c: 466, zh: '一般鍋子', en: 'Open pot', t: 100, deg: 300, speed: '慢 Slow' },
          { c: 574, zh: '壓力鍋', en: 'Pressure cooker', t: 121, deg: 100, speed: '快 Fast' },
        ].map((p) => (
          <g key={p.c}>
            <text x={p.c} y={94} textAnchor="middle" fontSize="13" fontWeight="900" fill="#33475B">{p.zh}</text>
            <text x={p.c} y={110} textAnchor="middle" fontSize="11" fontWeight="800" fill="#33475B">{p.en}</text>
            <rect x={p.c - 10} y={120} width={20} height={140} rx={10} fill="#FFFFFF" stroke="#7D8FA6" strokeWidth="3" />
            <circle cx={p.c} cy={266} r={14} fill={HEAT} stroke="#7D8FA6" strokeWidth="3" />
            <motion.rect x={p.c - 5} width={10} rx={5} fill={HEAT} initial={false}
              animate={{ y: boil ? tempY(p.t) : tempY(20), height: boil ? 262 - tempY(p.t) : 262 - tempY(20) }}
              transition={still ? fade : { duration: 1.4 }} />
            <text x={p.c} y={298} textAnchor="middle" fontSize="17" fontWeight="900" fill="#B4441B">{p.t}°C</text>
            <circle cx={p.c - 22} cy={318} r={12} fill="#FFFFFF" stroke="#33475B" strokeWidth="2" />
            <path d={arc(p.c - 22, 318, 10, p.deg)} fill={HIGHLIGHT} />
            <text x={p.c - 4} y={323} fontSize="12" fontWeight="900" fill="#33475B">{p.speed}</text>
          </g>
        ))}
      </motion.g>

      {/* Valve: steam puffs from the valve; then it stops, the pin drops and the lock opens. */}
      <motion.g initial={false} animate={{ opacity: valve ? 1 : 0 }} transition={fade}>
        {[0, 1, 2].map((i) => (
          <motion.circle key={i} cx={250} r={7 + i * 2} fill="#FFFFFF" stroke="#C9D2DC" strokeWidth="2"
            initial={{ cy: 108, opacity: 0 }}
            animate={valveMoves ? { cy: [110, 60], opacity: [0, 1, 0] } : { cy: 100 - i * 14, opacity: 0 }}
            transition={valveMoves ? { duration: 1.2, delay: i * 0.4, repeat: Infinity, ease: 'easeOut' } : fade} />
        ))}
        <rect x={420} y={80} width={204} height={256} rx={14} fill="#FFFFFF" stroke={METAL} strokeWidth="3" />
        {/* The steam jet stops when the pressure is gone. */}
        <motion.g initial={{ opacity: 1 }}
          animate={valveMoves ? { opacity: [1, 1, 0, 0, 0, 0, 1] } : { opacity: 0 }}
          transition={valveMoves ? valveCycle : fade}>
          {[0, 1, 2].map((i) => (
            <motion.circle key={i} cx={480} r={9 + i * 3} fill="#FFFFFF" stroke={STEAM} strokeWidth="3"
              initial={{ cy: 140, opacity: 0 }}
              animate={valveMoves ? { cy: [140, 96], opacity: [0, 1, 0] } : { cy: 120, opacity: 0 }}
              transition={valveMoves ? { duration: 1.1, delay: i * 0.35, repeat: Infinity, ease: 'easeOut' } : fade} />
          ))}
        </motion.g>
        <rect x={436} y={200} width={172} height={12} rx={5} fill="#B8C2CE" stroke="#6B7787" strokeWidth="2" />
        <rect x={466} y={152} width={28} height={48} rx={6} fill={HIGHLIGHT} />
        <motion.rect x={554} y={178} width={12} height={24} rx={4} fill={HEAT} initial={{ y: -10 }}
          animate={pin} transition={valveMoves ? valveCycle : fade} />
        <text x={480} y={232} textAnchor="middle" fontSize="13" fontWeight="900" fill="#33475B">洩氣閥</text>
        <text x={480} y={248} textAnchor="middle" fontSize="12" fontWeight="800" fill="#33475B">Valve</text>
        <text x={560} y={232} textAnchor="middle" fontSize="13" fontWeight="900" fill="#33475B">壓力指示</text>
        <text x={560} y={248} textAnchor="middle" fontSize="12" fontWeight="800" fill="#33475B">Pressure pin</text>
        {/* The open lock shows only after the pin drops. */}
        <motion.g initial={{ opacity: 0 }}
          animate={valveMoves ? { opacity: [0, 0, 0, 0, 1, 1, 0] } : { opacity: 1 }}
          transition={valveMoves ? valveCycle : fade}>
          <path d="M444 284v-12a10 10 0 0 1 20 0" fill="none" stroke="#3FA65A" strokeWidth="4" />
          <rect x={436} y={284} width={24} height={20} rx={4} fill="#3FA65A" />
          <text x={474} y={292} fontSize="13" fontWeight="900" fill="#2E7D32">沒壓力了，可以開</text>
          <text x={474} y={308} fontSize="11" fontWeight="800" fill="#2E7D32">Pin down: lid can open</text>
        </motion.g>
      </motion.g>

      {LABELS[focus] && <Label text={LABELS[focus]} />}
    </svg>
  )
}
