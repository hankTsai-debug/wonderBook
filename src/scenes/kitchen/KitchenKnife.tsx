import { motion, useReducedMotion, type Transition } from 'motion/react'
import Label from '../physics/Label.tsx'
import type { SceneProps } from '../types.ts'

// A grown-up's kitchen knife lying flat on a wooden board, seen from above, with a tomato cut in half
// beside it. No hand holds the knife. `wedge` lights the blade and shows its cross-section, a narrow V
// made of two coloured ramps back to back; the V goes down into a block of tofu and pushes the halves
// apart. `edge` lights the thin edge and shows the same push two ways on butter: a flat palm only
// squashes it (pressure low), the side of a hand slides in (pressure high). `tomato` lights the tomato
// and shows its cells in two magnifiers: a sharp edge splits one line of cells, a blunt edge squashes a
// wide band and juice spreads. With reduced motion everything stays still.

const LABELS: Record<string, string> = {
  wedge: '刀刃是楔子 A blade is a wedge',
  edge: '薄刀口，力量集中 A thin edge focuses the push',
  tomato: '利的刀切得整齊 A sharp knife cuts cleanly',
}
const HIGHLIGHT = '#E8A33A'
const STEEL = '#C9D3DE'
const METAL = '#8A96A6'
const SKIN = '#E7B48F'
const SLEEVE = '#4A90D9'
const BUTTER = '#F7D774'
const TOMATO = '#E0463A'
const CELL = '#F28B82'
// Tomato cells in a magnifier: a honeycomb of small circles round (cx, cy).
const cells = (cx: number, cy: number) =>
  Array.from({ length: 7 }, (_, r) =>
    Array.from({ length: 7 }, (_, c) => ({ x: cx - 54 + c * 18 + (r % 2) * 9, y: cy - 54 + r * 18 })),
  ).flat()
const SHARP = { x: 468, y: 178 }
const BLUNT = { x: 576, y: 178 }

export default function KitchenKnife({ focus }: SceneProps) {
  const still = useReducedMotion() ?? false
  const wedge = focus === 'wedge'
  const edge = focus === 'edge'
  const tomato = focus === 'tomato'
  const fade = { duration: still ? 0 : 0.5 }
  // One push: go down, hold, come back up.
  const push: Transition = { duration: 3, times: [0, 0.2, 0.5, 0.8, 1], repeat: Infinity, ease: 'easeInOut' }
  const pushes = (on: boolean) => on && !still
  return (
    <svg viewBox="0 0 640 420" className="scene" role="img" aria-label="一把大人用的菜刀放在木頭砧板上，旁邊有切開的番茄，還有刀刃的剖面、壓奶油的手和放大的番茄細胞 A grown-up's kitchen knife lying on a wooden board beside a cut tomato, with the blade's cross-section, hands pressing butter and tomato cells up close">
      <defs>
        <clipPath id="kk-sharp"><circle cx={SHARP.x} cy={SHARP.y} r={52} /></clipPath>
        <clipPath id="kk-blunt"><circle cx={BLUNT.x} cy={BLUNT.y} r={52} /></clipPath>
      </defs>
      <rect width="640" height="420" fill="#E0E7EF" />
      <rect y={330} width="640" height="44" fill="#C9B79C" />

      {/* The board. */}
      <rect x={40} y={196} width={360} height={126} rx={12} fill="#D9A066" stroke="#B07A3E" strokeWidth="3" />
      <rect x={44} y={318} width={352} height={12} rx={4} fill="#B07A3E" />
      {[226, 262, 296].map((y) => (
        <path key={y} d={`M64 ${y}q80-6 160 0t150 0`} fill="none" stroke="#C98E50" strokeWidth="2" />
      ))}
      <text x={210} y={184} textAnchor="middle" fontSize="13" fontWeight="900" fill="#33475B">大人用的刀 A grown-up's knife</text>

      {/* The knife, lying flat. */}
      <motion.path d="M262 212H112Q76 218 64 250H262Z" fill={STEEL} strokeWidth="3" strokeLinejoin="round" initial={false}
        animate={{ stroke: wedge ? HIGHLIGHT : METAL }} transition={fade} />
      <path d="M74 242H262" stroke="#E9EEF3" strokeWidth="3" />
      <motion.path d="M64 250H262" strokeLinecap="round" initial={false}
        animate={{ stroke: edge ? HIGHLIGHT : METAL, strokeWidth: edge ? 6 : 2 }} transition={fade} />
      <rect x={262} y={210} width={12} height={42} rx={3} fill={METAL} />
      <rect x={274} y={218} width={90} height={26} rx={8} fill="#6B4226" />
      {[298, 322, 346].map((x) => (
        <circle key={x} cx={x} cy={231} r={4} fill={STEEL} />
      ))}

      {/* The tomato, cut in half. */}
      <motion.circle cx={175} cy={290} r={34} fill="none" initial={false}
        animate={{ stroke: tomato ? HIGHLIGHT : 'rgba(0,0,0,0)' }} strokeWidth="5" transition={fade} />
      <path d="M168 268A22 22 0 0 0 168 312Z" fill={TOMATO} />
      <path d="M182 268A22 22 0 0 1 182 312Z" fill={CELL} stroke={TOMATO} strokeWidth="3" />
      {[[188, 282], [192, 296], [186, 304]].map(([x, y]) => (
        <ellipse key={`${x}-${y}`} cx={x} cy={y} rx={2.5} ry={3.5} fill="#FFF1C9" />
      ))}

      {/* Wedge: the blade's cross-section is two ramps; it pushes the tofu apart. */}
      <motion.g initial={false} animate={{ opacity: wedge ? 1 : 0 }} transition={fade}>
        <path d="M180 206V256" stroke="#33475B" strokeWidth="3" strokeDasharray="5 4" />
        <path d="M184 210L414 200" stroke="#6B7787" strokeWidth="3" strokeDasharray="6 6" />
        <rect x={414} y={70} width={212} height={256} rx={14} fill="#FFFFFF" stroke={HIGHLIGHT} strokeWidth="3" />
        <text x={520} y={96} textAnchor="middle" fontSize="15" fontWeight="900" fill="#33475B">兩個斜坡背靠背</text>
        <text x={520} y={114} textAnchor="middle" fontSize="12" fontWeight="800" fill="#33475B">Two ramps, back to back</text>
        {/* The tofu halves move apart as the V goes in. */}
        {[{ x: 452, dx: -10 }, { x: 520, dx: 10 }].map((h) => (
          <motion.rect key={h.x} x={h.x} y={236} width={68} height={62} fill="#FFFBEF" stroke="#C9C2B0" strokeWidth="2"
            initial={{ x: 0 }}
            animate={pushes(wedge) ? { x: [0, 0, h.dx, h.dx, 0] } : { x: wedge ? h.dx : 0 }}
            transition={pushes(wedge) ? push : fade} />
        ))}
        <motion.g initial={{ y: 0 }}
          animate={pushes(wedge) ? { y: [0, 0, 36, 36, 0] } : { y: 36 }}
          transition={pushes(wedge) ? push : fade}>
          <path d="M494 136H520V218Z" fill={SLEEVE} />
          <path d="M546 136H520V218Z" fill="#F07A24" />
        </motion.g>
        <motion.g initial={{ opacity: 0 }}
          animate={pushes(wedge) ? { opacity: [0, 0, 1, 1, 0] } : { opacity: 1 }}
          transition={pushes(wedge) ? push : fade}>
          <path d="M440 268H424m6-6-6 6 6 6M600 268h16m-6-6 6 6-6 6" fill="none" stroke="#33475B" strokeWidth="3" />
        </motion.g>
        <text x={520} y={318} textAnchor="middle" fontSize="12" fontWeight="900" fill="#33475B">豆腐 Tofu</text>
      </motion.g>

      {/* Edge: the same push, with a palm and with the side of a hand, on butter. */}
      <motion.g initial={false} animate={{ opacity: edge ? 1 : 0 }} transition={fade}>
        <rect x={414} y={70} width={212} height={256} rx={14} fill="#FFFFFF" stroke={HIGHLIGHT} strokeWidth="3" />
        <text x={520} y={94} textAnchor="middle" fontSize="14" fontWeight="900" fill="#33475B">一樣大的力</text>
        <text x={520} y={110} textAnchor="middle" fontSize="12" fontWeight="800" fill="#33475B">The same push</text>
        {/* A palm only squashes the butter. */}
        <motion.rect x={436} y={222} width={64} height={50} rx={4} fill={BUTTER} stroke="#C9A43A" strokeWidth="2"
          style={{ transformBox: 'fill-box', transformOrigin: '50% 100%' }} initial={{ scaleY: 1 }}
          animate={pushes(edge) ? { scaleY: [1, 1, 0.8, 0.8, 1] } : { scaleY: 0.8 }}
          transition={pushes(edge) ? push : fade} />
        <motion.g initial={{ y: 0 }}
          animate={pushes(edge) ? { y: [0, 0, 10, 10, 0] } : { y: 10 }}
          transition={pushes(edge) ? push : fade}>
          <rect x={456} y={128} width={24} height={64} rx={6} fill={SLEEVE} />
          <rect x={434} y={190} width={68} height={20} rx={9} fill={SKIN} />
          <ellipse cx={498} cy={194} rx={9} ry={6} fill={SKIN} />
        </motion.g>
        {/* The side of a hand slides in. */}
        <rect x={540} y={222} width={64} height={50} rx={4} fill={BUTTER} stroke="#C9A43A" strokeWidth="2" />
        <motion.g initial={{ y: 0 }}
          animate={pushes(edge) ? { y: [0, 0, 30, 30, 0] } : { y: 30 }}
          transition={pushes(edge) ? push : fade}>
          <rect x={560} y={128} width={24} height={50} rx={6} fill={SLEEVE} />
          <rect x={564} y={176} width={16} height={52} rx={7} fill={SKIN} />
        </motion.g>
        {/* Pressure meters. */}
        {[{ x: 436, w: 14, c: '#3FA65A', zh: '壓力小', en: 'Low' }, { x: 540, w: 60, c: '#E0463A', zh: '壓力大', en: 'High' }].map((m) => (
          <g key={m.x}>
            <rect x={m.x} y={282} width={64} height={10} rx={5} fill="#E0E7EF" />
            <motion.rect x={m.x} y={282} height={10} rx={5} fill={m.c} initial={false}
              animate={{ width: edge ? m.w : 0 }} transition={still ? fade : { duration: 1 }} />
            <text x={m.x + 32} y={312} textAnchor="middle" fontSize="12" fontWeight="900" fill="#33475B">{m.zh} {m.en}</text>
          </g>
        ))}
      </motion.g>

      {/* Tomato: a sharp edge splits one line of cells; a blunt edge squashes a wide band. */}
      <motion.g initial={false} animate={{ opacity: tomato ? 1 : 0 }} transition={fade}>
        <path d="M206 282L424 210" stroke="#6B7787" strokeWidth="3" strokeDasharray="6 6" />
        <text x={522} y={104} textAnchor="middle" fontSize="14" fontWeight="900" fill="#33475B">番茄細胞 Tomato cells</text>
        {[SHARP, BLUNT].map((m, k) => (
          <g key={m.x}>
            <circle cx={m.x} cy={m.y} r={52} fill="#FFE3DE" />
            <g clipPath={`url(#${k ? 'kk-blunt' : 'kk-sharp'})`}>
              {cells(m.x, m.y).map((c) => (
                <circle key={`${c.x}-${c.y}`} cx={c.x} cy={c.y} r={8} fill={CELL} stroke="#C62828" strokeWidth="1.5" />
              ))}
            </g>
          </g>
        ))}
        {/* Sharp: a thin edge goes down and leaves one clean line. */}
        <g clipPath="url(#kk-sharp)">
          <motion.path d={`M${SHARP.x} 128V228`} stroke="#FFFFFF" strokeWidth="3" initial={{ pathLength: 0 }}
            animate={pushes(tomato) ? { pathLength: [0, 0, 1, 1, 0] } : { pathLength: 1 }}
            transition={pushes(tomato) ? push : fade} />
          <motion.path d={`M${SHARP.x - 4} 70H${SHARP.x + 4}L${SHARP.x} 126Z`} fill="#33475B" initial={{ y: 0 }}
            animate={pushes(tomato) ? { y: [0, 0, 104, 104, 0] } : { y: 104 }}
            transition={pushes(tomato) ? push : fade} />
        </g>
        {/* Blunt: a wide edge squashes a band of cells and juice spreads. */}
        <g clipPath="url(#kk-blunt)">
          <motion.rect x={BLUNT.x - 30} y={BLUNT.y - 16} width={60} height={46} fill="#B71C1C" initial={{ opacity: 0 }}
            animate={pushes(tomato) ? { opacity: [0, 0, 0.75, 0.75, 0] } : { opacity: 0.75 }}
            transition={pushes(tomato) ? push : fade} />
          <motion.ellipse cx={BLUNT.x} cy={BLUNT.y + 40} rx={44} ry={9} fill={TOMATO}
            style={{ transformBox: 'fill-box', transformOrigin: '50% 50%' }} initial={{ scaleX: 0.2, opacity: 0 }}
            animate={pushes(tomato) ? { scaleX: [0.2, 0.2, 1, 1, 0.2], opacity: [0, 0, 1, 1, 0] } : { scaleX: 1, opacity: 1 }}
            transition={pushes(tomato) ? push : fade} />
          <motion.rect x={BLUNT.x - 30} y={100} width={60} height={26} rx={4} fill="#5B6573" initial={{ y: 0 }}
            animate={pushes(tomato) ? { y: [0, 0, 36, 36, 0] } : { y: 36 }}
            transition={pushes(tomato) ? push : fade} />
        </g>
        {[SHARP, BLUNT].map((m) => (
          <circle key={m.x} cx={m.x} cy={m.y} r={52} fill="none" stroke="#6B7787" strokeWidth="5" />
        ))}
        <text x={SHARP.x} y={252} textAnchor="middle" fontSize="13" fontWeight="900" fill="#33475B">利的刀</text>
        <text x={SHARP.x} y={268} textAnchor="middle" fontSize="12" fontWeight="800" fill="#33475B">Sharp: one line</text>
        <text x={BLUNT.x} y={252} textAnchor="middle" fontSize="13" fontWeight="900" fill="#33475B">鈍的刀</text>
        <text x={BLUNT.x} y={268} textAnchor="middle" fontSize="12" fontWeight="800" fill="#33475B">Blunt: squashes</text>
      </motion.g>

      {LABELS[focus] && <Label text={LABELS[focus]} />}
    </svg>
  )
}
