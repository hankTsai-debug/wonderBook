import { motion, useReducedMotion, type Transition } from 'motion/react'
import Label from '../physics/Label.tsx'
import type { SceneProps } from '../types.ts'

// A blue flower and a yellow flower on a meadow, with a calm, fuzzy bumblebee. `petals` lights the petals and
// draws nectar guides on them, a card shows how a flower looks to us and in ultraviolet to a bee, and a red
// flower stands greyed out: bees can't see red. `pollen` flies the bee from the blue flower to the yellow one,
// with pollen dots stuck to its fuzz. `seeds` lights the sticky stigma of the yellow flower as pollen lands,
// with a close-up of seeds growing at the flower's base. The deeper fact (大 only) shows a well-shaped squash
// beside a lumpy one that got too little pollen. With reduced motion everything stays still. The band below
// y = 374 is left for the label.

const LABELS: Record<string, string> = {
  petals: '亮亮的顏色請蜜蜂來 Bright colours invite bees',
  pollen: '花粉黏在熊蜂身上 Pollen sticks to the bumblebee',
  seeds: '接到花粉，花就能做種子 With pollen, the flower makes seeds',
}
const DEEPER_LABEL = '花粉不夠，瓜就長歪 Too little pollen, a lumpy squash'
const HIGHLIGHT = '#E8A33A'
const INK = '#2E3A28'
const POLLEN = '#F6B400'
const A = { x: 150, y: 190 }
const B = { x: 400, y: 170 }

/** A five-petal flower. `guides` draws the nectar-guide stripes. */
function Flower({ x, y, petal, centre, lit, guides, stigma }: { x: number; y: number; petal: string; centre: string; lit: boolean; guides: boolean; stigma?: string }) {
  return (
    <g>
      <path d={`M${x} ${y + 20}V330`} stroke="#3F7D3A" strokeWidth="8" />
      <path d={`M${x} ${y + 100}c20-20 40-20 50-10c-20 10-36 14-50 10z`} fill="#5DAF4E" />
      {[0, 72, 144, 216, 288].map((a) => (
        <g key={a} transform={`rotate(${a} ${x} ${y})`}>
          <ellipse cx={x} cy={y - 34} rx={22} ry={32} fill={petal} stroke={lit ? HIGHLIGHT : 'none'} strokeWidth="4" />
          {guides && <path d={`M${x - 6} ${y - 52}L${x} ${y - 16}L${x + 6} ${y - 52}`} stroke="#5B3A8C" strokeWidth="3" fill="none" strokeLinecap="round" />}
        </g>
      ))}
      <circle cx={x} cy={y} r={18} fill={centre} />
      {[0, 60, 120, 180, 240, 300].map((a) => (
        <circle key={a} cx={x + 12 * Math.cos((a * Math.PI) / 180)} cy={y + 12 * Math.sin((a * Math.PI) / 180)} r={3.5} fill={POLLEN} />
      ))}
      {stigma && <circle cx={x} cy={y} r={7} fill={stigma} />}
    </g>
  )
}

export default function FlowersBees({ focus, deeper = false }: SceneProps) {
  const still = useReducedMotion() ?? false
  const petals = focus === 'petals'
  const pollen = focus === 'pollen'
  const seeds = focus === 'seeds' && !deeper
  const fade = { duration: still ? 0 : 0.5 }
  const loop = (duration: number, delay = 0): Transition => ({ duration, delay, repeat: Infinity, ease: 'easeInOut' })
  // The bee: flying between the flowers at `pollen`, resting on the yellow flower at `seeds`, hovering otherwise.
  const beeFlying = pollen && !still
  const beeRest = seeds || deeper ? { x: B.x - 96, y: B.y - 70 } : pollen ? { x: 280, y: 120 } : { x: 290, y: 110 }
  return (
    <svg viewBox="0 0 640 420" className="scene" role="img" aria-label="草地上有一朵藍色的花和一朵黃色的花，一隻毛茸茸的熊蜂從藍花飛到黃花，身上沾著花粉，旁邊有花在紫外線下的樣子、一朵灰灰的紅花和花裡長出來的種子 A blue flower and a yellow flower on a meadow, and a fuzzy bumblebee flying from one to the other with pollen on it, with a flower seen in ultraviolet, a greyed red flower and seeds growing in a flower">
      <defs>
        <clipPath id="fb-zoom"><circle cx={560} cy={196} r={64} /></clipPath>
      </defs>
      <rect width="640" height="420" fill="#E4F4FB" />
      <rect y={310} width="640" height="64" fill="#8CC66A" />

      <Flower x={A.x} y={A.y} petal="#5B8DEF" centre="#FFE27A" lit={petals} guides={petals} />
      <Flower x={B.x} y={B.y} petal="#FFD23F" centre="#F29A2E" lit={petals} guides={petals} stigma={seeds ? HIGHLIGHT : '#C7E46A'} />

      {/* Seeds: a pulse on the sticky stigma as pollen lands. */}
      <motion.circle cx={B.x} cy={B.y} r={12} fill="none" stroke={HIGHLIGHT} strokeWidth="4" initial={{ scale: 1, opacity: 0 }}
        style={{ transformBox: 'view-box', originX: `${B.x}px`, originY: `${B.y}px` }}
        animate={seeds && !still ? { scale: [1, 2, 1], opacity: [0.9, 0, 0.9] } : { scale: 1, opacity: seeds ? 0.9 : 0 }}
        transition={seeds && !still ? loop(1.6) : fade} />

      {/* The bee's flight path at `pollen`. */}
      <motion.path d={`M${A.x} ${A.y - 30}Q275 40 ${B.x} ${B.y - 30}`} fill="none" stroke="#7A8A7A" strokeWidth="3" strokeDasharray="6 8"
        initial={false} animate={{ opacity: pollen ? 0.8 : 0 }} transition={fade} />

      {/* The bumblebee: round, fuzzy, calm. Pollen dots show on its fuzz at `pollen` and `seeds`. */}
      <motion.g initial={{ x: 290, y: 110 }}
        animate={beeFlying ? { x: [A.x, 275, B.x, B.x], y: [A.y - 30, 60, B.y - 30, B.y - 30] } : beeRest}
        transition={beeFlying ? { duration: 3.2, repeat: Infinity, repeatDelay: 0.6, ease: 'easeInOut' } : fade}>
        <motion.g initial={{ y: 0 }} animate={!still && !pollen ? { y: [0, -6, 0] } : { y: 0 }}
          transition={!still && !pollen ? loop(1.8) : fade}>
          <ellipse cx={-8} cy={-22} rx={14} ry={10} fill="#FFFFFF" opacity={0.8} stroke="#B9C9D6" strokeWidth="2" />
          <ellipse cx={10} cy={-24} rx={14} ry={10} fill="#FFFFFF" opacity={0.8} stroke="#B9C9D6" strokeWidth="2" />
          <ellipse cx={0} cy={0} rx={28} ry={20} fill="#FFC928" stroke="#3A2A10" strokeWidth="2" />
          <path d="M-10 -18v36M6 -19v38" stroke="#3A2A10" strokeWidth="8" />
          <circle cx={26} cy={-4} r={11} fill="#3A2A10" />
          <circle cx={30} cy={-7} r={2.5} fill="#FFFFFF" />
          <path d="M30 -14l6-10M24 -14l2-11" stroke="#3A2A10" strokeWidth="2" strokeLinecap="round" />
          <motion.g initial={false} animate={{ opacity: pollen || seeds ? 1 : 0 }} transition={fade}>
            {[{ x: -18, y: 6 }, { x: -2, y: 12 }, { x: 12, y: 8 }, { x: -14, y: -6 }, { x: 16, y: -10 }].map((p) => (
              <circle key={`${p.x}${p.y}`} cx={p.x} cy={p.y} r={4} fill={POLLEN} stroke="#B07C00" strokeWidth="1" />
            ))}
          </motion.g>
        </motion.g>
      </motion.g>

      {/* Petals: how a bee sees it, and a red flower a bee can't see. */}
      <motion.g initial={false} animate={{ opacity: petals ? 1 : 0 }} transition={fade}>
        <rect x={470} y={40} width={156} height={170} rx={14} fill="#FFFFFF" stroke="#9CB8A6" strokeWidth="3" />
        <text x={548} y={64} textAnchor="middle" fontSize="13" fontWeight="900" fill={INK}>蜜蜂看到的</text>
        <text x={548} y={80} textAnchor="middle" fontSize="11" fontWeight="800" fill={INK}>What a bee sees</text>
        {[0, 72, 144, 216, 288].map((a) => (
          <g key={a} transform={`rotate(${a} 548 140)`}>
            <ellipse cx={548} cy={118} rx={13} ry={20} fill="#E6D96A" />
            <motion.ellipse cx={548} cy={130} rx={7} ry={10} fill="#5B3A8C" initial={{ opacity: 0.6 }}
              animate={petals && !still ? { opacity: [0.6, 1, 0.6] } : { opacity: 0.9 }}
              transition={petals && !still ? loop(1.8) : fade} />
          </g>
        ))}
        <circle cx={548} cy={140} r={9} fill="#5B3A8C" />
        <text x={548} y={194} textAnchor="middle" fontSize="11" fontWeight="800" fill={INK}>紫外線花紋 UV pattern</text>
        {/* The red flower. */}
        <g opacity={0.55}>
          <path d="M560 300V250" stroke="#6B7787" strokeWidth="5" />
          {[0, 72, 144, 216, 288].map((a) => (
            <ellipse key={a} cx={560} cy={230} rx={9} ry={14} fill="#D93A3A" transform={`rotate(${a} 560 244)`} />
          ))}
          <circle cx={560} cy={244} r={7} fill="#7A2020" />
        </g>
        <text x={560} y={330} textAnchor="middle" fontSize="13" fontWeight="900" fill={INK}>看不見紅色</text>
        <text x={560} y={346} textAnchor="middle" fontSize="11" fontWeight="800" fill={INK}>Bees can't see red</text>
        <text x={275} y={266} textAnchor="middle" fontSize="14" fontWeight="900" fill={INK}>蜜源指引</text>
        <text x={275} y={282} textAnchor="middle" fontSize="12" fontWeight="800" fill={INK}>Nectar guides</text>
      </motion.g>

      {/* Pollen: names. */}
      <motion.g initial={false} animate={{ opacity: pollen ? 1 : 0 }} transition={fade}>
        <rect x={470} y={90} width={156} height={150} rx={14} fill="#FFFFFF" stroke="#9CB8A6" strokeWidth="3" />
        {[0, 1, 2].map((k) => (
          <circle key={k} cx={506 + k * 30} cy={124} r={10} fill={POLLEN} stroke="#B07C00" strokeWidth="2" />
        ))}
        <text x={548} y={164} textAnchor="middle" fontSize="14" fontWeight="900" fill={INK}>黏黏的花粉</text>
        <text x={548} y={182} textAnchor="middle" fontSize="12" fontWeight="800" fill={INK}>Sticky pollen</text>
        <text x={548} y={208} textAnchor="middle" fontSize="13" fontWeight="900" fill={INK}>帶到下一朵花</text>
        <text x={548} y={226} textAnchor="middle" fontSize="11" fontWeight="800" fill={INK}>To the next flower</text>
      </motion.g>

      {/* Seeds: pollen falls onto the stigma; seeds grow at the base, in a close-up. */}
      <motion.g initial={false} animate={{ opacity: seeds ? 1 : 0 }} transition={fade}>
        {[0, 1, 2].map((k) => (
          <motion.circle key={k} cx={B.x - 10 + k * 10} r={3.5} fill={POLLEN} initial={{ cy: B.y - 26 }}
            animate={seeds && !still ? { cy: [B.y - 26, B.y - 4], opacity: [1, 0] } : { cy: B.y - 6 }}
            transition={seeds && !still ? loop(1.6, k * 0.4) : fade} />
        ))}
        <path d={`M${B.x + 10} ${B.y + 6}L500 196`} stroke="#6B7787" strokeWidth="3" strokeDasharray="6 6" />
        <path d={`M${B.x - 8} ${B.y + 4}L300 236`} stroke={INK} strokeWidth="2" />
        <text x={276} y={250} textAnchor="middle" fontSize="14" fontWeight="900" fill={INK}>柱頭</text>
        <text x={276} y={266} textAnchor="middle" fontSize="12" fontWeight="800" fill={INK}>Stigma</text>
        <circle cx={560} cy={196} r={64} fill="#FFF6D6" />
        <g clipPath="url(#fb-zoom)">
          <path d="M560 128V170" stroke="#C7E46A" strokeWidth="10" />
          <ellipse cx={560} cy={210} rx={34} ry={40} fill="#C7E46A" stroke="#8FB03A" strokeWidth="3" />
          {[{ x: 548, y: 196 }, { x: 572, y: 196 }, { x: 548, y: 224 }, { x: 572, y: 224 }].map((s, i) => (
            <motion.ellipse key={i} cx={s.x} cy={s.y} rx={7} ry={9} fill="#F4EBD0" stroke="#A88A4A" strokeWidth="2"
              style={{ transformBox: 'view-box', originX: `${s.x}px`, originY: `${s.y}px` }} initial={{ scale: 0.3 }}
              animate={seeds && !still ? { scale: [0.3, 1, 1] } : { scale: 1 }}
              transition={seeds && !still ? { duration: 2.4, delay: i * 0.2, repeat: Infinity, repeatDelay: 0.6 } : fade} />
          ))}
        </g>
        <circle cx={560} cy={196} r={64} fill="none" stroke="#6B7787" strokeWidth="6" />
        <text x={560} y={284} textAnchor="middle" fontSize="15" fontWeight="900" fill={INK}>長出種子</text>
        <text x={560} y={300} textAnchor="middle" fontSize="12" fontWeight="800" fill={INK}>Seeds grow</text>
      </motion.g>

      {/* Deeper: a squash with enough pollen, and a lumpy one with too little. */}
      <motion.g initial={false} animate={{ opacity: deeper ? 1 : 0 }} transition={fade}>
        <rect x={476} y={50} width={152} height={290} rx={14} fill="#FFFFFF" stroke="#9CB8A6" strokeWidth="3" />
        <text x={552} y={76} textAnchor="middle" fontSize="14" fontWeight="900" fill={INK}>櫛瓜 Squash</text>
        <ellipse cx={552} cy={130} rx={52} ry={17} fill="#4E8A3A" />
        <text x={552} y={170} textAnchor="middle" fontSize="13" fontWeight="900" fill={INK}>蜂來了很多次</text>
        <text x={552} y={186} textAnchor="middle" fontSize="11" fontWeight="800" fill={INK}>Many visits</text>
        <path d="M498 236C512 216 532 228 544 236C560 246 572 216 600 232C612 246 596 262 572 256C552 252 532 264 512 258C496 254 490 246 498 236Z" fill="#4E8A3A" />
        <text x={552} y={292} textAnchor="middle" fontSize="13" fontWeight="900" fill={INK}>花粉不夠，長歪了</text>
        <text x={552} y={308} textAnchor="middle" fontSize="11" fontWeight="800" fill={INK}>Too little pollen: lumpy</text>
      </motion.g>

      {(deeper ? DEEPER_LABEL : LABELS[focus]) && <Label text={deeper ? DEEPER_LABEL : LABELS[focus]} />}
    </svg>
  )
}
