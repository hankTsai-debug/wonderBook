import { motion, useReducedMotion, type Transition } from 'motion/react'
import Label from '../physics/Label.tsx'
import type { SceneProps } from '../types.ts'

// A plate on a table, on the left, cut into four parts like 我的餐盤 My Plate: vegetables, rice, fruit, and
// beans, fish, eggs and meat. On the right, what the fact is about. `colours` shows fruit and vegetables of
// five colours (green broccoli, an orange carrot, a red tomato, purple grapes and a white-inside banana),
// each hopping in turn, with little shields for the body's defences. `gut` shows a simple tummy with the
// gut inside, and green bits of fibre pushing food along. `plate` names the plate's parts, with a fist
// beside the fruit (fruit as big as your fist). The deeper fact makes the colours glow. No diet, weight or
// "bad food" in the picture. With reduced motion everything stays still.

const LABELS: Record<string, string> = {
  colours: '不同顏色，不同的好東西 Different colours, different good things',
  gut: '纖維幫食物往前走 Fibre keeps food moving',
  plate: '每餐都有蔬菜和水果 Fruit and veg at every meal',
}
const TABLE = '#F4E3C8'
const WALL = '#FBE0E7'
const INK = '#5A1E30'
const P = { x: 190, y: 215, r: 118 }
// The plate's four parts: [from, to] angles in turns (0 = top, clockwise), colour, name.
const PARTS: { a: [number, number]; c: string; zh: string; en: string; at: [number, number] }[] = [
  { a: [0.5, 0.82], c: '#CDEBC4', zh: '蔬菜', en: 'Veg', at: [-58, 4] },
  { a: [0.82, 1.0], c: '#FBE3B0', zh: '水果', en: 'Fruit', at: [-30, -70] },
  { a: [0.0, 0.2], c: '#FAD3C9', zh: '豆魚蛋肉', en: 'Protein foods', at: [36, -64] },
  { a: [0.2, 0.5], c: '#F7F0DC', zh: '飯', en: 'Rice', at: [58, 34] },
]
const point = (t: number, r: number): [number, number] => [P.x + Math.sin(t * Math.PI * 2) * r, P.y - Math.cos(t * Math.PI * 2) * r]
const slice = ([a, b]: [number, number], r: number) => {
  const [x1, y1] = point(a, r), [x2, y2] = point(b, r)
  return `M${P.x} ${P.y}L${x1} ${y1}A${r} ${r} 0 ${b - a > 0.5 ? 1 : 0} 1 ${x2} ${y2}Z`
}
// The five colours, each with a fruit or vegetable from the 國民健康署 list.
const COLOURS = [
  { zh: '綠', en: 'Green', x: 410, y: 92 },
  { zh: '橘', en: 'Orange', x: 500, y: 92 },
  { zh: '紅', en: 'Red', x: 590, y: 92 },
  { zh: '紫', en: 'Purple', x: 455, y: 206 },
  { zh: '白', en: 'White', x: 545, y: 206 },
]

function Food({ i }: { i: number }) {
  if (i === 0) return (
    <g>
      <rect x={-6} y={0} width={12} height={26} rx={4} fill="#7FB069" />
      {[[-14, -4], [0, -12], [14, -4], [-6, 4], [8, 4]].map(([x, y]) => <circle key={`${x}${y}`} cx={x} cy={y} r={11} fill="#3E8E3E" />)}
    </g>
  )
  if (i === 1) return (
    <g>
      <path d="M-10 -18L10 -18L0 30Z" fill="#F07F1E" />
      <path d="M-4 -18L-10 -32M0 -18L0 -34M4 -18L10 -32" stroke="#3E8E3E" strokeWidth="4" strokeLinecap="round" />
    </g>
  )
  if (i === 2) return (
    <g>
      <circle cx={0} cy={4} r={24} fill="#E6261F" />
      <path d="M-10 -18L0 -12L10 -18L4 -22L0 -28L-4 -22Z" fill="#3E8E3E" />
      <circle cx={-8} cy={-4} r={5} fill="#FFFFFF" opacity={0.5} />
    </g>
  )
  if (i === 3) return (
    <g>
      {[[0, -18], [-10, -6], [10, -6], [-16, 6], [0, 6], [16, 6], [-8, 18], [8, 18], [0, 28]].map(([x, y]) => <circle key={`${x}${y}`} cx={x} cy={y} r={8} fill="#7A3FA0" />)}
      <path d="M0 -26L4 -36" stroke="#6B4428" strokeWidth="3" strokeLinecap="round" />
    </g>
  )
  return (
    <g>
      <path d="M-26 -6Q0 30 26 -6Q0 14 -26 -6Z" fill="#FFF8E0" stroke="#F2C14E" strokeWidth="6" strokeLinejoin="round" />
      <path d="M26 -6L32 -12" stroke="#6B4428" strokeWidth="4" strokeLinecap="round" />
    </g>
  )
}

export default function FruitVeg({ focus, deeper = false }: SceneProps) {
  const still = useReducedMotion() ?? false
  const colours = focus === 'colours'
  const gut = focus === 'gut'
  const plate = focus === 'plate'
  const fade = { duration: still ? 0 : 0.5 }
  const loop = (duration: number, delay = 0): Transition => ({ duration, delay, repeat: Infinity, ease: 'easeInOut' })
  return (
    <svg viewBox="0 0 640 420" className="scene" role="img" aria-label="桌上分成四格的「我的餐盤」：蔬菜、飯、水果和豆魚蛋肉；旁邊有五種顏色的蔬果，和肚子裡的纖維幫食物往前走 A plate in four parts like My Plate: vegetables, rice, fruit, and beans, fish, eggs and meat; beside it fruit and vegetables of five colours, and fibre moving food along inside a tummy">
      <rect width="640" height="420" fill={WALL} />
      <rect y={300} width="640" height="76" fill={TABLE} />

      {/* The plate, with its four parts and a little food in each. */}
      <motion.g initial={false} animate={{ opacity: gut ? 0.5 : 1 }} transition={fade}>
        <circle cx={P.x} cy={P.y + 6} r={P.r + 8} fill="#D9C7A8" />
        <circle cx={P.x} cy={P.y} r={P.r + 8} fill="#FFFFFF" />
        {PARTS.map((p) => <path key={p.zh} d={slice(p.a, P.r - 4)} fill={p.c} stroke="#FFFFFF" strokeWidth="4" />)}
        {/* vegetables: green leaves and a slice of carrot */}
        {[[-80, -20], [-64, 30], [-40, -2], [-86, 10]].map(([x, y]) => <ellipse key={`${x}${y}`} cx={P.x + x} cy={P.y + y} rx={14} ry={8} fill="#4CA64C" transform={`rotate(-30 ${P.x + x} ${P.y + y})`} />)}
        <circle cx={P.x - 50} cy={P.y + 54} r={9} fill="#F07F1E" />
        {/* fruit: a little orange and a slice of apple */}
        <circle cx={P.x - 32} cy={P.y - 84} r={14} fill="#F7A21B" />
        <path d={`M${P.x - 60} ${P.y - 60}a14 14 0 0 1 22 -14z`} fill="#E6261F" />
        {/* rice */}
        {Array.from({ length: 14 }, (_, i) => <ellipse key={i} cx={P.x + 40 + (i % 5) * 11} cy={P.y + 10 + Math.floor(i / 5) * 14} rx={4} ry={2.5} fill="#E9DFC4" />)}
        {/* beans, fish, eggs, meat: an egg and a few beans */}
        <ellipse cx={P.x + 34} cy={P.y - 40} rx={14} ry={11} fill="#FFFFFF" stroke="#E9DFC4" strokeWidth="2" />
        <circle cx={P.x + 34} cy={P.y - 40} r={6} fill="#FFC93C" />
        {[[52, -70], [62, -58], [44, -82]].map(([x, y]) => <ellipse key={`${x}${y}`} cx={P.x + x} cy={P.y + y} rx={6} ry={4} fill="#9C6B3E" />)}
      </motion.g>

      {/* Plate: the parts are named, and a fist shows how big the fruit is. */}
      <motion.g initial={false} animate={{ opacity: plate ? 1 : 0 }} transition={fade}>
        {PARTS.map((p) => (
          <g key={p.zh}>
            <rect x={P.x + p.at[0] - 40} y={P.y + p.at[1] - 15} width={80} height={36} rx={8} fill="#FFFFFF" opacity={0.85} />
            <text x={P.x + p.at[0]} y={P.y + p.at[1]} textAnchor="middle" fontSize="14" fontWeight="900" fill={INK}>{p.zh}</text>
            <text x={P.x + p.at[0]} y={P.y + p.at[1] + 15} textAnchor="middle" fontSize="10" fontWeight="800" fill={INK}>{p.en}</text>
          </g>
        ))}
        <text x={P.x} y={44} textAnchor="middle" fontSize="16" fontWeight="900" fill={INK}>我的餐盤</text>
        <text x={P.x} y={62} textAnchor="middle" fontSize="13" fontWeight="800" fill={INK}>My Plate</text>
        {/* a fist beside an orange: the same size */}
        <motion.g initial={{ y: 0 }} animate={plate && !still ? { y: [0, -6, 0] } : { y: 0 }} transition={plate && !still ? loop(1.6) : fade}>
          <rect x={410} y={110} width={64} height={56} rx={20} fill="#FFC9A3" />
          {[0, 1, 2, 3].map((i) => <path key={i} d={`M${418 + i * 14} 116v18`} stroke="#E8A784" strokeWidth="3" strokeLinecap="round" />)}
          <rect x={400} y={130} width={20} height={30} rx={10} fill="#FFC9A3" stroke="#E8A784" strokeWidth="2" />
        </motion.g>
        <text x={500} y={146} textAnchor="middle" fontSize="22" fontWeight="900" fill={INK}>=</text>
        <circle cx={560} cy={138} r={30} fill="#F7A21B" />
        <path d="M560 108v-8" stroke="#3E8E3E" strokeWidth="4" strokeLinecap="round" />
        <text x={500} y={200} textAnchor="middle" fontSize="15" fontWeight="900" fill={INK}>每餐水果拳頭大</text>
        <text x={500} y={217} textAnchor="middle" fontSize="12" fontWeight="800" fill={INK}>Fruit as big as your fist</text>
        <text x={500} y={248} textAnchor="middle" fontSize="15" fontWeight="900" fill={INK}>菜比水果多一點</text>
        <text x={500} y={265} textAnchor="middle" fontSize="12" fontWeight="800" fill={INK}>A bit more veg than fruit</text>
      </motion.g>

      {/* Colours: five colours of fruit and vegetables, hopping in turn. */}
      <motion.g initial={false} animate={{ opacity: colours ? 1 : 0 }} transition={fade}>
        {COLOURS.map((c, i) => (
          <g key={c.en}>
            <motion.circle cx={c.x} cy={c.y} r={44} fill="#FFFFFF" initial={{ opacity: 0.7 }}
              animate={colours && deeper && !still ? { opacity: [0.7, 1, 0.7] } : { opacity: 0.7 }}
              transition={colours && deeper && !still ? loop(1.6, i * 0.2) : fade} />
            <motion.g initial={{ x: c.x, y: c.y }} animate={colours && !still ? { y: [c.y, c.y - 10, c.y, c.y] } : { y: c.y }}
              transition={colours && !still ? { duration: 2.5, delay: i * 0.25, repeat: Infinity, times: [0, 0.15, 0.3, 1] } : fade}>
              <Food i={i} />
            </motion.g>
            <text x={c.x} y={c.y + 62} textAnchor="middle" fontSize="15" fontWeight="900" fill={INK}>{c.zh}</text>
            <text x={c.x} y={c.y + 77} textAnchor="middle" fontSize="12" fontWeight="800" fill={INK}>{c.en}</text>
          </g>
        ))}
        {/* little shields: the good things help the body's defences */}
        {[380, 620].map((x) => (
          <path key={x} d={`M${x} 320l14 5v10q0 12-14 18q-14-6-14-18v-10z`} fill="#4CB84C" stroke="#FFFFFF" strokeWidth="2" />
        ))}
        <text x={500} y={330} textAnchor="middle" fontSize="14" fontWeight="900" fill={INK}>維生素、礦物質</text>
        <text x={500} y={347} textAnchor="middle" fontSize="12" fontWeight="800" fill={INK}>Vitamins and minerals</text>
      </motion.g>

      {/* Gut: a simple tummy, with the gut inside and fibre pushing food along. */}
      <motion.g initial={false} animate={{ opacity: gut ? 1 : 0 }} transition={fade}>
        {/* a friendly kid: a head with a smile, and a big tummy with the gut drawn inside */}
        <rect x={410} y={96} width={180} height={210} rx={80} fill="#FFC9A3" />
        <circle cx={500} cy={56} r={40} fill="#FFC9A3" />
        <circle cx={486} cy={50} r={4} fill={INK} />
        <circle cx={514} cy={50} r={4} fill={INK} />
        <path d="M486 66Q500 78 514 66" fill="none" stroke={INK} strokeWidth="3" strokeLinecap="round" />
        <g transform="translate(0 22)">
        <path d="M450 110Q500 96 550 110Q570 140 540 150Q480 160 460 180Q440 210 480 220Q540 226 550 250Q546 274 500 280"
          fill="none" stroke="#F29A9A" strokeWidth="22" strokeLinecap="round" />
        <motion.path d="M450 110Q500 96 550 110Q570 140 540 150Q480 160 460 180Q440 210 480 220Q540 226 550 250Q546 274 500 280"
          fill="none" stroke="#3E8E3E" strokeWidth="8" strokeLinecap="round" strokeDasharray="10 18" initial={{ strokeDashoffset: 0 }}
          animate={gut && !still ? { strokeDashoffset: [0, -112] } : { strokeDashoffset: 0 }}
          transition={gut && !still ? { duration: 2.4, repeat: Infinity, ease: 'linear' } : fade} />
        </g>
        <rect x={548} y={300} width={86} height={40} rx={10} fill="#FFFFFF" opacity={0.85} />
        <path d="M556 318h18" stroke="#3E8E3E" strokeWidth="8" strokeLinecap="round" />
        <text x={580} y={316} fontSize="12" fontWeight="900" fill={INK}>纖維</text>
        <text x={580} y={331} fontSize="11" fontWeight="800" fill={INK}>Fibre</text>
        <text x={470} y={322} textAnchor="middle" fontSize="15" fontWeight="900" fill={INK}>腸子</text>
        <text x={470} y={338} textAnchor="middle" fontSize="12" fontWeight="800" fill={INK}>Gut</text>
      </motion.g>

      {LABELS[focus] && <Label text={LABELS[focus]} />}
    </svg>
  )
}
