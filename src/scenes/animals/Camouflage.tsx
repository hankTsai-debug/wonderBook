import { motion, useReducedMotion } from 'motion/react'
import Label from '../physics/Label.tsx'
import type { SceneProps } from '../types.ts'

// A find-the-animal picture with three hidden animals. In tall golden grass on the left a lion lies
// low, the same colour as the grass. On the leafy forest floor in the middle a small frog sits, its
// blotches breaking up its shape. On a branch on the right a stick insect looks like one more twig.
// Each focus lights its animal with a dashed ring and its name: `match` the lion, `pattern` the frog
// and `twig` the stick insect, which sways like a twig in the wind. The deeper fact (大 only) shows
// two caterpillars in the sun: one the same colour all over, with a dark shadow under it, and one dark
// on top and pale underneath, so its shadow disappears. Nothing moves on its own when the device asks
// for reduced motion. The band below y = 374 is left for the label.

const LABELS: Record<string, string> = {
  match: '顏色和四周一樣 Same colour as around it',
  pattern: '斑點打亂形狀 Spots break up its shape',
  twig: '看起來像樹枝 Looks like a twig',
}
const GLOW = '#FFD23F'
const GRASS = '#D9B45A'
const BARK = '#8A6A44'
/** Grass blades in the golden patch: x, height and lean. The ones with `front` stand in front of the lion. */
const BLADES = Array.from({ length: 34 }, (_, i) => ({ x: 8 + i * 7, h: 120 + ((i * 37) % 70), lean: ((i * 13) % 9) - 4, front: i % 3 === 0 }))
/** Fallen leaves on the forest floor: x, y, turn and colour. */
const LEAVES = Array.from({ length: 40 }, (_, i) => ({
  x: 262 + ((i * 47) % 280), y: 256 + ((i * 29) % 104), a: (i * 53) % 180, c: ['#8A5A2B', '#A8743A', '#6E7A3A', '#5A4A2A', '#B88A4A'][i % 5],
}))

function Ring({ x, y, rx, ry, show, still }: { x: number; y: number; rx: number; ry: number; show: boolean; still: boolean }) {
  if (!show) return null
  return (
    <motion.ellipse cx={x} cy={y} rx={rx} ry={ry} fill="none" stroke={GLOW} strokeWidth="4" strokeDasharray="9 7"
      initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: still ? 0 : 0.5 }} />
  )
}

function Name({ x, y, text, show, still }: { x: number; y: number; text: string; show: boolean; still: boolean }) {
  if (!show) return null
  const w = [...text].reduce((n, ch) => n + (/[\u3000-\u9fff]/.test(ch) ? 15 : 8), 22)
  return (
    <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: still ? 0 : 0.5, delay: still ? 0 : 0.3 }}>
      <rect x={x - w / 2} y={y - 17} width={w} height="24" rx="12" fill="#FFFFFF" opacity="0.9" />
      <text x={x} y={y} textAnchor="middle" fill="#3A2A10" fontSize="14" fontWeight="800">{text}</text>
    </motion.g>
  )
}

/** A caterpillar in the sun, with its shadow; `counter` makes it dark on top and pale underneath. */
function Caterpillar({ x, counter }: { x: number; counter: boolean }) {
  return (
    <g>
      <rect x={x - 6} y="96" width="96" height="10" rx="4" fill="#6FAE52" />
      {[0, 1, 2, 3, 4, 5].map((i) => (
        <g key={i}>
          <circle cx={x + 6 + i * 15} cy="84" r="10" fill={counter ? '#5E9A3A' : '#7DBA4A'} />
          {/* the lower half: shadowed, or pale so the shadow is gone */}
          <path d={`M${x - 4 + i * 15} 84a10 10 0 0 0 20 0z`} fill={counter ? '#A9D98A' : '#4A7A2A'} />
        </g>
      ))}
      <circle cx={x + 86} cy="80" r="2.5" fill="#1C1C1E" />
    </g>
  )
}

export default function Camouflage({ focus, deeper = false }: SceneProps) {
  const still = useReducedMotion() ?? false
  const label = deeper ? '背深肚淺，影子不見了 Dark top, pale belly: no shadow' : LABELS[focus]
  const lion = focus === 'match' && !deeper
  const frog = focus === 'pattern' && !deeper
  const insect = focus === 'twig' && !deeper
  const fade = { duration: still ? 0 : 0.5 }
  const sway = (on: boolean, d = 2.6) => (on && !still ? { duration: d, repeat: Infinity, ease: 'easeInOut' as const } : { duration: still ? 0 : 0.4 })
  return (
    <svg viewBox="0 0 640 420" className="scene" role="img" aria-label="找找看：草裡的獅子、落葉上的青蛙、樹枝上的竹節蟲 Find them: a lion in the grass, a frog on fallen leaves and a stick insect on a branch">
      <rect width="640" height="420" fill="#DCEBD8" />
      <rect y="232" width="640" height="142" fill="#7A5A3A" />
      {/* the tree on the right and its branch, with twigs */}
      <rect x="566" y="0" width="44" height="374" fill={BARK} />
      <path d="M572 132L404 92" stroke={BARK} strokeWidth="12" strokeLinecap="round" />
      <path d="M430 98L404 60M470 108L478 66M540 126L586 200" stroke={BARK} strokeWidth="5" strokeLinecap="round" />
      {[[404, 58], [478, 62], [586, 202], [442, 84]].map(([x, y]) => (
        <path key={`${x}${y}`} d={`M${x} ${y}q16 -14 30 -4q-14 16 -30 4z`} fill="#5E9A3A" />
      ))}

      {/* the stick insect: long, thin and brown, hanging from the branch like one more twig */}
      <motion.g style={{ transformBox: 'view-box', originX: '522px', originY: '138px' }}
        animate={insect && !still ? { rotate: [-2, 2, -2] } : { rotate: 0 }} transition={sway(insect)}>
        <path d="M514 140L470 196" stroke="#8E6E46" strokeWidth="6" strokeLinecap="round" />
        <path d="M512 138L522 124M510 134L526 128" stroke="#8E6E46" strokeWidth="1.8" />
        {[[500, 156], [490, 168], [480, 182]].flatMap(([x, y]) => [
          <path key={`a${x}`} d={`M${x} ${y}l-16 -6l-4 6`} stroke="#8E6E46" strokeWidth="1.8" fill="none" />,
          <path key={`b${x}`} d={`M${x} ${y}l14 6l2 8`} stroke="#8E6E46" strokeWidth="1.8" fill="none" />,
        ])}
        <motion.path d="M514 140L470 196" strokeWidth="2" strokeLinecap="round" initial={false}
          animate={{ stroke: insect ? '#C9A46A' : '#8E6E46' }} transition={fade} />
      </motion.g>
      <Ring x={494} y={166} rx={44} ry={50} show={insect} still={still} />
      <Name x={494} y={240} text="竹節蟲 Stick insect" show={insect} still={still} />

      {/* the forest floor: fallen leaves, and a small blotchy frog among them */}
      {LEAVES.map(({ x, y, a, c }, i) => (
        <path key={i} d={`M${x} ${y}q14 -12 28 0q-14 12 -28 0z`} fill={c} transform={`rotate(${a} ${x + 14} ${y})`} />
      ))}
      <motion.g style={{ transformBox: 'view-box', originX: '338px', originY: '312px' }}
        animate={{ scale: frog && !still ? 1.06 : 1 }} transition={fade}>
        <ellipse cx="338" cy="314" rx="26" ry="17" fill="#8A6A3A" />
        <circle cx="326" cy="298" r="7" fill="#8A6A3A" />
        <circle cx="350" cy="298" r="7" fill="#8A6A3A" />
        <circle cx="326" cy="297" r="3" fill="#2A1A0A" />
        <circle cx="350" cy="297" r="3" fill="#2A1A0A" />
        {[[328, 312, 7], [348, 318, 6], [338, 326, 5], [320, 322, 4]].map(([x, y, r]) => <circle key={`${x}${y}`} cx={x} cy={y} r={r} fill="#5A4A2A" />)}
        <path d="M322 320q-14 8 -16 12M354 320q14 8 16 12" stroke="#6E7A3A" strokeWidth="6" strokeLinecap="round" />
      </motion.g>
      {/* a few leaves lie over the frog's edge, as they would */}
      <path d="M300 318q14 -12 28 0q-14 12 -28 0z" fill="#A8743A" transform="rotate(30 314 318)" />
      <path d="M352 330q14 -12 28 0q-14 12 -28 0z" fill="#6E7A3A" transform="rotate(-20 366 330)" />
      <Ring x={338} y={312} rx={42} ry={32} show={frog} still={still} />
      <Name x={338} y={272} text="青蛙 Frog" show={frog} still={still} />

      {/* the golden grass on the left, with a lion lying low in it */}
      <rect x="0" y="232" width="250" height="142" fill="#C9A24A" />
      {BLADES.filter((b) => !b.front).map(({ x, h, lean }) => (
        <path key={x} d={`M${x} 374q${lean} ${-h / 2} ${lean * 3} ${-h}`} stroke={GRASS} strokeWidth="5" fill="none" strokeLinecap="round" />
      ))}
      <g>
        <ellipse cx="120" cy="318" rx="62" ry="26" fill="#D4AA55" />
        <circle cx="178" cy="298" r="26" fill="#C99A45" />
        <circle cx="180" cy="302" r="18" fill="#D9B468" />
        <circle cx="162" cy="278" r="7" fill="#C99A45" />
        <circle cx="194" cy="278" r="7" fill="#C99A45" />
        <circle cx="172" cy="296" r="2.8" fill="#3A2A10" />
        <circle cx="188" cy="296" r="2.8" fill="#3A2A10" />
        <ellipse cx="180" cy="308" rx="5" ry="3.5" fill="#7A4A2A" />
        <path d="M60 322q-26 -4 -30 -24" stroke="#D4AA55" strokeWidth="6" fill="none" strokeLinecap="round" />
        <motion.ellipse cx="120" cy="318" rx="62" ry="26" fill="none" strokeWidth="3" initial={false}
          animate={{ stroke: lion ? '#B07A2A' : 'rgba(0,0,0,0)' }} transition={fade} />
      </g>
      {BLADES.filter((b) => b.front).map(({ x, h, lean }, i) => (
        <motion.path key={x} d={`M${x} 374q${lean} ${-h / 2} ${lean * 3} ${-h}`} stroke="#E3C26A" strokeWidth="5" fill="none" strokeLinecap="round"
          style={{ transformBox: 'view-box', originX: `${x}px`, originY: '374px' }}
          animate={lion && !still ? { rotate: [-3, 3, -3] } : { rotate: 0 }} transition={lion && !still ? { duration: 2.4, repeat: Infinity, ease: 'easeInOut', delay: i * 0.1 } : { duration: 0.3 }} />
      ))}
      <Ring x={140} y={306} rx={96} ry={46} show={lion} still={still} />
      <Name x={140} y={248} text="獅子 Lion" show={lion} still={still} />

      {/* the deeper fact: two caterpillars in the sun */}
      {deeper && (
        <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={fade}>
          <rect x="16" y="14" width="370" height="150" rx="16" fill="#FFFFFF" opacity="0.9" />
          <circle cx="200" cy="40" r="16" fill="#FFC21A" />
          {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => <path key={i} d={`M${200 + Math.cos(i * 0.785) * 22} ${40 + Math.sin(i * 0.785) * 22}l${Math.cos(i * 0.785) * 8} ${Math.sin(i * 0.785) * 8}`} stroke="#FFC21A" strokeWidth="3" strokeLinecap="round" />)}
          <Caterpillar x={52} counter={false} />
          <Caterpillar x={250} counter />
          <text x="100" y="132" textAnchor="middle" fill="#3A2A10" fontSize="13" fontWeight="800">一樣顏色：看得到影子</text>
          <text x="100" y="150" textAnchor="middle" fill="#3A2A10" fontSize="13" fontWeight="800">One colour: a shadow</text>
          <text x="296" y="132" textAnchor="middle" fill="#3A2A10" fontSize="13" fontWeight="800">背深肚淺：看起來平平的</text>
          <text x="296" y="150" textAnchor="middle" fill="#3A2A10" fontSize="13" fontWeight="800">Dark top, pale belly</text>
        </motion.g>
      )}

      {label && <Label text={label} />}
    </svg>
  )
}
