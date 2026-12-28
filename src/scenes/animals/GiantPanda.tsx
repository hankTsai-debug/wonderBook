import { motion, useReducedMotion } from 'motion/react'
import Label from '../physics/Label.tsx'
import type { SceneProps } from '../types.ts'

// A giant panda sits up in a misty bamboo forest, holding a bamboo stalk in its front paws. `bamboo`
// makes it chew while a clock hand goes round and bits of leaf fall, `paw` rings the lower paw and
// makes its false thumb (the wrist bone's pad) glow, and `cub` shows a tiny, pink newborn cub with
// closed eyes beside its mother. The deeper fact (大 only) shows that much of the bamboo comes out
// again: an arrow to a pile of green droppings. Nothing moves on its own when the device asks for
// reduced motion. The band below y = 374 is left for the label.

const STALKS = [40, 92, 560, 612]
const LABELS: Record<string, string> = {
  bamboo: '吃竹子 Eating bamboo',
  paw: '假拇指 False thumb',
  cub: '剛出生的寶寶 Newborn cub',
}
const BLACK = '#1E1E22'

export default function GiantPanda({ focus, deeper = false }: SceneProps) {
  const still = useReducedMotion() ?? false
  const label = deeper ? '很多竹子變成便便 Much bamboo comes out as poo' : LABELS[focus]
  const bamboo = focus === 'bamboo' && !deeper
  const paw = focus === 'paw' && !deeper
  const cub = focus === 'cub' && !deeper
  return (
    <svg viewBox="0 0 640 420" className="scene" role="img" aria-label="竹林裡吃竹子的大貓熊 A giant panda eating bamboo in a bamboo forest">
      <rect width="640" height="420" fill="#DCEFE0" />
      <path d="M0 230l110-70l90 50l120-90l130 80l100-60l90 60v170H0z" fill="#B9DBBE" />
      <ellipse cx="320" cy="190" rx="360" ry="26" fill="#FFFFFF" opacity="0.45" />
      {/* bamboo in the back */}
      {STALKS.map((x, i) => (
        <g key={x}>
          <rect x={x - 9} y="20" width="18" height="320" rx="6" fill={i % 2 ? '#7DB845' : '#6FA83A'} />
          {[80, 150, 220, 290].map((y) => <rect key={y} x={x - 11} y={y} width="22" height="6" rx="3" fill="#4F7F2A" />)}
          {[70, 140, 210].map((y, j) => (
            <path key={y} d={`M${x} ${y}q${j % 2 ? 30 : -30} -6 ${j % 2 ? 48 : -48} 10q${j % 2 ? -26 : 26} 2 ${j % 2 ? -48 : 48} -10z`} fill="#5E9A35" />
          ))}
        </g>
      ))}
      <rect y="330" width="640" height="90" fill="#7FB26A" />

      {/* the deeper fact: much of the bamboo comes out again, as green droppings */}
      {deeper && (
        <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: still ? 0 : 0.6 }}>
          <path d="M218 300q-40 10 -60 34" stroke="#FFFFFF" strokeWidth="5" strokeDasharray="8 7" fill="none" strokeLinecap="round" />
          <path d="M150 326l6 14l12 -10" stroke="#FFFFFF" strokeWidth="5" fill="none" strokeLinecap="round" strokeLinejoin="round" />
          {[[120, 352], [146, 356], [134, 340], [100, 358]].map(([x, y]) => (
            <ellipse key={`${x}${y}`} cx={x} cy={y} rx="15" ry="10" fill="#8A9A3A" stroke="#5E6A22" strokeWidth="2" />
          ))}
          {[[114, 350], [140, 354]].map(([x, y]) => <path key={x} d={`M${x} ${y}l10 -2`} stroke="#C4D46A" strokeWidth="2" />)}
        </motion.g>
      )}

      {/* a clock: the panda eats for many hours a day */}
      {bamboo && (
        <g>
          <circle cx="510" cy="90" r="40" fill="#FFFFFF" stroke="#4F7F2A" strokeWidth="5" />
          {[0, 1, 2, 3].map((i) => <circle key={i} cx={510 + Math.sin((i * Math.PI) / 2) * 30} cy={90 - Math.cos((i * Math.PI) / 2) * 30} r="3" fill="#4F7F2A" />)}
          <motion.path d="M510 90v-28" stroke="#2A1A00" strokeWidth="4" strokeLinecap="round"
            style={{ transformBox: 'view-box', originX: '510px', originY: '90px' }}
            animate={still ? { rotate: 120 } : { rotate: [0, 360] }}
            transition={still ? { duration: 0 } : { duration: 4, repeat: Infinity, ease: 'linear' }} />
        </g>
      )}

      {/* the panda, sitting up like a person on the floor */}
      <g>
        <ellipse cx="300" cy="262" rx="86" ry="84" fill="#F7F5EF" />
        {/* the black band over the shoulders */}
        <path d="M222 220q78 -50 156 0q-20 -40 -78 -42q-58 2 -78 42z" fill={BLACK} />
        {/* back legs, stretched out in front, with pads */}
        {[[240, 330], [360, 334]].map(([x, y]) => (
          <g key={x}>
            <ellipse cx={x} cy={y} rx="42" ry="27" fill={BLACK} />
            <ellipse cx={x + (x < 300 ? -16 : 16)} cy={y + 2} rx="14" ry="12" fill="#4A4A52" />
          </g>
        ))}
        {/* the bamboo stalk held in both front paws */}
        <g>
          <path d="M412 320L366 146" stroke={bamboo ? '#A6E05A' : '#7DB845'} strokeWidth="14" strokeLinecap="round" />
          {[0.25, 0.5, 0.75].map((k) => <circle key={k} cx={412 - 46 * k} cy={320 - 174 * k} r="8" fill="#4F7F2A" />)}
          {[[368, 150, -40], [370, 144, 20], [366, 156, -80]].map(([x, y, a]) => (
            <path key={a} d={`M${x} ${y}q14 -26 40 -34q-10 26 -40 34z`} fill="#5E9A35" transform={`rotate(${a} ${x} ${y})`} />
          ))}
        </g>
        {/* front arms reach round the stalk */}
        <path d="M246 214Q310 252 386 236" stroke={BLACK} strokeWidth="36" strokeLinecap="round" fill="none" />
        <path d="M352 214Q372 252 398 280" stroke={BLACK} strokeWidth="36" strokeLinecap="round" fill="none" />
        <circle cx="388" cy="236" r="20" fill={BLACK} />
        <circle cx="400" cy="280" r="20" fill={BLACK} />
        {/* the false thumb: a long wrist bone under a soft pad, on the inside of the paw */}
        <motion.ellipse cx="386" cy="290" rx="12" ry="8" transform="rotate(-30 386 290)" initial={false}
          animate={{ fill: paw ? '#FFD23F' : '#4A4A52' }} transition={{ duration: still ? 0 : 0.4 }} />
        {paw && (
          <motion.circle cx="394" cy="284" r="36" fill="none" stroke="#FFD23F" strokeWidth="4" strokeDasharray="8 7"
            initial={{ opacity: 0 }} animate={still ? { opacity: 1 } : { opacity: [0.4, 1, 0.4] }}
            transition={still ? { duration: 0 } : { duration: 1.4, repeat: Infinity }} />
        )}
        {/* the head chews */}
        <motion.g style={{ transformBox: 'view-box', originX: '300px', originY: '200px' }}
          animate={bamboo && !still ? { rotate: [-3, 3, -3] } : { rotate: 0 }}
          transition={bamboo && !still ? { duration: 0.8, repeat: Infinity, ease: 'easeInOut' } : { duration: 0.3 }}>
          <circle cx="250" cy="100" r="22" fill={BLACK} />
          <circle cx="350" cy="100" r="22" fill={BLACK} />
          <circle cx="300" cy="150" r="60" fill="#FFFFFF" />
          <ellipse cx="274" cy="148" rx="16" ry="22" fill={BLACK} transform="rotate(30 274 148)" />
          <ellipse cx="326" cy="148" rx="16" ry="22" fill={BLACK} transform="rotate(-30 326 148)" />
          <circle cx="277" cy="146" r="5" fill="#FFFFFF" />
          <circle cx="323" cy="146" r="5" fill="#FFFFFF" />
          <circle cx="278" cy="146" r="2.5" fill={BLACK} />
          <circle cx="322" cy="146" r="2.5" fill={BLACK} />
          <ellipse cx="300" cy="172" rx="10" ry="7" fill={BLACK} />
          <path d="M290 184q10 8 20 0" stroke={BLACK} strokeWidth="3" fill="none" strokeLinecap="round" />
        </motion.g>
        {bamboo && [0, 1, 2].map((i) => (
          <motion.path key={i} d={`M${312 + i * 14} 186q6 -6 12 0q-6 6 -12 0z`} fill="#73AE45"
            initial={{ opacity: 0, y: 0 }}
            animate={still ? { opacity: 1, y: 10 + i * 20 } : { opacity: [0, 1, 0], y: [0, 70, 120] }}
            transition={still ? { duration: 0 } : { duration: 2, repeat: Infinity, delay: i * 0.6 }} />
        ))}
      </g>

      {/* a newborn cub: tiny, pink, thin white fur, eyes still closed */}
      <motion.g initial={false} animate={{ opacity: cub ? 1 : 0, scale: cub ? 1 : 0.4 }}
        style={{ transformBox: 'view-box', originX: '486px', originY: '346px' }} transition={{ duration: still ? 0 : 0.5 }}>
        <ellipse cx="486" cy="350" rx="20" ry="11" fill="#F4C2C2" />
        <circle cx="506" cy="344" r="9" fill="#F4C2C2" />
        <path d="M502 342q3 2 6 0" stroke="#8A5A5A" strokeWidth="1.6" fill="none" strokeLinecap="round" />
        {[476, 484, 492].map((x) => <path key={x} d={`M${x} 341l2 -4`} stroke="#FFFFFF" strokeWidth="1.5" strokeLinecap="round" />)}
        <circle cx="494" cy="345" r="28" fill="none" stroke="#FFD23F" strokeWidth="4" strokeDasharray="8 7" />
      </motion.g>

      {label && <Label text={label} />}
    </svg>
  )
}
