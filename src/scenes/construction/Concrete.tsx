import { motion, useReducedMotion, type Transition } from 'motion/react'
import Label from '../physics/Label.tsx'
import type { SceneProps } from '../types.ts'

// Concrete, on a building site under a pale sky. Each focus shows its own picture.
// `mix`: three piles (grey cement powder, blue water drops, small stones) slide into a bowl, get
// stirred round, and the bowl tips the soft concrete into a star-shaped mould.
// `harden`: a zoom circle on a new slab: stones sit in grey cement, and little glue crystals grow
// between them, while a calendar turns from year 1 to year 4.
// `rebar`: two beams on supports, each pushed down by an arrow. The plain beam cracks at its bottom
// edge; the beam with red steel bars inside holds.
// On the deeper fact (大 only, focus `harden`) a new slab is split in two. The left half lies under a
// plastic sheet, a sprinkler keeps it wet, and it stays dark: its strength bar is full. The right half
// dries pale in the sun: its bar is only half full. Only the wet half and its bar glow.
// Every loop has a real `initial` value, so it starts. With reduced motion nothing moves.

const LABELS: Record<string, string> = {
  mix: '水泥、水和小石頭 Cement, water and stones',
  harden: '水泥像膠水黏住石頭 Cement glues the stones',
  rebar: '鋼筋讓它更堅固 Steel bars make it stronger',
}
const DEEPER_LABEL = '保持濕濕的，最堅固 Kept moist, it grows strongest'
const HIGHLIGHT = '#E8A33A'
const INK = '#33475B'
const CEMENT = '#A9A29A'
const CONCRETE = '#8F969E'
const STONE = '#6E7680'
const STEEL = '#C0392B'
const GROUND = 336
// `mix`: one 8-second cycle. Piles slide in, stir, tip, fill the mould, reset.
const T = [0, 0.1, 0.3, 0.6, 0.7, 0.85, 0.95, 1]
const BOWL = { x: 240, y: 262 }

function Name({ x, y, zh, en, fill = INK, anchor = 'middle' }: { x: number; y: number; zh: string; en: string; fill?: string; anchor?: 'middle' | 'start' | 'end' }) {
  return (
    <g fontWeight="800" textAnchor={anchor} fill={fill}>
      <text x={x} y={y} fontSize="13">{zh}</text>
      <text x={x} y={y + 15} fontSize="12">{en}</text>
    </g>
  )
}

const STAR = 'M500 252L510 274L534 276L516 292L522 316L500 303L478 316L484 292L466 276L490 274Z'
// `harden`: stones in the zoom circle, and where the glue crystals grow between them.
const STONES = [[180, 110, 34, 26], [268, 96, 30, 22], [330, 150, 28, 30], [200, 190, 36, 28], [290, 210, 34, 26], [150, 250, 26, 20], [240, 266, 30, 20], [340, 250, 22, 20]]
const GLUE = [[226, 128], [300, 128], [250, 160], [312, 186], [178, 222], [246, 228], [316, 236], [204, 262], [146, 172]]

export default function Concrete({ focus, deeper = false }: SceneProps) {
  const still = useReducedMotion() ?? false
  const mix = focus === 'mix'
  const harden = focus === 'harden' && !deeper
  const moist = focus === 'harden' && deeper
  const label = deeper ? DEEPER_LABEL : LABELS[focus]
  const rebar = focus === 'rebar'
  const fade = { duration: still ? 0 : 0.5 }
  const go = !still
  const mixT: Transition = { duration: 8, times: T, repeat: Infinity, ease: 'easeInOut' }
  const loop = (duration: number, delay = 0): Transition => ({ duration, delay, repeat: Infinity, repeatType: 'reverse', ease: 'easeInOut' })
  return (
    <svg viewBox="0 0 640 420" className="scene" role="img" aria-label="混凝土：水泥、水和小石頭倒進碗裡拌一拌，再倒進星星模子；放大圈裡，水泥像膠水一樣把石頭黏住；兩根橫樑，沒有鋼筋的裂開，有鋼筋的撐住 Concrete: cement, water and small stones are stirred in a bowl and poured into a star mould; a zoom circle shows cement gluing the stones together; two beams: the plain one cracks and the one with steel bars holds">
      <defs>
        <clipPath id="cc-zoom"><circle cx={250} cy={180} r={128} /></clipPath>
        <clipPath id="cc-page"><rect x={450} y={66} width={146} height={64} /></clipPath>
      </defs>
      <rect width="640" height="420" fill="#E0E7EF" />
      <rect y={GROUND} width="640" height={374 - GROUND} fill="#B08A64" />
      <rect y={GROUND - 4} width="640" height="6" fill="#C9C2B5" />

      {mix && (
        <g>
          {/* The three piles, with their names. */}
          <Name x={100} y={70} zh="水泥" en="Cement" />
          <Name x={200} y={70} zh="水" en="Water" />
          <Name x={300} y={70} zh="小石頭" en="Stones" />
          {[
            { x: 100, el: <path d="M68 150Q100 104 132 150Z" fill={CEMENT} /> },
            { x: 200, el: <g fill="#5AA9E6">{[[186, 132], [206, 116], [214, 140]].map(([x, y]) => <path key={x} d={`M${x} ${y - 12}Q${x + 9} ${y} ${x} ${y + 6}Q${x - 9} ${y} ${x} ${y - 12}Z`} />)}</g> },
            { x: 300, el: <g fill={STONE}>{[[286, 142, 9], [304, 144, 8], [296, 128, 8], [316, 132, 6], [278, 128, 6]].map(([x, y, r]) => <circle key={`${x}-${y}`} cx={x} cy={y} r={r} />)}</g> },
          ].map((p) => {
            const dx = BOWL.x - p.x
            return (
              <motion.g key={p.x} initial={{ x: 0, y: 0, opacity: 1 }}
                animate={go ? { x: [0, 0, dx, dx, dx, dx, 0, 0], y: [0, 0, 96, 96, 96, 96, 0, 0], opacity: [1, 1, 0, 0, 0, 0, 0, 1] } : { x: 0, y: 0, opacity: 1 }}
                transition={go ? mixT : fade}>
                {p.el}
              </motion.g>
            )
          })}

          {/* The bowl tips to pour into the mould. */}
          <motion.g initial={{ rotate: 0 }} animate={go ? { rotate: [0, 0, 0, 0, 50, 50, 0, 0] } : { rotate: 0 }} transition={go ? mixT : fade}
            style={{ transformBox: 'view-box', originX: '316px', originY: `${BOWL.y}px` }}>
            <motion.ellipse cx={BOWL.x} cy={BOWL.y + 6} rx={66} ry={12} fill={CONCRETE} initial={{ opacity: still ? 1 : 0 }}
              animate={go ? { opacity: [0, 0, 1, 1, 1, 0, 0, 0] } : { opacity: 1 }} transition={go ? mixT : fade} />
            <motion.path d={`M${BOWL.x - 30} ${BOWL.y + 6}Q${BOWL.x} ${BOWL.y - 8} ${BOWL.x + 30} ${BOWL.y + 6}`} fill="none" stroke="#FFFFFF" strokeWidth="3" strokeLinecap="round"
              initial={{ rotate: 0, opacity: 0 }}
              animate={go ? { rotate: [0, 0, 0, 720, 720, 720, 720, 720], opacity: [0, 0, 1, 1, 0, 0, 0, 0] } : { rotate: 0, opacity: 0 }}
              transition={go ? mixT : fade} style={{ transformBox: 'view-box', originX: `${BOWL.x}px`, originY: `${BOWL.y + 6}px` }} />
            <path d={`M${BOWL.x - 76} ${BOWL.y}Q${BOWL.x} ${BOWL.y + 100} ${BOWL.x + 76} ${BOWL.y}Z`} fill="#D2694F" />
            <path d={`M${BOWL.x - 76} ${BOWL.y}H${BOWL.x + 76}`} stroke="#A84E38" strokeWidth="4" strokeLinecap="round" />
          </motion.g>
          <motion.path d="M328 258Q420 240 486 286" fill="none" stroke={CONCRETE} strokeWidth="10" strokeLinecap="round"
            initial={{ opacity: 0 }} animate={go ? { opacity: [0, 0, 0, 0, 1, 0, 0, 0] } : { opacity: 0 }} transition={go ? mixT : fade} />

          {/* The star-shaped mould. */}
          <motion.path d={STAR} fill={CONCRETE} initial={{ opacity: still ? 1 : 0 }}
            animate={go ? { opacity: [0, 0, 0, 0, 0, 1, 1, 0] } : { opacity: 1 }} transition={go ? mixT : fade} />
          <path d={STAR} fill="none" stroke={HIGHLIGHT} strokeWidth="5" strokeLinejoin="round" />
          <rect x={456} y={316} width={88} height={20} rx={3} fill="#9A6A3C" />
          <Name x={500} y={232} zh="模子" en="Mould" />
        </g>
      )}

      {harden && (
        <g>
          {/* A new slab, and the zoom circle on it. */}
          <rect x={430} y={300} width={190} height={34} rx={4} fill={CONCRETE} />
          <circle cx={470} cy={316} r={10} fill="none" stroke={HIGHLIGHT} strokeWidth="3" />
          <path d="M374 238L462 310M346 290L460 322" stroke={HIGHLIGHT} strokeWidth="2" />
          <circle cx={250} cy={180} r={128} fill={CEMENT} />
          <g clipPath="url(#cc-zoom)">
            {STONES.map(([x, y, rx, ry]) => <ellipse key={x + y} cx={x} cy={y} rx={rx} ry={ry} fill={STONE} />)}
            {GLUE.map(([x, y], i) => (
              <motion.g key={x + y} initial={{ scale: still ? 1 : 0.2 }} animate={go ? { scale: [0.2, 1] } : { scale: 1 }}
                transition={go ? loop(2.4, i * 0.2) : fade} style={{ transformBox: 'fill-box', originX: 0.5, originY: 0.5 }}>
                <path d={`M${x - 10} ${y}H${x + 10}M${x} ${y - 10}V${y + 10}M${x - 7} ${y - 7}L${x + 7} ${y + 7}M${x - 7} ${y + 7}L${x + 7} ${y - 7}`}
                  stroke="#FFF3D6" strokeWidth="3" strokeLinecap="round" />
              </motion.g>
            ))}
          </g>
          <circle cx={250} cy={180} r={128} fill="none" stroke={HIGHLIGHT} strokeWidth="5" />

          {/* The calendar: year 1 to year 4. */}
          <rect x={448} y={36} width={150} height={104} rx={12} fill="#FFFFFF" stroke={INK} strokeWidth="3" />
          <rect x={448} y={36} width={150} height={26} rx={12} fill="#D2694F" />
          <rect x={448} y={50} width={150} height={12} fill="#D2694F" />
          {/* The pages scroll up one year at a time inside the calendar. */}
          <g clipPath="url(#cc-page)">
            <motion.g initial={{ y: still ? -210 : 0 }}
              animate={go ? { y: [0, 0, -70, -70, -140, -140, -210, -210] } : { y: -210 }}
              transition={go ? { duration: 8, times: [0, 0.2, 0.25, 0.45, 0.5, 0.7, 0.75, 1], repeat: Infinity, ease: 'easeInOut' } : fade}>
              {[1, 2, 3, 4].map((n, i) => (
                <g key={n}>
                  <text x={523} y={98 + i * 70} textAnchor="middle" fontSize="26" fontWeight="900" fill={INK}>第{n}年</text>
                  <text x={523} y={118 + i * 70} textAnchor="middle" fontSize="15" fontWeight="800" fill={INK}>Year {n}</text>
                </g>
              ))}
            </motion.g>
          </g>
          <Name x={470} y={196} zh="像膠水一樣" en="Like glue" anchor="start" />
          <Name x={250} y={24} zh="放大看" en="Up close" />
        </g>
      )}

      {rebar && (
        <g>
          {/* The plain beam: it cracks. */}
          <Name x={110} y={78} zh="沒有鋼筋" en="No steel bars" anchor="start" />
          <rect x={110} y={110} width={420} height={30} rx={3} fill={CONCRETE} />
          <path d="M140 170L156 140L172 170ZM468 170L484 140L500 170Z" fill="#6B7785" />
          <motion.path d="M320 140L312 132L322 124L314 116" fill="none" stroke={INK} strokeWidth="4" strokeLinecap="round"
            initial={{ pathLength: still ? 1 : 0 }} animate={go ? { pathLength: [0, 1] } : { pathLength: 1 }} transition={go ? loop(1.6) : fade} />
          {/* The beam with steel bars: it holds. */}
          <Name x={110} y={208} zh="有鋼筋" en="With steel bars" anchor="start" />
          <rect x={110} y={240} width={420} height={30} rx={3} fill={CONCRETE} />
          <motion.g initial={{ opacity: 1 }} animate={go ? { opacity: [0.6, 1] } : { opacity: 1 }} transition={go ? loop(1.6) : fade}>
            <path d="M118 256H522M118 263H522" stroke={STEEL} strokeWidth="3" strokeLinecap="round" />
          </motion.g>
          <path d="M110 240H530V270H110Z" fill="none" stroke={HIGHLIGHT} strokeWidth="4" />
          <path d="M140 300L156 270L172 300ZM468 300L484 270L500 300Z" fill="#6B7785" />
          <circle cx={576} cy={255} r={20} fill="#3E9B5B" />
          <path d="M566 255L573 263L587 247" fill="none" stroke="#FFFFFF" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
          {/* The two arrows push down. */}
          {[[56, 102], [186, 232]].map(([a, b]) => (
            <motion.g key={a} initial={{ y: 0 }} animate={go ? { y: [-6, 2] } : { y: 0 }} transition={go ? loop(1.6) : fade}>
              <path d={`M320 ${a}V${b - 10}`} stroke={HIGHLIGHT} strokeWidth="7" strokeLinecap="round" />
              <path d={`M306 ${b - 16}L320 ${b}L334 ${b - 16}Z`} fill={HIGHLIGHT} />
            </motion.g>
          ))}
        </g>
      )}

      {/* The deeper fact: one slab, half kept wet under a sheet, half left to dry. */}
      {moist && (
        <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={fade}>
          <circle cx={600} cy={40} r={20} fill="#F6D06B" />
          {/* The strength bars. */}
          <Name x={190} y={66} zh="保持濕濕的：最堅固" en="Kept moist: strongest" />
          <rect x={100} y={100} width={180} height={22} rx={11} fill="#FFFFFF" stroke={HIGHLIGHT} strokeWidth="4" />
          <motion.rect x={104} y={104} height={14} rx={7} fill="#3E9B5B" initial={{ width: still ? 172 : 0 }}
            animate={go ? { width: [0, 172, 172] } : { width: 172 }}
            transition={go ? { duration: 4, times: [0, 0.6, 1], repeat: Infinity, ease: 'easeOut' } : fade} />
          <Name x={450} y={66} zh="乾在空氣裡：一半" en="Dried in air: half" />
          <rect x={360} y={100} width={180} height={22} rx={11} fill="#FFFFFF" stroke={INK} strokeWidth="3" />
          <motion.rect x={364} y={104} height={14} rx={7} fill="#C98E12" initial={{ width: still ? 86 : 0 }}
            animate={go ? { width: [0, 86, 86] } : { width: 86 }}
            transition={go ? { duration: 4, times: [0, 0.6, 1], repeat: Infinity, ease: 'easeOut' } : fade} />
          {/* The slab: a top face and a front edge, split in two halves. */}
          <path d="M80 250H320L310 300H60Z" fill="#5F666E" />
          <path d="M320 250H600L580 300H310Z" fill="#CDD1D5" />
          <rect x={60} y={300} width={250} height={36} fill="#4F555C" />
          <rect x={310} y={300} width={270} height={36} fill="#B8BDC2" />
          <path d="M80 250H320L310 300V336H60V300Z" fill="none" stroke={HIGHLIGHT} strokeWidth="4" strokeLinejoin="round" />
          {/* The plastic sheet over the left half, with wrinkles. */}
          <path d="M74 244H326L314 304H52Z" fill="#CFE6F5" opacity={0.55} stroke="#7D8FA6" strokeWidth="2" />
          <path d="M120 252L108 298M190 252L182 298M260 252L254 298" stroke="#FFFFFF" strokeWidth="3" opacity={0.8} />
          {/* The sprinkler and its water drops. */}
          <path d="M40 336V206" stroke="#6B7785" strokeWidth="5" />
          <rect x={32} y={196} width={16} height={12} rx={3} fill="#4A5562" />
          {[0, 0.5, 1].map((d, i) => (
            <motion.path key={d} d="M0 -7Q6 1 0 5Q-6 1 0 -7Z" fill="#5AA9E6"
              initial={{ x: still ? 110 + i * 60 : 50, y: still ? 226 : 200, opacity: 1 }}
              animate={go ? { x: [50, 110 + i * 60], y: [200, 240], opacity: [1, 0.2] } : { x: 110 + i * 60, y: 226, opacity: 1 }}
              transition={go ? { duration: 1.4, delay: d, repeat: Infinity, ease: 'easeIn' } : fade} />
          ))}
          <Name x={190} y={164} zh="灑水、蓋塑膠布" en="Water and a plastic sheet" />
          <Name x={450} y={164} zh="沒有蓋" en="Not covered" />
        </motion.g>
      )}

      {label && <Label text={label} />}
    </svg>
  )
}
