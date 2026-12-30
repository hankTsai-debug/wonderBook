import { motion, useReducedMotion, type Transition } from 'motion/react'
import Label from '../physics/Label.tsx'
import type { SceneProps } from '../types.ts'

// One big leaf hanging from a twig on the left, and a whole tree on the right whose leaves match it.
// `green` keeps the leaf green: a sun sends rays to it ("chlorophyll makes food with sunlight") and little
// yellow dots peek through the green ("yellow hides here too"). `fade` turns the green away so the yellow
// shows, beside a day bar whose daytime gets shorter and a thermometer that drops. `red` makes new red
// spread over the yellow leaf, beside a cool (not freezing) thermometer; the tree turns red and orange. The
// deeper fact (大 only, `fade`) lights a thin layer where the leaf stem joins the twig, the leaf falls, and
// a small leaf scar is left. With reduced motion the leaf shows the fact's colour, still.

const LABELS: Record<string, string> = {
  green: '葉綠素讓葉子變綠 Chlorophyll makes leaves green',
  fade: '綠色不見，黃色出現 The green fades, yellow shows',
  red: '秋天做出新的紅色 New red made in autumn',
}
const INK = '#4A3410'
const GREEN = '#4E9A48'
const YELLOW = '#F2C230'
const RED = '#C8322A'
const GLOW = '#FFE066'
// The leaf, hanging from its stem under the twig.
const BLADE = 'M170 118C262 150 268 270 170 336C72 270 78 150 170 118Z'
const VEINS = 'M170 124V330M170 170L130 150M170 170L210 150M170 220L118 196M170 220L222 196M170 270L126 252M170 270L214 252'
const HIDDEN = [[140, 190], [196, 182], [150, 250], [192, 240], [170, 300], [128, 220], [212, 214]]
const TREE = [[528, 120, 50], [490, 160, 40], [574, 164, 42], [528, 186, 46]] as const

export default function LeafColor({ focus, deeper = false }: SceneProps) {
  const still = useReducedMotion() ?? false
  const green = focus === 'green'
  const fade = focus === 'fade'
  const red = focus === 'red'
  const fall = fade && deeper
  const quick = { duration: still ? 0 : 0.5 }
  const loop = (duration: number, delay = 0): Transition => ({ duration, delay, repeat: Infinity, ease: 'easeInOut' })
  const run = (on: boolean) => on && !still
  // How much green covers the leaf, and how much new red is on top of it.
  const greenAnim = fade && !fall
    ? (still ? { opacity: 0 } : { opacity: [1, 1, 0, 0, 1] })
    : { opacity: red || fall ? 0 : 1 }
  const greenT: Transition = run(fade && !fall) ? { duration: 6, repeat: Infinity, ease: 'easeInOut', times: [0, 0.15, 0.55, 0.9, 1] } : quick
  const redAnim = red ? (still ? { opacity: 0.9 } : { opacity: [0, 0, 0.9, 0.9, 0] }) : { opacity: 0 }
  const redT: Transition = run(red) ? { duration: 6, repeat: Infinity, ease: 'easeInOut', times: [0, 0.15, 0.55, 0.9, 1] } : quick
  const treeFill = (i: number) => (red ? (i % 2 ? '#E0702A' : '#C8322A') : fade ? (i % 2 ? '#F2A830' : YELLOW) : '#5FA052')
  return (
    <svg viewBox="0 0 640 420" className="scene" role="img" aria-label="一片大葉子掛在樹枝上，旁邊有太陽、白天長短的長條、溫度計和一棵會變色的樹 One big leaf hanging from a twig, with a sun, a bar for the length of the day, a thermometer and a tree whose leaves change colour">
      <rect width="640" height="420" fill="#EEF3E6" />
      <rect y={330} width="640" height="90" fill="#D8C9A6" />

      {/* The twig and the leaf stem. */}
      <path d="M20 70Q120 58 300 74" stroke="#7A5230" strokeWidth="12" strokeLinecap="round" fill="none" />
      {/* The leaf: it falls in the deeper fact. */}
      <motion.g initial={{ y: 0, rotate: 0, opacity: 1 }}
        animate={run(fall) ? { y: [0, 0, 60, 150], rotate: [0, 0, -14, 20], opacity: [1, 1, 1, 0] } : { y: fall ? 24 : 0, rotate: fall ? -6 : 0, opacity: 1 }}
        transition={run(fall) ? { duration: 4, repeat: Infinity, ease: 'easeIn', times: [0, 0.35, 0.7, 1], repeatDelay: 0.6 } : quick}>
        <path d="M170 74V124" stroke="#7A6A30" strokeWidth="6" strokeLinecap="round" />
        <path d={BLADE} fill={YELLOW} />
        <motion.path d={BLADE} fill={GREEN} initial={{ opacity: 1 }} animate={greenAnim} transition={greenT} />
        {/* New red, spreading out from the middle of the leaf. */}
        <motion.path d={BLADE} fill={RED} initial={{ opacity: 0 }} animate={redAnim} transition={redT} />
        <path d={VEINS} stroke="#3A5A2A" strokeOpacity={0.45} strokeWidth="3" fill="none" strokeLinecap="round" />
        <path d={BLADE} fill="none" stroke="#5A4A20" strokeOpacity={0.4} strokeWidth="2" />
        {/* Yellow hiding under the green. */}
        <motion.g initial={false} animate={{ opacity: green ? 1 : 0 }} transition={quick}>
          {HIDDEN.map(([x, y], i) => (
            <motion.circle key={`${x}${y}`} cx={x} cy={y} r={7} fill={YELLOW} initial={{ opacity: 0.6 }}
              animate={run(green) ? { opacity: [0.2, 0.85, 0.2] } : { opacity: 0.6 }}
              transition={run(green) ? loop(2.4, i * 0.25) : quick} />
          ))}
        </motion.g>
      </motion.g>

      {/* Green: the sun and its rays, and the hidden yellow's name. */}
      <motion.g initial={false} animate={{ opacity: green ? 1 : 0 }} transition={quick}>
        <circle cx={340} cy={130} r={30} fill="#FFC93A" />
        {[0, 1, 2].map((i) => (
          <motion.path key={i} d={`M314 ${148 + i * 18}L${236 - i * 4} ${186 + i * 30}`} stroke="#F2A830" strokeWidth="4" strokeDasharray="8 8"
            initial={{ strokeDashoffset: 0 }}
            animate={run(green) ? { strokeDashoffset: [0, -32] } : { strokeDashoffset: 0 }}
            transition={run(green) ? { duration: 1, repeat: Infinity, ease: 'linear', delay: i * 0.2 } : quick} />
        ))}
        <text x={340} y={198} textAnchor="middle" fontSize="15" fontWeight="900" fill={INK}>陽光</text>
        <text x={340} y={216} textAnchor="middle" fontSize="12" fontWeight="800" fill={INK}>Sunlight</text>
        <text x={170} y={358} textAnchor="middle" fontSize="14" fontWeight="900" fill={INK}>黃色也藏在裡面</text>
        <text x={170} y={372} textAnchor="middle" fontSize="12" fontWeight="800" fill={INK}>Yellow hides here too</text>
      </motion.g>

      {/* Fade: the day bar gets shorter and the thermometer drops. */}
      <motion.g initial={false} animate={{ opacity: fade && !fall ? 1 : 0 }} transition={quick}>
        <text x={346} y={118} textAnchor="middle" fontSize="15" fontWeight="900" fill={INK}>白天變短</text>
        <text x={346} y={136} textAnchor="middle" fontSize="12" fontWeight="800" fill={INK}>Shorter days</text>
        <rect x={290} y={146} width={112} height={22} rx={11} fill="#2E3A6A" />
        <motion.rect x={290} y={146} height={22} rx={11} fill="#FFC93A" initial={{ width: 84 }}
          animate={run(fade && !fall) ? { width: [84, 84, 44, 44, 84] } : { width: 44 }}
          transition={run(fade && !fall) ? { duration: 6, repeat: Infinity, ease: 'easeInOut', times: [0, 0.15, 0.55, 0.9, 1] } : quick} />
      </motion.g>
      <motion.g initial={false} animate={{ opacity: (fade && !fall) || red ? 1 : 0 }} transition={quick}>
        <rect x={334} y={196} width={24} height={96} rx={12} fill="#FFFFFF" stroke="#8A96A6" strokeWidth="3" />
        <circle cx={346} cy={298} r={16} fill="#E0463A" stroke="#8A96A6" strokeWidth="3" />
        <motion.rect x={340} width={12} rx={6} fill="#E0463A" initial={{ attrY: 214, height: 80 }}
          animate={run(fade && !fall) ? { attrY: [214, 214, 254, 254, 214], height: [80, 80, 40, 40, 80] } : { attrY: 254, height: 40 }}
          transition={run(fade && !fall) ? { duration: 6, repeat: Infinity, ease: 'easeInOut', times: [0, 0.15, 0.55, 0.9, 1] } : quick} />
        <text x={394} y={238} textAnchor="middle" fontSize="15" fontWeight="900" fill={INK}>{red ? '涼' : '變涼'}</text>
        <text x={394} y={256} textAnchor="middle" fontSize="12" fontWeight="800" fill={INK}>{red ? 'Cool' : 'Cooler'}</text>
      </motion.g>
      <motion.g initial={false} animate={{ opacity: red ? 1 : 0 }} transition={quick}>
        <text x={346} y={350} textAnchor="middle" fontSize="13" fontWeight="900" fill={INK}>還沒結冰</text>
        <text x={346} y={366} textAnchor="middle" fontSize="12" fontWeight="800" fill={INK}>Not freezing</text>
      </motion.g>

      {/* Deeper: the special layer where the stem joins the twig, and the leaf scar left behind. */}
      <motion.g initial={false} animate={{ opacity: fall ? 1 : 0 }} transition={quick}>
        <motion.ellipse cx={170} cy={78} rx={14} ry={7} fill={GLOW} initial={{ opacity: 0.8 }}
          animate={run(fall) ? { opacity: [0.4, 1, 0.4] } : { opacity: 0.8 }} transition={run(fall) ? loop(1.2) : quick} />
        <circle cx={170} cy={76} r={4} fill="#4A2E14" />
        <path d="M196 84L272 116" stroke="#33475B" strokeWidth="2.5" />
        <rect x={272} y={100} width={160} height={58} rx={12} fill="#FFFFFF" />
        <text x={352} y={124} textAnchor="middle" fontSize="15" fontWeight="900" fill={INK}>一層特別的細胞</text>
        <text x={352} y={144} textAnchor="middle" fontSize="12" fontWeight="800" fill={INK}>A special layer of cells</text>
        <rect x={272} y={196} width={160} height={58} rx={12} fill="#FFFFFF" />
        <text x={352} y={220} textAnchor="middle" fontSize="15" fontWeight="900" fill={INK}>留下小小的葉痕</text>
        <text x={352} y={240} textAnchor="middle" fontSize="12" fontWeight="800" fill={INK}>A little leaf scar</text>
      </motion.g>

      {/* The tree on the right, in the same colours as the leaf. */}
      <rect x={518} y={186} width={22} height={150} rx={6} fill="#7A5230" />
      {TREE.map(([x, y, r], i) => (
        <motion.circle key={`${x}${y}`} cx={x} cy={y} r={r} initial={false} animate={{ fill: treeFill(i) }} transition={quick} />
      ))}
      {LABELS[focus] && <Label text={fall ? '葉子從樹枝上掉下來 The leaf falls from the twig' : LABELS[focus]} />}
    </svg>
  )
}
