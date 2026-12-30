import { motion, useReducedMotion, type Transition } from 'motion/react'
import Label from '../physics/Label.tsx'
import type { SceneProps } from '../types.ts'

// A time-lapse of a bean in a clear cup, pressed against the glass by a wet paper towel. `water` sends water
// dots from the wet towel into the bean, which swells until its coat cracks; a side card shows a dry bean and
// a soaked one. `root` grows the root out first and down, with a "1 root, 2 shoot" card. `shoot` grows the
// shoot up towards the sun while the root keeps going down, and the two seed leaves open. The deeper fact (大
// only) opens a bean in the side card: food in its two halves goes into the baby plant. With reduced motion
// everything stays still. The band below y = 374 is left for the label.

const LABELS: Record<string, string> = {
  water: '種子吸水變大 The seed soaks up water',
  root: '根最先長出來 The root comes out first',
  shoot: '根往下，芽往上 Root down, shoot up',
}
const DEEPER_LABEL = '子葉裡存著食物 Food in the seed leaves'
const HIGHLIGHT = '#E8A33A'
const INK = '#2E4A3A'
const BEAN = '#B5713E'
const BEAN_DARK = '#8A5129'
const ROOT = '#F2E2BE'
const GREEN = '#4E9A45'
const WATER = '#5DA9E9'
const CUP = 'M120 92L144 330H296L320 92Z'
const ROOT_PATH = 'M214 206C210 236 222 262 212 292C206 308 214 318 210 326'
const SHOOT_PATH = 'M228 178C236 156 226 134 234 112'
// Water dots go from the wet towel into the bean.
const DROPS = [
  { x: 166, y: 262 },
  { x: 276, y: 250 },
  { x: 220, y: 296 },
]

export default function SeedSprout({ focus, deeper = false }: SceneProps) {
  const still = useReducedMotion() ?? false
  const water = focus === 'water'
  const root = focus === 'root'
  const shoot = focus === 'shoot'
  const fade = { duration: still ? 0 : 0.5 }
  const loop = (duration: number, delay = 0): Transition => ({ duration, delay, repeat: Infinity, ease: 'easeInOut', repeatDelay: 0.6 })
  // The time-lapse: at `water` only the seed shows, at `root` the root, at `shoot` both.
  const rootShown = root || shoot
  const shootShown = shoot
  // The deeper fact keeps the grown shoot still, so the eye goes to the food card.
  const growing = shoot && !deeper && !still
  return (
    <svg viewBox="0 0 640 420" className="scene" role="img" aria-label="透明杯子裡，一顆豆子靠著濕紙巾，吸水變大、種皮裂開，根往下長，芽往上長，打開兩片子葉，右上角有太陽 A bean in a clear cup against a wet paper towel: it soaks up water and its coat cracks, the root grows down, the shoot grows up and opens two seed leaves, with the sun at the top right">
      <defs>
        <clipPath id="ss-cup"><path d={CUP} /></clipPath>
      </defs>
      <rect width="640" height="420" fill="#DDF2E4" />
      <rect y={330} width="640" height="44" fill="#C9B79C" />

      {/* The sun, which the shoot grows towards. */}
      <motion.g initial={false} animate={{ opacity: shoot ? 1 : 0.45 }} transition={fade}>
        <circle cx={566} cy={66} r={30} fill="#FFD23F" />
        {[0, 45, 90, 135, 180, 225, 270, 315].map((a) => (
          <path key={a} d="M566 22v-12" stroke="#FFD23F" strokeWidth="5" strokeLinecap="round" transform={`rotate(${a} 566 66)`} />
        ))}
      </motion.g>

      {/* The clear cup, the wet paper towel inside it and a little water at the bottom. */}
      <path d={CUP} fill="#F2FAFD" />
      <g clipPath="url(#ss-cup)">
        <rect x={110} y={120} width={220} height={210} fill="#ECE7DC" />
        <motion.rect x={110} width={220} height={60} fill={WATER} opacity={0.45} initial={false}
          animate={{ y: water ? 296 : 306 }} transition={fade} />
      </g>
      <path d={CUP} fill="none" stroke="#9CC3D5" strokeWidth="5" strokeLinejoin="round" />
      <path d="M96 236H150" stroke="#7A6E5A" strokeWidth="2" />
      <text x={56} y={232} textAnchor="middle" fontSize="13" fontWeight="900" fill="#7A6E5A">濕紙巾</text>
      <text x={56} y={248} textAnchor="middle" fontSize="11" fontWeight="800" fill="#7A6E5A">Wet paper</text>
      <text x={56} y={261} textAnchor="middle" fontSize="11" fontWeight="800" fill="#7A6E5A">towel</text>

      {/* The root: first out, growing down. */}
      <motion.path d={ROOT_PATH} fill="none" strokeWidth="11" strokeLinecap="round" initial={false}
        animate={{ stroke: root ? HIGHLIGHT : 'rgba(0,0,0,0)', opacity: rootShown ? 1 : 0 }} transition={fade} />
      <motion.path d={ROOT_PATH} fill="none" stroke={ROOT} strokeWidth="6" strokeLinecap="round" initial={{ pathLength: 0 }}
        animate={root && !still ? { pathLength: [0, 1, 1] } : { pathLength: rootShown ? 1 : 0 }}
        transition={root && !still ? loop(2.4) : fade} />
      <motion.g initial={false} animate={{ opacity: shoot ? 1 : 0 }} transition={fade}>
        <path d="M212 292l-12 6M214 306l12 5M210 318l-10 4" stroke={ROOT} strokeWidth="3" strokeLinecap="round" />
      </motion.g>

      {/* The shoot, growing up, and its two seed leaves. */}
      <motion.path d={SHOOT_PATH} fill="none" stroke={GREEN} strokeWidth="6" strokeLinecap="round" initial={{ pathLength: 0 }}
        animate={growing ? { pathLength: [0, 1, 1] } : { pathLength: shootShown ? 1 : 0 }}
        transition={growing ? loop(2.4) : fade} />
      <motion.g style={{ transformBox: 'view-box', originX: '234px', originY: '112px' }} initial={{ scale: 0 }}
        animate={growing ? { scale: [0, 0, 1, 1] } : { scale: shootShown ? 1 : 0 }}
        transition={growing ? { ...loop(2.4), times: [0, 0.55, 0.8, 1] } : fade}>
        <ellipse cx={220} cy={106} rx={16} ry={8} fill="#6DBE5A" transform="rotate(-20 220 106)" />
        <ellipse cx={248} cy={106} rx={16} ry={8} fill="#6DBE5A" transform="rotate(20 248 106)" />
      </motion.g>

      {/* The bean: it swells with water, and its coat cracks. */}
      <motion.g style={{ transformBox: 'view-box', originX: '220px', originY: '192px' }} initial={{ scale: 0.86 }}
        animate={water && !still ? { scale: [0.86, 1.08, 1.08] } : { scale: 1.08 }}
        transition={water && !still ? loop(2.4) : fade}>
        <ellipse cx={220} cy={192} rx={30} ry={20} fill={BEAN} stroke={water ? HIGHLIGHT : BEAN_DARK} strokeWidth={water ? 5 : 3} />
        <ellipse cx={214} cy={198} rx={7} ry={3} fill={BEAN_DARK} />
        <motion.path d="M200 180l8 6-4 6 8 6" fill="none" stroke="#5A3418" strokeWidth="3" strokeLinecap="round"
          initial={false} animate={{ opacity: water ? 1 : 0.8 }} transition={fade} />
        {/* The deeper fact: food in the seed leaves glows. */}
        <motion.ellipse cx={226} cy={188} rx={14} ry={9} fill="#FFE08A" initial={false}
          animate={{ opacity: deeper ? 0.9 : 0 }} transition={fade} />
      </motion.g>

      {/* Water: dots from the towel into the bean. */}
      <motion.g initial={false} animate={{ opacity: water ? 1 : 0 }} transition={fade}>
        {DROPS.map((d, i) => (
          <motion.circle key={d.x} r={6} fill={WATER} initial={{ cx: d.x, cy: d.y }}
            animate={water && !still ? { cx: [d.x, 220], cy: [d.y, 194], opacity: [1, 0] } : { cx: (d.x + 220) / 2, cy: (d.y + 194) / 2 }}
            transition={water && !still ? { duration: 1.8, delay: i * 0.5, repeat: Infinity, ease: 'easeIn' } : fade} />
        ))}
      </motion.g>

      {/* Water: a dry bean and a soaked one, side by side. */}
      <motion.g initial={false} animate={{ opacity: water ? 1 : 0 }} transition={fade}>
        <rect x={364} y={146} width={250} height={166} rx={14} fill="#FFFFFF" stroke="#9CB8A6" strokeWidth="3" />
        <ellipse cx={420} cy={216} rx={20} ry={13} fill={BEAN} stroke={BEAN_DARK} strokeWidth="3" />
        <text x={420} y={260} textAnchor="middle" fontSize="14" fontWeight="900" fill={INK}>乾的</text>
        <text x={420} y={276} textAnchor="middle" fontSize="12" fontWeight="800" fill={INK}>Dry</text>
        <path d="M452 216h40m-10-8l10 8-10 8" stroke={WATER} strokeWidth="4" fill="none" strokeLinecap="round" />
        <ellipse cx={550} cy={216} rx={32} ry={21} fill={BEAN} stroke={BEAN_DARK} strokeWidth="3" />
        <path d="M530 202l8 6-4 6 8 6" fill="none" stroke="#5A3418" strokeWidth="3" strokeLinecap="round" />
        <text x={550} y={260} textAnchor="middle" fontSize="14" fontWeight="900" fill={INK}>泡水後</text>
        <text x={550} y={276} textAnchor="middle" fontSize="12" fontWeight="800" fill={INK}>Soaked</text>
        <text x={489} y={176} textAnchor="middle" fontSize="14" fontWeight="900" fill={INK}>種皮裂開</text>
        <text x={489} y={192} textAnchor="middle" fontSize="12" fontWeight="800" fill={INK}>The coat cracks</text>
      </motion.g>

      {/* Root: which comes out first. */}
      <motion.g initial={false} animate={{ opacity: root ? 1 : 0 }} transition={fade}>
        <rect x={364} y={146} width={250} height={166} rx={14} fill="#FFFFFF" stroke="#9CB8A6" strokeWidth="3" />
        <circle cx={404} cy={196} r={20} fill={HIGHLIGHT} />
        <text x={404} y={203} textAnchor="middle" fontSize="20" fontWeight="900" fill="#FFFFFF">1</text>
        <text x={436} y={192} fontSize="16" fontWeight="900" fill={INK}>根先出來</text>
        <text x={436} y={210} fontSize="13" fontWeight="800" fill={INK}>The root first</text>
        <circle cx={404} cy={262} r={20} fill="#B9C9BE" />
        <text x={404} y={269} textAnchor="middle" fontSize="20" fontWeight="900" fill="#FFFFFF">2</text>
        <text x={436} y={258} fontSize="16" fontWeight="900" fill={INK}>然後是芽</text>
        <text x={436} y={276} fontSize="13" fontWeight="800" fill={INK}>Then the shoot</text>
        <path d="M96 300H204" stroke={INK} strokeWidth="2" />
        <text x={56} y={296} textAnchor="middle" fontSize="14" fontWeight="900" fill={INK}>根</text>
        <text x={56} y={312} textAnchor="middle" fontSize="12" fontWeight="800" fill={INK}>Root</text>
      </motion.g>

      {/* Shoot: arrows up and down. */}
      <motion.g initial={false} animate={{ opacity: shoot && !deeper ? 1 : 0 }} transition={fade}>
        <path d="M372 150V96m-10 12l10-12 10 12" stroke={GREEN} strokeWidth="5" fill="none" strokeLinecap="round" />
        <text x={392} y={112} fontSize="16" fontWeight="900" fill={INK}>芽往上，找陽光</text>
        <text x={392} y={130} fontSize="13" fontWeight="800" fill={INK}>The shoot goes up to the light</text>
        <path d="M372 236V290m-10-12l10 12 10-12" stroke={BEAN_DARK} strokeWidth="5" fill="none" strokeLinecap="round" />
        <text x={392} y={260} fontSize="16" fontWeight="900" fill={INK}>根往下，找水</text>
        <text x={392} y={278} fontSize="13" fontWeight="800" fill={INK}>The root goes down for water</text>
        <path d="M340 106H266" stroke={INK} strokeWidth="2" />
        <text x={300} y={76} textAnchor="middle" fontSize="13" fontWeight="900" fill={INK}>子葉</text>
        <text x={300} y={90} textAnchor="middle" fontSize="11" fontWeight="800" fill={INK}>Seed leaves</text>
      </motion.g>

      {/* Deeper: a bean opened, its two halves full of food for the baby plant. */}
      <motion.g initial={false} animate={{ opacity: deeper ? 1 : 0 }} transition={fade}>
        <rect x={364} y={140} width={250} height={180} rx={14} fill="#FFFFFF" stroke="#9CB8A6" strokeWidth="3" />
        <path d="M420 190a40 34 0 0 0 0 68Z" fill="#F3D9A4" stroke={BEAN_DARK} strokeWidth="3" />
        <path d="M436 190a40 34 0 0 1 0 68Z" fill="#F3D9A4" stroke={BEAN_DARK} strokeWidth="3" />
        <path d="M428 200v18M428 210l-6-6M428 210l6-6" stroke={GREEN} strokeWidth="3" strokeLinecap="round" />
        {[{ x: 404, y: 236 }, { x: 452, y: 236 }].map((d, i) => (
          <motion.circle key={d.x} r={5} fill={HIGHLIGHT} initial={{ cx: d.x, cy: d.y }}
            animate={deeper && !still ? { cx: [d.x, 428], cy: [d.y, 212], opacity: [1, 0] } : { cx: d.x, cy: d.y }}
            transition={deeper && !still ? { duration: 1.6, delay: i * 0.6, repeat: Infinity, ease: 'easeInOut' } : fade} />
        ))}
        <text x={540} y={198} textAnchor="middle" fontSize="15" fontWeight="900" fill={INK}>子葉裡的</text>
        <text x={540} y={218} textAnchor="middle" fontSize="15" fontWeight="900" fill={INK}>蛋白質和油脂</text>
        <text x={540} y={238} textAnchor="middle" fontSize="12" fontWeight="800" fill={INK}>Protein and oil</text>
        <text x={540} y={254} textAnchor="middle" fontSize="12" fontWeight="800" fill={INK}>in the seed leaves</text>
        <text x={489} y={300} textAnchor="middle" fontSize="13" fontWeight="900" fill={INK}>小植物的便當 A packed lunch</text>
      </motion.g>

      {(deeper ? DEEPER_LABEL : LABELS[focus]) && <Label text={deeper ? DEEPER_LABEL : LABELS[focus]} />}
    </svg>
  )
}
