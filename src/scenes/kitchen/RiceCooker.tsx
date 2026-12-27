import { motion, useReducedMotion, type Transition } from 'motion/react'
import Label from '../physics/Label.tsx'
import type { SceneProps } from '../types.ts'

// A green rice cooker (no logo) cut open, seen from the front. Inside the outer pot, water sits at the
// bottom and an inner pot of rice stands on a small rack. The heater is under the outer pot. On the
// front, a switch lever and two lights: 煮 cook and 保溫 keep warm. `steam` heats the water: bubbles rise
// and dashed steam paths curl around the inner pot and out of the hole in the lid, with a side panel:
// water turns into steam. `water` shows a thermometer that stays at 100 °C while the water goes down;
// once the pot is dry, its bottom turns orange and the thermometer climbs past 100. `switch` shows a
// close-up of the heat switch under the pot: the bottom gets hot, the lever pops up with a 喀 click, the
// heater turns off and the keep-warm light comes on. The text does not say which kind of switch it is,
// so no magnet is drawn. With reduced motion everything stays still.

const LABELS: Record<string, string> = {
  steam: '蒸氣把飯蒸熟 Steam cooks the rice',
  water: '有水就停在100°C Water stays at 100 °C',
  switch: '燒乾了，開關跳起來 Dry pot: the switch pops up',
}
const HIGHLIGHT = '#E8A33A'
const WARM = '#F07A24'
const HEAT = '#F05A28'
const METAL = '#8A96A6'
const WATER = '#6FB7F0'
const SHELL = '#5FA862'
const STEAM = '#8FA3BA'
// The steam's ways: up both sides of the inner pot, over its top, and out of the hole in the lid.
const STEAM_PATHS = [
  'M172 246V150Q172 136 192 136H306Q320 136 320 122V84',
  'M330 246V146Q330 136 324 130V84',
]
// The thermometer (water): the column top at 100 °C and when the pot is dry.
const T100 = 196
const THOT = 120
// One cycle of `water` and `switch`: water goes down, the pot runs dry, then it gets hot.
const CYCLE = 7
const TIMES = [0, 0.45, 0.6, 0.85, 1]

export default function RiceCooker({ focus }: SceneProps) {
  const still = useReducedMotion() ?? false
  const steam = focus === 'steam'
  const water = focus === 'water'
  const sw = focus === 'switch'
  const fade = { duration: still ? 0 : 0.5 }
  const loop = (duration: number, delay = 0): Transition => ({ duration, delay, repeat: Infinity, ease: 'easeInOut' })
  const cycle: Transition = { duration: CYCLE, times: TIMES, repeat: Infinity, ease: 'easeInOut' }
  // The switch flips at 70% of its cycle.
  const flip: Transition = { duration: 4, times: [0, 0.6, 0.68, 0.95, 1], repeat: Infinity, ease: 'easeInOut' }
  const waterMoves = water && !still
  const switchMoves = sw && !still
  return (
    <svg viewBox="0 0 640 420" className="scene" role="img" aria-label="電鍋剖面：外鍋底的水、架子上的一鍋飯、蓋子上的出氣孔、鍋底的加熱器和開關，旁邊有溫度計和放大的感溫開關 A rice cooker cut open: water in the outer pot, a pot of rice on a rack, a steam hole in the lid, the heater and the switch under the pot, with a thermometer and a close-up of the heat switch">
      <rect width="640" height="420" fill="#E0E7EF" />
      <rect y={340} width="640" height="34" fill="#C9B79C" />

      {/* The green shell, cut open, and its lid. */}
      <rect x={130} y={108} width={240} height={232} rx={22} fill={SHELL} stroke="#3F7F4A" strokeWidth="4" />
      <rect x={144} y={118} width={212} height={182} rx={8} fill="#DDE3EA" />
      <path d="M122 114Q250 50 378 114Z" fill={SHELL} stroke="#3F7F4A" strokeWidth="4" strokeLinejoin="round" />
      <rect x={236} y={62} width={28} height={14} rx={6} fill="#2F3640" />
      {/* The hole in the lid where the steam leaves. */}
      <rect x={314} y={80} width={12} height={12} rx={3} fill="#2F3640" />

      {/* The outer pot. */}
      <path d="M154 126V280Q154 288 162 288H338Q346 288 346 280V126" fill="#FFF8E8" stroke={METAL} strokeWidth="5" />
      <rect x={150} y={120} width={200} height={7} rx={3} fill={METAL} />
      {/* The water in the outer pot. In `water`, it goes down and the pot runs dry. */}
      <motion.rect x={157} y={248} width={186} height={38}
        style={{ transformBox: 'fill-box', transformOrigin: '50% 100%' }}
        animate={waterMoves ? { scaleY: [1, 0.5, 0, 0, 1] } : { scaleY: sw ? 0 : 1 }}
        transition={waterMoves ? cycle : fade}
        initial={{ scaleY: 1 }} fill={WATER} />
      {/* The dry bottom gets hot. */}
      <motion.path d="M157 284H343" stroke={WARM} strokeWidth="6" strokeLinecap="round" initial={{ opacity: 0 }}
        animate={waterMoves ? { opacity: [0, 0, 0, 1, 0] } : { opacity: sw ? 1 : 0 }}
        transition={waterMoves ? cycle : fade} />
      {/* Bubbles when the water boils. */}
      <motion.g initial={false} animate={{ opacity: steam ? 1 : 0 }} transition={fade}>
        {[180, 236, 268, 322].map((x, i) => (
          <motion.circle key={x} cx={x} cy={280} r={4} fill="#FFFFFF" initial={{ y: 0, opacity: 1 }}
            animate={steam && !still ? { y: [0, -30], opacity: [1, 1, 0] } : { y: -14, opacity: 1 }}
            transition={steam && !still ? loop(1.4, i * 0.35) : fade} />
        ))}
      </motion.g>

      {/* The rack and the inner pot of rice. */}
      <path d="M214 232v16M286 232v16" stroke="#6B7787" strokeWidth="5" />
      <path d="M200 166a50 10 0 0 1 100 0z" fill="#FFFFFF" stroke="#C9C2B0" strokeWidth="2" />
      <rect x={196} y={166} width={108} height={66} rx={6} fill="#B8C2CE" stroke="#6B7787" strokeWidth="3" />
      <text x={250} y={198} textAnchor="middle" fontSize="13" fontWeight="900" fill="#33475B">內鍋</text>
      <text x={250} y={214} textAnchor="middle" fontSize="11" fontWeight="800" fill="#33475B">Inner pot</text>
      <motion.text x={250} y={272} textAnchor="middle" fontSize="12" fontWeight="900" fill="#1D4F8C" initial={{ opacity: 1 }}
        animate={waterMoves ? { opacity: [1, 1, 0, 0, 1] } : { opacity: sw ? 0 : 1 }}
        transition={waterMoves ? cycle : fade}>水 Water</motion.text>

      {/* The heater under the outer pot. */}
      <motion.rect x={170} y={290} width={160} height={7} rx={3} initial={{ fill: '#5B6573' }}
        animate={sw && !still
          ? { fill: [HEAT, HEAT, '#5B6573', '#5B6573', HEAT] }
          : { fill: steam || water ? HEAT : '#5B6573' }}
        transition={switchMoves ? flip : fade} />

      {/* The front: the switch lever and the cook and keep-warm lights. */}
      <motion.rect x={196} y={314} width={34} height={9} rx={4} fill="#2F3640"
        style={{ transformBox: 'fill-box', transformOrigin: '0% 50%' }} initial={{ rotate: 0 }}
        animate={switchMoves ? { rotate: [0, 0, -28, -28, 0] } : { rotate: sw ? -28 : 0 }}
        transition={switchMoves ? flip : fade} />
      <motion.circle cx={278} cy={318} r={7} initial={{ fill: '#E0463A' }}
        animate={switchMoves
          ? { fill: ['#E0463A', '#E0463A', '#7A8794', '#7A8794', '#E0463A'] }
          : { fill: sw ? '#7A8794' : '#E0463A' }}
        transition={switchMoves ? flip : fade} />
      <motion.circle cx={318} cy={318} r={7} initial={{ fill: '#7A8794' }}
        animate={switchMoves
          ? { fill: ['#7A8794', '#7A8794', HIGHLIGHT, HIGHLIGHT, '#7A8794'] }
          : { fill: sw ? HIGHLIGHT : '#7A8794' }}
        transition={switchMoves ? flip : fade} />
      <text x={278} y={336} textAnchor="middle" fontSize="10" fontWeight="900" fill="#FFFFFF">煮</text>
      <text x={318} y={336} textAnchor="middle" fontSize="10" fontWeight="900" fill="#FFFFFF">保溫</text>
      <motion.rect x={186} y={306} width={156} height={34} rx={8} fill="none" initial={false}
        animate={{ stroke: sw ? HIGHLIGHT : 'rgba(0,0,0,0)', strokeWidth: 4 }} transition={fade} />

      {/* Steam: dashed steam curls round the inner pot and leaves through the lid. */}
      <motion.g initial={false} animate={{ opacity: steam ? 1 : 0 }} transition={fade}>
        {STEAM_PATHS.map((d) => (
          <motion.path key={d} d={d} fill="none" stroke={STEAM} strokeWidth="5" strokeDasharray="12 9" strokeLinecap="round"
            initial={{ strokeDashoffset: 0 }}
            animate={steam && !still ? { strokeDashoffset: [0, -84] } : { strokeDashoffset: 0 }}
            transition={steam && !still ? { duration: 1.4, repeat: Infinity, ease: 'linear' } : fade} />
        ))}
        {[0, 1, 2].map((i) => (
          <motion.circle key={i} cx={320} r={8 + i * 2} fill="#FFFFFF" stroke="#C9D2DC" strokeWidth="2"
            initial={{ cy: 70, opacity: 0 }}
            animate={steam && !still ? { cy: [74, 30], opacity: [0, 1, 0] } : { cy: 58 - i * 14, opacity: 1 }}
            transition={steam && !still ? loop(2, i * 0.65) : fade} />
        ))}
        {/* Side panel: water turns into steam. */}
        <rect x={420} y={96} width={200} height={170} rx={14} fill="#FFFFFF" stroke={STEAM} strokeWidth="3" />
        <text x={520} y={124} textAnchor="middle" fontSize="15" fontWeight="900" fill="#33475B">水變成蒸氣</text>
        <text x={520} y={142} textAnchor="middle" fontSize="13" fontWeight="800" fill="#33475B">Water turns to steam</text>
        <path d="M466 168c-12 16-16 22-16 28a16 16 0 0 0 32 0c0-6-4-12-16-28z" fill={WATER} />
        <path d="M498 192h26m-8-8l9 8-9 8" stroke="#33475B" strokeWidth="3" fill="none" />
        <motion.g initial={{ y: 0 }} animate={steam && !still ? { y: [0, -5, 0] } : { y: 0 }}
          transition={steam && !still ? loop(2) : fade}>
          <circle cx={562} cy={196} r={14} fill="#FFFFFF" stroke={STEAM} strokeWidth="3" />
          <circle cx={580} cy={186} r={12} fill="#FFFFFF" stroke={STEAM} strokeWidth="3" />
          <circle cx={548} cy={184} r={10} fill="#FFFFFF" stroke={STEAM} strokeWidth="3" />
        </motion.g>
        <text x={520} y={236} textAnchor="middle" fontSize="13" fontWeight="800" fill="#33475B">熱蒸氣蒸熟飯</text>
        <text x={520} y={252} textAnchor="middle" fontSize="12" fontWeight="800" fill="#33475B">Hot steam cooks rice</text>
      </motion.g>

      {/* Water: a thermometer stays at 100 °C until the pot is dry. */}
      <motion.g initial={false} animate={{ opacity: water ? 1 : 0 }} transition={fade}>
        <rect x={452} y={96} width={22} height={200} rx={11} fill="#FFFFFF" stroke="#7D8FA6" strokeWidth="3" />
        <circle cx={463} cy={306} r={18} fill={HEAT} stroke="#7D8FA6" strokeWidth="3" />
        <motion.rect x={458} y={T100} width={12} height={110} rx={6} fill={HEAT}
          initial={{ y: 0 }}
          animate={waterMoves ? { y: [0, 0, 0, THOT - T100, 0] } : { y: 0 }}
          transition={waterMoves ? cycle : fade} />
        <path d={`M474 ${T100}h12`} stroke="#33475B" strokeWidth="3" />
        <text x={492} y={T100 + 6} fontSize="18" fontWeight="900" fill="#33475B">100°C</text>
        <path d={`M474 ${THOT}h12`} stroke="#33475B" strokeWidth="3" />
        <text x={492} y={THOT - 2} fontSize="13" fontWeight="900" fill="#B4441B">沒水：更燙</text>
        <text x={492} y={THOT + 14} fontSize="12" fontWeight="800" fill="#B4441B">Dry: hotter</text>
        <text x={492} y={244} fontSize="13" fontWeight="900" fill="#1D4F8C">有水：100°C</text>
        <text x={492} y={260} fontSize="12" fontWeight="800" fill="#1D4F8C">With water</text>
      </motion.g>

      {/* Switch: a close-up of the heat switch under the pot. */}
      <motion.g initial={false} animate={{ opacity: sw ? 1 : 0 }} transition={fade}>
        <path d="M342 310L446 250" stroke="#6B7787" strokeWidth="3" strokeDasharray="6 6" />
        <circle cx={530} cy={200} r={92} fill="#FFF8E8" stroke="#6B7787" strokeWidth="6" />
        {/* The bottom of the outer pot. */}
        <motion.rect x={462} y={140} width={136} height={16} rx={4} initial={{ fill: METAL }}
          animate={switchMoves ? { fill: [METAL, WARM, WARM, WARM, METAL] } : { fill: sw ? WARM : METAL }}
          transition={switchMoves ? flip : fade} />
        <text x={530} y={133} textAnchor="middle" fontSize="11" fontWeight="900" fill="#33475B">鍋底 Pot bottom</text>
        {/* The round heat-sensing button and its spring. It drops when it gets hot. */}
        <motion.g initial={{ y: 0 }}
          animate={switchMoves ? { y: [0, 0, 8, 8, 0] } : { y: sw ? 8 : 0 }}
          transition={switchMoves ? flip : fade}>
          <rect x={510} y={156} width={40} height={18} rx={9} fill="#E0463A" />
          <path d="M530 174l-10 6 20 6-20 6 20 6-10 6" stroke="#5B6573" strokeWidth="3" fill="none" strokeLinejoin="round" />
        </motion.g>
        {/* The lever pops up. */}
        <circle cx={472} cy={236} r={7} fill="#2F3640" />
        <motion.rect x={472} y={231} width={118} height={10} rx={5} fill="#2F3640"
          style={{ transformBox: 'fill-box', transformOrigin: '0% 50%' }} initial={{ rotate: 0 }}
          animate={switchMoves ? { rotate: [0, 0, -16, -16, 0] } : { rotate: sw ? -16 : 0 }}
          transition={switchMoves ? flip : fade} />
        <motion.g initial={{ opacity: 0 }}
          animate={switchMoves ? { opacity: [0, 0, 1, 0, 0] } : { opacity: sw ? 1 : 0 }}
          transition={switchMoves ? flip : fade}>
          <path d="M586 180l8-10M598 192l12-4M574 176l-2-12" stroke={HIGHLIGHT} strokeWidth="4" strokeLinecap="round" />
          <text x={552} y={266} textAnchor="middle" fontSize="15" fontWeight="900" fill="#B4441B">喀 Click!</text>
        </motion.g>
        <text x={530} y={316} textAnchor="middle" fontSize="13" fontWeight="900" fill="#33475B">感溫開關</text>
        <text x={530} y={332} textAnchor="middle" fontSize="12" fontWeight="800" fill="#33475B">Heat switch</text>
      </motion.g>

      {LABELS[focus] && <Label text={LABELS[focus]} />}
    </svg>
  )
}
