import { motion, useReducedMotion, type Transition } from 'motion/react'
import Label from '../physics/Label.tsx'
import type { SceneProps } from '../types.ts'

// A plant in the ground, cut open: roots in the soil, tubes inside the stem and leaves at the top. `roots`
// lights the roots and sends water dots from the soil into them, with a close-up of a root drinking. `tubes`
// lights the tubes in the stem with water climbing them, and on the right the try-it: celery in a glass of
// coloured water, the colour climbing up the stalk. `leaves` shows water vapour puffing out of a leaf's tiny
// holes, with a close-up of a stoma, while water is pulled up the stem. The deeper fact (大 only) shows ten
// drops, nine of them leaving through the leaves, and a big tree's 380 litres a day. With reduced motion
// everything stays still. The band below y = 374 is left for the label.

const LABELS: Record<string, string> = {
  roots: '根從土裡吸水 Roots take up water',
  tubes: '莖裡的細管子把水送上去 Tiny tubes carry water up',
  leaves: '水從葉子的氣孔跑出去 Water leaves through the stomata',
}
const DEEPER_LABEL = '九成的水從葉子跑掉 9 in 10 drops leave by the leaves'
const HIGHLIGHT = '#E8A33A'
const INK = '#23422F'
const WATER = '#4A9BE0'
const DYE = '#D9416A'
const STEM = '#4E9A45'
const ROOTS = 'M200 240C190 270 160 286 140 320M200 240C204 280 196 310 200 350M200 240C214 268 246 282 262 322M170 296L150 304M232 290L254 296'
const LEAVES = [
  { d: 'M200 120C170 92 130 98 108 118C134 140 176 140 200 120Z', vx: 140, vy: 110 },
  { d: 'M200 90C230 62 270 68 292 88C266 110 224 110 200 90Z', vx: 262, vy: 80 },
  { d: 'M200 160C230 132 270 138 292 158C266 180 224 180 200 160Z', vx: 262, vy: 150 },
]

export default function RootsWater({ focus, deeper = false }: SceneProps) {
  const still = useReducedMotion() ?? false
  const roots = focus === 'roots'
  const tubes = focus === 'tubes'
  const leaves = focus === 'leaves'
  const fade = { duration: still ? 0 : 0.5 }
  const loop = (duration: number, delay = 0): Transition => ({ duration, delay, repeat: Infinity, ease: 'easeInOut' })
  const climbing = tubes || leaves
  return (
    <svg viewBox="0 0 640 420" className="scene" role="img" aria-label="一株植物剖開：土裡的根吸水，莖裡的細管子把水往上送，葉子的氣孔冒出水蒸氣，右邊有一杯色水裡的芹菜、放大的根和氣孔 A plant cut open: roots drink from the soil, tiny tubes in the stem carry water up and water vapour leaves through the stomata, with celery in a glass of coloured water and close-ups of a root and a stoma">
      <defs>
        <clipPath id="rw-zoom"><circle cx={500} cy={180} r={80} /></clipPath>
      </defs>
      <rect width="640" height="420" fill="#E4F4FB" />
      <rect y={240} width="360" height="134" fill="#8B6A48" />
      <rect y={240} width="360" height="8" fill="#6FAF4F" />
      {[{ x: 60, y: 280 }, { x: 300, y: 300 }, { x: 110, y: 350 }, { x: 320, y: 352 }, { x: 40, y: 330 }].map((p) => (
        <circle key={p.x} cx={p.x} cy={p.y} r={4} fill="#A9D4F5" opacity={0.7} />
      ))}

      {/* Roots. */}
      <motion.path d={ROOTS} fill="none" strokeWidth="12" strokeLinecap="round" initial={false}
        animate={{ stroke: roots ? HIGHLIGHT : 'rgba(0,0,0,0)' }} transition={fade} />
      <path d={ROOTS} fill="none" stroke="#F2E2BE" strokeWidth="6" strokeLinecap="round" />

      {/* The stem, cut open, with its tubes. */}
      <rect x={188} y={86} width={24} height={156} rx={8} fill={STEM} />
      <motion.rect x={194} y={86} width={4} height={156} initial={false} animate={{ fill: climbing ? WATER : '#3F7D3A' }} transition={fade} />
      <motion.rect x={202} y={86} width={4} height={156} initial={false} animate={{ fill: climbing ? WATER : '#3F7D3A' }} transition={fade} />
      <motion.rect x={184} y={86} width={32} height={156} rx={10} fill="none" strokeWidth="4" initial={false}
        animate={{ stroke: tubes ? HIGHLIGHT : 'rgba(0,0,0,0)' }} transition={fade} />

      {/* Leaves. */}
      {LEAVES.map((l) => (
        <motion.path key={l.d} d={l.d} strokeWidth="4" initial={false}
          animate={{ fill: leaves ? '#7CCB4E' : '#5DAF4E', stroke: leaves ? HIGHLIGHT : '#3F7D3A' }} transition={fade} />
      ))}

      {/* Roots: water dots from the soil into the roots and a little way up. */}
      <motion.g initial={false} animate={{ opacity: roots ? 1 : 0 }} transition={fade}>
        {[{ x: 120, y: 330 }, { x: 280, y: 330 }, { x: 200, y: 366 }].map((d, i) => (
          <motion.circle key={d.x} r={6} fill={WATER} initial={{ cx: d.x, cy: d.y }}
            animate={roots && !still ? { cx: [d.x, 200, 200], cy: [d.y, 244, 200] } : { cx: (d.x + 200) / 2, cy: (d.y + 244) / 2 }}
            transition={roots && !still ? loop(2.4, i * 0.6) : fade} />
        ))}
        <path d="M256 314L420 220" stroke="#6B7787" strokeWidth="3" strokeDasharray="6 6" />
        <circle cx={500} cy={180} r={80} fill="#B48A60" />
        <g clipPath="url(#rw-zoom)">
          <path d="M440 120C480 170 520 200 570 260" stroke="#F2E2BE" strokeWidth="22" fill="none" strokeLinecap="round" />
          {[0, 1, 2, 3].map((k) => (
            <path key={k} d={`M${460 + k * 26} ${142 + k * 30}l-22 12`} stroke="#F2E2BE" strokeWidth="4" strokeLinecap="round" />
          ))}
          {[0, 1, 2].map((k) => (
            <motion.circle key={k} r={6} fill={WATER} initial={{ cx: 444 + k * 30, cy: 190 + k * 30 }}
              animate={roots && !still ? { cx: [444 + k * 30, 466 + k * 30], cy: [190 + k * 30, 168 + k * 30], opacity: [1, 0] } : { cx: 452 + k * 30, cy: 182 + k * 30 }}
              transition={roots && !still ? loop(1.6, k * 0.4) : fade} />
          ))}
        </g>
        <circle cx={500} cy={180} r={80} fill="none" stroke="#6B7787" strokeWidth="6" />
        <text x={500} y={290} textAnchor="middle" fontSize="15" fontWeight="900" fill={INK}>根吸水</text>
        <text x={500} y={308} textAnchor="middle" fontSize="12" fontWeight="800" fill={INK}>A root drinks</text>
      </motion.g>

      {/* Water climbing the tubes (tubes and leaves). */}
      <motion.g initial={false} animate={{ opacity: climbing && !deeper ? 1 : 0 }} transition={fade}>
        {[0, 1, 2].map((i) => (
          <motion.circle key={i} cx={i % 2 ? 204 : 196} r={4} fill="#FFFFFF" initial={{ cy: 240 }}
            animate={climbing && !still ? { cy: [240, 96] } : { cy: 200 - i * 40 }}
            transition={climbing && !still ? { duration: 2, delay: i * 0.6, repeat: Infinity, ease: 'linear' } : fade} />
        ))}
      </motion.g>

      {/* Tubes: names, and the celery try-it. */}
      <motion.g initial={false} animate={{ opacity: tubes ? 1 : 0 }} transition={fade}>
        <path d="M222 200H272" stroke={INK} strokeWidth="2" />
        <text x={278} y={196} fontSize="15" fontWeight="900" fill={INK}>木質部</text>
        <text x={278} y={212} fontSize="12" fontWeight="800" fill={INK}>Xylem tubes</text>
        <rect x={380} y={40} width={240} height={322} rx={14} fill="#FFFFFF" stroke="#9CB8A6" strokeWidth="3" />
        <text x={500} y={66} textAnchor="middle" fontSize="15" fontWeight="900" fill={INK}>試試看：芹菜</text>
        <text x={500} y={84} textAnchor="middle" fontSize="12" fontWeight="800" fill={INK}>Try it: celery</text>
        {/* The celery stalk, its colour climbing. */}
        <rect x={486} y={124} width={28} height={186} rx={10} fill="#BFE3A0" />
        <motion.rect x={492} width={4} fill={DYE} initial={{ y: 300, height: 10 }}
          animate={tubes && !still ? { y: [300, 140, 140], height: [10, 170, 170] } : { y: 180, height: 130 }}
          transition={tubes && !still ? { duration: 4, repeat: Infinity, ease: 'easeOut' } : fade} />
        <motion.rect x={504} width={4} fill={DYE} initial={{ y: 300, height: 10 }}
          animate={tubes && !still ? { y: [300, 140, 140], height: [10, 170, 170] } : { y: 180, height: 130 }}
          transition={tubes && !still ? { duration: 4, delay: 0.3, repeat: Infinity, ease: 'easeOut' } : fade} />
        <path d="M500 124C486 108 470 112 466 120M500 124C510 106 530 108 536 118M500 126C500 112 504 104 510 100" stroke="#6DBE5A" strokeWidth="7" fill="none" strokeLinecap="round" />
        {/* The glass of coloured water. */}
        <path d="M452 238L460 344H540L548 238Z" fill="#F2FAFD" stroke="#9CC3D5" strokeWidth="4" strokeLinejoin="round" opacity={0.85} />
        <path d="M455 270L460 340H540L545 270Z" fill={DYE} opacity={0.55} />
        <text x={430} y={300} textAnchor="middle" fontSize="12" fontWeight="900" fill={INK}>色水</text>
        <text x={430} y={315} textAnchor="middle" fontSize="10" fontWeight="800" fill={INK}>Coloured</text>
        <text x={430} y={327} textAnchor="middle" fontSize="10" fontWeight="800" fill={INK}>water</text>
        <path d="M560 160h-28" stroke={INK} strokeWidth="2" />
        <text x={576} y={156} textAnchor="middle" fontSize="12" fontWeight="900" fill={INK}>每天看</text>
        <text x={576} y={170} textAnchor="middle" fontSize="10" fontWeight="800" fill={INK}>Check</text>
        <text x={576} y={182} textAnchor="middle" fontSize="10" fontWeight="800" fill={INK}>each day</text>
      </motion.g>

      {/* Leaves: vapour puffs out of the leaves, and a close-up of a stoma. */}
      <motion.g initial={false} animate={{ opacity: leaves && !deeper ? 1 : 0 }} transition={fade}>
        {LEAVES.map((l, i) => (
          <motion.circle key={l.d} cx={l.vx} r={7} fill="#FFFFFF" stroke="#A9D4F5" strokeWidth="2" initial={{ cy: l.vy, opacity: 0 }}
            animate={leaves && !still ? { cy: [l.vy, l.vy - 40], opacity: [0, 1, 0] } : { cy: l.vy - 20, opacity: 0.9 }}
            transition={leaves && !still ? loop(2, i * 0.5) : fade} />
        ))}
        <path d="M290 150L420 180" stroke="#6B7787" strokeWidth="3" strokeDasharray="6 6" />
        <circle cx={500} cy={180} r={80} fill="#D8F0C8" />
        <path d="M500 140C468 144 468 216 500 220" fill="none" stroke="#3E8E33" strokeWidth="16" strokeLinecap="round" />
        <path d="M500 140C532 144 532 216 500 220" fill="none" stroke="#3E8E33" strokeWidth="16" strokeLinecap="round" />
        <ellipse cx={500} cy={180} rx={8} ry={30} fill="#23422F" />
        {[0, 1, 2].map((k) => (
          <motion.circle key={k} cx={500 + (k - 1) * 10} r={6} fill="#FFFFFF" stroke="#A9D4F5" strokeWidth="2"
            initial={{ cy: 180, opacity: 0 }}
            animate={leaves && !still ? { cy: [180, 110], opacity: [0, 1, 0] } : { cy: 130 + k * 6, opacity: 0.9 }}
            transition={leaves && !still ? loop(1.8, k * 0.5) : fade} />
        ))}
        <circle cx={500} cy={180} r={80} fill="none" stroke="#6B7787" strokeWidth="6" />
        <text x={500} y={290} textAnchor="middle" fontSize="15" fontWeight="900" fill={INK}>氣孔冒出水蒸氣</text>
        <text x={500} y={308} textAnchor="middle" fontSize="12" fontWeight="800" fill={INK}>Water vapour leaves a stoma</text>
        <path d="M232 230V110m-10 12l10-12 10 12" stroke={WATER} strokeWidth="4" fill="none" strokeLinecap="round" />
        <text x={244} y={212} fontSize="13" fontWeight="900" fill={INK}>水被拉上來</text>
        <text x={244} y={228} fontSize="11" fontWeight="800" fill={INK}>Water is pulled up</text>
      </motion.g>

      {/* Deeper: of ten drops, nine leave through the leaves; a big tree moves 380 litres a day. */}
      <motion.g initial={false} animate={{ opacity: deeper ? 1 : 0 }} transition={fade}>
        <rect x={380} y={60} width={240} height={290} rx={14} fill="#FFFFFF" stroke="#9CB8A6" strokeWidth="3" />
        <text x={500} y={88} textAnchor="middle" fontSize="15" fontWeight="900" fill={INK}>根吸進 10 滴水</text>
        <text x={500} y={104} textAnchor="middle" fontSize="12" fontWeight="800" fill={INK}>Roots take in 10 drops</text>
        {Array.from({ length: 10 }, (_, i) => (
          <motion.path key={i} d={`M${410 + i * 20} 124c-6 9-7 13-7 16a7 7 0 0 0 14 0c0-3-1-7-7-16z`}
            initial={{ y: 0, opacity: 1 }}
            fill={i < 9 ? '#A9D4F5' : WATER}
            animate={deeper && !still && i < 9 ? { y: [0, -16, 0], opacity: [1, 0.4, 1] } : { y: 0, opacity: 1 }}
            transition={deeper && !still && i < 9 ? loop(2, i * 0.12) : fade} />
        ))}
        <text x={500} y={166} textAnchor="middle" fontSize="13" fontWeight="900" fill={INK}>9 滴從葉子跑掉</text>
        <text x={500} y={182} textAnchor="middle" fontSize="11" fontWeight="800" fill={INK}>9 go out through the leaves</text>
        {/* A big tree. */}
        <rect x={432} y={248} width={14} height={50} fill="#7A5230" />
        <circle cx={439} cy={232} r={34} fill="#5DAF4E" />
        <text x={540} y={262} textAnchor="middle" fontSize="15" fontWeight="900" fill={INK}>大樹一天</text>
        <text x={540} y={282} textAnchor="middle" fontSize="18" fontWeight="900" fill={WATER}>380 公升</text>
        <text x={540} y={300} textAnchor="middle" fontSize="12" fontWeight="800" fill={INK}>A big tree:</text>
        <text x={540} y={316} textAnchor="middle" fontSize="12" fontWeight="800" fill={INK}>380 litres a day</text>
      </motion.g>

      {(deeper ? DEEPER_LABEL : LABELS[focus]) && <Label text={deeper ? DEEPER_LABEL : LABELS[focus]} />}
    </svg>
  )
}
