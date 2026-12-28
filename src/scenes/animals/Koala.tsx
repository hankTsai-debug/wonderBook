import { motion, useReducedMotion } from 'motion/react'
import Label from '../physics/Label.tsx'
import type { SceneProps } from '../types.ts'

// A koala mother sits in the fork of a eucalyptus tree. `leaves` makes the long grey-green leaves
// glow while she chews a twig and little Zs float up (she sleeps most of the day), `joey` brings her
// joey up onto her back, peeking over her shoulder, and `pouch` rings her pouch, beside a small bear
// face that is crossed out: a koala is a marsupial, not a bear. The deeper fact (大 only) shows the
// newborn inside the pouch through a magnifying glass, with a 19 mm ruler. Nothing moves on its own
// when the device asks for reduced motion. The band below y = 374 is left for the label.

const FUR = '#8E959D'
const PALE = '#E4E0D8'
const LEAF = '#86A98E'
const LABELS: Record<string, string> = {
  leaves: '只吃尤加利葉 Only eucalyptus leaves',
  joey: '趴在媽媽背上 Riding on mum’s back',
  pouch: '有袋動物，不是熊 A marsupial, not a bear',
}
/** Long, thin eucalyptus leaves hanging from the branches: x, y and the turn of each. */
const LEAVES = [[120, 70, 20], [150, 90, -10], [100, 110, 40], [170, 60, 0], [130, 80, -40], [160, 96, 50], [86, 96, 10], [196, 104, -20],
  [470, 60, -20], [500, 85, 10], [530, 60, -40], [450, 100, 30], [560, 100, 20], [490, 70, 40], [520, 96, -10], [546, 78, 60], [430, 112, -50]]

function Ear({ x }: { x: number }) {
  return (
    <g>
      <circle cx={x} cy="104" r="28" fill={FUR} />
      <circle cx={x} cy="106" r="17" fill="#F4F1EA" />
    </g>
  )
}

export default function Koala({ focus, deeper = false }: SceneProps) {
  const still = useReducedMotion() ?? false
  const label = deeper ? '剛出生約 19 公厘 About 19 mm at birth' : LABELS[focus]
  const leaves = focus === 'leaves' && !deeper
  const joey = focus === 'joey' && !deeper
  const pouch = focus === 'pouch' || deeper
  return (
    <svg viewBox="0 0 640 420" className="scene" role="img" aria-label="尤加利樹上的無尾熊媽媽和寶寶 A koala mother and her joey in a eucalyptus tree">
      <rect width="640" height="420" fill="#D8ECF5" />
      <rect y="340" width="640" height="80" fill="#B8A06A" />
      {/* the tree: a pale trunk that forks into two branches */}
      <path d="M296 420L304 250L250 150L270 140L326 230L380 130L402 142L352 250L358 420z" fill="#D9CDB8" />
      <path d="M318 300v60M336 280v40" stroke="#BFAF94" strokeWidth="4" strokeLinecap="round" />
      <path d="M262 146L150 90M392 136L500 80" stroke="#D9CDB8" strokeWidth="12" strokeLinecap="round" />
      {LEAVES.map(([x, y, a]) => (
        <motion.path key={`${x}${y}`} d={`M${x} ${y}q14 30 0 64q-14 -34 0 -64z`} transform={`rotate(${a} ${x} ${y})`}
          initial={false} animate={{ fill: leaves ? '#A9D9A0' : LEAF }} transition={{ duration: 0.4 }} />
      ))}

      {/* the joey climbs onto her back and peeks over her shoulder */}
      <motion.g initial={false} animate={{ opacity: joey ? 1 : 0, y: joey ? 0 : 40 }} transition={{ duration: still ? 0 : 0.6 }}>
        <circle cx="372" cy="146" r="13" fill={FUR} />
        <circle cx="372" cy="147" r="7" fill="#F4F1EA" />
        <circle cx="414" cy="146" r="13" fill={FUR} />
        <circle cx="414" cy="147" r="7" fill="#F4F1EA" />
        <circle cx="393" cy="164" r="26" fill={FUR} />
        <ellipse cx="393" cy="170" rx="7" ry="9" fill="#2A2A2E" />
        <circle cx="384" cy="160" r="3" fill="#1C1C1E" />
        <circle cx="402" cy="160" r="3" fill="#1C1C1E" />
        <ellipse cx="370" cy="196" rx="10" ry="7" fill={FUR} />
        {joey && (
          <motion.circle cx="393" cy="166" r="38" fill="none" stroke="#FFD23F" strokeWidth="4" strokeDasharray="8 7"
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: still ? 0 : 0.4, delay: still ? 0 : 0.4 }} />
        )}
      </motion.g>

      {/* the mother sits in the fork */}
      <ellipse cx="328" cy="236" rx="58" ry="70" fill={FUR} />
      <ellipse cx="328" cy="250" rx="36" ry="48" fill={PALE} />
      {/* the pouch on her belly */}
      <path d="M300 268q28 22 56 0" stroke="#A59E92" strokeWidth="5" fill="none" strokeLinecap="round" />
      {pouch && (
        <motion.ellipse cx="328" cy="274" rx="42" ry="26" fill="none" stroke="#FFD23F" strokeWidth="4" strokeDasharray="8 7"
          initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: still ? 0 : 0.4 }} />
      )}
      {/* legs grip the branch */}
      <ellipse cx="290" cy="296" rx="22" ry="16" fill={FUR} />
      <ellipse cx="366" cy="296" rx="22" ry="16" fill={FUR} />
      {/* an arm holds a twig of leaves to her mouth */}
      <path d="M290 204Q300 236 344 226" stroke={FUR} strokeWidth="24" strokeLinecap="round" fill="none" />
      <path d="M350 226L362 172" stroke="#A08A6A" strokeWidth="4" strokeLinecap="round" />
      {/* the head: big fluffy ears, a big dark nose */}
      <Ear x={282} />
      <Ear x={374} />
      <motion.g style={{ transformBox: 'view-box', originX: '328px', originY: '170px' }}
        animate={leaves && !still ? { rotate: [-2, 2, -2] } : { rotate: 0 }}
        transition={leaves && !still ? { duration: 1, repeat: Infinity, ease: 'easeInOut' } : { duration: 0.3 }}>
        <ellipse cx="328" cy="138" rx="50" ry="44" fill={FUR} />
        <ellipse cx="328" cy="146" rx="13" ry="18" fill="#2A2A2E" />
        <circle cx="306" cy="128" r="5" fill="#1C1C1E" />
        <circle cx="350" cy="128" r="5" fill="#1C1C1E" />
        <circle cx="307.5" cy="126.5" r="1.6" fill="#FFFFFF" />
        <circle cx="351.5" cy="126.5" r="1.6" fill="#FFFFFF" />
        <path d="M318 168q10 6 20 0" stroke="#2A2A2E" strokeWidth="3" fill="none" strokeLinecap="round" />
      </motion.g>

      {/* the twig's leaves, by her mouth */}
      {[[366, 176, -70], [368, 184, -100], [362, 194, -125]].map(([x, y, a]) => (
        <motion.path key={a} d={`M${x} ${y}q10 20 0 44q-10 -24 0 -44z`} transform={`rotate(${a} ${x} ${y})`}
          initial={false} animate={{ fill: leaves ? '#A9D9A0' : LEAF }} transition={{ duration: 0.4 }} />
      ))}
      {/* `leaves`: she sleeps most of the day, so little Zs float up */}
      {leaves && [0, 1, 2].map((i) => (
        <motion.text key={i} x={230 - i * 18} y={96 - i * 20} fill="#4A5A7A" fontSize={18 + i * 4} fontWeight="900"
          initial={{ opacity: 0 }} animate={still ? { opacity: 1 } : { opacity: [0, 1, 0], y: [0, -14, -28] }}
          transition={still ? { duration: 0 } : { duration: 2.4, repeat: Infinity, delay: i * 0.6 }}>Z</motion.text>
      ))}

      {/* `pouch`: a koala is not a bear */}
      {focus === 'pouch' && !deeper && (
        <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: still ? 0 : 0.5 }}>
          <circle cx="510" cy="250" r="50" fill="#FFFFFF" opacity="0.85" />
          <circle cx="484" cy="222" r="12" fill="#8A5A2B" />
          <circle cx="536" cy="222" r="12" fill="#8A5A2B" />
          <circle cx="510" cy="252" r="32" fill="#8A5A2B" />
          <ellipse cx="510" cy="262" rx="13" ry="9" fill="#C99A6A" />
          <circle cx="498" cy="246" r="3.5" fill="#1C1C1E" />
          <circle cx="522" cy="246" r="3.5" fill="#1C1C1E" />
          <path d="M478 218L542 282M542 218L478 282" stroke="#E0453A" strokeWidth="9" strokeLinecap="round" />
        </motion.g>
      )}

      {/* the deeper fact: the newborn in the pouch, seen through a magnifying glass, with a ruler */}
      {deeper && (
        <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: still ? 0 : 0.6 }}>
          <path d="M366 274L446 260" stroke="#FFD23F" strokeWidth="3" strokeDasharray="6 6" />
          <circle cx="520" cy="250" r="72" fill="#FBE9E4" stroke="#5A4A3A" strokeWidth="9" />
          <path d="M572 302l40 40" stroke="#5A4A3A" strokeWidth="14" strokeLinecap="round" />
          {/* the newborn: pink, no fur, eyes closed, holding on */}
          <ellipse cx="516" cy="236" rx="30" ry="16" fill="#F2A8A8" transform="rotate(-15 516 236)" />
          <circle cx="546" cy="224" r="12" fill="#F2A8A8" />
          <path d="M546 222q4 2 8 0" stroke="#9A5A5A" strokeWidth="2" fill="none" strokeLinecap="round" />
          <path d="M504 248l-4 8M524 246l2 9" stroke="#E08888" strokeWidth="4" strokeLinecap="round" />
          {/* the ruler under it */}
          <rect x="478" y="270" width="80" height="16" rx="3" fill="#FFE9A8" stroke="#8A6A2A" strokeWidth="2" />
          {[0, 1, 2, 3, 4].map((i) => <path key={i} d={`M${482 + i * 18} 270v7`} stroke="#8A6A2A" strokeWidth="2" />)}
          <text x="518" y="306" textAnchor="middle" fill="#5A4A3A" fontSize="16" fontWeight="900">19 mm</text>
        </motion.g>
      )}

      {label && <Label text={label} />}
    </svg>
  )
}
