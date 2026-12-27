import { motion, useReducedMotion, type Transition } from 'motion/react'
import Label from '../physics/Label.tsx'
import type { SceneProps } from '../types.ts'

// A pile driver on tracks, seen from the side, with the ground cut away so you can see below. A tall
// mast stands beside the machine; a long pile (a post) hangs in front of the mast with its tip in the
// ground. The operator sits in the cab in a hard hat. Nobody stands near the pile.
// `hammer` lights the heavy hammer. It rises on its cable and drops onto the pile: "碰 Bang!", and the
// pile goes down one step. Four bangs, then it starts again.
// `pile` lights the pile. It slides down into the cut-away ground and the soil dots near its tip move
// aside. Three small piles on the right: wood, concrete and steel.
// `shake` swaps the hammer for a vibrating head: two weights spin in opposite directions, wavy lines
// shake round the pile, and the pile slides smoothly down.
// On the deeper fact (大 only, focus `hammer`) a bubble opens the hammer: a diesel hammer. The weight
// falls and squeezes the air, fuel sprays in, an orange puff bursts at the bottom, and the weight
// bounces back up. Three steps beside it light up in turn. Only the bubble glows.
// Every loop has a real `initial` value, so it starts. With reduced motion nothing moves.

const LABELS: Record<string, string> = {
  hammer: '重鎚掉下來打樁 A heavy hammer drops',
  pile: '樁是打進地裡的長柱子 A pile is a long post',
  shake: '把樁抖進地裡 Shaking it into the ground',
}
const DEEPER_LABEL = '柴油一燒，鎚子彈上去 Fuel burns, weight bounces up'
// The deeper bubble: the weight's top is at RAM_UP, or at RAM_DOWN just above the strike block at 196.
const RAM_UP = 70
const RAM_DOWN = 140
// One 2.4-second diesel cycle: fall (0–0.4), strike and burn (0.4–0.5), bounce up (0.5–0.75), wait.
const DIESEL_T = [0, 0.4, 0.5, 0.75, 1]
const STEPS = [
  { y: 82, zh: '1 落下，壓緊空氣', en: 'Falls, squeezes air', on: [0, 0.02, 0.3, 0.32, 1], v: [0, 1, 1, 0, 0] },
  { y: 128, zh: '2 噴進柴油', en: 'Fuel sprays in', on: [0, 0.3, 0.32, 0.44, 0.46, 1], v: [0, 0, 1, 1, 0, 0] },
  { y: 174, zh: '3 燒起來，彈上去', en: 'Burns, bounces up', on: [0, 0.44, 0.46, 0.8, 0.82, 1], v: [0, 0, 1, 1, 0, 0] },
]
const HIGHLIGHT = '#E8A33A'
const INK = '#33475B'
const YELLOW = '#F2B632'
const DARK_YELLOW = '#C98E12'
const SAFETY = '#F2B705'
const GROUND = 250
// The pile hangs at x = 342. Its top starts at y = 150; the hammer sits on it, 50 tall.
const PX = 342
const PILE_TOP = 150
const HAMMER_H = 50
const LIFT = 60
const STEP = 8
const HITS = 4
// `hammer`: one 8-second cycle of four bangs. For each: rest, lift, fall, push. The pile waits while
// the hammer falls, and moves only after the hammer touches it: both then go down one step together.
const TIMES: number[] = []
const HAMMER: number[] = []
const PILE: number[] = []
const BANG: number[] = []
const EASE: ('linear' | 'easeIn' | 'easeOut')[] = []
for (let k = 0; k < HITS; k++) {
  const t = k / HITS
  TIMES.push(t, t + 0.15, t + 0.19, t + 0.205)
  HAMMER.push(k * STEP, k * STEP - LIFT, k * STEP, (k + 1) * STEP)
  PILE.push(k * STEP, k * STEP, k * STEP, (k + 1) * STEP)
  BANG.push(0, 0, 1, 1)
  // rest → lift (easeOut), lift → touch (falling: easeIn), touch → one step down (easeOut), then rest.
  EASE.push('easeOut', 'easeIn', 'easeOut', 'linear')
}
TIMES.push(1)
HAMMER.push(HITS * STEP)
PILE.push(HITS * STEP)
BANG.push(0)
// Soil dots near the pile's tip: they move aside as the pile goes down.
const SOIL = [[318, 290, -10], [366, 286, 10], [314, 314, -12], [370, 318, 12], [322, 340, -8], [362, 346, 8]]

function Name({ x, y, zh, en, fill = INK, anchor = 'middle' }: { x: number; y: number; zh: string; en: string; fill?: string; anchor?: 'middle' | 'start' | 'end' }) {
  return (
    <g fontWeight="800" textAnchor={anchor} fill={fill}>
      <text x={x} y={y} fontSize="13">{zh}</text>
      <text x={x} y={y + 15} fontSize="12">{en}</text>
    </g>
  )
}

export default function PileDriver({ focus, deeper = false }: SceneProps) {
  const still = useReducedMotion() ?? false
  const hammer = focus === 'hammer' && !deeper
  const diesel = focus === 'hammer' && deeper
  const label = deeper ? DEEPER_LABEL : LABELS[focus]
  const pile = focus === 'pile'
  const shake = focus === 'shake'
  const fade = { duration: still ? 0 : 0.5 }
  const go = !still
  const banging = hammer && go
  const sliding = (pile || shake) && go
  const bangT: Transition = { duration: 8, times: TIMES, repeat: Infinity, ease: EASE }
  const slideT: Transition = { duration: 4, repeat: Infinity, repeatDelay: 0.6, ease: 'linear' }
  // With reduced motion the pile rests part-way down.
  const rest = still ? 24 : 0
  const pileMove = banging ? { y: PILE } : sliding ? { y: [0, 40] } : { y: rest }
  const pileT = banging ? bangT : sliding ? slideT : fade
  const hammerMove = banging ? { y: HAMMER } : pileMove
  return (
    <svg viewBox="0 0 640 420" className="scene" role="img" aria-label="打樁機：履帶上的打樁機旁邊立著高高的桅桿，桅桿前面掛著一根長長的樁，樁尖插進地裡；地面切開，可以看到地底下；司機戴著安全帽坐在駕駛室；右邊有木頭、混凝土和鋼做的三種樁 A pile driver: a machine on tracks with a tall mast, a long pile hanging in front of the mast with its tip in the ground, and the ground cut away to show below; the operator sits in the cab in a hard hat; on the right, three piles made of wood, concrete and steel">
      <rect width="640" height="420" fill="#E0E7EF" />
      <circle cx={600} cy={40} r={20} fill="#F6D06B" />
      {/* The ground, cut away. */}
      <rect y={GROUND} width="640" height={374 - GROUND} fill="#9C7656" />
      <rect y={GROUND + 60} width="640" height={374 - GROUND - 60} fill="#86613F" />
      <rect y={GROUND - 4} width="640" height="6" fill="#C9C2B5" />
      {[[40, 280], [120, 300], [200, 340], [460, 290], [540, 330], [600, 280], [90, 356], [250, 290], [500, 364]].map(([x, y]) => (
        <circle key={`${x}-${y}`} cx={x} cy={y} r={4} fill="#6E5034" />
      ))}
      {SOIL.map(([x, y, dx]) => (
        <motion.circle key={`${x}-${y}`} cx={x} cy={y} r={5} fill="#6E5034" initial={{ x: 0 }}
          animate={sliding ? { x: [0, dx] } : { x: pile || shake ? dx : 0 }} transition={sliding ? slideT : fade} />
      ))}

      {/* The machine: tracks, body, cab with the operator, and the mast. */}
      <rect x={100} y={222} width={170} height={28} rx={14} fill="#4A5562" />
      {[118, 152, 186, 220, 252].map((x) => <circle key={x} cx={x} cy={236} r={8} fill="#8A96A3" />)}
      <rect x={110} y={172} width={160} height={50} rx={6} fill={YELLOW} stroke={DARK_YELLOW} strokeWidth="2" />
      <rect x={190} y={122} width={66} height={52} rx={6} fill={YELLOW} stroke={DARK_YELLOW} strokeWidth="2" />
      <path d="M200 132H246V160H200Z" fill="#9CC8E8" />
      <circle cx={224} cy={152} r={6} fill="#F4C9A0" />
      <path d="M216 150Q224 140 232 150Z" fill={SAFETY} />
      <path d="M262 186L306 110M262 214L306 236" stroke={DARK_YELLOW} strokeWidth="5" />
      <rect x={300} y={28} width={16} height={218} fill="none" stroke={YELLOW} strokeWidth="4" />
      {Array.from({ length: 10 }, (_, i) => <path key={i} d={`M300 ${32 + i * 21}L316 ${53 + i * 21}`} stroke={DARK_YELLOW} strokeWidth="2" />)}
      <path d={`M298 28H${PX + 6}`} stroke={YELLOW} strokeWidth="6" />
      <circle cx={PX} cy={30} r={5} fill="#4A5562" />

      {/* The pile: it goes down. Ground in front of it hides the part below the surface, except for the cut-away. */}
      <motion.g initial={{ y: banging ? 0 : rest }} animate={pileMove} transition={pileT}>
        <rect x={PX - 10} y={PILE_TOP} width={20} height={150} fill={pile ? HIGHLIGHT : '#A9A29A'} stroke="#6B7785" strokeWidth="2" />
        <path d={`M${PX - 10} ${PILE_TOP + 150}L${PX} ${PILE_TOP + 166}L${PX + 10} ${PILE_TOP + 150}Z`} fill={pile ? HIGHLIGHT : '#A9A29A'} stroke="#6B7785" strokeWidth="2" />
      </motion.g>

      {/* The cable from the top of the mast to the hammer. */}
      <motion.line x1={PX} y1={30} x2={PX} stroke={INK} strokeWidth="2" initial={{ y2: PILE_TOP - HAMMER_H + (banging ? 0 : rest) }}
        animate={banging ? { y2: HAMMER.map((h) => PILE_TOP - HAMMER_H + h) } : sliding ? { y2: [PILE_TOP - HAMMER_H, PILE_TOP - HAMMER_H + 40] } : { y2: PILE_TOP - HAMMER_H + rest }}
        transition={pileT} />
      {/* The hammer, or the vibrating head in `shake`. */}
      <motion.g initial={{ y: banging ? 0 : rest }} animate={hammerMove} transition={pileT}>
        {!shake && (
          <motion.rect x={PX - 20} y={PILE_TOP - HAMMER_H} width={40} height={HAMMER_H} rx={4} initial={false}
            animate={{ fill: hammer ? HIGHLIGHT : '#6B7785' }} transition={fade} />
        )}
        {shake && (
          <motion.g initial={{ x: 0 }} animate={go ? { x: [-1.5, 1.5] } : { x: 0 }}
            transition={go ? { duration: 0.08, repeat: Infinity, repeatType: 'reverse' } : fade}>
            <rect x={PX - 28} y={PILE_TOP - HAMMER_H} width={56} height={HAMMER_H} rx={6} fill="#FFFFFF" stroke={HIGHLIGHT} strokeWidth="4" />
            {[{ cx: PX - 12, dir: 1 }, { cx: PX + 12, dir: -1 }].map((w) => (
              <g key={w.cx}>
                <circle cx={w.cx} cy={PILE_TOP - 25} r={10} fill="#DDE3EA" stroke={INK} strokeWidth="2" />
                <motion.circle cx={w.cx + 5} cy={PILE_TOP - 25} r={4} fill={HIGHLIGHT} initial={{ rotate: 0 }}
                  animate={go ? { rotate: [0, 360 * w.dir] } : { rotate: 0 }} transition={go ? { duration: 0.5, repeat: Infinity, ease: 'linear' } : fade}
                  style={{ transformBox: 'view-box', originX: `${w.cx}px`, originY: `${PILE_TOP - 25}px` }} />
              </g>
            ))}
          </motion.g>
        )}
      </motion.g>

      {/* `hammer`: the bang. */}
      {hammer && (
        <motion.g initial={{ opacity: 0 }} animate={banging ? { opacity: BANG } : { opacity: 1 }} transition={banging ? bangT : fade}>
          <path d="M404 118L418 100L424 118L444 106L438 126L458 132L438 140L446 158L424 148L414 166L406 146L386 150L396 132L380 122Z" fill="#FFF3D6" stroke={HIGHLIGHT} strokeWidth="3" strokeLinejoin="round" />
          <text x={418} y={138} textAnchor="middle" fontSize="16" fontWeight="900" fill={INK}>碰</text>
          <text x={470} y={138} fontSize="16" fontWeight="900" fill={INK}>Bang!</text>
        </motion.g>
      )}
      {hammer && <Name x={410} y={70} zh="重鎚" en="Hammer" />}

      {/* `shake`: wavy lines round the pile, in the ground. */}
      {shake && [-1, 1].map((s) => (
        <motion.path key={s} d={`M${PX + s * 22} 262Q${PX + s * 30} 274 ${PX + s * 22} 286Q${PX + s * 14} 298 ${PX + s * 22} 310`}
          fill="none" stroke={HIGHLIGHT} strokeWidth="4" strokeLinecap="round" initial={{ opacity: 0.3 }}
          animate={go ? { opacity: [0.3, 1] } : { opacity: 1 }} transition={go ? { duration: 0.3, repeat: Infinity, repeatType: 'reverse' } : fade} />
      ))}
      {shake && <Name x={430} y={104} zh="兩組重塊反著轉" en="Two weights spin" anchor="start" />}

      {/* `pile`: three kinds of pile. */}
      {pile && (
        <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={fade}>
          <Name x={400} y={300} zh="樁" en="Pile" fill="#FFFFFF" />
          <rect x={462} y={70} width={20} height={110} rx={4} fill="#B07A48" />
          {[90, 120, 150].map((y) => <path key={y} d={`M466 ${y}q6 6 12 0`} fill="none" stroke="#7A5230" strokeWidth="2" />)}
          <rect x={522} y={70} width={20} height={110} fill="#A9A29A" stroke="#6B7785" strokeWidth="2" />
          <path d="M578 70H602M578 180H602M590 70V180" stroke="#4A5562" strokeWidth="6" />
          <Name x={472} y={202} zh="木頭" en="Wood" />
          <Name x={532} y={202} zh="混凝土" en="Concrete" />
          <Name x={592} y={202} zh="鋼" en="Steel" />
        </motion.g>
      )}

      {/* The deeper bubble: inside a diesel hammer. */}
      {diesel && (
        <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={fade}>
          <path d={`M362 ${100 + rest}L396 40M362 ${150 + rest}L396 228`} stroke={INK} strokeWidth="2" />
          <rect x={396} y={14} width={232} height={222} rx={18} fill="#FFFFFF" stroke={HIGHLIGHT} strokeWidth="4" />
          <Name x={512} y={36} zh="柴油打樁鎚裡面" en="Inside a diesel hammer" />
          {/* The steps, lit one after another. */}
          {STEPS.map((st) => (
            <g key={st.y}>
              <motion.rect x={478} y={st.y - 15} width={146} height={36} rx={8} fill="#FFE2B8"
                initial={{ opacity: 0 }} animate={go ? { opacity: st.v } : { opacity: 0 }}
                transition={go ? { duration: 2.4, times: st.on, repeat: Infinity } : fade} />
              <Name x={484} y={st.y} zh={st.zh} en={st.en} anchor="start" />
            </g>
          ))}
          {/* The cylinder, the strike block at the bottom, and the top of the pile below it. */}
          <rect x={416} y={60} width={54} height={154} rx={4} fill="#F4F6F8" stroke={INK} strokeWidth="3" />
          <rect x={431} y={214} width={24} height={20} fill="#A9A29A" stroke="#6B7785" strokeWidth="2" />
          {/* The air under the weight: it gets squeezed as the weight falls. */}
          <motion.rect x={419} width={48} fill="#CFE6F5" initial={{ y: (still ? RAM_DOWN : RAM_UP) + 50, height: 196 - (still ? RAM_DOWN : RAM_UP) - 50 }}
            animate={go ? { y: [RAM_UP + 50, RAM_DOWN + 50, RAM_DOWN + 50, RAM_UP + 50, RAM_UP + 50], height: [76, 6, 6, 76, 76] } : { y: RAM_DOWN + 50, height: 6 }}
            transition={go ? { duration: 2.4, times: DIESEL_T, repeat: Infinity, ease: ['easeIn', 'linear', 'easeOut', 'linear'] } : fade} />
          <rect x={419} y={196} width={48} height={16} fill="#4A5562" />
          {/* The fuel nozzle and its spray. */}
          <rect x={470} y={184} width={8} height={10} fill="#4A5562" />
          <motion.path d="M468 190L454 184M468 190L452 191M468 190L454 197" stroke="#C98E12" strokeWidth="3" strokeLinecap="round"
            initial={{ opacity: still ? 1 : 0 }} animate={go ? { opacity: [0, 0, 1, 0, 0] } : { opacity: 1 }}
            transition={go ? { duration: 2.4, times: [0, 0.3, 0.36, 0.44, 1], repeat: Infinity } : fade} />
          {/* The weight. */}
          <motion.rect x={422} width={42} height={50} rx={4} fill="#6B7785" stroke={INK} strokeWidth="2" initial={{ y: still ? RAM_DOWN : RAM_UP }}
            animate={go ? { y: [RAM_UP, RAM_DOWN, RAM_DOWN, RAM_UP, RAM_UP] } : { y: RAM_DOWN }}
            transition={go ? { duration: 2.4, times: DIESEL_T, repeat: Infinity, ease: ['easeIn', 'linear', 'easeOut', 'linear'] } : fade} />
          {/* The orange puff where the fuel burns. */}
          <motion.path d="M443 178L450 186L462 184L456 194L462 202L450 200L443 208L436 200L424 202L430 194L424 184L436 186Z"
            fill="#FF8A3D" stroke="#E2701E" strokeWidth="2" strokeLinejoin="round"
            initial={{ opacity: still ? 1 : 0 }} animate={go ? { opacity: [0, 0, 1, 0, 0] } : { opacity: 1 }}
            transition={go ? { duration: 2.4, times: [0, 0.42, 0.46, 0.62, 1], repeat: Infinity } : fade} />
        </motion.g>
      )}

      {label && <Label text={label} />}
    </svg>
  )
}
