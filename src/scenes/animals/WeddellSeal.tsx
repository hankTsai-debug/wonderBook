import { motion, useReducedMotion } from 'motion/react'
import type { SceneProps } from '../types.ts'

// A cut through the Antarctic sea ice: snow and sky above, dark sea below. `home` shows the seal
// resting on the ice beside its hole, `holes` puts it under the hole scraping the ice with its
// teeth, and `dive` sends it deep down after fish, with a depth line.

const CHIPS = [[-8, 0], [6, -4], [0, 6], [10, 4]]
const FISH = [[150, 350], [210, 380], [520, 360]]

function Seal() {
  return (
    <g>
      <ellipse cx="0" cy="0" rx="90" ry="30" fill="#5E6773" />
      {[[-40, -8], [-10, 6], [20, -10], [44, 4], [-60, 6]].map(([x, y]) => <ellipse key={`${x}${y}`} cx={x} cy={y} rx="9" ry="5" fill="#C7CDD4" opacity="0.7" />)}
      <ellipse cx="0" cy="14" rx="70" ry="14" fill="#B9C2CC" />
      <path d="M-86 0l-34 -18l6 20l-6 20z" fill="#4B535E" />
      <ellipse cx="30" cy="24" rx="22" ry="8" fill="#4B535E" transform="rotate(20 30 24)" />
      <circle cx="88" cy="-6" r="26" fill="#5E6773" />
      <circle cx="96" cy="-14" r="5" fill="#111111" />
      <ellipse cx="110" cy="0" rx="10" ry="7" fill="#8A929C" />
      <circle cx="117" cy="-2" r="2.5" fill="#111111" />
      {[-6, 0, 6].map((d) => <path key={d} d={`M110 ${2 + d * 0.3}l18 ${d}`} stroke="#E6E9ED" strokeWidth="1.5" />)}
    </g>
  )
}

export default function WeddellSeal({ focus }: SceneProps) {
  const still = useReducedMotion() ?? false
  const label = focus === 'home' ? '南極海冰 Antarctic sea ice' : focus === 'holes' ? '呼吸洞 Breathing hole' : focus === 'dive' ? '潛水 Diving' : null
  const seal = focus === 'holes' ? { x: 381, y: 262, rotate: -60 } : focus === 'dive' ? { x: 360, y: 340, rotate: 20 } : { x: 230, y: 130, rotate: 0 }
  return (
    <svg viewBox="0 0 640 420" className="scene" role="img" aria-label="南極海冰上下的威德爾海豹 A Weddell seal above and below the Antarctic sea ice">
      <rect width="640" height="150" fill="#BFDDF5" />
      <rect y="150" width="640" height="270" fill="#1F4F82" />
      <rect y="290" width="640" height="130" fill="#173E69" />
      <path d="M0 150h390M450 150h190" stroke="#FFFFFF" strokeWidth="8" />
      <path d="M0 156h390v34H0zM450 156h190v34H450z" fill="#DDEFFA" />
      <path d="M0 190h390M450 190h190" stroke="#A9D0EA" strokeWidth="4" />
      <ellipse cx="420" cy="172" rx="30" ry="20" fill="#2C6AA6" />
      {FISH.map(([x, y], i) => (
        <motion.g key={x} initial={{ x: 0 }} animate={still || focus !== 'dive' ? { x: 0 } : { x: [0, -30, 0] }}
          transition={still || focus !== 'dive' ? { duration: 0 } : { duration: 3, repeat: Infinity, delay: i * 0.5 }}>
          <ellipse cx={x} cy={y} rx="16" ry="7" fill="#9FC4D9" />
          <path d={`M${x + 14} ${y}l10 -7v14z`} fill="#9FC4D9" />
        </motion.g>
      ))}
      <motion.g initial={false} animate={seal} transition={{ duration: still ? 0 : 0.9 }}>
        <motion.g animate={focus === 'holes' && !still ? { x: [0, 6, 0] } : { x: 0 }}
          transition={focus === 'holes' && !still ? { duration: 0.5, repeat: Infinity } : { duration: 0 }}>
          <Seal />
        </motion.g>
      </motion.g>
      {focus === 'holes' && CHIPS.map(([x, y], i) => (
        <motion.rect key={i} x={420 + x} y={196 + y} width="6" height="6" fill="#FFFFFF"
          initial={{ opacity: 0 }} animate={still ? { opacity: 1 } : { opacity: [0, 1, 0], y: [0, 40, 80] }}
          transition={still ? { duration: 0 } : { duration: 1.4, repeat: Infinity, delay: i * 0.3 }} />
      ))}
      {focus === 'dive' && (
        <g>
          <path d="M600 196v200" stroke="#FFFFFF" strokeWidth="3" strokeDasharray="8 6" />
          <path d="M592 388l8 12l8-12" fill="#FFFFFF" />
          <text x="590" y="300" textAnchor="end" className="label">720 m</text>
        </g>
      )}
      {label && <text x="320" y="44" textAnchor="middle" className="label dark">{label}</text>}
    </svg>
  )
}
