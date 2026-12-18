import { motion, useReducedMotion, type Transition } from 'motion/react'
import Label from '../physics/Label.tsx'
import type { SceneProps } from '../types.ts'

// A fridge cut open, seen from the front. Food sits on the shelves. A blue pipe (the evaporator)
// zigzags up the back wall inside. It runs out to the compressor at the bottom, then up the coils
// outside the fridge, and back over the top. `refrigerant` sends heat dots from the food into the blue
// pipe and shows liquid turning into gas. `outside` sends the refrigerant through the compressor to the
// coils, which glow warm, and heat waves drift into the kitchen. `food` shows a thermometer at 4°C and
// sleepy germs. With reduced motion everything stays still.

// The evaporator: a zigzag up the inside back wall, from the top (y 62) to the bottom (y 338).
const EVAP_X = [302, 326]
const EVAP = Array.from({ length: 12 }, (_, i) => 62 + i * 25.1)
const evapPath = EVAP.reduce((d, y, i) => {
  const [a, b] = i % 2 ? [EVAP_X[1], EVAP_X[0]] : [EVAP_X[0], EVAP_X[1]]
  return `${d}${i ? `V${y}` : `M${a} ${y}`}H${b}`
}, '')
// The coils outside: a zigzag from the compressor (y 300) up to y 70.
const COIL = Array.from({ length: 10 }, (_, i) => 300 - i * 25.5)
const coilPath = COIL.reduce((d, y, i) => {
  const [a, b] = i % 2 ? [392, 364] : [364, 392]
  return `${d}${i ? `V${y}` : `M${a} ${y}`}H${b}`
}, '')
// Heat leaves each food and goes into the pipe.
const FOOD_HEAT = [
  { x: 165, y: 178 },
  { x: 215, y: 192 },
  { x: 255, y: 262 },
  { x: 190, y: 318 },
]
// The way the refrigerant goes when it leaves the fridge: out the bottom, through the compressor,
// up the coils.
const TRIP = { cx: [326, 344, 376, 378, 378, 378], cy: [338, 346, 338, 300, 180, 70] }
const LABELS: Record<string, string> = {
  refrigerant: '冷媒帶走食物的熱 Refrigerant takes the heat',
  outside: '熱跑進廚房 The heat goes into the kitchen',
  food: '好冷，細菌長得慢 In the cold, germs grow slowly',
}
const HIGHLIGHT = '#E8A33A'
const WARM = '#F07A24'
const COLD = '#2F8FE0'

export default function Fridge({ focus }: SceneProps) {
  const still = useReducedMotion() ?? false
  const refrigerant = focus === 'refrigerant'
  const outside = focus === 'outside'
  const food = focus === 'food'
  const fade = { duration: still ? 0 : 0.5 }
  const loop = (duration: number, delay = 0): Transition => ({ duration, delay, repeat: Infinity, ease: 'easeInOut' })
  return (
    <svg viewBox="0 0 640 420" className="scene" role="img" aria-label="冰箱剖面：架子上的牛奶和水果、裡面的藍色冷媒管、底下的壓縮機和背後的散熱管，旁邊有溫度計和細菌 A fridge cut open: milk and fruit on the shelves, a blue refrigerant pipe inside, the compressor at the bottom and the coils at the back, with a thermometer and sleepy germs beside it">
      <rect width="640" height="420" fill="#E0E7EF" />
      <rect y={364} width="640" height="10" fill="#C9B79C" />

      {/* The fridge, cut open. */}
      <rect x={110} y={40} width={240} height={324} rx={14} fill="#F7F9FB" stroke="#9AA7B8" strokeWidth="4" />
      <motion.rect x={124} y={54} width={212} height={296} rx={6} initial={false}
        animate={{ fill: food ? '#D3ECFF' : '#EAF6FF' }} transition={fade} />
      {/* The freezer at the top, with an ice tray. */}
      <rect x={124} y={124} width={212} height={8} fill="#B8C2CE" />
      {[150, 178, 206, 234].map((x) => (
        <rect key={x} x={x} y={92} width={22} height={22} rx={4} fill="#FFFFFF" stroke="#A9CCE8" strokeWidth="2" />
      ))}
      {/* Shelves. */}
      {[212, 282].map((y) => (
        <rect key={y} x={124} y={y} width={170} height={6} rx={2} fill="#A9CCE8" />
      ))}

      {/* Food. Milk and an apple on the top shelf, a lunch box on the next, oranges at the bottom. */}
      <motion.g initial={false} animate={{ scale: food ? 1.06 : 1 }} transition={fade} style={{ transformOrigin: '210px 250px' }}>
        <path d="M150 212v-48l8-12h22l8 12v48z" fill="#FFFFFF" stroke="#7D8FA6" strokeWidth="2" />
        <rect x={150} y={176} width={38} height={18} fill="#4A90D9" />
        <text x={169} y={190} textAnchor="middle" fontSize="11" fontWeight="900" fill="#FFFFFF">牛奶</text>
        <circle cx={218} cy={198} r={14} fill="#E0463A" />
        <path d="M218 184c0-6 4-8 8-9" stroke="#5A3A1A" strokeWidth="3" fill="none" />
        <rect x={232} y={256} width={50} height={26} rx={5} fill="#7BC67E" />
        <rect x={232} y={252} width={50} height={8} rx={3} fill="#5FA862" />
        {[172, 194, 216].map((x) => (
          <circle key={x} cx={x} cy={334} r={12} fill="#F5A623" />
        ))}
      </motion.g>

      {/* The pipes. The blue evaporator inside, the coils outside, and the pipes joining them. */}
      <motion.path d={evapPath} fill="none" strokeLinejoin="round" initial={false}
        animate={{ stroke: COLD, strokeWidth: refrigerant ? 7 : 5 }} transition={fade} />
      <path d="M326 338v8h22" fill="none" stroke="#7D8FA6" strokeWidth="5" />
      <path d="M392 70v-44h-78v36" fill="none" stroke="#7D8FA6" strokeWidth="5" strokeLinejoin="round" />
      <path d="M378 318v-18h-14" fill="none" stroke="#7D8FA6" strokeWidth="5" strokeLinejoin="round" />
      <motion.path d={coilPath} fill="none" strokeLinejoin="round" initial={false}
        animate={{ stroke: outside ? WARM : '#7D8FA6', strokeWidth: outside ? 7 : 5 }} transition={fade} />
      {/* The compressor. */}
      <motion.path d="M350 362v-30a28 22 0 0 1 56 0v30z" initial={false}
        animate={{ fill: outside ? HIGHLIGHT : '#5B6573' }} transition={fade} />
      <text x={414} y={350} fontSize="14" fontWeight="800" fill="#33475B">壓縮機 Compressor</text>

      {/* Refrigerant: heat dots leave the food and go into the cold pipe. */}
      <motion.g initial={false} animate={{ opacity: refrigerant ? 1 : 0 }} transition={fade}>
        {FOOD_HEAT.map((p, i) => (
          <motion.circle key={i} r={6} fill={WARM} cy={p.y} initial={false}
            animate={refrigerant && !still ? { cx: [p.x, 312], opacity: [1, 1, 0] } : { cx: (p.x + 312) / 2, opacity: 1 }}
            transition={refrigerant && !still ? loop(2.2, i * 0.5) : fade} />
        ))}
      </motion.g>
      {/* Refrigerant: liquid drops turn into gas bubbles. */}
      <motion.g initial={false} animate={{ opacity: refrigerant ? 1 : 0 }} transition={fade}>
        <rect x={440} y={110} width={176} height={150} rx={14} fill="#FFFFFF" stroke={COLD} strokeWidth="3" />
        <text x={528} y={136} textAnchor="middle" fontSize="15" fontWeight="900" fill="#1D4F8C">冷媒 Refrigerant</text>
        {[0, 1, 2].map((i) => (
          <path key={i} d={`M${468 + i * 16} ${166 + (i % 2) * 14}c-6 8-8 12-8 15a8 8 0 0 0 16 0c0-3-2-7-8-15z`} fill={COLD} />
        ))}
        <path d="M518 186h18m-6-7l8 7-8 7" stroke="#33475B" strokeWidth="3" fill="none" />
        {[0, 1, 2].map((i) => (
          <motion.circle key={i} cx={560 + (i % 2) * 22} r={8 + i * 2} fill="none" stroke={COLD} strokeWidth="3" initial={false}
            animate={refrigerant && !still ? { cy: [200, 160], opacity: [0, 1, 0] } : { cy: 186 - i * 10, opacity: 1 }}
            transition={refrigerant && !still ? loop(2, i * 0.6) : fade} />
        ))}
        <text x={476} y={240} textAnchor="middle" fontSize="13" fontWeight="800" fill="#33475B">液體 Liquid</text>
        <text x={572} y={240} textAnchor="middle" fontSize="13" fontWeight="800" fill="#33475B">氣體 Gas</text>
      </motion.g>

      {/* Outside: the refrigerant runs through the compressor and up the warm coils. */}
      <motion.g initial={false} animate={{ opacity: outside ? 1 : 0 }} transition={fade}>
        {[0, 1, 2].map((i) => (
          <motion.circle key={i} r={6} initial={false}
            animate={outside && !still
              ? { ...TRIP, fill: [COLD, COLD, WARM, WARM, WARM, WARM] }
              : { cx: 378, cy: 300 - i * 90, fill: WARM }}
            transition={outside && !still ? { duration: 3, delay: i, repeat: Infinity, ease: 'linear' } : fade} />
        ))}
        {/* Heat waves drift from the coils into the kitchen. */}
        {[100, 170, 240].map((y, i) => (
          <motion.path key={y} d={`M410 ${y}q12-12 24 0t24 0t24 0t24 0`} fill="none" stroke={WARM} strokeWidth="4" strokeLinecap="round"
            initial={false}
            animate={outside && !still ? { x: [0, 90], opacity: [0, 1, 0] } : { x: 40, opacity: 1 }}
            transition={outside && !still ? loop(2.6, i * 0.7) : fade} />
        ))}
        <text x={540} y={60} textAnchor="middle" fontSize="15" fontWeight="900" fill="#33475B">廚房 Kitchen</text>
        <text x={404} y={296} fontSize="14" fontWeight="800" fill="#33475B">背後的管子 Coils</text>
      </motion.g>

      {/* Food: a thermometer at 4°C and sleepy germs. */}
      <motion.g initial={false} animate={{ opacity: food ? 1 : 0 }} transition={fade}>
        <rect x={452} y={70} width={20} height={200} rx={10} fill="#FFFFFF" stroke="#7D8FA6" strokeWidth="3" />
        <circle cx={462} cy={282} r={18} fill={COLD} stroke="#7D8FA6" strokeWidth="3" />
        <motion.rect x={457} width={10} rx={5} fill={COLD} initial={false}
          animate={food ? { y: 220, height: 60 } : { y: 120, height: 160 }} transition={still ? fade : { duration: 1.2 }} />
        <path d="M472 220h10" stroke="#33475B" strokeWidth="3" />
        <text x={488} y={226} fontSize="20" fontWeight="900" fill="#1D4F8C">4°C</text>
        {[{ x: 540, y: 170, r: 22 }, { x: 592, y: 210, r: 17 }, { x: 548, y: 240, r: 15 }].map((g, i) => (
          <motion.g key={i} initial={false}
            animate={food && !still ? { y: [0, 3, 0] } : { y: 0 }}
            transition={food && !still ? loop(3, i * 0.8) : fade}>
            <circle cx={g.x} cy={g.y} r={g.r} fill="#9BD38A" stroke="#5FA862" strokeWidth="3" />
            <path d={`M${g.x - g.r * 0.5} ${g.y - 2}q${g.r * 0.15} 4 ${g.r * 0.3} 0M${g.x + g.r * 0.2} ${g.y - 2}q${g.r * 0.15} 4 ${g.r * 0.3} 0`}
              stroke="#2E5A26" strokeWidth="2" fill="none" />
          </motion.g>
        ))}
        <text x={575} y={150} fontSize="18" fontWeight="900" fill="#5B6573">z z</text>
      </motion.g>

      {LABELS[focus] && <Label text={LABELS[focus]} />}
    </svg>
  )
}
