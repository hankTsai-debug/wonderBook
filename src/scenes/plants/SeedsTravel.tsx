import { motion, useReducedMotion, type Transition } from 'motion/react'
import Label from '../physics/Label.tsx'
import type { SceneProps } from '../types.ts'

// A meadow in three parts, each with a name at the top: 風 Wind on the left (a maple tree and a
// dandelion), 水 Water in the middle (a stream running down from a coconut palm) and 動物 Animals on the
// right (a rabbit with burrs on its back, a berry bush and a bird). `wind` lights the left part: dandelion
// seeds float away on their fluffy tops and a winged maple seed flutters down. `water` lights the stream
// and a coconut drifts down it, bobbing. `animals` lights the right part: the rabbit hops with hooked burrs
// on its fur, and a bird flies off with a berry and drops a seed that sprouts far away. The deeper fact
// (大 only, `wind`) adds a pale seedling in the tree's shade ("too shady") and a pea pod that splits open.
// With reduced motion everything stays still.

const LABELS: Record<string, string> = {
  wind: '風把種子吹走 The wind carries seeds',
  water: '種子浮在水上 Seeds float on water',
  animals: '動物幫忙帶種子 Animals carry seeds',
}
const GLOW = '#FFE066'
const INK = '#2E4A35'
const GROUND = 232
// The stream, from the palm at the top to the front of the picture.
const STREAM = 'M300 232C292 262 340 280 330 310S360 350 352 374H418C424 346 392 318 398 296S356 258 340 232Z'
// The coconut's trip down the middle of the stream.
const COCO_X = [320, 345, 365, 375, 385]
const COCO_Y = [240, 270, 300, 330, 356]
// Dandelion seeds: where each one floats to from the seed head.
const FLOATS = [
  { dx: 120, dy: -150, d: 0 },
  { dx: 160, dy: -110, d: 0.7 },
  { dx: 90, dy: -175, d: 1.4 },
  { dx: 140, dy: -70, d: 2.1 },
]
// Burrs on the rabbit's back.
const BURRS = [[492, 300], [512, 292], [530, 300]]

/** One dandelion seed: a fluffy top on a thin stalk, with the seed at the bottom. */
function Fluff() {
  return (
    <g stroke="#7A8A7E" strokeWidth="1.5" strokeLinecap="round">
      <path d="M0 0V-14" />
      <path d="M0 -14l-8 -6M0 -14l-4 -9M0 -14v-10M0 -14l4 -9M0 -14l8 -6" stroke="#FFFFFF" strokeWidth="2" />
      <ellipse cx="0" cy="2" rx="2" ry="3.5" fill="#8A6A3A" stroke="none" />
    </g>
  )
}

/** A maple seed: a round seed with one long wing. */
function Samara() {
  return (
    <g>
      <path d="M0 0C10 -6 30 -10 40 -4C34 4 14 6 0 4Z" fill="#C9A15A" stroke="#8A6A3A" strokeWidth="1.5" />
      <circle cx="0" cy="2" r="6" fill="#8A6A3A" />
    </g>
  )
}

/** A burr: a round seed head with little hooks. */
function Burr({ x, y }: { x: number; y: number }) {
  return (
    <g transform={`translate(${x} ${y})`} stroke="#5A3A1A" strokeWidth="2" strokeLinecap="round" fill="none">
      <circle r="6" fill="#8A5A2A" />
      <path d="M0 -6v-4l2 -1M6 0h4l1 2M0 6v4l-2 1M-6 0h-4l-1 -2M4 -4l3 -3M-4 4l-3 3M4 4l3 3M-4 -4l-3 -3" />
    </g>
  )
}

export default function SeedsTravel({ focus, deeper = false }: SceneProps) {
  const still = useReducedMotion() ?? false
  const wind = focus === 'wind'
  const water = focus === 'water'
  const animals = focus === 'animals'
  const shade = wind && deeper
  const fade = { duration: still ? 0 : 0.5 }
  const loop = (duration: number, delay = 0): Transition => ({ duration, delay, repeat: Infinity, ease: 'easeInOut' })
  const move = (on: boolean) => on && !still
  return (
    <svg viewBox="0 0 640 420" className="scene" role="img" aria-label="草地分成三塊：左邊是風，有楓樹和蒲公英；中間是水，有椰子樹和小溪；右邊是動物，有身上黏著種子的兔子、果子樹叢和小鳥 A meadow in three parts: wind on the left with a maple tree and a dandelion, water in the middle with a coconut palm and a stream, and animals on the right with a rabbit carrying burrs, a berry bush and a bird">
      <rect width="640" height="420" fill="#DCEFF7" />
      <rect y={GROUND} width="640" height={374 - GROUND} fill="#A8D58A" />
      <rect y={374} width="640" height="46" fill="#A8D58A" />
      <path d={`M0 ${GROUND}Q160 ${GROUND - 16} 320 ${GROUND}T640 ${GROUND}V${GROUND + 6}H0Z`} fill="#93C877" />

      {/* The glow behind the part the fact is about. */}
      <motion.rect x={8} y={52} width={214} height={318} rx={22} fill={GLOW} initial={false}
        animate={{ opacity: wind ? 0.35 : 0 }} transition={fade} />
      <motion.rect x={430} y={52} width={202} height={318} rx={22} fill={GLOW} initial={false}
        animate={{ opacity: animals ? 0.35 : 0 }} transition={fade} />

      {/* The three names at the top. */}
      {[
        { x: 115, zh: '風', en: 'Wind', on: wind },
        { x: 325, zh: '水', en: 'Water', on: water },
        { x: 530, zh: '動物', en: 'Animals', on: animals },
      ].map((z) => (
        <g key={z.en}>
          <motion.rect x={z.x - 58} y={12} width={116} height={34} rx={17} initial={false}
            animate={{ fill: z.on ? '#2E7550' : '#FFFFFF' }} transition={fade} />
          <motion.text x={z.x} y={35} textAnchor="middle" fontSize="17" fontWeight="900" initial={false}
            animate={{ fill: z.on ? '#FFFFFF' : INK }} transition={fade}>{`${z.zh} ${z.en}`}</motion.text>
        </g>
      ))}

      {/* Wind: a maple tree and a dandelion. */}
      <rect x={62} y={160} width={18} height={150} rx={6} fill="#7A5230" />
      <circle cx={70} cy={130} r={52} fill="#5FA052" />
      <circle cx={40} cy={160} r={30} fill="#5FA052" />
      <circle cx={102} cy={158} r={32} fill="#5FA052" />
      <path d="M176 312V226" stroke="#5C8A3A" strokeWidth="4" />
      <path d="M176 300q-18 -6 -24 -20q16 2 24 14M176 296q16 -8 26 -20q-2 16 -26 26" fill="#5C8A3A" />
      <circle cx={176} cy={216} r={20} fill="#FFFFFF" stroke="#D5DED8" strokeWidth="2" />
      <circle cx={176} cy={216} r={5} fill="#B9A06A" />
      {/* Wind lines. */}
      <motion.g initial={false} animate={{ opacity: wind ? 1 : 0 }} transition={fade}>
        {[96, 150, 196].map((y, i) => (
          <motion.path key={y} d={`M120 ${y}q30 -10 60 0t60 0`} fill="none" stroke="#FFFFFF" strokeWidth="4" strokeLinecap="round"
            initial={{ x: 0, opacity: 0.9 }}
            animate={move(wind) ? { x: [0, 40], opacity: [0, 0.9, 0] } : { x: 0, opacity: 0.9 }}
            transition={move(wind) ? loop(2.2, i * 0.5) : fade} />
        ))}
      </motion.g>
      {/* Dandelion seeds float away; still, they hang in the air beside the seed head. */}
      {FLOATS.map((f) => (
        <g key={f.d} transform="translate(176 206)">
          <motion.g initial={{ x: f.dx * 0.5, y: f.dy * 0.5, opacity: 1 }}
            animate={move(wind)
              ? { x: [0, f.dx * 0.5, f.dx], y: [0, f.dy * 0.6, f.dy], opacity: [0, 1, 0] }
              : { x: f.dx * 0.35, y: f.dy * 0.35, opacity: wind ? 1 : 0 }}
            transition={move(wind) ? { duration: 3.6, delay: f.d, repeat: Infinity, ease: 'easeOut' } : fade}>
            <Fluff />
          </motion.g>
        </g>
      ))}
      {/* A maple seed flutters down from the tree. */}
      <g transform="translate(96 176)">
        <motion.g initial={{ x: 30, y: 60, rotate: 0, opacity: 1 }}
          animate={move(wind)
            ? { x: [0, 20, 10, 34, 40], y: [0, 30, 60, 90, 116], rotate: [0, 180, 360, 540, 720], opacity: [1, 1, 1, 1, 0] }
            : { x: 30, y: 60, rotate: 0, opacity: wind ? 1 : 0 }}
          transition={move(wind) ? { duration: 3.2, repeat: Infinity, ease: 'linear' } : fade}>
          <Samara />
        </motion.g>
      </g>
      <motion.g initial={false} animate={{ opacity: wind && !shade ? 1 : 0 }} transition={fade}>
        <text x={115} y={346} textAnchor="middle" fontSize="13" fontWeight="900" fill={INK}>細毛像降落傘・翅膀會飄</text>
        <text x={115} y={362} textAnchor="middle" fontSize="12" fontWeight="800" fill={INK}>Fluffy tops and wings</text>
      </motion.g>

      {/* Deeper: a pale seedling in the shade under the tree, and a pea pod splitting open. */}
      <motion.g initial={false} animate={{ opacity: shade ? 1 : 0 }} transition={fade}>
        <ellipse cx={70} cy={316} rx={66} ry={14} fill="#4E7A45" opacity={0.55} />
        <path d="M56 318v-14" stroke="#B8C48A" strokeWidth="3" />
        <path d="M56 306q-8 -2 -10 -8q8 0 10 6q2 -6 10 -6q-2 6 -10 8" fill="#C9D39A" />
        <text x={66} y={346} textAnchor="middle" fontSize="13" fontWeight="900" fill={INK}>太暗了</text>
        <text x={66} y={362} textAnchor="middle" fontSize="12" fontWeight="800" fill={INK}>Too shady</text>
        <path d="M152 324q20 -16 44 -4" fill="none" stroke="#5C8A3A" strokeWidth="9" strokeLinecap="round" />
        <path d="M152 324q20 8 44 -4" fill="none" stroke="#7AAA4A" strokeWidth="7" strokeLinecap="round" />
        {[0, 1, 2].map((i) => (
          <motion.circle key={i} r={5} fill="#7FBF4A" stroke="#4E7A30" strokeWidth="1.5" initial={{ cx: 164 + i * 10, cy: 320 }}
            animate={move(shade) ? { cx: [164 + i * 10, 154 + i * 22, 146 + i * 30], cy: [320, 306, 334] } : { cx: 150 + i * 26, cy: 334 }}
            transition={move(shade) ? { duration: 1.6, delay: 0.4, repeat: Infinity, repeatDelay: 1.4, ease: 'easeOut' } : fade} />
        ))}
        <text x={180} y={354} textAnchor="middle" fontSize="13" fontWeight="900" fill={INK}>豆莢裂開</text>
        <text x={180} y={368} textAnchor="middle" fontSize="12" fontWeight="800" fill={INK}>Pod splits</text>
      </motion.g>

      {/* Water: a coconut palm at the top of the stream. */}
      <path d="M276 232q-4 -50 10 -96" stroke="#8A6A3A" strokeWidth="9" fill="none" strokeLinecap="round" />
      {[-60, -20, 20, 60, 100, 150].map((a) => (
        <path key={a} d="M0 0q24 -14 52 4q-26 -6 -52 -4" fill="#4E9A48" transform={`translate(286 136) rotate(${a})`} />
      ))}
      <circle cx={280} cy={142} r={7} fill="#8A5A2A" />
      <circle cx={292} cy={144} r={7} fill="#8A5A2A" />
      <motion.path d={STREAM} initial={false} animate={{ fill: water ? '#5BB8E6' : '#8FCFEF' }} transition={fade} />
      <motion.path d={STREAM} fill="none" stroke={GLOW} strokeWidth="6" initial={false}
        animate={{ opacity: water ? 1 : 0 }} transition={fade} />
      {/* Ripples on the stream. */}
      {[[330, 300], [372, 340], [318, 262]].map(([x, y], i) => (
        <motion.path key={x} d={`M${x - 10} ${y}q10 -6 20 0`} fill="none" stroke="#FFFFFF" strokeWidth="2.5" strokeLinecap="round"
          initial={{ opacity: 0.7 }} animate={move(water) ? { opacity: [0.2, 0.9, 0.2] } : { opacity: 0.7 }}
          transition={move(water) ? loop(1.6, i * 0.4) : fade} />
      ))}
      {/* The coconut drifts down the stream, bobbing; still, it floats in the middle. */}
      <motion.g initial={{ x: COCO_X[2], y: COCO_Y[2], rotate: 0 }}
        animate={move(water) ? { x: COCO_X, y: COCO_Y, rotate: [0, 20, -10, 20, 0] } : { x: COCO_X[2], y: COCO_Y[2], rotate: 0 }}
        transition={move(water) ? { duration: 5, repeat: Infinity, ease: 'linear' } : fade}>
        <ellipse cx={0} cy={0} rx={15} ry={12} fill="#7A4E2A" stroke="#4A2E14" strokeWidth="2" />
        <circle cx={-4} cy={-3} r={2} fill="#3A2410" />
        <circle cx={3} cy={-4} r={2} fill="#3A2410" />
      </motion.g>
      <motion.g initial={false} animate={{ opacity: water ? 1 : 0 }} transition={fade}>
        <path d="M424 360v-18" stroke="#5C8A3A" strokeWidth="3" />
        <path d="M424 346q-10 -2 -12 -10q10 0 12 8q2 -8 12 -8q-2 8 -12 10" fill="#5FA052" />
        <rect x={232} y={66} width={186} height={44} rx={12} fill="#FFFFFF" opacity={0.92} />
        <text x={325} y={86} textAnchor="middle" fontSize="15" fontWeight="900" fill={INK}>大大的椰子也會浮</text>
        <text x={325} y={103} textAnchor="middle" fontSize="12" fontWeight="800" fill={INK}>Even a big coconut floats</text>
      </motion.g>

      {/* Animals: a berry bush, a rabbit with burrs and a bird. */}
      <circle cx={600} cy={270} r={30} fill="#4E8A42" />
      <circle cx={576} cy={284} r={22} fill="#4E8A42" />
      {[[592, 258], [608, 276], [584, 280], [604, 292]].map(([x, y]) => <circle key={`${x}${y}`} cx={x} cy={y} r={5} fill="#C8324A" />)}
      <motion.g initial={{ y: 0 }} animate={move(animals) ? { y: [0, -18, 0, 0] } : { y: 0 }}
        transition={move(animals) ? { duration: 1.4, repeat: Infinity, ease: 'easeOut', times: [0, 0.3, 0.6, 1] } : fade}>
        <ellipse cx={510} cy={318} rx={34} ry={22} fill="#B9A592" />
        <circle cx={546} cy={300} r={15} fill="#B9A592" />
        <ellipse cx={548} cy={276} rx={5} ry={15} fill="#B9A592" transform="rotate(10 548 276)" />
        <ellipse cx={540} cy={278} rx={5} ry={14} fill="#B9A592" transform="rotate(-12 540 278)" />
        <circle cx={552} cy={298} r={2.5} fill="#2A2A2A" />
        <circle cx={477} cy={312} r={8} fill="#F2EDE6" />
        {BURRS.map(([x, y]) => <Burr key={x} x={x} y={y} />)}
        <motion.g initial={false} animate={{ opacity: animals ? 1 : 0 }} transition={fade}>
          {BURRS.map(([x, y]) => <circle key={x} cx={x} cy={y} r={11} fill="none" stroke="#E8A33A" strokeWidth="3" />)}
        </motion.g>
      </motion.g>
      {/* The bird flies off with a berry; a seed drops far away and sprouts. */}
      <motion.g initial={{ x: 560, y: 110 }}
        animate={move(animals) ? { x: [600, 520, 450], y: [130, 96, 110] } : { x: 520, y: 100 }}
        transition={move(animals) ? { duration: 3, repeat: Infinity, ease: 'easeInOut' } : fade}>
        <ellipse cx={0} cy={0} rx={16} ry={10} fill="#3F6FB5" />
        <circle cx={-14} cy={-6} r={8} fill="#3F6FB5" />
        <path d="M-22 -6l-7 2l7 3z" fill="#E8A33A" />
        <circle cx={-16} cy={-8} r={1.8} fill="#FFFFFF" />
        <motion.path d="M-4 -4q10 -18 22 -10q-8 4 -22 10" fill="#2F5A9A" initial={{ scaleY: 1 }}
          animate={move(animals) ? { scaleY: [1, -1, 1] } : { scaleY: 1 }}
          transition={move(animals) ? loop(0.5) : fade} />
        <motion.circle cx={-28} cy={-2} r={4} fill="#C8324A" initial={false} animate={{ opacity: animals ? 1 : 0 }} transition={fade} />
      </motion.g>
      <motion.g initial={false} animate={{ opacity: animals ? 1 : 0 }} transition={fade}>
        <motion.circle cx={462} r={4} fill="#8A6A3A" initial={{ cy: 130, opacity: 1 }}
          animate={move(animals) ? { cy: [124, 124, 260], opacity: [0, 1, 1] } : { cy: 250, opacity: 1 }}
          transition={move(animals) ? { duration: 3, repeat: Infinity, ease: 'easeIn', times: [0, 0.8, 1] } : fade} />
        <path d="M462 268v-14" stroke="#5C8A3A" strokeWidth="3" />
        <path d="M462 258q-9 -2 -11 -9q9 0 11 7q2 -7 11 -7q-2 7 -11 9" fill="#5FA052" />
        <text x={530} y={354} textAnchor="middle" fontSize="13" fontWeight="900" fill={INK}>小鉤子鉤住毛</text>
        <text x={530} y={368} textAnchor="middle" fontSize="12" fontWeight="800" fill={INK}>Hooks catch on fur</text>
      </motion.g>

      {LABELS[focus] && <Label text={shade ? '種子要離開大植物 Seeds need to get away' : LABELS[focus]} />}
    </svg>
  )
}
