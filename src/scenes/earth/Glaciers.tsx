import { motion, useReducedMotion } from 'motion/react'
import type { SceneProps } from '../types.ts'

// A glacier, a slow river of ice, coming down a mountain valley. `snow` opens a card where snow
// piles up in layers and is pressed into blue ice, `flow` moves the ice slowly down the valley and
// opens a slice that turns a V-shaped valley into a U shape, and `cirque` opens a card with
// Xueshan and the round cirque a glacier carved near its top long ago.

const GLACIER = 'M150 70C200 90 230 140 260 190S330 290 420 330L470 360L400 372C320 340 260 300 220 230S170 120 120 84z'
const FLOW = 'M136 78C190 110 220 160 245 210S320 310 430 352'
const V_VALLEY = 'M420 70L480 70L530 136L580 70L620 70'
const U_VALLEY = 'M420 70L480 70C484 128 576 128 580 70L620 70'
// Snow layers, top to bottom: new snow, older packed snow, and blue glacier ice at the bottom.
const LAYERS = [
  { fill: '#FFFFFF', y: 150 },
  { fill: '#E3F1F8', y: 196 },
  { fill: '#B9DDF0', y: 242 },
  { fill: '#7FC4E8', y: 288 },
]

export default function Glaciers({ focus }: SceneProps) {
  const still = useReducedMotion() ?? false
  const snow = focus === 'snow'
  const flow = focus === 'flow'
  const cirque = focus === 'cirque'
  const ease = { duration: still ? 0 : 0.6 }
  return (
    <svg viewBox="0 0 640 420" className="scene" role="img" aria-label="從山上慢慢流下來的冰河，和雪山的圈谷 A glacier moving slowly down a mountain valley, and the cirque on Xueshan">
      <rect width="640" height="420" fill="#BFE6F2" />
      {/* Mountains on both sides of the valley. */}
      <path d="M0 300L60 140L120 60L180 110L240 40L330 150L420 90L520 200L640 150V420H0z" fill="#8C8F96" />
      <path d="M120 60L136 92L118 86L104 98zM240 40L258 76L238 70L224 80zM420 90L436 118L418 114L406 122z" fill="#FFFFFF" />
      <path d="M0 360C160 330 360 350 640 330V420H0z" fill="#7DB34F" />
      {/* The glacier, coming down the valley. */}
      <motion.path d={GLACIER} initial={false}
        animate={{ fill: flow ? '#A8DCF5' : '#CFEAF7', stroke: flow ? '#FFD76A' : '#7FB6D6', strokeWidth: flow ? 5 : 2 }}
        transition={ease} />
      <motion.path d={FLOW} stroke="#FFFFFF" strokeWidth="4" strokeLinecap="round" fill="none" strokeDasharray="6 26"
        initial={false}
        animate={flow && !still ? { strokeDashoffset: [0, -64], opacity: 1 } : { strokeDashoffset: 0, opacity: flow ? 1 : 0 }}
        transition={flow && !still ? { duration: 6, repeat: Infinity, ease: 'linear' } : { duration: 0 }} />
      {/* A slice across the valley: the glacier turns a V into a U. */}
      {flow && (
        <motion.g initial={{ opacity: still ? 1 : 0 }} animate={{ opacity: 1 }} transition={ease}>
          <rect x="416" y="40" width="208" height="110" rx="10" fill="#FFFFFF" stroke="#6D4C2F" strokeWidth="3" />
          <motion.path fill="#8C8F96" stroke="#5A5D63" strokeWidth="2"
            initial={{ d: `${still ? U_VALLEY : V_VALLEY}L620 146L420 146z` }}
            animate={{ d: `${U_VALLEY}L620 146L420 146z` }}
            transition={{ duration: still ? 0 : 3, ease: 'easeInOut' }} />
          <path d="M440 152L296 246" stroke="#6D4C2F" strokeWidth="3" strokeDasharray="6 6" />
          <text x={520} y={30} textAnchor="middle" className="label dark">U 字形山谷 U-shaped valley</text>
        </motion.g>
      )}
      {/* Snow piles up in layers and is pressed into ice. */}
      {snow && (
        <motion.g initial={{ opacity: still ? 1 : 0 }} animate={{ opacity: 1 }} transition={ease}>
          <rect x="380" y="60" width="230" height="290" rx="14" fill="#FFFFFF" stroke="#6D4C2F" strokeWidth="3" />
          {[[420, 80], [470, 96], [530, 78], [570, 100]].map(([x, y], i) => (
            <motion.circle key={x} cx={x} r="5" fill="#FFFFFF" stroke="#7FB6D6" strokeWidth="2"
              initial={{ cy: y, opacity: 1 }}
              animate={still ? { cy: y + 20 } : { cy: [y, y + 50], opacity: [0, 1, 0] }}
              transition={still ? { duration: 0 } : { duration: 2.4, delay: i * 0.4, repeat: Infinity, ease: 'linear' }} />
          ))}
          {/* The stack gets squashed down by its own weight, so the lower layers turn to ice. */}
          <motion.g initial={false} style={{ originX: 0.5, originY: 1 }}
            animate={still ? { scaleY: 0.9 } : { scaleY: [1, 0.86, 1] }}
            transition={still ? { duration: 0 } : { duration: 4, repeat: Infinity, ease: 'easeInOut' }}>
            {LAYERS.map((l) => (
              <rect key={l.y} x="400" y={l.y} width="190" height="46" fill={l.fill} stroke="#9FC3D8" strokeWidth="2" />
            ))}
          </motion.g>
          <text x={410} y={182} className="label dark">雪 Snow</text>
          <text x={410} y={322} className="label dark">冰 Ice</text>
          <text x={320} y={400} textAnchor="middle" className="label">雪壓成冰 Snow pressed into ice</text>
        </motion.g>
      )}
      {/* Xueshan and its cirque: a round hollow a glacier carved near the top, long ago. */}
      {cirque && (
        <motion.g initial={{ opacity: still ? 1 : 0 }} animate={{ opacity: 1 }} transition={ease}>
          <rect x="30" y="30" width="580" height="330" rx="16" fill="#DCEFF8" stroke="#6D4C2F" strokeWidth="3" />
          <path d="M60 340L200 220L320 96L440 210L580 340z" fill="#5E8C4A" />
          <path d="M320 96L440 210L580 340H320z" fill="#4F7A3D" />
          {/* The cirque: a wide round hollow with a flat floor. */}
          <path d="M250 190C262 260 380 260 392 190C370 170 274 170 250 190z" fill="#A9825C" stroke="#FFD76A" strokeWidth="5" />
          <path d="M262 206C280 240 362 240 380 206" stroke="#C4935A" strokeWidth="6" fill="none" />
          {/* The glacier that once filled it fades away. */}
          <motion.path d="M256 192C270 236 372 236 386 192C366 176 276 176 256 192z" fill="#CFEAF7"
            initial={{ opacity: still ? 0 : 0.9 }} animate={{ opacity: 0 }}
            transition={{ duration: still ? 0 : 3, delay: still ? 0 : 1 }} />
          <text x={320} y={86} textAnchor="middle" className="label dark">雪山 Xueshan</text>
          <text x={320} y={400} textAnchor="middle" className="label">圈谷 Cirque</text>
        </motion.g>
      )}
    </svg>
  )
}
