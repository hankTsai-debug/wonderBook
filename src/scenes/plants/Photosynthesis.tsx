import { motion, useReducedMotion, type Transition } from 'motion/react'
import Label from '../physics/Label.tsx'
import type { SceneProps } from '../types.ts'

// A young plant in the ground with one big leaf, a small red fruit on a side stem and roots in the soil, under
// the sun. `sun` sends rays from the sun to the leaf, which glows, with a close-up of green chloroplasts.
// `air` sends grey CO₂ bubbles into the leaf and water up the stem, and light-blue O₂ bubbles out of it; a
// card shows sunlight + water + CO₂ → sugar + O₂. `sugar` sends little sugar cubes from the leaf down the
// stem to the roots and along to the fruit. The deeper fact (大 only) shows a stoma opening and closing, with
// the four times of day. With reduced motion everything stays still. The band below y = 374 is left for the label.

const LABELS: Record<string, string> = {
  sun: '葉綠素抓住陽光 Chlorophyll catches sunlight',
  air: '二氧化碳進去，氧氣出來 CO₂ in, oxygen out',
  sugar: '糖送到根和果實 Sugar goes to roots and fruit',
}
const DEEPER_LABEL = '氣孔會打開和關上 Stomata open and close'
const HIGHLIGHT = '#E8A33A'
const INK = '#23422F'
const LEAF = '#4E9A45'
const LEAF_LIT = '#7CCB4E'
const STEM = '#3F7D3A'
const WATER = '#5DA9E9'
const SUGAR = '#FFF4C2'
const LEAF_PATH = 'M190 200C150 150 190 90 300 82C330 140 290 200 190 200Z'
const STEM_PATH = 'M190 200C200 240 204 290 204 330'
const RAYS = ['M88 82L210 130', 'M100 108L240 150', 'M72 110L200 176']
const CO2 = [{ x: 400, y: 100 }, { x: 420, y: 150 }, { x: 390, y: 190 }]

export default function Photosynthesis({ focus, deeper = false }: SceneProps) {
  const still = useReducedMotion() ?? false
  const sun = focus === 'sun'
  const air = focus === 'air'
  const sugar = focus === 'sugar'
  const fade = { duration: still ? 0 : 0.5 }
  const loop = (duration: number, delay = 0): Transition => ({ duration, delay, repeat: Infinity, ease: 'easeInOut' })
  const showAir = air && !deeper
  return (
    <svg viewBox="0 0 640 420" className="scene" role="img" aria-label="太陽照著一株小植物的大葉子，二氧化碳飄進葉子、氧氣飄出來，水從根沿著莖往上，糖從葉子送到根和紅色的果實，旁邊有放大的葉綠體和氣孔 The sun shines on a young plant's big leaf: carbon dioxide drifts in and oxygen drifts out, water rises from the roots, and sugar goes from the leaf to the roots and a red fruit, with close-ups of chloroplasts and a stoma">
      <defs>
        <clipPath id="ps-zoom"><circle cx={500} cy={190} r={84} /></clipPath>
      </defs>
      <rect width="640" height="420" fill="#E4F4FB" />
      <rect y={300} width="640" height="74" fill="#8B6A48" />
      <rect y={300} width="640" height="10" fill="#6FAF4F" />

      {/* The sun and its rays. */}
      <motion.circle cx={72} cy={72} r={36} fill="#FFD23F" initial={false}
        animate={{ r: sun ? 42 : 36 }} transition={fade} />
      {RAYS.map((d, i) => (
        <motion.path key={d} d={d} stroke="#FFC21A" strokeWidth="6" strokeLinecap="round" strokeDasharray="12 10"
          initial={{ strokeDashoffset: 0, opacity: 0.4 }}
          animate={sun && !still ? { strokeDashoffset: [0, -44], opacity: 1 } : { strokeDashoffset: 0, opacity: sun ? 1 : 0.4 }}
          transition={sun && !still ? { duration: 1, delay: i * 0.2, repeat: Infinity, ease: 'linear' } : fade} />
      ))}

      {/* The roots, the stem, the side stem with its fruit, and the leaf. */}
      <path d="M204 330C196 346 180 352 168 366M204 330C214 346 232 350 244 366M204 330V368" stroke="#E9D9B4" strokeWidth="5" fill="none" strokeLinecap="round" />
      <path d={STEM_PATH} stroke={STEM} strokeWidth="9" fill="none" strokeLinecap="round" />
      <path d="M202 262C224 252 244 252 258 262" stroke={STEM} strokeWidth="5" fill="none" strokeLinecap="round" />
      <motion.circle cx={262} cy={276} r={15} fill="#E0463A" initial={false}
        animate={{ stroke: sugar ? HIGHLIGHT : '#E0463A' }} strokeWidth="4" transition={fade} />
      <motion.path d={LEAF_PATH} strokeWidth="5" strokeLinejoin="round" initial={false}
        animate={{ fill: sun ? LEAF_LIT : LEAF, stroke: sun || air ? HIGHLIGHT : STEM }} transition={fade} />
      <path d="M190 200C230 160 260 120 300 82" stroke="#2F6B2B" strokeWidth="3" fill="none" />

      {/* Sun: a close-up of the leaf's chloroplasts. */}
      <motion.g initial={false} animate={{ opacity: sun ? 1 : 0 }} transition={fade}>
        <path d="M290 130L418 170" stroke="#6B7787" strokeWidth="3" strokeDasharray="6 6" />
        <circle cx={500} cy={190} r={84} fill="#D8F0C8" />
        <g clipPath="url(#ps-zoom)">
          {[0, 1, 2].map((r) => [0, 1, 2].map((c) => (
            <g key={`${r}-${c}`}>
              <rect x={420 + c * 56} y={112 + r * 54} width={52} height={50} rx={8} fill="#EAF7DF" stroke="#9CC98A" strokeWidth="2" />
              {[0, 1, 2].map((k) => (
                <motion.ellipse key={k} cx={432 + c * 56 + k * 14} cy={128 + r * 54 + (k % 2) * 18} rx={6} ry={4} fill="#3E8E33"
                  initial={{ opacity: 0.7 }} animate={sun && !still ? { opacity: [0.7, 1, 0.7] } : { opacity: 0.9 }}
                  transition={sun && !still ? loop(1.6, (r + c + k) * 0.15) : fade} />
              ))}
            </g>
          )))}
        </g>
        <circle cx={500} cy={190} r={84} fill="none" stroke="#6B7787" strokeWidth="6" />
        <rect x={436} y={284} width={128} height={44} rx={10} fill="#FFFFFF" />
        <text x={500} y={302} textAnchor="middle" fontSize="15" fontWeight="900" fill={INK}>葉綠體</text>
        <text x={500} y={320} textAnchor="middle" fontSize="12" fontWeight="800" fill={INK}>Chloroplasts</text>
      </motion.g>

      {/* Air: CO₂ drifts in, O₂ drifts out, water climbs the stem. */}
      <motion.g initial={false} animate={{ opacity: showAir ? 1 : 0 }} transition={fade}>
        {CO2.map((b, i) => (
          <motion.g key={b.y} initial={{ x: 0, y: 0, opacity: 1 }}
            animate={showAir && !still ? { x: [0, 280 - b.x], y: [0, 140 - b.y], opacity: [1, 1, 0] } : { x: -40, y: 0, opacity: 1 }}
            transition={showAir && !still ? loop(2.6, i * 0.7) : fade}>
            <circle cx={b.x} cy={b.y} r={16} fill="#9AA5B1" />
            <text x={b.x} y={b.y + 5} textAnchor="middle" fontSize="11" fontWeight="900" fill="#FFFFFF">CO₂</text>
          </motion.g>
        ))}
        {[0, 1].map((i) => (
          <motion.g key={i} initial={{ x: 0, y: 0, opacity: 0 }}
            animate={showAir && !still ? { x: [0, 60 + i * 40], y: [0, -70 + i * 20], opacity: [0, 1, 0] } : { x: 30 + i * 36, y: -34, opacity: 1 }}
            transition={showAir && !still ? loop(2.6, 0.4 + i * 1.2) : fade}>
            <circle cx={270} cy={100} r={16} fill="#A8DDF7" stroke="#4A9BC7" strokeWidth="2" />
            <text x={270} y={105} textAnchor="middle" fontSize="11" fontWeight="900" fill="#1D5C80">O₂</text>
          </motion.g>
        ))}
        {[0, 1].map((i) => (
          <motion.circle key={i} r={6} fill={WATER} initial={{ cx: 204, cy: 330 }}
            animate={showAir && !still ? { cx: [204, 202, 192], cy: [330, 260, 202] } : { cx: 202, cy: 270 }}
            transition={showAir && !still ? loop(2, i * 1) : fade} />
        ))}
        <text x={230} y={318} fontSize="13" fontWeight="900" fill="#FFFFFF">水 Water</text>
        <rect x={436} y={214} width={186} height={74} rx={12} fill="#FFFFFF" stroke="#9CB8A6" strokeWidth="3" />
        <text x={529} y={238} textAnchor="middle" fontSize="13" fontWeight="900" fill={INK}>陽光 + 水 + 二氧化碳</text>
        <text x={529} y={256} textAnchor="middle" fontSize="13" fontWeight="900" fill={INK}>→ 糖 + 氧氣</text>
        <text x={529} y={276} textAnchor="middle" fontSize="11" fontWeight="800" fill={INK}>Sun + water + CO₂ → sugar + O₂</text>
        <text x={470} y={72} textAnchor="middle" fontSize="14" fontWeight="900" fill={INK}>二氧化碳 進去</text>
        <text x={470} y={88} textAnchor="middle" fontSize="12" fontWeight="800" fill={INK}>Carbon dioxide in</text>
        <text x={318} y={26} textAnchor="middle" fontSize="14" fontWeight="900" fill={INK}>氧氣 出來</text>
        <text x={318} y={42} textAnchor="middle" fontSize="12" fontWeight="800" fill={INK}>Oxygen out</text>
      </motion.g>

      {/* Sugar: cubes go from the leaf down the stem, to the roots and to the fruit. */}
      <motion.g initial={false} animate={{ opacity: sugar ? 1 : 0 }} transition={fade}>
        {[0, 1, 2].map((i) => (
          <motion.rect key={i} width={11} height={11} rx={2} fill={SUGAR} stroke="#C79A2A" strokeWidth="2"
            initial={{ x: 194, y: 190 }}
            animate={sugar && !still
              ? (i === 1 ? { x: [194, 200, 226, 252], y: [190, 240, 256, 266] } : { x: [194, 200, 198, 198], y: [190, 250, 310, 350] })
              : (i === 1 ? { x: 236, y: 256 } : { x: 198, y: i === 0 ? 236 : 320 })}
            transition={sugar && !still ? loop(2.8, i * 0.9) : fade} />
        ))}
        <rect x={364} y={150} width={250} height={150} rx={14} fill="#FFFFFF" stroke="#9CB8A6" strokeWidth="3" />
        <rect x={384} y={176} width={22} height={22} rx={3} fill={SUGAR} stroke="#C79A2A" strokeWidth="2" />
        <text x={418} y={186} fontSize="15" fontWeight="900" fill={INK}>糖是植物的食物</text>
        <text x={418} y={203} fontSize="12" fontWeight="800" fill={INK}>Sugar is plant food</text>
        <text x={384} y={236} fontSize="14" fontWeight="900" fill={INK}>用來長大、存起來</text>
        <text x={384} y={252} fontSize="12" fontWeight="800" fill={INK}>To grow, and to store</text>
        <text x={384} y={276} fontSize="14" fontWeight="900" fill={INK}>送到根和果實</text>
        <text x={384} y={292} fontSize="12" fontWeight="800" fill={INK}>Sent to roots and fruit</text>
      </motion.g>

      {/* Deeper: a stoma opening and closing, and the four times of day. */}
      <motion.g initial={false} animate={{ opacity: deeper ? 1 : 0 }} transition={fade}>
        <path d="M296 150L432 150" stroke="#6B7787" strokeWidth="3" strokeDasharray="6 6" />
        <circle cx={504} cy={146} r={70} fill="#D8F0C8" stroke="#6B7787" strokeWidth="6" />
        <motion.ellipse cx={504} cy={146} rx={9} ry={26} fill="#23422F" initial={{ rx: 9 }}
          animate={deeper && !still ? { rx: [9, 2, 9] } : { rx: 9 }}
          transition={deeper && !still ? loop(3) : fade} />
        <motion.path d="M504 116C478 120 478 172 504 176" fill="none" stroke="#3E8E33" strokeWidth="12" strokeLinecap="round"
          initial={{ x: 0 }} animate={deeper && !still ? { x: [0, 7, 0] } : { x: 0 }} transition={deeper && !still ? loop(3) : fade} />
        <motion.path d="M504 116C530 120 530 172 504 176" fill="none" stroke="#3E8E33" strokeWidth="12" strokeLinecap="round"
          initial={{ x: 0 }} animate={deeper && !still ? { x: [0, -7, 0] } : { x: 0 }} transition={deeper && !still ? loop(3) : fade} />
        <text x={504} y={62} textAnchor="middle" fontSize="14" fontWeight="900" fill={INK}>氣孔 Stoma</text>
        <rect x={372} y={232} width={260} height={130} rx={14} fill="#FFFFFF" stroke="#9CB8A6" strokeWidth="3" />
        {[
          { x: 406, zh: '早上', en: 'Morning', open: true },
          { x: 468, zh: '中午', en: 'Midday', open: false },
          { x: 536, zh: '下午', en: 'Afternoon', open: true },
          { x: 600, zh: '傍晚', en: 'Evening', open: false },
        ].map((t) => (
          <g key={t.x}>
            <ellipse cx={t.x} cy={262} rx={13} ry={17} fill="#3E8E33" />
            <ellipse cx={t.x} cy={262} rx={t.open ? 5 : 1} ry={11} fill="#23422F" />
            <text x={t.x} y={300} textAnchor="middle" fontSize="13" fontWeight="900" fill={INK}>{t.zh}</text>
            <text x={t.x} y={316} textAnchor="middle" fontSize="11" fontWeight="800" fill={INK}>{t.en}</text>
            <text x={t.x} y={344} textAnchor="middle" fontSize="11" fontWeight="900" fill={t.open ? '#2E7550' : '#8A5129'}>{t.open ? '開 open' : '關 shut'}</text>
          </g>
        ))}
      </motion.g>

      {(deeper ? DEEPER_LABEL : LABELS[focus]) && <Label text={deeper ? DEEPER_LABEL : LABELS[focus]} />}
    </svg>
  )
}
